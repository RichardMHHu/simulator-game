// ==========================================
// 游戏引擎 — 月度结算 / 数值公式 / 连锁反应
// ==========================================

import type { StatKey, HiddenStats, StatChange } from '../types/game'
import { clampStat, SPECIALTY_CONFIG, DIFFICULTY_CONFIG } from '../types/game'
import { ERAS } from '../data/eras'
import { LEADER_TEMPLATES } from '../data/leaders'
import type { GameState } from '../types/game'
import { ORIGIN_MODIFIERS, SPECIALTY_MODIFIERS } from '../data/originSpecialtyModifiers'
import { getRankById } from '../data/ranks'

/** 效率系数：基于心态值 */
export function getMentalityEfficiency(mentality: number): number {
  if (mentality > 80) return 1.3  // 冲劲模式
  if (mentality < 20) return 0.5  // 躺平模式
  return 0.8 + mentality * 0.006
}

/** 月度基础衰减 (原季度衰减/3) */
export function applyMonthlyDecay(state: GameState): StatChange[] {
  const changes: StatChange[] = []
  const stats = state.player.stats
  const hidden = state.player.hidden

  // Difficulty modifier affects decay rates
  const difficultyMod = DIFFICULTY_CONFIG[state.difficulty ?? 'normal']

  // 健康衰减：随疲劳加重 (每月较小)
  const healthDecay = -Math.max(1, Math.floor(hidden.burnout / 60))
  changes.push({ stat: 'health', delta: healthDecay, reason: '月度身体消耗' })

  // 领导印象自然衰减
  if (Math.random() < 0.67) { // 约2/3月衰减1，相当于每季度-2
    changes.push({ stat: 'impression', delta: -1, reason: '不刷存在感就被遗忘' })
  }

  // 群众基础自然衰减
  if (Math.random() < 0.33) { // 约1/3月衰减1，相当于每季度-1
    changes.push({ stat: 'popularity', delta: -1, reason: '群众记忆短暂' })
  }

  // 政绩有保质期
  if (stats.achievement > 0) {
    changes.push({ stat: 'achievement', delta: -1, reason: '政绩有保质期' })
  }

  // 防无脑刷领导印象：领导印象>80时群众自动衰减
  if (stats.impression > 80 && Math.random() < 0.67) {
    changes.push({ stat: 'popularity', delta: -1, reason: '领导面前太积极，群众有意见' })
  }

  // 团结同事自然衰减：同事关系需要维护
  if (Math.random() < 0.33) {
    changes.push({ stat: 'teamwork', delta: -1, reason: '同事关系需要持续维护' })
  }

  // 出身 decayOverrides：完全替换某属性的衰减量
  // 特长 decayReduction：减少某属性的衰减幅度（仅对负向衰减生效）
  const originMod = ORIGIN_MODIFIERS[state.player.origin]
  const specMod = SPECIALTY_MODIFIERS[state.player.specialty]
  for (const change of changes) {
    if (change.delta >= 0) continue
    const override = originMod.decayOverrides[change.stat]
    if (override !== undefined) {
      change.delta = override
      continue
    }
    const reduction = specMod.decayReduction[change.stat] ?? 0
    if (reduction > 0) {
      change.delta = Math.min(0, change.delta + reduction)
    }
    // Apply difficulty decay multiplier to all negative changes
    if (change.delta < 0) {
      change.delta = Math.round(change.delta * difficultyMod.decayRate)
      // Ensure at least -1 for non-zero decays (avoid zeroing out small decays on easy mode)
      if (change.delta === 0 && difficultyMod.decayRate > 0) change.delta = -1
    }
  }

  return changes
}

/** 家庭→健康联动 */
export function applyFamilyEffects(state: GameState): { statChanges: StatChange[]; hiddenChanges: Array<{ key: keyof HiddenStats; delta: number; reason: string }>; triggerCrisis: boolean } {
  const family = state.player.hidden.family
  const statChanges: StatChange[] = []
  const hiddenChanges: Array<{ key: keyof HiddenStats; delta: number; reason: string }> = []
  let triggerCrisis = false

  if (family > 60) {
    if (Math.random() < 0.33) { // 约1/3月触发，相当于每季度+2
      statChanges.push({ stat: 'health', delta: 2, reason: '家庭和睦，身心恢复' })
    }
  } else if (family < 30) {
    statChanges.push({ stat: 'health', delta: -1, reason: '家庭矛盾影响健康' })
    if (Math.random() < 0.05) { // 约5%/月，相当于15%/季度
      triggerCrisis = true
    }
  }

  return { statChanges, hiddenChanges, triggerCrisis }
}

