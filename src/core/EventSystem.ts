// ==========================================
// 事件系统 — 权重计算 / 触发 / 选择处理
// ==========================================

import type { GameEvent, EventChoice, ChoiceEffect, EventSystemState } from '../types/events'
import type { GameState, StatKey, StatChange, HiddenStats, ReputationTag } from '../types/game'
import { clampStat, DIFFICULTY_CONFIG } from '../types/game'
import { ERAS } from '../data/eras'
import { getLuckModifiedRate, applyLeaderMultiplier, applyEraRiskMultiplier, applyEfficiency } from './GameEngine'
import { ORIGIN_MODIFIERS, SPECIALTY_MODIFIERS } from '../data/originSpecialtyModifiers'
import { applyMonthlyThemeToEventWeights } from './MonthlyThemeSystem'
import { getRouteEventWeightModifier } from './StoryRouteSystem'
import type { StoryRoute } from './StoryRouteSystem'

/** 按属性+方向生成默认解释 */
function generateDefaultExplanation(stat: StatKey, delta: number): string {
  const positive = delta > 0
  const map: Record<StatKey, [string, string]> = {
    health:      ['身体状况有所好转', '身体有些吃不消'],
    political:   ['政治意识有所增强', '政治觉悟受到影响'],
    impression:  ['领导对你的表现感到满意', '领导对此有些不满'],
    popularity:  ['群众对你更加认可', '群众口碑有所下降'],
    teamwork:    ['同事们对你更加信任', '同事关系有些疏远'],
    ability:     ['业务水平有所提升', '业务发挥受到影响'],
    achievement: ['工作成果得到认可', '工作产出有所减少'],
    risk:        ['此举存在一定风险', '风险有所降低'],
  }
  const entry = map[stat]
  if (!entry) return ''
  // risk特殊: delta>0是负面
  if (stat === 'risk') return positive ? entry[0] : entry[1]
  return positive ? entry[0] : entry[1]
}

/** 检查条件是否满足 */
export function checkCondition(condition: EventChoice['condition'] | GameEvent['triggerCondition'], state: GameState): boolean {
  if (!condition) return true

  const stats = state.player.stats
  const hidden = state.player.hidden
  const rankLevel = getRankLevel(state)

  if (condition.minStat) {
    for (const [key, val] of Object.entries(condition.minStat)) {
      if (stats[key as StatKey] < (val ?? 0)) return false
    }
  }
  if (condition.maxStat) {
    for (const [key, val] of Object.entries(condition.maxStat)) {
      if (stats[key as StatKey] > (val ?? 100)) return false
    }
  }

  if (condition.minHidden) {
    for (const [key, val] of Object.entries(condition.minHidden)) {
      const current = hidden[key as keyof HiddenStats]
      if (typeof current === 'number' && current < (val as number)) return false
    }
  }
  if (condition.maxHidden) {
    for (const [key, val] of Object.entries(condition.maxHidden)) {
      const current = hidden[key as keyof HiddenStats]
      if (typeof current === 'number' && current > (val as number)) return false
    }
  }

  if (condition.hasTag && !hidden.tags.includes(condition.hasTag)) return false
  if (condition.notHasTag && hidden.tags.includes(condition.notHasTag)) return false

  if (condition.minRankLevel !== undefined && rankLevel < condition.minRankLevel) return false
  if (condition.maxRankLevel !== undefined && rankLevel > condition.maxRankLevel) return false

  if (condition.era && state.era !== condition.era) return false
  if (condition.leaderType && state.leader.type !== condition.leaderType) return false
  if (condition.minPlaythrough !== undefined && state.playthrough < condition.minPlaythrough) return false

  if (condition.npcRelation) {
    const npc = state.npcs.find(n => n.templateId === condition.npcRelation!.npcId)
    if (!npc || !npc.isActive) return false
    if (condition.npcRelation.min !== undefined && npc.relationship < condition.npcRelation.min) return false
    if (condition.npcRelation.max !== undefined && npc.relationship > condition.npcRelation.max) return false
  }

  // 叙事标签条件 (事件溯源)
  if (condition.hasNarrativeTag) {
    if (!state.choiceHistory.some(h => h.narrativeTags?.includes(condition.hasNarrativeTag!))) {
      return false
    }
  }
  if (condition.notHasNarrativeTag) {
    if (state.choiceHistory.some(h => h.narrativeTags?.includes(condition.notHasNarrativeTag!))) {
      return false
    }
  }
  if (condition.hasRecentNarrativeTag) {
    const { tag, withinMonths } = condition.hasRecentNarrativeTag
    const found = state.choiceHistory.some(
      h => h.narrativeTags?.includes(tag) && (state.player.totalMonths - h.month) <= withinMonths
    )
    if (!found) return false
  }

  // 出身条件
  if (condition.origin) {
    const allowed = Array.isArray(condition.origin) ? condition.origin : [condition.origin]
    if (!allowed.includes(state.player.origin)) return false
  }
  // 特长条件
  if (condition.specialty) {
    const allowed = Array.isArray(condition.specialty) ? condition.specialty : [condition.specialty]
    if (!allowed.includes(state.player.specialty)) return false
  }

  // 月份条件 (季节性事件)
  if (condition.month !== undefined && state.time.month !== condition.month) return false

  return true
}

