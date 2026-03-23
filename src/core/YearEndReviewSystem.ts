// ==========================================
// 年度考核系统 — 五维评分 + 竞争配额制
// ==========================================

import type { GameState, AnnualRating, NPCState } from '../types/game'
import { clampStat } from '../types/game'
import { ORIGIN_MODIFIERS, SPECIALTY_MODIFIERS } from '../data/originSpecialtyModifiers'

export interface ReviewDimension {
  key: string
  label: string
  score: number       // 0-100
  breakdown: Array<{ factor: string; value: number; weight: number; contribution: number }>
  peerAverage: number
}

export interface YearEndReviewResult {
  dimensions: ReviewDimension[]
  totalScore: number
  peerRanking: number
  peerCount: number
  rating: AnnualRating
  highlights: string[]
  warnings: string[]
  bonus: number
  ratingExplanation: string
}

function calculateNPCReviewScore(npc: NPCState): number {
  const base = 50 + npc.currentRankLevel * 5
  return Math.round(base + (Math.random() * 20 - 10))
}

function calcVirtue(state: GameState): ReviewDimension {
  const { stats, hidden } = state.player
  const politicalContrib = stats.political * 0.35
  const riskContrib = (100 - stats.risk) * 0.25
  const teamworkContrib = stats.teamwork * 0.15
  const disciplineContrib = (100 - hidden.discipline) * 0.15
  const stainsContrib = Math.max(0, 100 - hidden.stains * 20) * 0.1
  const score = Math.min(100, Math.max(0, Math.round(politicalContrib + riskContrib + teamworkContrib + disciplineContrib + stainsContrib)))
  return {
    key: '德', label: '德（政治品德）', score, peerAverage: 0,
    breakdown: [
      { factor: '政治觉悟', value: stats.political, weight: 0.35, contribution: politicalContrib },
      { factor: '廉洁自律', value: 100 - stats.risk, weight: 0.25, contribution: riskContrib },
      { factor: '团结同事', value: stats.teamwork, weight: 0.15, contribution: teamworkContrib },
      { factor: '纪律遵守', value: 100 - hidden.discipline, weight: 0.15, contribution: disciplineContrib },
      { factor: '历史清白', value: Math.max(0, 100 - hidden.stains * 20), weight: 0.1, contribution: stainsContrib },
    ],
  }
}

function calcCompetence(state: GameState): ReviewDimension {
  const { stats, hidden } = state.player
  const hasSkillTag = hidden.tags.some(t => t === '笔杆子' || t === '实干家' || t === '技术流')
  const tagScore = hasSkillTag ? 80 : 40
  const abilityContrib = stats.ability * 0.45
  const achievementContrib = stats.achievement * 0.3
  const tagContrib = tagScore * 0.15
  const teamworkContrib = stats.teamwork * 0.1
  const score = Math.min(100, Math.max(0, Math.round(abilityContrib + achievementContrib + tagContrib + teamworkContrib)))
  return {
    key: '能', label: '能（工作能力）', score, peerAverage: 0,
    breakdown: [
      { factor: '业务能力', value: stats.ability, weight: 0.45, contribution: abilityContrib },
      { factor: '政绩产出', value: stats.achievement, weight: 0.3, contribution: achievementContrib },
      { factor: '专业特长', value: tagScore, weight: 0.15, contribution: tagContrib },
      { factor: '协作能力', value: stats.teamwork, weight: 0.1, contribution: teamworkContrib },
    ],
  }
}

function calcDiligence(state: GameState): ReviewDimension {
  const { stats, hidden } = state.player
  const yearEntries = state.eventLog.filter(e => e.year === state.time.year).length
  const activityScore = Math.min(100, yearEntries * 8)
  const burnoutContrib = (100 - hidden.burnout) * 0.3
  const activityContrib = activityScore * 0.3
  const healthContrib = stats.health * 0.2
  const mentalityContrib = hidden.mentality * 0.2
  const score = Math.min(100, Math.max(0, Math.round(burnoutContrib + activityContrib + healthContrib + mentalityContrib)))
  return {
    key: '勤', label: '勤（勤勉尽职）', score, peerAverage: 0,
    breakdown: [
      { factor: '工作状态', value: 100 - hidden.burnout, weight: 0.3, contribution: burnoutContrib },
      { factor: '年度参与度', value: activityScore, weight: 0.3, contribution: activityContrib },
      { factor: '身体健康', value: stats.health, weight: 0.2, contribution: healthContrib },
      { factor: '心态积极', value: hidden.mentality, weight: 0.2, contribution: mentalityContrib },
    ],
  }
}

function calcPerformance(state: GameState): ReviewDimension {
  const { stats } = state.player
  const honorScore = Math.min(100, state.player.honors.length * 25)
  const achievementContrib = stats.achievement * 0.5
  const impressionContrib = stats.impression * 0.25
  const honorContrib = honorScore * 0.25
  const score = Math.min(100, Math.max(0, Math.round(achievementContrib + impressionContrib + honorContrib)))
  return {
    key: '绩', label: '绩（工作实绩）', score, peerAverage: 0,
    breakdown: [
      { factor: '政绩产出', value: stats.achievement, weight: 0.5, contribution: achievementContrib },
      { factor: '领导印象', value: stats.impression, weight: 0.25, contribution: impressionContrib },
      { factor: '荣誉奖励', value: honorScore, weight: 0.25, contribution: honorContrib },
    ],
  }
}