/** 疲劳系统 */
export function applyBurnoutEffects(state: GameState): { hiddenChanges: Array<{ key: keyof HiddenStats; delta: number; reason: string }>; triggerCollapse: boolean } {
  const burnout = state.player.hidden.burnout
  const mentality = state.player.hidden.mentality
  const hiddenChanges: Array<{ key: keyof HiddenStats; delta: number; reason: string }> = []

  // 疲劳自然恢复3点/月 (约10/季度)
  hiddenChanges.push({ key: 'burnout', delta: -3, reason: '月度自然休息恢复' })

  // 心态影响疲劳
  if (mentality > 80) {
    hiddenChanges.push({ key: 'burnout', delta: 2, reason: '冲劲模式消耗精力' })
  } else if (mentality < 20) {
    hiddenChanges.push({ key: 'burnout', delta: -2, reason: '躺平模式减少疲劳' })
  }

  // 领导类型影响
  const leaderTemplate = LEADER_TEMPLATES[state.leader.type]
  if (leaderTemplate && leaderTemplate.staminaCost > 0) {
    hiddenChanges.push({ key: 'burnout', delta: leaderTemplate.staminaCost * 2, reason: `${leaderTemplate.label}领导要求高` })
  }

  // 过劳崩溃判定
  let triggerCollapse = false
  if (burnout > 80 && Math.random() < 0.1) { // 约10%/月，相当于30%/季度
    triggerCollapse = true
  }

  return { hiddenChanges, triggerCollapse }
}

/** 连锁反应检测 */
export interface ChainReaction {
  type: 'health_critical' | 'risk_high' | 'marginalized' | 'overshadow' | 'tall_poppy' | 'darkest_hour'
  description: string
}

export function detectChainReactions(state: GameState): ChainReaction[] {
  const reactions: ChainReaction[] = []
  const stats = state.player.stats
  const hidden = state.player.hidden

  if (stats.health < 20) {
    reactions.push({ type: 'health_critical', description: '身体亮红灯，一切力不从心' })
  }

  // 风险>60: 每月约3.3%触发组织谈话 (约10%/季度)
  if (stats.risk > 60 && Math.random() < 0.033) {
    reactions.push({ type: 'risk_high', description: '纪委约谈，请你说明情况' })
  }

  if (stats.impression < 20) {
    reactions.push({ type: 'marginalized', description: '被边缘化了，好事轮不到你' })
  }

  if (stats.popularity > 80 && stats.impression < 40) {
    reactions.push({ type: 'overshadow', description: '群众基础好但领导不满，功高震主' })
  }

  const allAbove70 = (['health', 'political', 'impression', 'popularity', 'ability'] as StatKey[])
    .every(k => stats[k] > 70)
  if (allAbove70 && stats.risk < 30) {
    reactions.push({ type: 'tall_poppy', description: '木秀于林，风必摧之' })
  }

  if (hidden.burnout > 60 && hidden.family < 30) {
    reactions.push({ type: 'darkest_hour', description: '身心俱疲，家庭破碎' })
  }

  return reactions
}

/** 应用领导类型系数到政绩变化 */
export function applyLeaderMultiplier(state: GameState, achievementDelta: number): number {
  const template = LEADER_TEMPLATES[state.leader.type]
  return Math.round(achievementDelta * template.achievementMultiplier)
}

/** 应用时代系数到风险变化 */
export function applyEraRiskMultiplier(state: GameState, riskDelta: number): number {
  const era = ERAS[state.era]
  return Math.round(riskDelta * era.riskSensitivity)
}

/** 应用效率系数到正面数值变化 */
export function applyEfficiency(state: GameState, delta: number): number {
  const eff = getMentalityEfficiency(state.player.hidden.mentality)
  const healthPenalty = state.player.stats.health < 20 ? 0.5 : 1.0
  if (delta > 0) {
    return Math.round(delta * eff * healthPenalty)
  }
  return delta
}

