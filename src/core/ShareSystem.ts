// ==========================================
// v2.1: Share + Leaderboard System
// Generate shareable career summary cards
// ==========================================

import type { GameState } from '../types/game'
import { getRouteLabel } from './StoryRouteSystem'

export interface CareerSummary {
  playerName: string
  route: string
  routeLabel: string
  totalMonths: number
  totalYears: number
  finalRank: string
  maxStat: { name: string; value: number }
  keyDecisions: number
  ending?: string
  score: number
  highlights: string[]
}

/**
 * Generate a career summary for sharing.
 */
export function generateCareerSummary(state: GameState): CareerSummary {
  const s = state.player.stats
  const statEntries = Object.entries(s) as [string, number][]
  const maxStat = statEntries.reduce((max, [k, v]) => v > max.value ? { name: k, value: v } : max, { name: '', value: 0 })

  const statLabels: Record<string, string> = {
    health: '身体健康', political: '政治觉悟', impression: '领导印象',
    popularity: '群众基础', teamwork: '团结同事', ability: '业务能力',
    achievement: '政绩产出', risk: '风险指数',
  }

  // Calculate overall score
  const score = Math.round(
    s.political * 0.15 + s.impression * 0.15 + s.popularity * 0.1 +
    s.teamwork * 0.1 + s.ability * 0.15 + s.achievement * 0.2 +
    s.health * 0.1 + Math.max(0, 100 - s.risk) * 0.05
  )

  // Generate highlights
  const highlights: string[] = []
  if (s.achievement > 70) highlights.push('政绩卓著')
  if (s.political > 70) highlights.push('政治过硬')
  if (s.popularity > 70) highlights.push('群众爱戴')
  if (s.risk < 20) highlights.push('零风险通关')
  if (state.player.hidden.stains === 0) highlights.push('清白一生')
  if (state.player.hidden.family > 60) highlights.push('家庭幸福')
  if (state.completedProjects?.length > 0) highlights.push(`完成${state.completedProjects.length}个专项任务`)
  if (state.player.hidden.tags.length >= 3) highlights.push('口碑满分')

  return {
    playerName: state.player.name,
    route: state.currentRoute || 'undecided',
    routeLabel: getRouteLabel((state.currentRoute || 'undecided') as any),
    totalMonths: state.player.totalMonths,
    totalYears: state.player.totalYears,
    finalRank: state.player.rankId,
    maxStat: { name: statLabels[maxStat.name] || maxStat.name, value: maxStat.value },
    keyDecisions: state.choiceHistory?.length ?? 0,
    score,
    highlights,
  }
}

/**
 * Generate shareable text for copy/paste.
 */
export function generateShareText(summary: CareerSummary): string {
  const lines = [
    `🏛️ 体制内模拟器 — 人生报告`,
    ``,
    `👤 ${summary.playerName} | ${summary.routeLabel}`,
    `📅 工龄${summary.totalYears}年（${summary.totalMonths}个月）`,
    `🏅 综合评分：${summary.score}分`,
    `📊 最强属性：${summary.maxStat.name} ${summary.maxStat.value}`,
    `🔑 关键抉择：${summary.keyDecisions}次`,
  ]

  if (summary.highlights.length > 0) {
    lines.push(`✨ ${summary.highlights.join(' | ')}`)
  }

  lines.push(``, `你的体制内人生会是什么样？来试试吧！`)
  return lines.join('\n')
}

/**
 * Leaderboard entry — stored in localStorage.
 */
export interface LeaderboardEntry {
  playerName: string
  route: string
  score: number
  totalMonths: number
  rank: string
  ending: string
  timestamp: number
}

const LEADERBOARD_KEY = 'simulator_leaderboard'
const MAX_ENTRIES = 20

/**
 * Save a playthrough to the local leaderboard.
 */
export function saveToLeaderboard(entry: LeaderboardEntry): void {
  const board = getLeaderboard()
  board.push(entry)
  board.sort((a, b) => b.score - a.score)
  const trimmed = board.slice(0, MAX_ENTRIES)
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed))
}

/**
 * Get the local leaderboard.
 */
export function getLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}
