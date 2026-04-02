// ==========================================
// 晋升系统 — 评分公式 / 竞争PK / 标签修正
// ==========================================

import type { GameState, StatKey } from '../types/game'
import { DIFFICULTY_CONFIG } from '../types/game'
import { ORIGIN_MODIFIERS, SPECIALTY_MODIFIERS } from '../data/originSpecialtyModifiers'
import { getRankById, getNextRank } from '../data/ranks'
import { getTagPromotionBonus } from '../data/tags'
import { ERAS } from '../data/eras'
import { calculateNPCCompetitionScore, getCompetitors } from './NPCSystem'

/** 晋升资格检查 */
export interface PromotionEligibility {
  eligible: boolean
  reasons: string[]
  missingRequirements: string[]
}

export function checkPromotionEligibility(state: GameState): PromotionEligibility {
  const currentRank = getRankById(state.player.rankId)
  const nextRank = getNextRank(state.player.rankId)
  const reasons: string[] = []
  const missing: string[] = []

  if (!nextRank) {
    return { eligible: false, reasons: [], missingRequirements: ['已达最高职级'] }
  }

  const speedMod = ORIGIN_MODIFIERS[state.player.origin]?.promotionSpeedModifier ?? 1.0
  const effectiveMinYears = Math.round(currentRank.minYearsInRank * speedMod)
  if (state.player.yearsInRank < effectiveMinYears) {
    missing.push(`在${currentRank.shortName}岗位需满${effectiveMinYears}年（当前${state.player.yearsInRank}年）`)
  } else {
    reasons.push(`任职年限已满`)
  }

  const reqs = currentRank.promotionReqs
  for (const [key, reqVal] of Object.entries(reqs)) {
    if (reqVal === undefined) continue

    if (key === 'orgScore') {
      if (state.player.hidden.orgScore < reqVal) {
        missing.push(`组织部印象不足（需${reqVal}，当前${state.player.hidden.orgScore}）`)
      }
    } else if (key === 'network') {
      if (state.player.hidden.network < reqVal) {
        missing.push(`关系网深度不足（需${reqVal}，当前${state.player.hidden.network}）`)
      }
    } else {
      const statKey = key as StatKey
      if (state.player.stats[statKey] < reqVal) {
        missing.push(`${statKey}不足（需${reqVal}，当前${state.player.stats[statKey]}）`)
      }
    }
  }

  const recentRatings = state.yearlyRatings.slice(-2)
  if (recentRatings.includes('不称职')) {
    missing.push('近两年有不称职考核')
  }
  if (recentRatings.includes('优秀')) {
    reasons.push('近两年有优秀考核')
  }

  if (state.player.hidden.stains > 0) {
    missing.push(`有${state.player.hidden.stains}个历史污点`)
  }

  return {
    eligible: missing.length === 0,
    reasons,
    missingRequirements: missing,
  }
}

/** 玩家晋升综合评分 */
export function calculatePlayerPromotionScore(state: GameState): number {
  const stats = state.player.stats
  const hidden = state.player.hidden

  let score = 0
  score += stats.ability * 0.15
  score += stats.achievement * 0.20
  score += stats.impression * 0.20
  score += hidden.orgScore * 0.15
  score += stats.political * 0.10
  score += stats.popularity * 0.10
  score += hidden.network * 0.10

  score -= hidden.stains * 5

  score += getTagPromotionBonus(hidden.tags)

  score += (ORIGIN_MODIFIERS[state.player.origin]?.promotionScoreBonus ?? 0)
    + (SPECIALTY_MODIFIERS[state.player.specialty]?.promotionScoreBonus ?? 0)

  const excellentCount = state.yearlyRatings.filter(r => r === '优秀').length
  score += excellentCount * 2

  const leaderBonus = getLeaderPromotionBonus(state)
  score += leaderBonus

  const era = ERAS[state.era]
  score *= (1 / era.promotionCompetition)

  score += Math.floor(Math.random() * 21) - 10

  // Apply difficulty promotion bonus (easy=1.3, normal=1.0, hard=0.7)
  const diffConfig = DIFFICULTY_CONFIG[state.difficulty ?? 'normal']
  score *= diffConfig.promotionBonus

  return Math.round(score)
}

/** 领导推荐修正 */
function getLeaderPromotionBonus(state: GameState): number {
  const impression = state.player.stats.impression
  if (impression < 40) return -10
  if (impression < 60) return 0
  if (impression < 80) return 5
  return 15
}

/** 晋升PK结果 */
export interface PromotionPKResult {
  playerScore: number
  competitors: Array<{ name: string; score: number }>
  playerRank: number
  promoted: boolean
  isProbation: boolean
  description: string
}

