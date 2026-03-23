// ==========================================
// AI叙事记忆 — 构建上下文
// ==========================================

import type { GameState, StatKey } from '../../types/game'
import { getRelationshipLabel } from '../../core/NPCSystem'
import { QUESTS } from '../../data/quests'

export interface NarrativeMemory {
  playerArchetype: string
  keyThemes: string[]
  npcSummary: string
  majorDecisions: string[]
  activeQuestHints: string[]
}

/** 推导玩家画像 */
function deriveArchetype(state: GameState): string {
  const s = state.player.stats
  const h = state.player.hidden

  if (s.impression > 70 && s.political > 70 && s.popularity < 40) return '官僚型'
  if (s.popularity > 70 && s.ability > 70 && s.impression < 40) return '实干型'
  if (s.risk > 50 && (h.network ?? 0) > 30) return '冒险型'
  if (s.health > 70 && (h.family ?? 0) > 50) return '生活型'
  if ((h.mentality ?? 0) < 30) return '迷茫型'

  // 检查是否全属性>50但无突出
  const visibleKeys: StatKey[] = ['health', 'political', 'impression', 'popularity', 'ability', 'achievement']
  const allAbove50 = visibleKeys.every(k => s[k] > 50)
  const noneAbove80 = visibleKeys.every(k => s[k] < 80)
  if (allAbove50 && noneAbove80) return '稳健型'

  if (s.popularity > 70) return '亲民型'
  if (s.ability > 70) return '能力型'
  if (s.political > 70) return '政治型'

  return '普通型'
}

/** 从choiceHistory提取高频narrativeTags */
function extractKeyThemes(state: GameState): string[] {
  const tagCounts: Record<string, number> = {}
  for (const entry of state.choiceHistory) {
    if (entry.narrativeTags) {
      for (const tag of entry.narrativeTags) {
        tagCounts[tag] = (tagCounts[tag] ?? 0) + 1
      }
    }
  }
  return Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([tag]) => tag)
}

/** NPC关系摘要 */
function buildNPCSummary(state: GameState): string {
  return state.npcs
    .filter(n => n.isActive)
    .map(n => `${n.name}(${getRelationshipLabel(n.relationship)})`)
    .join('、')
}

/** 影响最大的5个历史选择 */
function extractMajorDecisions(state: GameState): string[] {
  const entries = state.eventLog.slice()
  // 按总变化量排序
  entries.sort((a, b) => {
    const totalA = a.changes.reduce((sum, c) => sum + Math.abs(c.delta), 0)
    const totalB = b.changes.reduce((sum, c) => sum + Math.abs(c.delta), 0)
    return totalB - totalA
  })
  return entries.slice(0, 5).map(e => `${e.title}→${e.choiceText}`)
}

/** 暗线任务当前进度的模糊暗示 */
function getQuestHints(state: GameState): string[] {
  if (!state.questProgress) return []
  const hints: string[] = []
  for (const progress of state.questProgress) {
    if (progress.completed) continue
    const def = QUESTS.find(q => q.id === progress.questId)
    if (!def) continue
    const step = def.steps[progress.currentStep]
    if (step?.hintText && progress.currentStep > 0) {
      hints.push(step.hintText)
    }
  }
  return hints
}

/** 构建完整叙事记忆 */
export function buildNarrativeMemory(state: GameState): NarrativeMemory {
  return {
    playerArchetype: deriveArchetype(state),
    keyThemes: extractKeyThemes(state),
    npcSummary: buildNPCSummary(state),
    majorDecisions: extractMajorDecisions(state),
    activeQuestHints: getQuestHints(state),
  }
}
