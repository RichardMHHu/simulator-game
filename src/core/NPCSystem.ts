// ==========================================
// NPC系统 — 性格模型 / 关系网 / 竞争 / AI决策
// ==========================================

import type { GameState, NPCState } from '../types/game'
import { clampStat } from '../types/game'
import { NPC_TEMPLATES } from '../data/npcs'
import type { NPCTemplate } from '../types/npc'

/** 获取NPC模板 */
export function getNPCTemplate(templateId: string): NPCTemplate | undefined {
  return NPC_TEMPLATES.find(t => t.id === templateId)
}

/** NPC关系变化 */
export function changeNPCRelation(state: GameState, npcId: string, delta: number): { npc: NPCState | null; oldRelation: number; newRelation: number } {
  const npc = state.npcs.find(n => n.templateId === npcId)
  if (!npc || !npc.isActive) return { npc: null, oldRelation: 0, newRelation: 0 }

  const old = npc.relationship
  npc.relationship = clampStat(npc.relationship + delta, -100, 100)

  return { npc, oldRelation: old, newRelation: npc.relationship }
}

/** NPC月度自然演化 */
export function evolveNPCs(state: GameState): Array<{ npcId: string; event: string }> {
  const events: Array<{ npcId: string; event: string }> = []

  for (const npc of state.npcs) {
    if (!npc.isActive) continue

    const template = getNPCTemplate(npc.templateId)
    if (!template) continue

    // NPC也在成长：每12个月有概率提升职级 (原4季度)
    if (state.player.totalMonths % 12 === 0 && Math.random() < template.promotionSpeed * 0.1) {
      if (npc.currentRankLevel < 7) {
        npc.currentRankLevel++
        events.push({
          npcId: npc.templateId,
          event: `${npc.name}晋升了`,
        })
      }
    }

    // 关系自然衰减（不维护就淡了）- 每3个月衰减1 (原每季度)
    if (npc.relationship > 10 && state.player.totalMonths % 3 === 0) {
      npc.relationship = clampStat(npc.relationship - 1, -100, 100)
    }

    // 性格驱动的行为
    switch (template.personality) {
      case 'schemer':
        // 钱进：关系<0时可能暗中使绊 (5%/月 ≈ 15%/季度)
        if (npc.relationship < 0 && Math.random() < 0.05) {
          events.push({
            npcId: npc.templateId,
            event: `${npc.name}似乎在领导面前说了你什么`,
          })
        }
        break

      case 'social_butterfly':
        // 李婉清：关系>30时提供情报 (7%/月 ≈ 20%/季度)
        if (npc.relationship > 30 && Math.random() < 0.07) {
          events.push({
            npcId: npc.templateId,
            event: `${npc.name}悄悄告诉你一些内部消息`,
          })
        }
        break

      case 'veteran':
        // 王建国：高月数可能退休 (原60季度=180月)
        if (state.player.totalMonths > 180 && Math.random() < 0.017) {
          npc.isActive = false
          events.push({
            npcId: npc.templateId,
            event: `${npc.name}退休了，临走前交给你一个笔记本`,
          })
        }
        break

      case 'connected':
        // 赵鹏飞：反腐高压期可能被波及 (1%/月 ≈ 3%/季度)
        if (state.era === 'anti_corruption' && Math.random() < 0.01) {
          npc.isActive = false
          events.push({
            npcId: npc.templateId,
            event: `${npc.name}的舅舅出事了，他被调离了`,
          })
        }
        break

      case 'principled':
        // 周慧敏：可能调入纪检 (原30季度=90月)
        if (state.player.totalMonths > 90 && npc.currentRankLevel >= 3 && !npc.specialFlags.includes('纪检')) {
          if (Math.random() < 0.017) {
            npc.specialFlags.push('纪检')
            events.push({
              npcId: npc.templateId,
              event: `${npc.name}调入纪检监察部门`,
            })
          }
        }
        break
    }
  }

  return events
}

/** NPC竞争评分（用于晋升PK） */
export function calculateNPCCompetitionScore(npc: NPCState): number {
  const template = getNPCTemplate(npc.templateId)
  if (!template) return 0

  const ability = template.initialAbility + npc.currentRankLevel * 3
  const ambition = template.initialAmbition
  const base = ability * 0.4 + ambition * 0.2 + npc.currentRankLevel * 10

  const random = Math.floor(Math.random() * 21) - 10

  return Math.round(base + random)
}

/** 获取同级别的竞争NPC列表 */
export function getCompetitors(state: GameState, targetRankLevel: number): NPCState[] {
  return state.npcs.filter(npc =>
    npc.isActive &&
    npc.currentRankLevel === targetRankLevel - 1
  )
}

/** 张明远特殊机制 */
export function handleZhangMingYuanRivalry(state: GameState, playerPromoted: boolean): { event: string | null; relationDelta: number } {
  const zhang = state.npcs.find(n => n.templateId === 'zhang_mingyuan' && n.isActive)
  if (!zhang) return { event: null, relationDelta: 0 }

  if (playerPromoted) {
    if (Math.random() < 0.2) {
      return {
        event: `张明远表面恭喜你，但眼神中有一丝失落`,
        relationDelta: -15,
      }
    }
    return { event: null, relationDelta: -5 }
  } else {
    if (zhang.currentRankLevel > getRankLevelFromId(state.player.rankId) && Math.random() < 0.3) {
      return {
        event: `张明远提拔后，在领导面前推荐了你`,
        relationDelta: 10,
      }
    }
    return { event: null, relationDelta: 0 }
  }
}

function getRankLevelFromId(rankId: string): number {
  const levelMap: Record<string, number> = {
    clerk_1: 1, deputy_section_4: 2, section_chief: 3,
    full_section: 4, deputy_division: 5, full_division: 6, deputy_bureau: 7,
  }
  return levelMap[rankId] ?? 1
}

/** 检查纸牌屋彩蛋 */
export function checkHouseOfCardsEasterEgg(state: GameState): boolean {
  const hostileCount = state.npcs.filter(n => n.isActive && n.relationship < -50).length
  return hostileCount >= 3
}

/** 获取NPC关系描述 */
export function getRelationshipLabel(relation: number): string {
  if (relation >= 80) return '知己'
  if (relation >= 60) return '好友'
  if (relation >= 30) return '友善'
  if (relation >= 0) return '普通'
  if (relation >= -30) return '冷淡'
  if (relation >= -60) return '敌对'
  return '死敌'
}

/** 获取NPC对玩家选择的反应 */
export function getNPCReaction(npc: NPCState, choiceType: 'cooperative' | 'competitive' | 'risky' | 'lazy'): number {
  const template = getNPCTemplate(npc.templateId)
  if (!template) return 0

  const reactions: Record<string, Record<string, number>> = {
    ambitious: { cooperative: 5, competitive: -10, risky: 3, lazy: -8 },
    social_butterfly: { cooperative: 8, competitive: -3, risky: -2, lazy: 2 },
    veteran: { cooperative: 3, competitive: 0, risky: -5, lazy: 5 },
    connected: { cooperative: 3, competitive: -5, risky: 5, lazy: 0 },
    writer: { cooperative: 5, competitive: -3, risky: -3, lazy: 0 },
    schemer: { cooperative: -5, competitive: -8, risky: 3, lazy: 3 },
    principled: { cooperative: 5, competitive: 0, risky: -10, lazy: -5 },
    zen: { cooperative: 3, competitive: 0, risky: -2, lazy: 8 },
  }

  return reactions[template.personality]?.[choiceType] ?? 0
}