function getRankLevel(state: GameState): number {
  const levelMap: Record<string, number> = {
    clerk_1: 1, deputy_section_4: 2, section_chief: 3,
    full_section: 4, deputy_division: 5, full_division: 6, deputy_bureau: 7,
  }
  return levelMap[state.player.rankId] ?? 1
}

/** 计算事件触发权重 */
export function calculateEventWeight(
  event: GameEvent,
  state: GameState,
  recentEventIds: string[] = [],
  completedCounts?: Map<string, number>,
): number {
  if (!checkCondition(event.triggerCondition, state)) return 0

  // 近期已触发的事件不再重复
  if (recentEventIds.includes(event.id)) return 0

  const eventCount = completedCounts
    ? (completedCounts.get(event.id) ?? 0)
    : (state.completedEventMap[event.id] ?? 0)

  if (event.isUnique && eventCount > 0) return 0

  if (event.maxTriggerCount !== undefined) {
    if (eventCount >= event.maxTriggerCount) return 0
  }

  // 月份限制
  if (event.seasonalMonth !== undefined && state.time.month !== event.seasonalMonth) return 0

  if (event.requiresNPC) {
    const npc = state.npcs.find(n => n.templateId === event.requiresNPC && n.isActive)
    if (!npc) return 0
  }

  let weight = event.triggerWeight

  const era = ERAS[state.era]
  if (era.specialEvents.includes(event.id)) {
    weight *= 2.0
  }

  if (state.player.stats.impression < 20) {
    if (event.category === 'daily') weight *= 0.5
    if (event.category === 'fate') weight *= 1.3
  }

  const categoryWeights: Record<string, number> = {
    daily: 4.0,
    life_choice: 1.5,
    emotional: 2.0,
    fate: 1.0,
  }
  weight *= categoryWeights[event.category] ?? 1.0

  // 出身影响事件类别权重
  const originWeightMod = ORIGIN_MODIFIERS[state.player.origin]?.eventCategoryWeightMod[event.category] ?? 1.0
  weight *= originWeightMod

  // v2.0: 月度主题影响事件类别权重
  weight = applyMonthlyThemeToEventWeights(state.currentMonthlyTheme, weight, event.category)

  // v2.1: Story route boosts relevant events
  const route = (state.currentRoute || 'undecided') as StoryRoute
  const choiceTags = event.choices.flatMap(c => c.narrativeTags ?? [])
  weight *= getRouteEventWeightModifier(route, event.id, choiceTags)

  // v2.3: New Game Plus — 2nd+ playthrough boosts rare/fate events ×1.5
  if (state.playthrough >= 2 && (event.category === 'fate' || event.category === 'life_choice')) {
    weight *= 1.5
  }

  return Math.max(0, weight)
}

/** 从事件池中选择一个事件 */
export function selectEvent(events: GameEvent[], state: GameState, recentEventIds: string[] = []): GameEvent | null {
  // Build completed event counts map once for O(1) lookups
  const completedCounts = new Map<string, number>(Object.entries(state.completedEventMap))

  const weighted: Array<{ event: GameEvent; weight: number }> = []

  for (const event of events) {
    const w = calculateEventWeight(event, state, recentEventIds, completedCounts)
    if (w > 0) {
      weighted.push({ event, weight: w })
    }
  }

  if (weighted.length === 0) return null

  const totalWeight = weighted.reduce((sum, w) => sum + w.weight, 0)
  let roll = Math.random() * totalWeight

  for (const item of weighted) {
    roll -= item.weight
    if (roll <= 0) return item.event
  }

  return weighted[weighted.length - 1].event
}

/**
 * v2.0-beta: Resolve event variant — returns the resolved event with matching variant applied.
 * If no variant matches, returns the original event unchanged.
 */
export function resolveEventVariant(event: GameEvent, state: GameState): GameEvent {
  if (!event.variants || event.variants.length === 0) return event

  for (const variant of event.variants) {
    if (checkCondition(variant.condition, state)) {
      return {
        ...event,
        title: variant.title ?? event.title,
        description: variant.description ?? event.description,
        speaker: variant.speaker ?? event.speaker,
        speakerTitle: variant.speakerTitle ?? event.speakerTitle,
        choices: variant.choices,
        minigame: variant.minigame ?? event.minigame,
        variants: undefined, // Resolved — no more variants
      }
    }
  }
  return event
}

/** 获取可用选项（过滤条件不满足的） */
export function getAvailableChoices(event: GameEvent, state: GameState): EventChoice[] {
  return event.choices.filter(choice => checkCondition(choice.condition, state))
}

/** 处理选项效果 */
export interface ChoiceResult {
  choiceId: string
  statChanges: StatChange[]
  hiddenChanges: Array<{ key: keyof HiddenStats; delta: number }>
  consequenceText: string
  isSuccess?: boolean
  tagAdded?: ReputationTag
  tagRemoved?: ReputationTag
  honorAdded?: string
  stainAdded: boolean
}

