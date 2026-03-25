// ==========================================
// 暗线任务系统
// ==========================================

import type { GameState } from '../types/game'
import type { QuestProgress, QuestStep } from '../types/quests'
import { QUESTS } from '../data/quests'
import { checkCondition } from './EventSystem'
import { clampStat } from '../types/game'

/** 初始化所有任务进度 */
export function initQuests(): QuestProgress[] {
  return QUESTS.map(q => ({
    questId: q.id,
    currentStep: 0,
    completed: false,
  }))
}

/** 检查步骤条件是否满足 */
function checkStep(step: QuestStep, state: GameState): boolean {
  // 检查Condition
  if (step.condition && !checkCondition(step.condition, state)) {
    return false
  }

  // 检查narrativeTags
  if (step.requiredNarrativeTags && step.requiredNarrativeTags.length > 0) {
    const allTags = new Set<string>()
    for (const entry of state.choiceHistory) {
      if (entry.narrativeTags) {
        for (const tag of entry.narrativeTags) {
          allTags.add(tag)
        }
      }
    }
    for (const required of step.requiredNarrativeTags) {
      if (!allTags.has(required)) return false
    }
  }

  return true
}

/** 应用步骤/最终奖励到state */
function applyReward(reward: Record<string, any> | undefined, state: GameState): void {
  if (!reward) return

  // stats
  if (reward.stats) {
    for (const [key, val] of Object.entries(reward.stats)) {
      if (key in state.player.stats) {
        const k = key as keyof typeof state.player.stats
        state.player.stats[k] = Math.max(0, Math.min(100, state.player.stats[k] + (val as number)))
      }
    }
  }

  // hidden
  if (reward.hidden) {
    for (const [key, val] of Object.entries(reward.hidden)) {
      if (key in state.player.hidden) {
        const k = key as keyof typeof state.player.hidden
        const current = (state.player.hidden as any)[k] as number
        const max = k === 'luck' ? 30 : k === 'faction' ? 100 : 100
        const min = k === 'luck' ? -30 : k === 'faction' ? -100 : 0
        ;(state.player.hidden as any)[k] = clampStat(current + (val as number), min, max)
      }
    }
  }

  // addTag — add to player's reputation tags (max 3)
  if (reward.addTag && typeof reward.addTag === 'string') {
    const tag = reward.addTag as import('../types/game').ReputationTag
    if (!state.player.hidden.tags.includes(tag) && state.player.hidden.tags.length < 3) {
      state.player.hidden.tags.push(tag)
    }
  }
}

/**
 * 检查所有暗线任务进度，推进已满足条件的步骤。
 * 返回本次推进和完成的任务ID。
 */
export function checkQuestProgress(
  state: GameState,
): { advanced: string[]; completed: string[] } {
  const quests = state.questProgress
  if (!quests || quests.length === 0) return { advanced: [], completed: [] }

  const advanced: string[] = []
  const completed: string[] = []

  for (const progress of quests) {
    if (progress.completed) continue

    const def = QUESTS.find(q => q.id === progress.questId)
    if (!def) continue

    // 检查当前步骤
    const step = def.steps[progress.currentStep]
    if (!step) continue

    if (checkStep(step, state)) {
      // 应用步骤奖励
      if (step.rewards) {
        applyReward(step.rewards, state)
      }

      progress.currentStep++
      advanced.push(progress.questId)

      // 检查是否完成
      if (progress.currentStep >= def.steps.length) {
        progress.completed = true
        applyReward(def.finalReward, state)
        completed.push(progress.questId)
      }
    }
  }

  return { advanced, completed }
}
