// ==========================================
// 派系系统 — 领导类型 / 站队 / 派系洗牌
// ==========================================

import type { GameState, LeaderType, FactionRelation } from '../types/game'
import { clampStat } from '../types/game'
import { LEADER_TEMPLATES, generateLeaderName, generateTenure } from '../data/leaders'

const FACTION_SURNAMES = ['赵', '钱', '孙', '李', '周', '吴', '郑', '王', '冯', '陈', '褚', '卫']

function randomFactionName(): string {
  const surname = FACTION_SURNAMES[Math.floor(Math.random() * FACTION_SURNAMES.length)]
  return `${surname}系`
}

function randomRelation(): FactionRelation {
  const types: FactionRelation[] = ['cooperative', 'competitive', 'hostile', 'covert']
  return types[Math.floor(Math.random() * types.length)]
}

/** 初始化派系 */
export function initFactions(): GameState['factions'] {
  const nameA = randomFactionName()
  let nameB = randomFactionName()
  while (nameB === nameA) nameB = randomFactionName()

  return {
    a: { name: nameA, power: 45 + Math.floor(Math.random() * 10) },
    b: { name: nameB, power: 45 + Math.floor(Math.random() * 10) },
    relationship: randomRelation(),
  }
}

/** 每24个月派系洗牌 (原8季度) */
export function reshuffleFactions(state: GameState): { changed: boolean; description: string } {
  if (state.player.totalMonths % 24 !== 0) {
    return { changed: false, description: '' }
  }

  const factions = state.factions

  if (Math.random() > 0.5) {
    factions.relationship = randomRelation()
    const shift = Math.floor(Math.random() * 20) - 10
    factions.a.power = clampStat(factions.a.power + shift, 20, 80)
    factions.b.power = clampStat(factions.b.power - shift, 20, 80)

    return {
      changed: true,
      description: `${factions.a.name}与${factions.b.name}的关系发生微妙变化`,
    }
  } else {
    const newFactions = initFactions()
    state.factions = newFactions

    return {
      changed: true,
      description: `权力格局大洗牌，${newFactions.a.name}和${newFactions.b.name}形成新的博弈`,
    }
  }
}

/** 站队深度影响评估 */
export function evaluateFactionStanding(state: GameState): {
  alignment: 'neutral' | 'faction_a' | 'faction_b'
  depth: number
  risk: string
  benefit: string
} {
  const faction = state.player.hidden.faction
  const absDepth = Math.abs(faction)

  let alignment: 'neutral' | 'faction_a' | 'faction_b' = 'neutral'
  if (faction < -20) alignment = 'faction_a'
  if (faction > 20) alignment = 'faction_b'

  let risk = '无明显风险'
  let benefit = '无明显收益'

  if (absDepth > 60) {
    risk = '站队过深，领导更替时可能遭清洗'
    benefit = '核心圈子，优先获取资源和信息'
  } else if (absDepth > 30) {
    risk = '有一定风险，需注意领导更替'
    benefit = '受到关照，资源分配略有倾斜'
  } else if (absDepth > 10) {
    risk = '低风险'
    benefit = '一般受益'
  }

  return { alignment, depth: absDepth, risk, benefit }
}

/** 领导更替处理（增强版） */
export function processLeaderChange(state: GameState): {
  oldLeaderName: string
  newLeaderName: string
  newType: LeaderType
  impressionChange: number
  description: string
} {
  const oldName = state.leader.name
  const oldFaction = state.leader.faction
  const playerFaction = state.player.hidden.faction

  const allTypes: LeaderType[] = ['pragmatic', 'relationship', 'academic', 'passive', 'new_broom', 'parachute']
  const candidates = allTypes.filter(t => t !== state.leader.type)
  const newType = candidates[Math.floor(Math.random() * candidates.length)]

  const newFaction = (Math.random() > 0.5 ? 1 : -1) * (30 + Math.random() * 40)
  const newName = generateLeaderName() + '局长'

  const oldImpression = state.player.stats.impression
  let discount = 0.6

  if (state.player.hidden.tags.includes('靠得住')) discount = 0.7

  if (Math.sign(playerFaction) === Math.sign(oldFaction) &&
      Math.sign(playerFaction) !== Math.sign(newFaction) &&
      Math.abs(playerFaction) > 20) {
    discount = 0.3
  }

  if (Math.sign(playerFaction) === Math.sign(newFaction) && Math.abs(playerFaction) > 20) {
    discount = 1.0
    state.player.stats.impression = clampStat(state.player.stats.impression + 10)
  }

  const newImpression = clampStat(Math.round(state.player.stats.impression * discount))
  const impressionChange = newImpression - oldImpression
  state.player.stats.impression = newImpression

  state.leader = {
    type: newType,
    name: newName,
    tenure: 0,
    maxTenure: generateTenure(),
    faction: newFaction,
  }

  const template = LEADER_TEMPLATES[newType]
  let description = `${oldName}调离，${newName}走马上任。`
  description += `新领导是${template.label}，${template.catchphrase}`

  if (discount < 0.5) {
    description += `\n你感觉到新领导对你似乎有些冷淡……`
  } else if (discount >= 1.0) {
    description += `\n新领导对你颇为赏识，似乎要重用你。`
  }

  return {
    oldLeaderName: oldName,
    newLeaderName: newName,
    newType,
    impressionChange,
    description,
  }
}

/** 空降型领导的窗口期机制 (12个月内) */
export function isParachuteBondingWindow(state: GameState): boolean {
  return state.leader.type === 'parachute' && state.leader.tenure < 12
}

/** 获取领导对玩家行为的反应修正 */
export function getLeaderReactionModifier(state: GameState, actionType: 'work' | 'social' | 'political' | 'risky'): number {
  const modifiers: Record<LeaderType, Record<string, number>> = {
    pragmatic:  { work: 1.5, social: 0.5, political: 0.8, risky: 1.0 },
    relationship: { work: 0.7, social: 1.5, political: 1.0, risky: 1.2 },
    academic:   { work: 1.0, social: 0.5, political: 1.5, risky: 0.8 },
    passive:    { work: 0.5, social: 0.8, political: 0.8, risky: 0.5 },
    new_broom:  { work: 1.5, social: 1.0, political: 1.0, risky: 1.5 },
    parachute:  { work: 1.0, social: 1.3, political: 1.0, risky: 1.0 },
  }

  return modifiers[state.leader.type]?.[actionType] ?? 1.0
}
