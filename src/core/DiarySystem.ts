// ==========================================
// v2.1: Diary / Weekly Report System
// Auto-generates reflective diary entries from game events
// ==========================================

import type { GameState } from '../types/game'

export interface DiaryEntry {
  month: number
  year: number
  totalMonths: number
  content: string
  mood: 'positive' | 'neutral' | 'negative' | 'reflective'
}

/**
 * Generate a diary entry for the current month based on events and stats.
 * Called at month end, stored in game state.
 */
export function generateDiaryEntry(state: GameState): DiaryEntry {
  const s = state.player.stats
  const h = state.player.hidden
  const recentEvents = state.eventLog.slice(-3)

  let mood: DiaryEntry['mood'] = 'neutral'
  const lines: string[] = []

  // Opening based on month
  const monthOpenings: Record<number, string> = {
    1: '新年第一个月，一切重新开始。',
    3: '春暖花开，两会期间格外忙碌。',
    6: '半年过去了，回头看看走了多远。',
    9: '秋天来了，年终考核的压力开始弥漫。',
    12: '又一年结束了。',
  }
  lines.push(monthOpenings[state.time.month] || `${state.time.month}月，日子照常过。`)

  // Event-based content
  if (recentEvents.length > 0) {
    const lastEvent = recentEvents[recentEvents.length - 1]
    lines.push(`这个月最大的事是${lastEvent.title.replace(/关于|的通知|的请示/g, '')}。我选择了${lastEvent.choiceText}。`)
  }

  // Stat-based reflection
  if (s.risk > 60) {
    lines.push('最近总觉得不安，好像头上悬着一把看不见的刀。')
    mood = 'negative'
  } else if (s.health < 35) {
    lines.push('身体发出了警告。也许该停下来歇歇了。')
    mood = 'negative'
  } else if (s.impression > 65 && s.achievement > 60) {
    lines.push('工作状态不错，领导也比较满意。继续保持。')
    mood = 'positive'
  } else if (h.burnout > 60) {
    lines.push('太累了。每天都像在跑步机上——在动，但哪儿也没去。')
    mood = 'negative'
  } else if (h.family < 30) {
    lines.push('又错过了孩子的家长会。爱人的眼神让我心里很不是滋味。')
    mood = 'reflective'
  }

  // NPC-related
  const friendlyNpcs = state.npcs.filter(n => n.isActive && n.relationship > 40)
  const hostileNpcs = state.npcs.filter(n => n.isActive && n.relationship < -20)
  if (friendlyNpcs.length > 0) {
    lines.push(`和${friendlyNpcs[0].name}的关系越来越好了，在这里有个朋友真不错。`)
    if (mood === 'neutral') mood = 'positive'
  }
  if (hostileNpcs.length > 0) {
    lines.push(`${hostileNpcs[0].name}最近看我的眼神不太对，得小心点。`)
  }

  // Project-related
  if (state.currentProject && !state.currentProject.completed && !state.currentProject.failed) {
    const remaining = state.currentProject.deadline - state.player.totalMonths
    if (remaining <= 1) {
      lines.push(`${state.currentProject.name}马上到期了，得加把劲。`)
    }
  }

  // Closing
  if (mood === 'positive') {
    lines.push('总的来说，这个月还可以。')
  } else if (mood === 'negative') {
    lines.push('希望下个月能好一点吧。')
  } else {
    lines.push('日子就这么一天天过去了。')
  }

  return {
    month: state.time.month,
    year: state.time.year,
    totalMonths: state.player.totalMonths,
    content: lines.join(''),
    mood,
  }
}

/**
 * Get all diary entries from state.
 */
export function getDiaryEntries(state: GameState): DiaryEntry[] {
  return state.diary ?? []
}
