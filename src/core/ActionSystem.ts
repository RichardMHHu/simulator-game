// ==========================================
// 自主行动系统 — 行动可用性检查与执行
// ==========================================

import type { VoluntaryAction, ActionUsageState } from '../types/actions'
import type { GameState } from '../types/game'
import type { EventChoice } from '../types/events'
import { checkCondition, processChoice } from './EventSystem'
import type { ChoiceResult } from './EventSystem'
import { getActionEffectiveness } from '../data/originSpecialtyModifiers'

/** Initial actions available from month 1 (no unlock needed) */
const INITIAL_ACTION_IDS = ['report_to_leader', 'overtime_writing', 'slack_off']

/**
 * 获取当前可用的自主行动列表
 * 过滤条件：解锁状态 + 冷却 + 月内次数 + 体力
 */
export function getAvailableActions(
  actions: VoluntaryAction[],
  state: GameState,
  usage: ActionUsageState,
): VoluntaryAction[] {
  return actions.filter(action => {
    // v2.0: Progressive unlock check
    if (!isActionUnlocked(action, state)) {
      return false
    }

    // work_on_project requires an active (not completed/failed) project
    if (action.id === 'work_on_project') {
      const proj = state.currentProject
      if (!proj || proj.completed || proj.failed) return false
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
 * Check if an action is unlocked (available to use).
 * Initial actions are always unlocked. Others need to be in unlockedActionIds.
 */
function isActionUnlocked(action: VoluntaryAction, state: GameState): boolean {
  // NG+ exclusive actions require 2nd playthrough or later
  if (action.requiresNewGamePlus && state.playthrough < 2) return false
  if (INITIAL_ACTION_IDS.includes(action.id)) return true
  if (!action.unlockCondition) return true
  return state.unlockedActionIds?.includes(action.id) ?? false
}

/**
 * 检查行动是否被锁定（用于UI显示）
 */
export function isActionLocked(
  action: VoluntaryAction,
  state: GameState,
): boolean {
  if (!isActionUnlocked(action, state)) return true
  return false
}

/**
 * v2.0: Check which actions should be newly unlocked.
 * Returns IDs of actions whose conditions are now met but aren't unlocked yet.
 */
export function checkActionUnlocks(
  actions: VoluntaryAction[],
  state: GameState,
): string[] {
  const newlyUnlocked: string[] = []
  const alreadyUnlocked = state.unlockedActionIds ?? []

  for (const action of actions) {
    if (INITIAL_ACTION_IDS.includes(action.id)) continue
    if (alreadyUnlocked.includes(action.id)) continue
    if (!action.unlockCondition) continue

    // Check if unlock condition is met
    if (checkCondition(action.unlockCondition, state)) {
      // Special check for networking
      if (action.id === 'networking' && state.player.hidden.network < 20) continue
      newlyUnlocked.push(action.id)
    }
  }

  return newlyUnlocked
}

/**
 * v2.0: Get unlock hint text for a locked action.
 */
export function getActionUnlockHint(action: VoluntaryAction): string {
  if (!action.unlockCondition) return '条件未知'
  const cond = action.unlockCondition
  const hints: string[] = []
  if (cond.minStat) {
    for (const [key, val] of Object.entries(cond.minStat)) {
      if (val && val > 0) {
        const labels: Record<string, string> = {
          health: '身体健康', political: '政治觉悟', impression: '领导印象',
          popularity: '群众基础', teamwork: '团结同事', ability: '业务能力',
          achievement: '政绩产出', risk: '风险指数',
        }
        hints.push(`${labels[key] ?? key} ≥ ${val}`)
      }
    }
  }
  if (cond.minHidden) {
    for (const [key, val] of Object.entries(cond.minHidden)) {
      if (val && typeof val === 'number' && val > 0) {
        const labels: Record<string, string> = {
          network: '人脉深度', burnout: '疲劳值', family: '家庭幸福',
          orgScore: '组织评价', mentality: '心态值',
        }
        hints.push(`${labels[key] ?? key} ≥ ${val}`)
      }
    }
  }
  if (cond.maxHidden) {
    for (const [key, val] of Object.entries(cond.maxHidden)) {
      if (val && typeof val === 'number') {
        const labels: Record<string, string> = { family: '家庭幸福' }
        hints.push(`${labels[key] ?? key} ≤ ${val}`)
      }
    }
  }
  if (cond.minRankLevel) hints.push(`职级 ≥ ${cond.minRankLevel}`)
  return hints.length > 0 ? hints.join('，') + ' 时解锁' : '满足特定条件后解锁'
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
