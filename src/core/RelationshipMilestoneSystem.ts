// ==========================================
// v2.0-release: Relationship Milestones + Social Network Effects
// Triggers rewards/events when NPC relationships hit thresholds
// ==========================================

import type { GameState, ReputationTag } from '../types/game'
import { clampHidden } from '../types/game'

export interface RelationshipMilestone {
  npcId: string
  threshold: number          // Relationship value to trigger
  direction: 'up' | 'down'  // Crossing from below or above
  description: string        // What happens
  effect: {
    stats?: Partial<Record<string, number>>
    hidden?: Partial<Record<string, number>>
    addTag?: ReputationTag
  }
  oneTime: boolean           // Only trigger once per playthrough
}

const MILESTONES: RelationshipMilestone[] = [
  // Positive milestones
  { npcId: 'zhang_mingyuan', threshold: 60, direction: 'up', description: '张明远认可你为对手——他开始跟你分享行业信息。', effect: { hidden: { network: 5 } }, oneTime: true },
  { npcId: 'li_wanqing', threshold: 50, direction: 'up', description: '李婉清把你加入了她的"核心情报圈"——以后有消息第一时间通知你。', effect: { hidden: { network: 8 } }, oneTime: true },
  { npcId: 'wang_jianguo', threshold: 60, direction: 'up', description: '王建国开始叫你"小伙子/丫头"——你正式成为他的"关门弟子"。', effect: { stats: { ability: 3 }, hidden: { mentality: 5 } }, oneTime: true },
  { npcId: 'sun_xiaomei', threshold: 50, direction: 'up', description: '孙晓梅主动帮你修改了一份材料——她只帮信任的人做这种事。', effect: { stats: { ability: 3 } }, oneTime: true },
  { npcId: 'zhou_huimin', threshold: 40, direction: 'up', description: '周慧敏私下提醒你注意某个违规风险——纪检的善意弥足珍贵。', effect: { stats: { risk: -5 }, hidden: { discipline: -5 } }, oneTime: true },
  { npcId: 'chen_dazhi', threshold: 50, direction: 'up', description: '陈大志邀请你参加他的读书会——你的精神世界打开了一扇窗。', effect: { hidden: { mentality: 8, burnout: -5 } }, oneTime: true },
  { npcId: 'zhao_pengfei', threshold: 50, direction: 'up', description: '赵鹏飞带你见了几个"朋友"——人脉扩展了，但你隐约感觉不太对。', effect: { hidden: { network: 10, discipline: 5 } }, oneTime: true },
  { npcId: 'qian_jin', threshold: 60, direction: 'up', description: '钱进拉你入伙一个"好项目"——高回报但风险未知。', effect: { hidden: { network: 5 }, stats: { risk: 5 } }, oneTime: true },

  // Negative milestones
  { npcId: 'qian_jin', threshold: -30, direction: 'down', description: '钱进开始在背后说你坏话——你在领导面前的形象受损。', effect: { stats: { impression: -5 } }, oneTime: true },
  { npcId: 'zhang_mingyuan', threshold: -20, direction: 'down', description: '张明远把你视为威胁——他在竞争中不再手下留情。', effect: { stats: { teamwork: -3 } }, oneTime: true },
]

// Track which milestones have been triggered (stored in game state)
const triggeredKey = (m: RelationshipMilestone) => `${m.npcId}_${m.threshold}_${m.direction}`

/**
 * Check and trigger relationship milestones.
 * Called at month end after NPC evolution.
 * Returns descriptions of triggered milestones.
 */
export function checkRelationshipMilestones(state: GameState): string[] {
  if (!state.triggeredMilestones) state.triggeredMilestones = []

  const triggered: string[] = []

  for (const milestone of MILESTONES) {
    const key = triggeredKey(milestone)
    if (milestone.oneTime && state.triggeredMilestones.includes(key)) continue

    const npc = state.npcs.find(n => n.templateId === milestone.npcId && n.isActive)
    if (!npc) continue

    const meetsThreshold = milestone.direction === 'up'
      ? npc.relationship >= milestone.threshold
      : npc.relationship <= milestone.threshold

    if (!meetsThreshold) continue

    // Apply effects
    if (milestone.effect.stats) {
      for (const [k, v] of Object.entries(milestone.effect.stats)) {
        if (typeof v === 'number') {
          const stat = k as keyof typeof state.player.stats
          if (stat in state.player.stats) {
            state.player.stats[stat] = Math.max(0, Math.min(100, state.player.stats[stat] + v))
          }
        }
      }
    }

    if (milestone.effect.hidden) {
      for (const [k, v] of Object.entries(milestone.effect.hidden)) {
        if (typeof v === 'number') {
          const hk = k as keyof typeof state.player.hidden
          const current = state.player.hidden[hk]
          if (typeof current === 'number') {
            ;(state.player.hidden[hk] as number) = clampHidden(k, current + v)
          }
        }
      }
    }

    if (milestone.effect.addTag) {
      const tags = state.player.hidden.tags
      if (!tags.includes(milestone.effect.addTag) && tags.length < 3) {
        tags.push(milestone.effect.addTag)
      }
    }

    state.triggeredMilestones.push(key)
    triggered.push(milestone.description)
  }

  return triggered
}

/**
 * Get social network bonus based on total positive relationships.
 * Called during monthly settlement for passive stat bonuses.
 */
export function getSocialNetworkBonus(state: GameState): { stat: string; delta: number }[] {
  const activeNpcs = state.npcs.filter(n => n.isActive)
  const positiveCount = activeNpcs.filter(n => n.relationship >= 30).length
  const bonuses: { stat: string; delta: number }[] = []

  // 3+ friendly NPCs = small monthly teamwork bonus
  if (positiveCount >= 3) bonuses.push({ stat: 'teamwork', delta: 1 })
  // 5+ = also popularity bonus
  if (positiveCount >= 5) bonuses.push({ stat: 'popularity', delta: 1 })
  // Any hostile NPC = risk increase
  const hostileCount = activeNpcs.filter(n => n.relationship <= -30).length
  if (hostileCount > 0) bonuses.push({ stat: 'risk', delta: hostileCount })

  return bonuses
}
