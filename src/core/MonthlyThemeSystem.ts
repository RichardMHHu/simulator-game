// ==========================================
// v2.0: Monthly Theme System
// Gives each month a unique flavor to break repetitive cycles
// ==========================================

import type { MonthlyTheme, Month } from '../types/game'
import type { EventCategory } from '../types/events'

const MONTHLY_THEMES: Record<number, MonthlyTheme> = {
  1: {
    month: 1,
    name: '新年计划',
    description: '新年伊始，万象更新。领导要求每个人制定年度工作计划。',
    eventWeightModifiers: { life_choice: 1.5 },
    statModifiers: { achievement: 2 },
  },
  3: {
    month: 3,
    name: '两会季',
    description: '两会期间，政治学习密集，舆论敏感度提升。',
    eventWeightModifiers: { daily: 0.8, emotional: 0.5 },
    statModifiers: { political: 3 },
  },
  4: {
    month: 4,
    name: '人事调动季',
    description: '春季人事调整窗口期，单位内暗流涌动。',
    eventWeightModifiers: { fate: 1.8, life_choice: 1.3 },
  },
  6: {
    month: 6,
    name: '半年总结',
    description: '上半年工作收官，需要提交半年总结报告。',
    eventWeightModifiers: { daily: 1.2 },
    statModifiers: { achievement: 1 },
  },
  7: {
    month: 7,
    name: '暑期培训',
    description: '单位组织夏季培训，是提升能力的好时机。',
    statModifiers: { ability: 3 },
    specialActions: ['study_training'],
  },
  8: {
    month: 8,
    name: '暑期培训',
    description: '培训进入尾声，学习成果正在转化为实际能力。',
    statModifiers: { ability: 2 },
    specialActions: ['study_training'],
  },
  9: {
    month: 9,
    name: '巡视审计月',
    description: '上级巡视组进驻，全单位如临大敌。风险敏感度翻倍。',
    eventWeightModifiers: { fate: 2.0, daily: 0.7 },
    statModifiers: { risk: 2 },
  },
  10: {
    month: 10,
    name: '年终冲刺',
    description: '距离年终考核还有两个月，是冲刺政绩的最后窗口。',
    eventWeightModifiers: { daily: 1.3 },
    statModifiers: { achievement: 3 },
  },
}

/**
 * Get the monthly theme for a given month.
 * Returns null for months without special themes (2, 5, 11, 12).
 * Month 12 is handled by the existing YearEndReview system.
 */
export function getMonthlyTheme(month: Month): MonthlyTheme | null {
  return MONTHLY_THEMES[month] ?? null
}

/**
 * Apply monthly theme weight modifiers to event selection.
 * Returns the adjusted weight for a given event category.
 */
export function applyMonthlyThemeToEventWeights(
  theme: MonthlyTheme | null,
  baseWeight: number,
  category: EventCategory,
): number {
  if (!theme || !theme.eventWeightModifiers) return baseWeight
  const modifier = theme.eventWeightModifiers[category]
  if (modifier === undefined) return baseWeight
  return Math.round(baseWeight * modifier * 10) / 10
}

/**
 * Get all available monthly themes (for UI display).
 */
export function getAllMonthlyThemes(): MonthlyTheme[] {
  return Object.values(MONTHLY_THEMES)
}
