// ==========================================
// NPC互动定义
// ==========================================

import type { NPCPersonality } from '../types/npc'
import type { StatKey } from '../types/game'

export interface NPCInteractionDef {
  type: string
  name: string
  description: string
  icon: string
  staminaCost: number
  cooldownMonths: number
  availablePersonalities: NPCPersonality[]
  minRelation?: number
  effects: Partial<Record<StatKey, number>>
  relationDelta: number
  rollStat?: StatKey           // 如果有, 做能力判定
  rollFailRelationDelta?: number
  rollFailEffects?: Partial<Record<StatKey, number>>
}

export const NPC_INTERACTIONS: NPCInteractionDef[] = [
  {
    type: 'gossip',
    name: '打听消息',
    description: '聊聊单位里的动态',
    icon: '👂',
    staminaCost: 1,
    cooldownMonths: 2,
    availablePersonalities: ['social_butterfly', 'connected', 'zen'],
    effects: { political: 1 },
    relationDelta: 5,
  },
  {
    type: 'mentor',
    name: '请教经验',
    description: '虚心向前辈学习',
    icon: '📖',
    staminaCost: 1,
    cooldownMonths: 3,
    availablePersonalities: ['veteran', 'principled', 'writer', 'zen'],
    effects: { ability: 2, political: 1 },
    relationDelta: 3,
  },
  {
    type: 'collaborate',
    name: '共同攻坚',
    description: '联手完成一项任务',
    icon: '🤝',
    staminaCost: 2,
    cooldownMonths: 3,
    availablePersonalities: ['ambitious', 'veteran', 'writer', 'principled'],
    minRelation: 10,
    effects: { achievement: 3, teamwork: 2 },
    relationDelta: 8,
    rollStat: 'ability',
    rollFailRelationDelta: -2,
    rollFailEffects: { achievement: 1 },
  },
  {
    type: 'gift',
    name: '送小礼物',
    description: '一点心意拉近距离',
    icon: '🎁',
    staminaCost: 1,
    cooldownMonths: 2,
    availablePersonalities: ['social_butterfly', 'ambitious'],
    effects: {},
    relationDelta: 8,
  },
  {
    type: 'alliance',
    name: '结盟',
    description: '建立利益同盟关系',
    icon: '🔗',
    staminaCost: 1,
    cooldownMonths: 6,
    availablePersonalities: ['connected', 'schemer'],
    minRelation: 20,
    effects: { risk: 3 },
    relationDelta: 10,
  },
  {
    type: 'rivalry',
    name: '暗中较劲',
    description: '一较高下证明实力',
    icon: '⚔',
    staminaCost: 1,
    cooldownMonths: 3,
    availablePersonalities: ['ambitious', 'schemer'],
    effects: {},
    relationDelta: -10,
    rollStat: 'ability',
    rollFailRelationDelta: -5,
    rollFailEffects: { impression: -3 },
  },
]

export const INTERACTION_MAP: Record<string, NPCInteractionDef> = Object.fromEntries(
  NPC_INTERACTIONS.map(i => [i.type, i])
)