/** 运气缓存（否极泰来） */
/** 获取运气修正的成功率 */
export function getLuckModifiedRate(baseRate: number, luck: number): number {
  return clampStat(baseRate + luck / 100, 0, 0.95)
}

/** 纪委关注度增长 */
export function applyDisciplineGrowth(state: GameState): number {
  const era = ERAS[state.era]
  const risk = state.player.stats.risk
  let growth = 0

  if (risk > 40) {
    growth += Math.round(Math.floor((risk - 40) / 20) * era.disciplineGrowth)
  }

  return growth
}

/** 工资与资产结算（每月） */
export function settleMonthlyIncome(state: GameState): number {
  const monthlySalary = state.player.salary / 12
  state.player.totalAssets += monthlySalary
  return monthlySalary
}

/** 难度系数计算 */
export function getDifficultyMultiplier(state: GameState): number {
  const rankLevel = getRankById(state.player.rankId).level
  const rankCoefficients: Record<number, number> = { 1: 0.7, 2: 1.0, 3: 1.3, 4: 1.6, 5: 2.0, 6: 2.5 }
  const rankCoef = rankCoefficients[rankLevel] ?? 1.0

  const eraCoefficients: Record<string, number> = {
    development: 0.8, transition: 1.2, anti_corruption: 1.5, new_normal: 1.1, digital: 1.3
  }
  const eraCoef = eraCoefficients[state.era] ?? 1.0

  return rankCoef * eraCoef
}

/** 完整的月度结算流程 */
export interface MonthlySettlement {
  statChanges: StatChange[]
  hiddenChanges: Array<{ key: keyof HiddenStats; delta: number; reason: string }>
  chainReactions: ChainReaction[]
  income: number
  triggerBurnoutCollapse: boolean
  triggerFamilyCrisis: boolean
}

export function processMonthlySettlement(state: GameState): MonthlySettlement {
  const statChanges: StatChange[] = []
  const hiddenChanges: Array<{ key: keyof HiddenStats; delta: number; reason: string }> = []

  // 1. 基础衰减
  statChanges.push(...applyMonthlyDecay(state))

  // 1b. 特长月度被动加成
  const specPassive = SPECIALTY_MODIFIERS[state.player.specialty].monthlyPassiveBonus
  for (const [statKey, bonus] of Object.entries(specPassive)) {
    if (!bonus || bonus === 0) continue
    const label = SPECIALTY_CONFIG[state.player.specialty].label
    statChanges.push({ stat: statKey as StatKey, delta: bonus, reason: `${label}特长被动增益` })
  }

  // 2. 家庭效果
  const familyResult = applyFamilyEffects(state)
  statChanges.push(...familyResult.statChanges)
  hiddenChanges.push(...familyResult.hiddenChanges)

  // 3. 疲劳效果
  const burnoutResult = applyBurnoutEffects(state)
  hiddenChanges.push(...burnoutResult.hiddenChanges)

  // 4. 纪委关注
  const disciplineGrowth = applyDisciplineGrowth(state)
  if (disciplineGrowth > 0) {
    hiddenChanges.push({ key: 'discipline', delta: disciplineGrowth, reason: '风险积累引起纪委注意' })
  }

  // 5. 收入
  const income = settleMonthlyIncome(state)

  // 6. 应用数值变化
  for (const change of statChanges) {
    const old = state.player.stats[change.stat]
    const isRisk = change.stat === 'risk'
    const min = isRisk ? 5 : 0
    state.player.stats[change.stat] = clampStat(old + change.delta, min, 100)
    change.delta = state.player.stats[change.stat] - old
  }

  for (const change of hiddenChanges) {
    const current = state.player.hidden[change.key]
    if (typeof current === 'number') {
      const min = change.key === 'faction' ? -100 : (change.key === 'luck' ? -30 : 0)
      const max = change.key === 'faction' ? 100 : (change.key === 'luck' ? 30 : 100)
      ;(state.player.hidden[change.key] as number) = clampStat(current + change.delta, min, max)
    }
  }

  // 7. 连锁反应检测
  const chainReactions = detectChainReactions(state)

  return {
    statChanges: statChanges.filter(c => c.delta !== 0),
    hiddenChanges,
    chainReactions,
    income,
    triggerBurnoutCollapse: burnoutResult.triggerCollapse,
    triggerFamilyCrisis: familyResult.triggerCrisis,
  }
}