export function processChoice(choice: EventChoice, state: GameState): ChoiceResult {
  let effects: ChoiceEffect
  let consequenceText = choice.consequence
  let isSuccess: boolean | undefined

  if (choice.roll) {
    const roll = choice.roll
    const baseRate = roll.successRate

    let modifiedRate = baseRate
    if (roll.relevantStat) {
      const statValue = state.player.stats[roll.relevantStat]
      modifiedRate += (statValue - 50) / 200
    }

    modifiedRate = getLuckModifiedRate(modifiedRate, state.player.hidden.luck)

    // 特长对相关属性的 roll 加成
    if (roll.relevantStat) {
      const specBonus = SPECIALTY_MODIFIERS[state.player.specialty]?.rollBonusForStat[roll.relevantStat] ?? 0
      modifiedRate = Math.min(0.95, modifiedRate + specBonus)
    }

    isSuccess = Math.random() < modifiedRate
    effects = isSuccess ? roll.successEffects : roll.failureEffects
    consequenceText = isSuccess ? roll.successText : roll.failureText
  } else {
    effects = choice.effects ?? {}
  }

  const statChanges: StatChange[] = []
  const hiddenChanges: Array<{ key: keyof HiddenStats; delta: number }> = []

  if (effects.stats) {
    for (const [key, delta] of Object.entries(effects.stats)) {
      if (!delta || delta === 0) continue
      if (!(key in state.player.stats)) continue
      let adjustedDelta = delta

      if (key === 'achievement') {
        adjustedDelta = applyLeaderMultiplier(state, adjustedDelta)
      }
      if (key === 'risk') {
        adjustedDelta = applyEraRiskMultiplier(state, adjustedDelta)
        // Apply difficulty risk rate multiplier (easy=0.7, normal=1.0, hard=1.3)
        const diffConfig = DIFFICULTY_CONFIG[state.difficulty ?? 'normal']
        if (adjustedDelta > 0) {
          adjustedDelta = Math.round(adjustedDelta * diffConfig.riskRate)
        }
      }
      if (key !== 'risk') {
        adjustedDelta = applyEfficiency(state, adjustedDelta)
      }

      const stat = key as StatKey
      const old = state.player.stats[stat]
      const isRisk = stat === 'risk'
      const min = isRisk ? 5 : 0
      state.player.stats[stat] = clampStat(old + adjustedDelta, min, 100)
      const actualDelta = state.player.stats[stat] - old

      if (actualDelta !== 0) {
        const explanation = effects.statExplanations?.[stat] ?? generateDefaultExplanation(stat, actualDelta)
        statChanges.push({ stat, delta: actualDelta, reason: consequenceText, explanation })
      }
    }
  }

  if (effects.hidden) {
    for (const [key, delta] of Object.entries(effects.hidden)) {
      if (typeof delta !== 'number' || delta === 0) continue
      const k = key as keyof HiddenStats
      const current = state.player.hidden[k]
      if (typeof current === 'number') {
        const min = k === 'faction' ? -100 : (k === 'luck' ? -30 : 0)
        const max = k === 'faction' ? 100 : (k === 'luck' ? 30 : 100)
        ;(state.player.hidden[k] as number) = clampStat(current + delta, min, max)
        hiddenChanges.push({ key: k, delta })
      }
    }
  }

  let tagAdded: ReputationTag | undefined
  let tagRemoved: ReputationTag | undefined

  if (effects.addTag && !state.player.hidden.tags.includes(effects.addTag)) {
    if (state.player.hidden.tags.length >= 3) {
      state.player.hidden.tags.shift()
    }
    state.player.hidden.tags.push(effects.addTag)
    tagAdded = effects.addTag
  }
  if (effects.removeTag) {
    const idx = state.player.hidden.tags.indexOf(effects.removeTag)
    if (idx >= 0) {
      state.player.hidden.tags.splice(idx, 1)
      tagRemoved = effects.removeTag
    }
  }

  let stainAdded = false
  if (effects.addStain) {
    state.player.hidden.stains++
    stainAdded = true
  }

  let honorAdded: string | undefined
  if (effects.addHonor) {
    state.player.honors.push(effects.addHonor)
    honorAdded = effects.addHonor
  }

  const wasGood = statChanges.some(c => c.delta > 0 && c.stat !== 'risk') &&
    !statChanges.some(c => c.delta > 0 && c.stat === 'risk')
  if (wasGood) {
    state.player.hidden.luck = clampStat(state.player.hidden.luck - 5, -30, 30)
  } else if (statChanges.some(c => c.delta < 0 || (c.delta > 0 && c.stat === 'risk'))) {
    state.player.hidden.luck = clampStat(state.player.hidden.luck + 8, -30, 30)
  }

  return {
    choiceId: choice.id,
    statChanges,
    hiddenChanges,
    consequenceText,
    isSuccess,
    tagAdded,
    tagRemoved,
    honorAdded,
    stainAdded,
  }
}

/** 创建初始事件系统状态 */
export function createEventSystemState(): EventSystemState {
  return {
    currentEvent: null,
    pendingChoiceResult: null,
    recentEventIds: [],
  }
}
