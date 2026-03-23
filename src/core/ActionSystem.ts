// ==========================================
// 自主行动系统 — 行动可用性检查与执行
// ==========================================

import type { VoluntaryAction, ActionUsageState } from '../types/actions'
import type { GameState } from '../types/game'
import type { EventChoice } from '../types/events'
import { checkCondition, processChoice } from './EventSystem'
import type { ChoiceResult } from './EventSystem'
import { getActionEffectiveness } from '../data/originSpecialtyModifiers'

/**
 * 获取当前可用的自主行动列表
 * 过滤条件：解锁条件 + 冷却 + 月内次数 + 体力
 */
export function getAvailableActions(
  actions: VoluntaryAction[],
  state: GameState,
  usage: ActionUsageState,
): VoluntaryAction[] {
  return actions.filter(action => {
    // 解锁条件
    if (action.unlockCondition && !checkCondition(action.unlockCondition, state)) {
      return false
    }

    // 人脉经营的特殊检查：network >= 20
    if (action.id === 'networking' && state.player.hidden.network < 20) {
      return false
    }

    // 冷却检查
    if (action.cooldownMonths) {
      const lastUsed = usage.lastUsedMonth[action.id]
      if (lastUsed !== undefined) {
        const monthsSince = state.player.totalMonths - lastUsed
        if (monthsSince < action.cooldownMonths) return false
      }
    }

    // 月内次数限制
    const maxPerMonth = action.maxPerMonth ?? 1
    const usedThisMonth = usage.usedThisMonth[action.id] ?? 0
    if (usedThisMonth >= maxPerMonth) return false

    // 体力检查
    if (state.time.stamina < action.staminaCost) return false

    return true
  })
}

/**
 * 检查行动是否被锁定（用于UI显示）
 */
export function isActionLocked(
  action: VoluntaryAction,
  state: GameState,
): boolean {
  if (action.unlockCondition && !checkCondition(action.unlockCondition, state)) {
    return true
  }
  if (action.id === 'networking' && state.player.hidden.network < 20) {
    return true
  }
  return false
}

/**
 * 获取行动的冷却剩余月数（0=可用）
 */
export function getActionCooldownRemaining(
  action: VoluntaryAction,
  state: GameState,
  usage: ActionUsageState,
): number {
  if (!action.cooldownMonths) return 0
  const lastUsed = usage.lastUsedMonth[action.id]
  if (lastUsed === undefined) return 0
  const remaining = action.cooldownMonths - (state.player.totalMonths - lastUsed)
  return Math.max(0, remaining)
}

/**
 * 获取行动本月剩余可用次数
 */
export function getActionRemainingUses(
  action: VoluntaryAction,
  usage: ActionUsageState,
): number {
  const maxPerMonth = action.maxPerMonth ?? 1
  const usedThisMonth = usage.usedThisMonth[action.id] ?? 0
  return Math.max(0, maxPerMonth - usedThisMonth)
}

/** 将 stats 中正向 delta 按 multiplier 缩放（负值保持原样） */
function scalePositiveStats(
  stats: Partial<Record<string, number>> | undefined,
  multiplier: number,
): Partial<Record<string, number>> | undefined {
  if (!stats) return stats
  if (multiplier === 1.0) return stats
  const result: Partial<Record<string, number>> = {}
  for (const [key, val] of Object.entries(stats)) {
    if (val !== undefined && val > 0) {
      result[key] = Math.round(val * multiplier)
    } else {
      result[key] = val
    }
  }
  return result
}

/**
 * 执行自主行动
 * 将行动转为临时 EventChoice，复用 processChoice 的效果计算逻辑
 */
export function executeAction(
  action: VoluntaryAction,
  state: GameState,
): ChoiceResult {
  const effectiveness = getActionEffectiveness(state.player.origin, state.player.specialty, action.id)

  // 深拷贝 fixedEffects，对正向 stat 按出身/特长倍率缩放
  const scaledFixedEffects = action.fixedEffects
    ? { ...action.fixedEffects, stats: scalePositiveStats(action.fixedEffects.stats, effectiveness) }
    : undefined

  // 深拷贝 roll 的 successEffects，对正向 stat 缩放
  const scaledRoll = action.roll
    ? {
        ...action.roll,
        successEffects: {
          ...action.roll.successEffects,
          stats: scalePositiveStats(action.roll.successEffects.stats, effectiveness),
        },
      }
    : undefined

  // 将行动包装为 EventChoice 格式
  const pseudoChoice: EventChoice = {
    id: `action_${action.id}`,
    text: action.name,
    label: '',
    effects: scaledFixedEffects,
    roll: scaledRoll,
    consequence: scaledFixedEffects
      ? `你选择了${action.name}。`
      : '', // roll 有自己的 successText/failureText
  }

  return processChoice(pseudoChoice, state)
}
