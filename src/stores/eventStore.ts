// ==========================================
// 事件状态管理 — 游戏主循环控制
// ==========================================

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { EventChoice, EventSystemState, GameEvent, AIDialogueResponse, ChoiceHistoryEntry } from '../types/events'
import type { HiddenStats } from '../types/game'
import type { VoluntaryAction } from '../types/actions'
import { useGameStore } from './gameStore'
import { useSettingsStore } from './settingsStore'
import { ALL_EVENTS } from '../data/events/index'
import { ALL_ACTIONS } from '../data/actions'
import { selectEvent, getAvailableChoices, processChoice, createEventSystemState } from '../core/EventSystem'
import { getAvailableActions, executeAction } from '../core/ActionSystem'
import { processMonthlySettlement } from '../core/GameEngine'
import { evolveNPCs } from '../core/NPCSystem'
import { checkEraTransition, updatePolicyHotword } from '../core/EraSystem'
import { reshuffleFactions } from '../core/FactionSystem'
import { checkPromotionEligibility, runPromotionPK, executePromotion, checkVictory, determineEnding } from '../core/PromotionSystem'
import { trackEasyChoice } from '../core/EasterEggSystem'
import { checkAchievements } from '../core/AchievementSystem'
import { checkQuestProgress } from '../core/QuestSystem'
import { executeNPCInteraction as execNPCInteraction } from '../core/NPCInteractionSystem'
import type { NPCInteractionResult } from '../core/NPCInteractionSystem'
import { createAIProvider } from '../services/ai/aiFactory'
import { buildNarrativeMemory } from '../services/ai/narrativeMemory'
import type { MonthlySettlement, ChainReaction } from '../core/GameEngine'
import type { ChoiceResult } from '../core/EventSystem'
import type { PromotionPKResult } from '../core/PromotionSystem'

const LABELS = ['A', 'B', 'C', 'D']

/** 兜底事件：当本地事件池耗尽时使用 */
function createFallbackEvent(): GameEvent {
  return {
    id: `fallback_${Date.now()}`,
    title: '关于日常办公事务的安排',
    category: 'daily',
    description: '今天办公室里一切如常，没有什么特别紧急的事务。你看了看桌上堆积的文件，想着该如何利用这段相对清闲的时间。',
    speaker: undefined,
    triggerWeight: 1,
    choices: [
      {
        id: 'fallback_work',
        text: '处理积压文件',
        label: 'A',
        effects: {
          stats: { achievement: 3, health: -2, teamwork: -1 },
          hidden: { burnout: 5 },
          statExplanations: { achievement: '积压文件得到清理', health: '久坐处理文件身体有些疲惫', teamwork: '埋头干活没顾上同事' },
        },
        consequence: '你埋头处理了一批积压的文件，虽然辛苦但总算清理了不少。',
      },
      {
        id: 'fallback_rest',
        text: '稍作休息',
        label: 'B',
        effects: {
          stats: { health: 3, achievement: -1 },
          hidden: { burnout: -8, mentality: 5 },
          statExplanations: { health: '适当放松让身体恢复', achievement: '休息时间本可以用来工作' },
        },
        consequence: '你趁着难得的空闲喝了杯茶，活动了一下身体，感觉精神好了不少。',
      },
      {
        id: 'fallback_chat',
        text: '找同事聊聊',
        label: 'C',
        effects: {
          stats: { popularity: 3, teamwork: 3, achievement: -1 },
          hidden: { network: 3 },
          statExplanations: { popularity: '同事们觉得你很好相处', teamwork: '闲聊增进了同事感情', achievement: '聊天占用了工作时间' },
        },
        consequence: '你和几位同事闲聊了一会儿，增进了彼此的了解。',
      },
      {
        id: 'fallback_study',
        text: '翻阅政策文件',
        label: 'D',
        effects: {
          stats: { political: 3, ability: 2, popularity: -1 },
          statExplanations: { political: '政策学习加深了理解', ability: '业务知识得到充实', popularity: '同事觉得你有点自顾自' },
        },
        consequence: '你认真研读了最新的政策文件，对工作方向有了更清晰的认识。',
      },
    ],
  }
}