export function runPromotionPK(state: GameState): PromotionPKResult {
  const nextRank = getNextRank(state.player.rankId)
  if (!nextRank) {
    return {
      playerScore: 0,
      competitors: [],
      playerRank: 1,
      promoted: false,
      isProbation: false,
      description: '已达最高职级',
    }
  }

  const playerScore = calculatePlayerPromotionScore(state)

  const npcCompetitors = getCompetitors(state, nextRank.level)
  const competitorScores = npcCompetitors.map(npc => ({
    name: npc.name,
    score: calculateNPCCompetitionScore(npc),
  }))

  const allScores = [
    { name: state.player.name, score: playerScore, isPlayer: true },
    ...competitorScores.map(c => ({ ...c, isPlayer: false })),
  ].sort((a, b) => b.score - a.score)

  const playerRank = allScores.findIndex(s => s.isPlayer) + 1
  const topScore = allScores[0]?.score ?? 0

  const scoreDiff = playerRank === 1 ? (allScores.length > 1 ? playerScore - allScores[1].score : 999) : topScore - playerScore
  const isProbation = playerRank === 1 && scoreDiff < 5

  const promoted = playerRank === 1
  let description = ''

  if (promoted) {
    if (isProbation) {
      description = `你和${allScores[1]?.name ?? '竞争者'}分数非常接近，进入考察期。经过额外考察，组织最终决定提拔你。`
    } else {
      description = `经过综合考评，你在${competitorScores.length + 1}名候选人中脱颖而出，获得提拔。`
    }
  } else {
    const winner = allScores[0]
    description = `经过综合考评，${winner.name}以${winner.score}分（你${playerScore}分）胜出，获得提拔。`
  }

  return {
    playerScore,
    competitors: competitorScores,
    playerRank,
    promoted,
    isProbation,
    description,
  }
}

/** 执行晋升 */
export function executePromotion(state: GameState): { oldRank: string; newRank: string; salaryIncrease: number } {
  const oldRank = getRankById(state.player.rankId)
  const nextRank = getNextRank(state.player.rankId)
  if (!nextRank) {
    return { oldRank: oldRank.name, newRank: oldRank.name, salaryIncrease: 0 }
  }

  const salaryIncrease = nextRank.salaryBase - oldRank.salaryBase

  state.player.rankId = nextRank.id
  state.player.yearsInRank = 0
  state.player.salary = nextRank.salaryBase

  state.player.totalAssets += salaryIncrease * 2

  state.player.hidden.orgScore = Math.min(100, state.player.hidden.orgScore + 5)
  state.player.hidden.mentality = Math.min(100, state.player.hidden.mentality + 15)

  return {
    oldRank: oldRank.name,
    newRank: nextRank.name,
    salaryIncrease,
  }
}

/** 检查是否到达最终胜利条件 */
export function checkVictory(state: GameState): boolean {
  const currentRank = getRankById(state.player.rankId)
  return currentRank.level >= 7 || state.player.totalMonths >= 300
}

/** 判断结局类型 */
export function determineEnding(state: GameState): string {
  const rank = getRankById(state.player.rankId)
  const stats = state.player.stats
  const hidden = state.player.hidden

  // Easter egg endings — check first, highest priority
  if (state.easterEggs.consecutiveEasyChoices >= 24) return 'hidden_sage'
  if (stats.achievement < 30 && stats.popularity > 90) return 'peoples_servant'

  // Dream ending — triggered by special easter egg or extremely high luck
  if (state.easterEggs['dream_trigger'] === true || hidden.luck <= -25) return 'dream'

  // Reformer — principled player who fought the system at high rank
  const reformerTags = state.choiceHistory.filter(c => c.narrativeTags?.includes('reform_push') || c.narrativeTags?.includes('principled_stand'))
  if (rank.level >= 4 && reformerTags.length >= 5 && stats.political >= 70) return 'reformer'

  // Resigned — player who chose to leave voluntarily (very low mentality + decent rank)
  if (rank.level >= 2 && hidden.mentality < 15 && hidden.family > 50 && stats.health > 40) return 'resigned'

  // Hidden: perfect_life — all stats in balance, high rank, only checks visible stats >= 50
  // Must be evaluated before other high-rank endings
  if (
    rank.level >= 5 &&
    stats.health >= 70 &&
    hidden.family >= 70 &&
    stats.political >= 50 &&
    stats.impression >= 50 &&
    stats.popularity >= 50 &&
    stats.teamwork >= 50 &&
    stats.ability >= 50
  ) return 'perfect_life'

  // Top-tier career endings
  if (rank.level >= 7 && hidden.stains === 0) return 'sky_high'

  // pyrrhic_victory — high rank but family has completely collapsed
  // Must be checked before generic pillar/safe_landing to catch this specific tragedy
  if (rank.level >= 5 && hidden.family < 20) return 'pyrrhic_victory'

  if (rank.level >= 5) return 'pillar'

  if (rank.level >= 3 && stats.health > 60 && hidden.family > 60) return 'safe_landing'
  if (rank.level <= 2 && stats.ability > 80) return 'unrecognized'
  if (stats.risk >= 90 || hidden.discipline > 80) return 'fallen'
  if (stats.health < 10) return 'burnout'

  // road_not_taken — 25+ years and still rank 1-2 (≈280 months), just before default
  if (state.player.totalMonths >= 280 && rank.level <= 2) return 'road_not_taken'

  // sidelined — low impression, low risk, not fired; fading into irrelevance
  if (stats.impression < 30 && stats.risk < 40) return 'sidelined'

  return 'safe_landing'
}
