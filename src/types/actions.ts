// ==========================================
// 自主行动系统 — 类型定义
// ==========================================

import type { ChoiceEffect, Condition, OutcomeRoll } from './events'
import type { StatKey } from './game'

/** 行动类别 */
export type ActionCategory = 'career' | 'social' | 'personal'

/** 自主行动定义 */
export interface VoluntaryAction {
  id: string
  name: string              // "向上汇报"
  icon?: string             // emoji图标
  category: ActionCategory
  description: string       // 30字描述
  staminaCost: number       // 消耗行动点（通常1）
  unlockCondition?: Condition
  requiresNewGamePlus?: boolean // Only available from 2nd playthrough onwards
  cooldownMonths?: number   // 使用后冷却月数
  maxPerMonth?: number      // 每月最多用几次（默认1）
  // 效果 — 二选一: 固定效果 or 随机判定
  fixedEffects?: ChoiceEffect
  roll?: OutcomeRoll
  primaryStat?: StatKey     // 关联属性（用于UI提示）
}

/** 行动使用状态（运行时追踪） */
export interface ActionUsageState {
  /** actionId -> 上次使用时的totalMonths */
  lastUsedMonth: Record<string, number>
  /** actionId -> 本月已使用次数 */
  usedThisMonth: Record<string, number>
}
