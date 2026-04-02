// ==========================================
// 时代系统 — 时代切换 / 政策风向 / 系数调整
// ==========================================

import type { GameState, EraType } from '../types/game'
import { ERAS, getEraByMonth, getRandomHotword } from '../data/eras'

/** 时代切换检测 */
export function checkEraTransition(state: GameState): {
  changed: boolean
  oldEra: EraType | null
  newEra: EraType
  description: string
} {
  const newEra = getEraByMonth(state.player.totalMonths)
  const oldEra = state.era

  if (newEra !== oldEra) {
    return {
      changed: true,
      oldEra,
      newEra,
      description: getEraTransitionText(oldEra, newEra),
    }
  }

  return {
    changed: false,
    oldEra: null,
    newEra: oldEra,
    description: '',
  }
}

/** 时代转换叙述 */
function getEraTransitionText(oldEra: EraType, newEra: EraType): string {
  const texts: Record<string, string> = {
    'development->transition':
      '经济高速增长的泡沫开始消退，上级下发了关于深化机构改革的通知。办公室里人心浮动，每个人都在揣测自己的去留。',
    'transition->anti_corruption':
      '中央巡视组进驻省市。八项规定全面落地，公务接待标准骤然收紧。以前"大家都这么做"的事情，现在开始秋后算账。',
    'anti_corruption->new_normal':
      '反腐风暴渐入常态化，制度的笼子越扎越密。晋升通道更加规范，但也更加拥挤。"守规矩"成为新的生存法则。',
    'new_normal->digital':
      '一夜之间，所有工作都要"留痕"。电子政务、数据中台、智慧城市……新的考核方式让老同志叫苦不迭，但这就是时代的方向。',
  }

  const key = `${oldEra}->${newEra}`
  return texts[key] ?? `时代变了。${ERAS[newEra].label}来临了。`
}

/** 政策热词更新 */
export function updatePolicyHotword(state: GameState): { changed: boolean; newHotword: string } {
  if (state.player.totalMonths % 12 !== 0) {
    return { changed: false, newHotword: state.policyHotword }
  }

  const newHotword = getRandomHotword(state.era)
  state.policyHotword = newHotword

  return { changed: true, newHotword }
}

/** 检查工作方向是否匹配当前政策热词 */
export function checkPolicyAlignment(actionKeywords: string[], state: GameState): boolean {
  const hotword = state.policyHotword.toLowerCase()
  return actionKeywords.some(kw => hotword.includes(kw) || kw.includes(hotword))
}

/** 获取政策匹配加成 */
export function getPolicyAlignmentBonus(): { achievementMultiplier: number; orgScoreBonus: number } {
  return {
    achievementMultiplier: 1.4,
    orgScoreBonus: 5,
  }
}

/** 获取当前时代对事件的影响 */
export function getEraEventModifiers(state: GameState): {
  riskSensitivity: number
  achievementBonus: number
  disciplineGrowth: number
  hiddenExposureRate: number
} {
  const era = ERAS[state.era]
  return {
    riskSensitivity: era.riskSensitivity,
    achievementBonus: era.achievementBonus,
    disciplineGrowth: era.disciplineGrowth,
    hiddenExposureRate: era.hiddenExposureRate,
  }
}

/** 时代特有的随机事件触发检查 */
export function checkEraSpecialEvent(state: GameState): string | null {
  const era = ERAS[state.era]

  // 每月约1.7%概率触发时代特有事件 (约5%/季度)
  if (Math.random() > 0.017) return null

  const availableEvents = era.specialEvents.filter(
    eventId => !(state.completedEventMap[eventId] ?? 0)
  )

  if (availableEvents.length === 0) return null

  return availableEvents[Math.floor(Math.random() * availableEvents.length)]
}

/** 命运转折点检查 */
export function checkFateTurningPoint(state: GameState): {
  isTurningPoint: boolean
  type: string
  description: string
} | null {
  const m = state.player.totalMonths

  const turningPoints: Array<{ month: number; type: string; description: string }> = [
    { month: 24, type: 'first_alignment', description: '一场人事变动让你第一次面临站队选择' },
    { month: 60, type: 'first_promotion', description: '第一次提拔机会到来，竞争激烈' },
    { month: 120, type: 'great_reshuffle', description: '领导换届叠加时代转换，权力格局大洗牌' },
    { month: 180, type: 'reckoning', description: '反腐清算期，过去的灰色选择到了算总账的时候' },
    { month: 240, type: 'last_window', description: '最后的晋升窗口，错过就是一辈子' },
  ]

  // Use a 3-month window to avoid missing turning points if a month is skipped
  const point = turningPoints.find(p => m >= p.month && m < p.month + 3 &&
    !state.completedEventMap[`turning_${p.type}`])
  if (!point) return null
  // Mark as triggered to avoid repeat
  state.completedEventMap[`turning_${point.type}`] = 1

  return {
    isTurningPoint: true,
    type: point.type,
    description: point.description,
  }
}

/** 获取时代描述信息 */
export function getEraDisplayInfo(era: EraType): {
  label: string
  description: string
  icon: string
  color: string
} {
  const iconMap: Record<EraType, string> = {
    development: '📈',
    transition: '🔄',
    anti_corruption: '⚖',
    new_normal: '📋',
    digital: '💻',
  }

  const colorMap: Record<EraType, string> = {
    development: '#2E7D32',
    transition: '#E65100',
    anti_corruption: '#C0392B',
    new_normal: '#1565C0',
    digital: '#6A1B9A',
  }

  const eraDef = ERAS[era]
  return {
    label: eraDef.label,
    description: eraDef.description,
    icon: iconMap[era],
    color: colorMap[era],
  }
}
