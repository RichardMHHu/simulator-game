// ==========================================
// NPC互动系统
// ==========================================

import type { GameState, StatKey } from '../types/game'
import type { NPCState } from '../types/game'
import type { NPCInteractionDef } from '../data/npcInteractions'
import { NPC_INTERACTIONS } from '../data/npcInteractions'
import { getNPCTemplate } from './NPCSystem'
import { clampStat } from '../types/game'
import type { StatChange } from '../types/game'
import { ORIGIN_MODIFIERS, SPECIALTY_MODIFIERS } from '../data/originSpecialtyModifiers'

export interface NPCInteractionResult {
  npcName: string
  interactionName: string
  consequence: string
  statChanges: StatChange[]
  relationDelta: number
  success?: boolean
}

/** 获取某NPC可用的互动列表 */
export function getAvailableInteractions(
  npc: NPCState,
  state: GameState,
): NPCInteractionDef[] {
  if (!npc.isActive) return []

  const template = getNPCTemplate(npc.templateId)
  if (!template) return []

  const cooldowns = state.npcInteractionCooldown ?? {}
  const currentMonth = state.player.totalMonths

  return NPC_INTERACTIONS.filter(def => {
    // 性格匹配
    if (!def.availablePersonalities.includes(template.personality)) return false
    // 关系阈值
    if (def.minRelation !== undefined && npc.relationship < def.minRelation) return false
    // 冷却检查
    const cdKey = `${npc.templateId}_${def.type}`
    const lastUsed = cooldowns[cdKey]
    if (lastUsed !== undefined && currentMonth - lastUsed < def.cooldownMonths) return false
    return true
  })
}

/** 获取冷却剩余月数 */
export function getInteractionCooldown(
  npcId: string,
  interactionType: string,
  state: GameState,
): number {
  const cooldowns = state.npcInteractionCooldown ?? {}
  const cdKey = `${npcId}_${interactionType}`
  const lastUsed = cooldowns[cdKey]
  if (lastUsed === undefined) return 0
  const def = NPC_INTERACTIONS.find(d => d.type === interactionType)
  if (!def) return 0
  const remaining = def.cooldownMonths - (state.player.totalMonths - lastUsed)
  return Math.max(0, remaining)
}

/** 执行NPC互动 */
export function executeNPCInteraction(
  npcId: string,
  interactionType: string,
  state: GameState,
): NPCInteractionResult | null {
  const npc = state.npcs.find(n => n.templateId === npcId)
  if (!npc || !npc.isActive) return null

  const def = NPC_INTERACTIONS.find(d => d.type === interactionType)
  if (!def) return null

  const statChanges: StatChange[] = []

  // 判定成功/失败
  let success = true
  let effects = def.effects
  let relationDelta = def.relationDelta

  if (def.rollStat) {
    const statVal = state.player.stats[def.rollStat]
    const successRate = Math.min(0.9, 0.3 + statVal / 150)
    success = Math.random() < successRate

    if (!success) {
      effects = def.rollFailEffects ?? {}
      relationDelta = def.rollFailRelationDelta ?? 0
    } else {
      // 成功时加印象加成
      effects = { ...def.effects, impression: (def.effects.impression ?? 0) + 3 }
    }
  }

  // 应用数值效果
  for (const [key, val] of Object.entries(effects)) {
    if (val === undefined || val === 0) continue
    const k = key as StatKey
    const old = state.player.stats[k]
    const isRisk = k === 'risk'
    state.player.stats[k] = clampStat(old + val, isRisk ? 5 : 0, 100)
    statChanges.push({ stat: k, delta: val, reason: def.name })
  }

  // 应用关系变化（含出身 & 特长修正）
  const originMod = ORIGIN_MODIFIERS[state.player.origin]
  const specMod = SPECIALTY_MODIFIERS[state.player.specialty]
  const relationBonus = (originMod?.npcRelationModifier ?? 0) + (specMod?.npcInteractionBonus ?? 0)
  npc.relationship = clampStat(npc.relationship + relationDelta + relationBonus, -100, 100)

  // 记录冷却
  if (!state.npcInteractionCooldown) state.npcInteractionCooldown = {}
  state.npcInteractionCooldown[`${npcId}_${interactionType}`] = state.player.totalMonths

  // 生成描述
  const consequence = success
    ? `你与${npc.name}${def.name}，进展顺利。`
    : `你尝试与${npc.name}${def.name}，但效果不太理想。`

  return {
    npcName: npc.name,
    interactionName: def.name,
    consequence,
    statChanges,
    relationDelta,
    success,
  }
}
