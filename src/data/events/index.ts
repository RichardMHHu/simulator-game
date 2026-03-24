// ==========================================
// 事件数据汇总
// ==========================================

import { DAILY_EVENTS } from './dailyEvents'
import { LIFE_CHOICE_EVENTS } from './lifeChoiceEvents'
import { EMOTIONAL_EVENTS } from './emotionalEvents'
import { FATE_EVENTS } from './fateEvents'
import { ERA_EVENTS } from './eraEvents'
import { LEADER_EVENTS } from './leaderEvents'
import { NPC_RANDOM_EVENTS } from './npcRandomEvents'
import { NPC_STORY_ARC_EVENTS } from './npcStoryArcs'
import { originSpecialtyEvents } from './originSpecialtyEvents'
import type { GameEvent } from '../../types/events'

/** 所有预设事件 */
export const ALL_EVENTS: GameEvent[] = [
  ...DAILY_EVENTS,
  ...LIFE_CHOICE_EVENTS,
  ...EMOTIONAL_EVENTS,
  ...FATE_EVENTS,
  ...ERA_EVENTS,
  ...LEADER_EVENTS,
  ...NPC_RANDOM_EVENTS,
  ...NPC_STORY_ARC_EVENTS,
  ...originSpecialtyEvents,
]

/** 按类别获取事件 */
export function getEventsByCategory(category: string): GameEvent[] {
  return ALL_EVENTS.filter(e => e.category === category)
}

/** 按ID获取事件 */
export function getEventById(id: string): GameEvent | undefined {
  return ALL_EVENTS.find(e => e.id === id)
}

export { DAILY_EVENTS, LIFE_CHOICE_EVENTS, EMOTIONAL_EVENTS, FATE_EVENTS, ERA_EVENTS, LEADER_EVENTS, NPC_RANDOM_EVENTS, NPC_STORY_ARC_EVENTS, originSpecialtyEvents }