function calcIntegrity(state: GameState): ReviewDimension {
  const { stats, hidden } = state.player
  const networkScore = hidden.network > 70 ? 60 : 80
  const riskContrib = (100 - stats.risk) * 0.4
  const disciplineContrib = (100 - hidden.discipline) * 0.3
  const stainsContrib = Math.max(0, 100 - hidden.stains * 25) * 0.2
  const networkContrib = networkScore * 0.1
  const score = Math.min(100, Math.max(0, Math.round(riskContrib + disciplineContrib + stainsContrib + networkContrib)))
  return {
    key: '廉', label: '廉（廉洁奉公）', score, peerAverage: 0,
    breakdown: [
      { factor: '风险管控', value: 100 - stats.risk, weight: 0.4, contribution: riskContrib },
      { factor: '纪律记录', value: 100 - hidden.discipline, weight: 0.3, contribution: disciplineContrib },
      { factor: '历史清白', value: Math.max(0, 100 - hidden.stains * 25), weight: 0.2, contribution: stainsContrib },
      { factor: '关系清正', value: networkScore, weight: 0.1, contribution: networkContrib },
    ],
  }
}

function generateHighlights(state: GameState): string[] {
  const yearEntries = state.eventLog.filter(e => e.year === state.time.year)
  const highlights: string[] = []
  const positiveEntries = yearEntries.filter(e => e.changes.some(c => c.delta > 5 && c.stat !== 'risk'))
  for (const entry of positiveEntries.slice(0, 3)) highlights.push(entry.title)
  if (highlights.length < 3) {
    for (const entry of yearEntries.slice(0, 5 - highlights.length)) {
      if (!highlights.includes(entry.title)) highlights.push(entry.title)
    }
  }
  if (highlights.length === 0) highlights.push('按时完成日常工作任务')
  return highlights.slice(0, 5)
}

function generateWarnings(state: GameState): string[] {
  const warnings: string[] = []
  const { stats, hidden } = state.player
  if (stats.health < 30) warnings.push('身体健康状况堪忧，需注意休息')
  if (stats.political < 30) warnings.push('政治觉悟有待提升，加强理论学习')
  if (stats.impression < 30) warnings.push('领导印象分低，注意改善汇报关系')
  if (stats.risk > 70) warnings.push('风险指数过高，需谨慎处事')
  if (hidden.discipline > 60) warnings.push('纪委关注度较高，务必严格自律')
  if (hidden.burnout > 80) warnings.push('严重疲劳，建议适度休整')
  if (hidden.stains > 2) warnings.push('历史污点记录存在，影响仕途发展')
  if (hidden.family < 20) warnings.push('家庭关系紧张，注意工作生活平衡')
  if (stats.teamwork < 30) warnings.push('同事关系紧张，需加强团结协作')
  return warnings
}

const RATING_MULTIPLIERS: Record<AnnualRating, number> = {
  '优秀': 2.0, '称职': 1.0, '基本称职': 0.5, '不称职': 0,
}

export function calculateYearEndReview(state: GameState): YearEndReviewResult {
  const virtue = calcVirtue(state)
  const competence = calcCompetence(state)
  const diligence = calcDiligence(state)
  const performance = calcPerformance(state)
  const integrity = calcIntegrity(state)

  // 出身 & 特长维度加成
  const originMod = ORIGIN_MODIFIERS[state.player.origin]
  const specMod = SPECIALTY_MODIFIERS[state.player.specialty]
  for (const dim of [virtue, competence, diligence, performance, integrity]) {
    const originBonus = originMod.reviewDimensionBonus[dim.key] ?? 0
    const specBonus = specMod.reviewDimensionBonus[dim.key] ?? 0
    dim.score = clampStat(dim.score + originBonus + specBonus)
  }

  const totalScore = Math.round(
    virtue.score * 0.15 + competence.score * 0.20 +
    diligence.score * 0.15 + performance.score * 0.30 + integrity.score * 0.20,
  )

  const activeNPCs = state.npcs.filter(n => n.isActive)
  const npcScores = activeNPCs.map(npc => calculateNPCReviewScore(npc))

  const peerAvg = npcScores.length > 0
    ? Math.round(npcScores.reduce((a, b) => a + b, 0) / npcScores.length)
    : 60

  for (const dim of [virtue, competence, diligence, performance, integrity]) {
    dim.peerAverage = peerAvg
  }

  const allScoresWithMeta = [
    { score: totalScore, isPlayer: true },
    ...npcScores.map(s => ({ score: s, isPlayer: false }))
  ].sort((a, b) => b.score - a.score)
  const total = allScoresWithMeta.length
  const playerRanking = allScoresWithMeta.findIndex(s => s.isPlayer) + 1
  const quotaThreshold = Math.ceil(total * 0.2)

  let rating: AnnualRating
  let explanation: string
  if (playerRanking <= quotaThreshold && totalScore >= 70) {
    rating = '优秀'
    explanation = `综合评分${totalScore}分，位列同级第${playerRanking}名（前20%），达到优秀评定标准`
  } else if (totalScore >= 50) {
    rating = '称职'
    explanation = playerRanking <= quotaThreshold
      ? `综合评分${totalScore}分，虽排名靠前但评分未达优秀线（70分），评定为称职`
      : `综合评分${totalScore}分，位列同级第${playerRanking}名，评定为称职`
  } else if (totalScore >= 30) {
    rating = '基本称职'
    explanation = `综合评分${totalScore}分，位列同级第${playerRanking}名，评定为基本称职`
  } else {
    rating = '不称职'
    explanation = `综合评分${totalScore}分，未达到基本履职要求，评定为不称职`
  }

  const bonus = Math.round(state.player.salary * RATING_MULTIPLIERS[rating] * 0.3 * 100) / 100

  return {
    dimensions: [virtue, competence, diligence, performance, integrity],
    totalScore,
    peerRanking: playerRanking,
    peerCount: total,
    rating,
    highlights: generateHighlights(state),
    warnings: generateWarnings(state),
    bonus,
    ratingExplanation: explanation,
  }
}
