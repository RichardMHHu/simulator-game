// ==========================================
// v2.1: Multi-route Storyline System
// Tracks player's overall career path and adjusts event weights
// ==========================================

import type { GameState } from '../types/game'

/** Career route — determined by player choices over time */
export type StoryRoute =
  | 'climber'        // 青云路 — pursuing rapid promotion
  | 'principled'     // 清流路 — integrity and public service
  | 'pragmatist'     // 务实路 — balanced, steady progress
  | 'survivor'       // 求生路 — avoiding risks, keeping head down
  | 'schemer'        // 暗棋路 — faction play and political maneuvering
  | 'undecided'      // 未定 — no clear direction yet

export interface RouteScore {
  climber: number
  principled: number
  pragmatist: number
  survivor: number
  schemer: number
}

const ROUTE_LABELS: Record<StoryRoute, string> = {
  climber: '青云路',
  principled: '清流路',
  pragmatist: '务实路',
  survivor: '求生路',
  schemer: '暗棋路',
  undecided: '未定',
}

const ROUTE_DESCRIPTIONS: Record<StoryRoute, string> = {
  climber: '你的每一步都在向上攀登。提拔、政绩、领导关系——这些是你的关键词。',
  principled: '你选择了一条少有人走的路——坚守原则，为民做事。这条路很难走，但走得踏实。',
  pragmatist: '不冒进、不退缩，在体制的洪流中稳步前行。你是最典型的机关人。',
  survivor: '活下去就是胜利。你学会了避开所有的坑，虽然也错过了一些机会。',
  schemer: '你深谙权力的游戏。派系、人脉、信息——你把每一张牌都算得很清楚。',
  undecided: '你的人生道路还不明朗，每一个选择都可能改变方向。',
}

/**
 * Calculate route scores from game state.
 * Based on stats, hidden vars, narrative tags, and choices.
 */
export function calculateRouteScores(state: GameState): RouteScore {
  const s = state.player.stats
  const h = state.player.hidden
  const tags = state.player.hidden.tags
  const narrativeTags = state.choiceHistory?.flatMap(c => c.narrativeTags ?? []) ?? []

  const scores: RouteScore = {
    climber: 0,
    principled: 0,
    pragmatist: 0,
    survivor: 0,
    schemer: 0,
  }

  // Stats-based scoring
  scores.climber += Math.max(0, s.impression - 50) * 0.3 + Math.max(0, s.achievement - 50) * 0.3
  scores.principled += Math.max(0, s.political - 50) * 0.4 + Math.max(0, s.popularity - 50) * 0.3
  scores.pragmatist += Math.max(0, s.ability - 50) * 0.3 + Math.max(0, s.teamwork - 50) * 0.3
  scores.survivor += Math.max(0, 50 - s.risk) * 0.4 + Math.max(0, s.health - 50) * 0.2
  scores.schemer += Math.max(0, h.network - 40) * 0.3 + Math.abs(h.faction) * 0.2

  // Tag-based scoring
  if (tags.includes('会来事')) scores.climber += 10
  if (tags.includes('有魄力')) scores.climber += 8
  if (tags.includes('靠得住')) scores.principled += 10
  if (tags.includes('实干家')) scores.principled += 8
  if (tags.includes('老黄牛')) scores.pragmatist += 10
  if (tags.includes('学习型干部')) scores.pragmatist += 8
  if (tags.includes('佛系')) scores.survivor += 10
  if (tags.includes('老实人')) scores.survivor += 8
  if (tags.includes('滑头')) scores.schemer += 10
  if (tags.includes('墙头草')) scores.schemer += 8

  // Narrative tag scoring
  const tagCounts: Record<string, string[]> = {
    climber: ['leader_favor', 'reform_favor', 'seized_opportunity', 'pledged_result'],
    principled: ['reported_truthfully', 'refused_leader', 'clean_path', 'zhou_cooperated', 'spoke_up'],
    pragmatist: ['team_leader', 'crisis_management', 'work_life_balance', 'mentor_role'],
    survivor: ['chose_family', 'career_doubt', 'fence_sitting'],
    schemer: ['dark_alliance', 'gray_zone', 'leaders_man', 'political_maneuvering', 'qian_trusted'],
  }

  for (const [route, routeTags] of Object.entries(tagCounts)) {
    for (const tag of routeTags) {
      if (narrativeTags.includes(tag)) {
        scores[route as keyof RouteScore] += 5
      }
    }
  }

  // Hidden stat adjustments
  if (h.orgScore > 60) scores.climber += 5
  if (h.discipline < 10) scores.principled += 5
  if (h.family > 60) scores.survivor += 5
  if (h.stains > 0) { scores.schemer += h.stains * 3; scores.principled -= h.stains * 5 }

  return scores
}

/**
 * Determine the dominant story route.
 * Only becomes non-undecided after enough months (12+).
 */
export function determineStoryRoute(state: GameState): StoryRoute {
  if (state.player.totalMonths < 12) return 'undecided'

  const scores = calculateRouteScores(state)
  const entries = Object.entries(scores) as [keyof RouteScore, number][]
  entries.sort((a, b) => b[1] - a[1])

  const [topRoute, topScore] = entries[0]
  const [, secondScore] = entries[1]

  // Need clear lead to assign a route
  if (topScore < 10 || topScore - secondScore < 5) return 'undecided'

  return topRoute
}

/**
 * Get event weight modifier based on current story route.
 * Boosts events relevant to the player's path.
 */
export function getRouteEventWeightModifier(route: StoryRoute, _eventId: string, narrativeTags: string[]): number {
  if (route === 'undecided') return 1.0

  const routeRelevantTags: Partial<Record<StoryRoute, string[]>> = {
    climber: ['leader_favor', 'promotion', 'competition', 'seized_opportunity'],
    principled: ['reported', 'integrity', 'discipline', 'public_service'],
    pragmatist: ['team', 'balanced', 'mentor', 'steady'],
    survivor: ['family', 'safety', 'cautious', 'health'],
    schemer: ['faction', 'alliance', 'dark', 'network', 'gray_zone'],
  }

  const relevantTags = routeRelevantTags[route] ?? []
  const hasRelevantTag = narrativeTags.some(t =>
    relevantTags.some(rt => t.includes(rt))
  )

  return hasRelevantTag ? 1.5 : 1.0
}

export function getRouteLabel(route: StoryRoute): string {
  return ROUTE_LABELS[route]
}

export function getRouteDescription(route: StoryRoute): string {
  return ROUTE_DESCRIPTIONS[route]
}