function aiResponseToGameEvent(resp: AIDialogueResponse): GameEvent {
  return {
    id: `ai_${Date.now()}`,
    title: resp.documentTitle,
    category: 'daily',
    description: resp.dialogue,
    speaker: resp.speaker,
    speakerTitle: resp.speakerTitle,
    triggerWeight: 1,
    choices: resp.choices.map((c, i) => ({
      id: `ai_choice_${i}`,
      text: c.text,
      label: LABELS[i] || String(i + 1),
      effects: { stats: c.effects },
      consequence: c.consequence,
    })),
  }
}

export const useEventStore = defineStore('event', () => {
  const gameStore = useGameStore()

  // 事件系统状态
  const eventState = ref<EventSystemState>(createEventSystemState())
  const availableChoices = ref<EventChoice[]>([])
  const lastChoiceResult = ref<ChoiceResult | null>(null)
  const showingResult = ref(false)

  // 月度结算相关
  const monthlySettlement = ref<MonthlySettlement | null>(null)
  const chainReactions = ref<ChainReaction[]>([])

  // 晋升相关
  const promotionResult = ref<PromotionPKResult | null>(null)

  // NPC事件
  const npcEvents = ref<Array<{ npcId: string; event: string }>>([])

  // 时代变迁
  const eraTransition = ref<{ changed: boolean; description: string } | null>(null)

  // 派系洗牌
  const factionShuffle = ref<{ changed: boolean; description: string } | null>(null)

  // 当前事件
  const currentEvent = computed(() => eventState.value.currentEvent)

  // AI事件生成中
  const generatingEvent = ref(false)

  // 自主行动相关
  const currentActions = ref<VoluntaryAction[]>([])
  const lastActionResult = ref<ChoiceResult | null>(null)

  // NPC互动结果
  const lastNPCInteractionResult = ref<NPCInteractionResult | null>(null)
  const showingActionResult = ref(false)

  /** 开始新的一个月 */
  function startMonth() {
    lastChoiceResult.value = null
    showingResult.value = false
    lastActionResult.value = null
    showingActionResult.value = false
    monthlySettlement.value = null
    promotionResult.value = null
    npcEvents.value = []
    eraTransition.value = null
    factionShuffle.value = null

    enterActionSelect()
  }

  /** 进入行动选择阶段 */
  function enterActionSelect() {
    const state = gameStore.state
    if (state.time.stamina <= 0) {
      endMonth()
      return
    }
    currentActions.value = getAvailableActions(ALL_ACTIONS, state, state.actionUsage)
    eventState.value.currentEvent = null
    gameStore.setPhase('action_select')
  }

  /** 玩家选择处理随机事件 */
  function chooseRandomEvent() {
    triggerNextEvent()
  }

  /** 玩家执行自主行动 */
  function executeVoluntaryAction(actionId: string) {
    const action = ALL_ACTIONS.find(a => a.id === actionId)
    if (!action) return

    if (!gameStore.useStamina()) return

    // 更新使用记录
    const usage = gameStore.state.actionUsage
    usage.usedThisMonth[actionId] = (usage.usedThisMonth[actionId] ?? 0) + 1
    usage.lastUsedMonth[actionId] = gameStore.state.player.totalMonths

    const result = executeAction(action, gameStore.state)
    lastActionResult.value = result
    showingActionResult.value = true

    gameStore.addEventLog({
      title: `自主行动：${action.name}`,
      choiceText: action.name,
      changes: result.statChanges,
    })
  }

  /** 确认自主行动结果后继续 */
  function confirmActionResult() {
    showingActionResult.value = false
    lastActionResult.value = null
    lastNPCInteractionResult.value = null
    enterActionSelect()
  }

  /** 执行NPC互动 */
  function executeNPCInteraction(npcId: string, interactionType: string) {
    if (!gameStore.useStamina()) return

    const result = execNPCInteraction(npcId, interactionType, gameStore.state)
    if (!result) return

    lastNPCInteractionResult.value = result
    showingActionResult.value = true

    // 复用lastActionResult展示stat变化
    lastActionResult.value = {
      choiceId: `npc_${npcId}_${interactionType}`,
      consequenceText: result.consequence,
      statChanges: result.statChanges,
      hiddenChanges: [],
      stainAdded: false,
    }

    gameStore.addEventLog({
      title: `同事互动：${result.interactionName}`,
      choiceText: `${result.npcName} - ${result.interactionName}`,
      changes: result.statChanges,
    })

    // 暗线任务 + 成就检查
    checkQuestProgress(gameStore.state)
    checkAchievements(gameStore.state, 'choice')
  }

  /** 触发下一个事件 (优先尝试AI生成) */
  async function triggerNextEvent() {
    const state = gameStore.state

    // 尝试AI生成事件
    const settingsStore = useSettingsStore()
    if (settingsStore.aiConfig.enabled && settingsStore.aiConfig.apiKey) {
      generatingEvent.value = true
      try {
        const provider = createAIProvider(settingsStore.aiConfig)
        const categories: Array<'daily' | 'life_choice' | 'emotional' | 'fate'> = ['daily', 'daily', 'daily', 'emotional', 'life_choice', 'fate']
        const category = categories[Math.floor(Math.random() * categories.length)]
        const aiResp = await provider.generateDialogue({
          playerName: state.player.name,
          rankName: gameStore.currentRank.name,
          department: state.player.department,
          stats: state.player.stats,
          stateDescription: buildStateDescription(state),
          year: state.time.year,
          month: state.time.month,
          era: state.era,
          leaderType: state.leader.type,
          leaderName: state.leader.name,
          policyHotword: state.policyHotword,
          recentEvents: state.eventLog.slice(-3).map(e => e.title),
          recentChoices: state.choiceHistory.slice(-5).map(h => ({
            event: h.eventTitle,
            choice: h.choiceText,
            tags: h.narrativeTags,
          })),
          eventCategory: category,
          narrativeMemory: buildNarrativeMemory(state),
        })
        const aiEvent = aiResponseToGameEvent(aiResp)
        eventState.value.currentEvent = aiEvent
        availableChoices.value = aiEvent.choices
        gameStore.setPhase('event')
        return
      } catch (e) {
        console.warn('AI事件生成失败，降级到本地事件库', e)
      } finally {
        generatingEvent.value = false
      }
    }

    // 本地事件库
    let event = selectEvent(ALL_EVENTS, state, eventState.value.recentEventIds)

    // 如果没有可用事件，重置recentEventIds后重试
    if (!event) {
      eventState.value.recentEventIds = []
      event = selectEvent(ALL_EVENTS, state, eventState.value.recentEventIds)
    }

    // 仍然没有，生成兜底事件
    if (!event) {
      event = createFallbackEvent()
    }

    eventState.value.currentEvent = event
    const choices = getAvailableChoices(event, state)
    if (choices.length === 0) {
      // 所有选项被条件过滤，降级到兜底事件
      const fallback = createFallbackEvent()
      eventState.value.currentEvent = fallback
      availableChoices.value = fallback.choices
    } else {
      availableChoices.value = choices
    }
    gameStore.setPhase('event')
  }

  function buildStateDescription(state: typeof gameStore.state): string {
    const parts: string[] = []
    const h = state.player.hidden
    if (h.burnout > 60) parts.push('疲劳严重')
    else if (h.burnout > 30) parts.push('有些疲劳')
    if (h.family < 30) parts.push('家庭关系紧张')
    else if (h.family > 70) parts.push('家庭和睦')
    if (h.mentality > 80) parts.push('干劲十足')
    else if (h.mentality < 20) parts.push('心态躺平')
    if (h.discipline > 50) parts.push('纪委有关注')
    if (state.player.stats.risk > 60) parts.push('风险较高')
    if (state.player.stats.health < 30) parts.push('身体欠佳')
    if (state.player.stats.teamwork < 30) parts.push('同事关系紧张')
    else if (state.player.stats.teamwork > 70) parts.push('同事关系融洽')
    return parts.length > 0 ? parts.join('，') : '状态正常'
  }

  /** 玩家做出选择 */
  function makeChoice(choiceId: string) {
    const event = eventState.value.currentEvent
    if (!event) return

    const choice = event.choices.find(c => c.id === choiceId)
    if (!choice) return

    if (!gameStore.useStamina()) return

    const result = processChoice(choice, gameStore.state)
    lastChoiceResult.value = result
    showingResult.value = true

    gameStore.addEventLog({
      title: event.title,
      choiceText: choice.text,
      changes: result.statChanges,
    })

    // 记录选择历史 (事件溯源)
    const historyEntry: ChoiceHistoryEntry = {
      eventId: event.id,
      choiceId: choice.id,
      eventTitle: event.title,
      choiceText: choice.text,
      month: gameStore.state.player.totalMonths,
      year: gameStore.state.time.year,
      category: event.category,
      narrativeTags: choice.narrativeTags,
    }
    gameStore.state.choiceHistory.push(historyEntry)

    gameStore.state.completedEventIds.push(event.id)

    if (choice.delayedConsequence) {
      gameStore.addDelayedEffect({
        id: `${event.id}_${choice.id}_delayed`,
        monthsLater: choice.delayedConsequence.monthsLater,
        description: choice.delayedConsequence.description,
        effects: choice.delayedConsequence.effects.stats ?? {},
        hiddenEffects: choice.delayedConsequence.effects.hidden as Partial<HiddenStats> | undefined,
      })
    }

    trackEasyChoice(gameStore.state, choice.isEasiestChoice ?? false)
    if (choice.easterEggFlag) {
      gameStore.state.easterEggs[choice.easterEggFlag] = true
    }

    eventState.value.recentEventIds.push(event.id)
    if (eventState.value.recentEventIds.length > 20) {
      eventState.value.recentEventIds.shift()
    }

    // 暗线任务 + 成就检查
    checkQuestProgress(gameStore.state)
    checkAchievements(gameStore.state, 'choice')
  }

  /** 确认选择结果后继续 */
  function confirmResult() {
    showingResult.value = false
    eventState.value.currentEvent = null
    enterActionSelect()
  }

  /** 月度结算 */
  function endMonth() {
    const state = gameStore.state

    // 1. 月度数值结算
    const settlement = processMonthlySettlement(state)
    monthlySettlement.value = settlement
    chainReactions.value = settlement.chainReactions

    // 2. NPC演化
    const npcEvts = evolveNPCs(state)
    npcEvents.value = npcEvts

    // 3. 时代检查
    const eraCheck = checkEraTransition(state)
    eraTransition.value = eraCheck

    // 4. 政策热词更新
    updatePolicyHotword(state)

    // 5. 派系洗牌
    const factionCheck = reshuffleFactions(state)
    factionShuffle.value = factionCheck

    // 6. 暗线任务 + 成就检查 (月度)
    checkQuestProgress(state)
    checkAchievements(state, 'month_end')

    // 7. Game Over检查
    const gameOverReason = gameStore.checkGameOver()
    if (gameOverReason) {
      const ending = determineEnding(state)
      state.unlockedEndings.push(ending as any)
      checkAchievements(state, 'game_over')
      gameStore.setPhase('game_over')
      return
    }

    // 7. 年终考核 (12月)
    if (state.time.month === 12) {
      gameStore.yearEndReview()
      gameStore.setPhase('year_end')
      return
    }

    // 8. 显示月度结算
    gameStore.setPhase('month_end')
  }

  /** 年终考核后处理 */
  function afterYearEnd() {
    const state = gameStore.state

    const eligibility = checkPromotionEligibility(state)
    if (eligibility.eligible) {
      const pkResult = runPromotionPK(state)
      promotionResult.value = pkResult

      if (pkResult.promoted) {
        executePromotion(state)
        gameStore.setPhase('promotion')
        return
      }
    }

    if (checkVictory(state)) {
      const ending = determineEnding(state)
      state.unlockedEndings.push(ending as any)
      checkAchievements(state, 'game_over')
      gameStore.setPhase('victory')
      return
    }

    advanceToNextMonth()
  }

  /** 推进到下个月 */
  function advanceToNextMonth() {
    gameStore.advanceMonth()
    startMonth()
  }

  /** 重置事件状态 */
  function reset() {
    eventState.value = createEventSystemState()
    availableChoices.value = []
    lastChoiceResult.value = null
    showingResult.value = false
    lastActionResult.value = null
    showingActionResult.value = false
    lastNPCInteractionResult.value = null
    currentActions.value = []
    monthlySettlement.value = null
    promotionResult.value = null
    npcEvents.value = []
  }

  return {
    eventState,
    availableChoices,
    lastChoiceResult,
    showingResult,
    monthlySettlement,
    chainReactions,
    promotionResult,
    npcEvents,
    eraTransition,
    factionShuffle,
    currentEvent,
    generatingEvent,
    currentActions,
    lastActionResult,
    showingActionResult,
    startMonth,
    triggerNextEvent,
    makeChoice,
    confirmResult,
    endMonth,
    afterYearEnd,
    advanceToNextMonth,
    enterActionSelect,
    chooseRandomEvent,
    executeVoluntaryAction,
    confirmActionResult,
    lastNPCInteractionResult,
    executeNPCInteraction,
    reset,
  }
})
