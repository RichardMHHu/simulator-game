// ==========================================
// 出身 & 特长 修正值数据中枢
// ==========================================

import type { CharacterOrigin, Specialty, StatKey } from '../types/game'

// === Origin 修正值 ===
export interface OriginModifiers {
  promotionScoreBonus: number
  promotionSpeedModifier: number
  decayOverrides: Partial<Record<StatKey, number>>
  reviewDimensionBonus: Record<string, number>
  npcRelationModifier: number
  leaderChangeImpressionRetention: number
  eventCategoryWeightMod: Partial<Record<string, number>>
  actionEffectivenessMap: Record<string, number>
  // 领导类型交叉加成 { leaderType: impressionBonus }
  leaderTypeAffinity: Record<string, number>
}

export const ORIGIN_MODIFIERS: Record<CharacterOrigin, OriginModifiers> = {
  exam: {
    promotionScoreBonus: 0,
    promotionSpeedModifier: 1.0,
    decayOverrides: {},
    reviewDimensionBonus: {},
    npcRelationModifier: 0,
    leaderChangeImpressionRetention: 0.6,
    eventCategoryWeightMod: {},
    actionEffectivenessMap: {},
    leaderTypeAffinity: {},
  },
  selection: {
    promotionScoreBonus: 5,
    promotionSpeedModifier: 0.8,
    decayOverrides: {},
    reviewDimensionBonus: { '能': 3 },
    npcRelationModifier: -2,
    leaderChangeImpressionRetention: 0.75,
    eventCategoryWeightMod: { fate: 1.3 },
    actionEffectivenessMap: { study_training: 1.3 },
    leaderTypeAffinity: { academic: 8 },
  },
  military: {
    promotionScoreBonus: -3,
    promotionSpeedModifier: 1.0,
    decayOverrides: { health: 0 },
    reviewDimensionBonus: { '勤': 5, '能': -3 },
    npcRelationModifier: 0,
    leaderChangeImpressionRetention: 0.5,
    eventCategoryWeightMod: {},
    actionEffectivenessMap: {},
    leaderTypeAffinity: { pragmatic: 5, relationship: -5 },
  },
  connection: {
    promotionScoreBonus: 3,
    promotionSpeedModifier: 0.9,
    decayOverrides: { impression: 0 },
    reviewDimensionBonus: { '廉': -5, '德': -3 },
    npcRelationModifier: -3,
    leaderChangeImpressionRetention: 0.8,
    eventCategoryWeightMod: { fate: 1.5 },
    actionEffectivenessMap: { networking: 1.5 },
    leaderTypeAffinity: { relationship: 10, pragmatic: -3 },
  },
  // transfer: 借调干部 — 协调两边关系，人脉广
  transfer: {
    promotionScoreBonus: 2,
    promotionSpeedModifier: 1.0,
    decayOverrides: {},
    reviewDimensionBonus: { '能': 5 },
    npcRelationModifier: 3,
    leaderChangeImpressionRetention: 0.7,
    eventCategoryWeightMod: { daily: 1.2 },
    actionEffectivenessMap: { networking: 1.3 },
    leaderTypeAffinity: { pragmatic: 3, relationship: 5 },
  },
  // grassroots: 基层出身 — 群众工作强，晋升慢
  grassroots: {
    promotionScoreBonus: -2,
    promotionSpeedModifier: 0.85,
    decayOverrides: {},
    reviewDimensionBonus: { '勤': 8, '廉': 5 },
    npcRelationModifier: 5,
    leaderChangeImpressionRetention: 0.5,
    eventCategoryWeightMod: {},
    actionEffectivenessMap: { community_work: 1.5 },
    leaderTypeAffinity: { pragmatic: 5, relationship: -2 },
  },
}

// === Specialty 修正值 ===
export interface SpecialtyModifiers {
  actionEffectivenessMap: Record<string, number>
  rollBonusForStat: Partial<Record<StatKey, number>>
  reviewDimensionBonus: Record<string, number>
  monthlyPassiveBonus: Partial<Record<StatKey, number>>
  decayReduction: Partial<Record<StatKey, number>>
  npcInteractionBonus: number
  promotionScoreBonus: number
}

export const SPECIALTY_MODIFIERS: Record<Specialty, SpecialtyModifiers> = {
  writing: {
    actionEffectivenessMap: { overtime_writing: 1.5, report_to_leader: 1.2 },
    rollBonusForStat: { ability: 0.08 },
    reviewDimensionBonus: { '能': 5 },
    monthlyPassiveBonus: {},
    decayReduction: {},
    npcInteractionBonus: 0,
    promotionScoreBonus: 0,
  },
  execution: {
    actionEffectivenessMap: { visit_constituents: 1.3 },
    rollBonusForStat: {},
    reviewDimensionBonus: { '绩': 5 },
    monthlyPassiveBonus: { achievement: 1 },
    decayReduction: { achievement: 1 },
    npcInteractionBonus: 0,
    promotionScoreBonus: 2,
  },
  social: {
    actionEffectivenessMap: { networking: 1.3, visit_constituents: 1.2 },
    rollBonusForStat: { popularity: 0.1 },
    reviewDimensionBonus: { '德': 3 },
    monthlyPassiveBonus: {},
    decayReduction: { popularity: 1, teamwork: 1 },
    npcInteractionBonus: 3,
    promotionScoreBonus: 0,
  },
  technical: {
    actionEffectivenessMap: { study_training: 1.5 },
    rollBonusForStat: { ability: 0.12 },
    reviewDimensionBonus: { '能': 8 },
    monthlyPassiveBonus: { ability: 1 },
    decayReduction: {},
    npcInteractionBonus: -1,
    promotionScoreBonus: -2,
  },
  flattery: {
    actionEffectivenessMap: { report_to_leader: 1.5, slack_off: 1.3 },
    rollBonusForStat: {},
    reviewDimensionBonus: { '德': -3 },
    monthlyPassiveBonus: { impression: 1 },
    decayReduction: { impression: 2 },
    npcInteractionBonus: -2,
    promotionScoreBonus: 3,
  },
  // coordination: 统筹协调 — 团队合作强，协调有效
  coordination: {
    actionEffectivenessMap: { report_to_leader: 1.2 },
    rollBonusForStat: { teamwork: 5 },
    reviewDimensionBonus: { '勤': 5, '能': 3 },
    monthlyPassiveBonus: { teamwork: 1 },
    decayReduction: { teamwork: 2 },
    npcInteractionBonus: 3,
    promotionScoreBonus: 2,
  },
  // research: 调研分析 — 业务能力强，政治觉悟加成
  research: {
    actionEffectivenessMap: { overtime_writing: 1.2 },
    rollBonusForStat: { ability: 8 },
    reviewDimensionBonus: { '能': 8, '勤': 3 },
    monthlyPassiveBonus: { ability: 1 },
    decayReduction: {},
    npcInteractionBonus: -1,
    promotionScoreBonus: 2,
  },
}

/** 获取行动效果倍率（origin × specialty 叠加） */
export function getActionEffectiveness(origin: CharacterOrigin, specialty: Specialty, actionId: string): number {
  const originMod = ORIGIN_MODIFIERS[origin].actionEffectivenessMap[actionId] ?? 1.0
  const specMod = SPECIALTY_MODIFIERS[specialty].actionEffectivenessMap[actionId] ?? 1.0
  return Math.min(2.0, originMod * specMod)
}
