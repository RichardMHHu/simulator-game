// @vitest-environment node

// ==========================================
// E2E: Full Game Lifecycle — 300-month simulation
//
// Runs the simulation once in beforeAll and shares state across all
// assertions to avoid redundant work and stay well within heap limits.
//
// Event pool: DAILY_EVENTS only (12 events) — lightweight and always
// available without importing the full 1037-event corpus.
// ==========================================

import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest'

// ==========================================
// localStorage polyfill for node environment
// AchievementSystem and ArchiveSystem call localStorage.getItem/setItem.
// We provide an in-memory shim so those calls succeed without happy-dom.
// ==========================================

if (typeof globalThis.localStorage === 'undefined') {
  const _store: Record<string, string> = {}
  Object.defineProperty(globalThis, 'localStorage', {
    value: {
      getItem:    (k: string) => _store[k] ?? null,
      setItem:    (k: string, v: string) => { _store[k] = v },
      removeItem: (k: string) => { delete _store[k] },
      clear:      () => { Object.keys(_store).forEach(k => delete _store[k]) },
      get length() { return Object.keys(_store).length },
      key:        (i: number) => Object.keys(_store)[i] ?? null,
    },
    writable: true,
  })
}
import { createMockState } from '../test-utils/createMockState'
import {
  initializeMonth,
  processEndOfMonth,
  processAfterYearEnd,
} from '../services/GameController'
import {
  selectEvent,
  processChoice,
  getAvailableChoices,
} from '../core/EventSystem'
import { calculateYearEndReview } from '../core/YearEndReviewSystem'
import { determineEnding } from '../core/PromotionSystem'
import { DAILY_EVENTS } from '../data/events/dailyEvents'
import type { GameState, AnnualRating, EraType, Month } from '../types/game'

// ==========================================
// Shared constants
// ==========================================

const BASE_YEAR = 2024
const TOTAL_MONTHS = 300

const VALID_RATINGS = new Set<AnnualRating>(['优秀', '称职', '基本称职', '不称职'])

const VALID_ENDINGS = new Set([
  'sky_high', 'pillar', 'safe_landing', 'unrecognized', 'fallen', 'burnout',
  'resigned', 'hidden_sage', 'peoples_servant', 'reformer', 'dream',
  'sidelined', 'pyrrhic_victory', 'perfect_life', 'road_not_taken',
])

// Era boundary table — mirrors src/data/eras.ts monthRange
const ERA_RANGES: Array<{ range: [number, number]; era: EraType }> = [
  { range: [1,   60],  era: 'development' },
  { range: [61,  120], era: 'transition' },
  { range: [121, 180], era: 'anti_corruption' },
  { range: [181, 240], era: 'new_normal' },
  { range: [241, 300], era: 'digital' },
]

function eraForMonth(m: number): EraType {
  for (const { range, era } of ERA_RANGES) {
    if (m >= range[0] && m <= range[1]) return era
  }
  return 'digital'
}

// ==========================================
// checkGameOver — mirrors real game logic
// ==========================================

function checkGameOver(state: GameState): string | null {
  const { stats, hidden } = state.player
  if (stats.health <= 0)     return 'health_zero'
  if (stats.political <= 0)  return 'political_zero'
  if (stats.impression <= 0) return 'impression_zero'
  if (stats.popularity <= 0) return 'popularity_zero'
  if (stats.risk >= 100)     return 'risk_max'
  const last2 = state.yearlyRatings.slice(-2)
  if (last2.length === 2 && last2.every(r => r === '不称职')) return 'fired'
  if (hidden.discipline > 80 && stats.risk > 70) return 'investigated'
  return null
}

// ==========================================
// advanceMonthTime — update clock and era on state
// ==========================================

function advanceMonthTime(state: GameState, m: number): void {
  state.player.totalMonths  = m
  state.player.totalYears   = Math.ceil(m / 12)
  state.player.age          = 25 + Math.floor((m - 1) / 12)
  state.time.month          = (((m - 1) % 12) + 1) as Month
  state.time.year           = BASE_YEAR + Math.floor((m - 1) / 12)
  state.time.stamina        = 10
  state.time.dayInMonth     = 1
  state.era                 = eraForMonth(m)   // keep EventSystem era-checks correct
}

// ==========================================
// keepAlive — floor stats to avoid unintended early game over
// Only used in tests that are NOT testing the game-over path.
// ==========================================

function keepAlive(state: GameState): void {
  const s = state.player.stats
  if (s.health     < 15) s.health     = 15
  if (s.political  < 10) s.political  = 10
  if (s.impression < 10) s.impression = 10
  if (s.popularity < 10) s.popularity = 10
  if (s.risk       > 88) s.risk       = 40
  const h = state.player.hidden
  if (h.discipline > 70) h.discipline = 20
}

// ==========================================
// simulateOneMonth — run a single month through the full pipeline
// Returns true when the game ends.
// ==========================================

function simulateOneMonth(
  state: GameState,
  m: number,
  stabilize = true,
): boolean {
  advanceMonthTime(state, m)
  initializeMonth(state)

  // --- Try one event ---
  const event = selectEvent(DAILY_EVENTS, state, [])
  if (event) {
    const choices = getAvailableChoices(event, state)
    if (choices.length > 0) {
      processChoice(choices[0], state)
      state.eventLog.push({
        month: state.time.month,
        year:  state.time.year,
        title: event.title,
        choiceText: choices[0].text,
        changes: [],
      })
      state.completedEventMap[event.id] = (state.completedEventMap[event.id] ?? 0) + 1
      state.choiceHistory.push({
        eventId:    event.id,
        choiceId:   choices[0].id,
        eventTitle: event.title,
        choiceText: choices[0].text,
        month:      m,
        year:       state.time.year,
        category:   event.category,
        narrativeTags: choices[0].narrativeTags ?? [],
      })
    }
  }

  if (stabilize) keepAlive(state)

  const result = processEndOfMonth(
    state,
    () => checkGameOver(state),
    () => {
      const review = calculateYearEndReview(state)
      state.yearlyRatings.push(review.rating)
      state.lastReviewResult = review
      state.statsHistory.push({ month: m, stats: { ...state.player.stats } })
      if (state.statsHistory.length > 36) {
        state.statsHistory = state.statsHistory.slice(-36)
      }
    },
  )

  if (result.gameOver) return true

  if (result.isYearEnd) {
    const outcome = processAfterYearEnd(state)
    if (outcome.victory) return true
  }

  return false
}

// ==========================================
// buildState — create a fresh, well-initialised game state
// ==========================================

function buildState(overrides: Parameters<typeof createMockState>[0] = {}): GameState {
  return createMockState({
    player: {
      totalMonths: 0,
      totalYears:  0,
      yearsInRank: 0,
      age: 25,
      stats: {
        health: 80, political: 55, impression: 55, popularity: 55,
        teamwork: 55, ability: 55, achievement: 10, risk: 15,
      },
    },
    time: { year: BASE_YEAR, month: 1 as Month, stamina: 10, dayInMonth: 1 },
    era: 'development',
    ...overrides,
  } as any)
}

// ==========================================
// Shared simulation — run ONCE, assert many times
//
// This is the main E2E simulation. All assertions that need a
// completed-game snapshot draw from these shared results rather
// than re-running 300 months themselves.
// ==========================================

interface SimResult {
  state: GameState
  erasSeen: Set<EraType>
  statViolations: string[]
  endedAtMonth: number
  endingFromLoop: string | undefined
  initialNPCRels: Array<{ id: string; rel: number }>
}

// ==========================================
// Test suite — all draw from shared simulation
// ==========================================

describe('E2E: Full Game Lifecycle', () => {
  let shared: SimResult | undefined

  beforeAll(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)

    const state = buildState()

    // Record initial NPC relationships before simulation starts
    const initialNPCRels = state.npcs.map(n => ({ id: n.templateId, rel: n.relationship }))

    const erasSeen = new Set<EraType>()
    const statViolations: string[] = []
    let endedAtMonth = TOTAL_MONTHS
    let endingFromLoop: string | undefined

    for (let m = 1; m <= TOTAL_MONTHS; m++) {
      // Record era BEFORE advanceMonthTime updates it (to catch month 1)
      erasSeen.add(eraForMonth(m))

      const ended = simulateOneMonth(state, m)

      // Validate stats every month
      const { stats, hidden } = state.player
      const visibleStats = ['health', 'political', 'impression', 'popularity',
                            'teamwork', 'ability', 'achievement', 'risk'] as const
      for (const key of visibleStats) {
        if (stats[key] < 0 || stats[key] > 100) {
          statViolations.push(`month ${m}: ${key}=${stats[key]} out of [0,100]`)
        }
      }
      if (hidden.luck < -30 || hidden.luck > 30) {
        statViolations.push(`month ${m}: luck=${hidden.luck} out of [-30,30]`)
      }
      if (hidden.faction < -100 || hidden.faction > 100) {
        statViolations.push(`month ${m}: faction=${hidden.faction} out of [-100,100]`)
      }
      for (const key of ['burnout', 'network', 'orgScore', 'discipline', 'family', 'mentality'] as const) {
        if (hidden[key] < 0 || hidden[key] > 100) {
          statViolations.push(`month ${m}: ${key}=${hidden[key]} out of [0,100]`)
        }
      }
      if (hidden.stains < 0) {
        statViolations.push(`month ${m}: stains=${hidden.stains} is negative`)
      }

      if (ended) {
        endedAtMonth = m
        endingFromLoop = determineEnding(state)
        break
      }
    }

    shared = { state, erasSeen, statViolations, endedAtMonth, endingFromLoop, initialNPCRels }
  })

  afterAll(() => {
    vi.restoreAllMocks()
    shared = undefined
  })

  // ------------------------------------------
  // 1. Full run completes without errors
  // ------------------------------------------
  it('completes a full 300-month game without errors', () => {
    expect(shared).toBeDefined()
    // If we reached here without the beforeAll throwing, it passed
    expect(shared!.state.player.totalMonths).toBeGreaterThan(0)
  })

  // ------------------------------------------
  // 2. Stats remain within valid ranges throughout
  // ------------------------------------------
  it('all stats remain within valid ranges throughout the game', () => {
    expect(shared!.statViolations).toEqual([])
  })

  // ------------------------------------------
  // 3. All 5 eras are visited over 300 months
  // ------------------------------------------
  it('eras transition correctly over 300 months', () => {
    const { erasSeen } = shared!
    expect(erasSeen.has('development')).toBe(true)
    expect(erasSeen.has('transition')).toBe(true)
    expect(erasSeen.has('anti_corruption')).toBe(true)
    expect(erasSeen.has('new_normal')).toBe(true)
    expect(erasSeen.has('digital')).toBe(true)
  })

  // ------------------------------------------
  // 4. Era mapping is correct at key month boundaries
  // ------------------------------------------
  it('era is correct for known month checkpoints', () => {
    const checkpoints: Array<[number, EraType]> = [
      [1,   'development'],
      [60,  'development'],
      [61,  'transition'],
      [120, 'transition'],
      [121, 'anti_corruption'],
      [180, 'anti_corruption'],
      [181, 'new_normal'],
      [240, 'new_normal'],
      [241, 'digital'],
      [300, 'digital'],
    ]
    for (const [month, expectedEra] of checkpoints) {
      expect(eraForMonth(month)).toBe(expectedEra)
    }
  })

  // ------------------------------------------
  // 5. At least one promotion occurs
  //    (uses a separate high-stats run to guarantee eligibility)
  // ------------------------------------------
  it('at least one promotion occurs in 300 months', { timeout: 30000 }, () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)

    const state = buildState({
      player: {
        totalMonths: 0,
        yearsInRank: 0,
        stats: {
          health: 90, political: 80, impression: 85, popularity: 75,
          teamwork: 75, ability: 85, achievement: 75, risk: 8,
        },
        hidden: {
          orgScore: 75, network: 65, stains: 0,
          burnout: 5, family: 75, mentality: 80,
          luck: 0, discipline: 2, faction: 0,
          tags: [] as any[],
        },
      } as any,
    })

    const startRankId = state.player.rankId
    for (let m = 1; m <= TOTAL_MONTHS; m++) {
      const ended = simulateOneMonth(state, m)
      if (ended) break
    }
    expect(state.player.rankId).not.toBe(startRankId)
  })

  // ------------------------------------------
  // 6. Year-end reviews produce valid AnnualRating values
  // ------------------------------------------
  it('year-end reviews produce valid ratings', () => {
    const { state } = shared!
    expect(state.yearlyRatings.length).toBeGreaterThan(0)
    for (const rating of state.yearlyRatings) {
      expect(VALID_RATINGS.has(rating)).toBe(true)
    }
  })

  // ------------------------------------------
  // 7. NPC relationships changed during simulation
  // ------------------------------------------
  it('NPC relationships change over time', () => {
    const { state, initialNPCRels } = shared!
    const changedCount = state.npcs.filter(npc => {
      const initial = initialNPCRels.find(r => r.id === npc.templateId)
      return initial !== undefined && npc.relationship !== initial.rel
    }).length
    expect(changedCount).toBeGreaterThan(0)
  })

  // ------------------------------------------
  // 8. Diary entries are generated (max 24)
  // ------------------------------------------
  it('diary entries are generated and capped at 24', () => {
    const { state } = shared!
    expect(state.diary.length).toBeGreaterThan(0)
    expect(state.diary.length).toBeLessThanOrEqual(24)
  })

  // ------------------------------------------
  // 9. Story route is determined
  // ------------------------------------------
  it('story route is determined by end of simulation', () => {
    const { state } = shared!
    expect(state.currentRoute).toBeTruthy()
    expect(typeof state.currentRoute).toBe('string')
    expect(state.currentRoute.length).toBeGreaterThan(0)
  })

  // ------------------------------------------
  // 10. Game produces a valid ending
  // ------------------------------------------
  it('game produces a valid ending', () => {
    const { state, endingFromLoop } = shared!
    const ending = endingFromLoop ?? determineEnding(state)
    expect(typeof ending).toBe('string')
    expect(VALID_ENDINGS.has(ending)).toBe(true)
  })

  // ------------------------------------------
  // 11. Event log grows over time
  // ------------------------------------------
  it('event log grows over time', () => {
    const { state } = shared!
    expect(state.eventLog.length).toBeGreaterThan(0)
  })

  // ------------------------------------------
  // 12. Stats history is tracked and capped at 36
  // ------------------------------------------
  it('stats history is tracked and capped at 36 entries', () => {
    const { state } = shared!
    expect(state.statsHistory.length).toBeGreaterThan(0)
    expect(state.statsHistory.length).toBeLessThanOrEqual(36)
    for (const entry of state.statsHistory) {
      expect(typeof entry.month).toBe('number')
      expect(entry.month).toBeGreaterThan(0)
      expect(typeof entry.stats.health).toBe('number')
    }
  })

  // ------------------------------------------
  // 13. Works with 'grassroots' origin (isolated short run)
  // ------------------------------------------
  it('works with grassroots origin', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const state = buildState({ player: { origin: 'grassroots' } as any })

    expect(() => {
      for (let m = 1; m <= 60; m++) {
        simulateOneMonth(state, m)
      }
    }).not.toThrow()

    expect(state.player.origin).toBe('grassroots')
    expect(state.player.totalMonths).toBe(60)
  })

  // ------------------------------------------
  // 14. Works with 'hard' difficulty (isolated short run)
  // ------------------------------------------
  it('works with hard difficulty without crashing', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const state = buildState({ difficulty: 'hard' } as any)

    expect(() => {
      for (let m = 1; m <= 60; m++) {
        simulateOneMonth(state, m, true /* stabilize */)
      }
    }).not.toThrow()

    expect(state.difficulty).toBe('hard')
  })

  // ------------------------------------------
  // 15. Handles game over mid-game gracefully
  // ------------------------------------------
  it('handles game over mid-game gracefully', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99)

    const state = buildState({
      player: {
        totalMonths: 0,
        yearsInRank: 0,
        stats: {
          health: 3,     // Near zero — health decay will trigger health_zero quickly
          political: 50, impression: 50, popularity: 50,
          teamwork: 50, ability: 50, achievement: 10, risk: 15,
        },
      } as any,
    })

    let gameOverMonth: number | null = null
    let gameOverReason: string | null = null

    for (let m = 1; m <= TOTAL_MONTHS; m++) {
      advanceMonthTime(state, m)
      initializeMonth(state)
      // Deliberately no keepAlive — let health drain to zero

      const result = processEndOfMonth(
        state,
        () => checkGameOver(state),
        () => {
          const review = calculateYearEndReview(state)
          state.yearlyRatings.push(review.rating)
          state.lastReviewResult = review
        },
      )

      if (result.gameOver) {
        gameOverMonth = m
        gameOverReason = result.gameOverEnding ?? null
        break
      }
    }

    expect(gameOverMonth).not.toBeNull()
    expect(gameOverMonth!).toBeLessThan(TOTAL_MONTHS)
    expect(gameOverReason).not.toBeNull()
    expect(VALID_ENDINGS.has(gameOverReason!)).toBe(true)
  })
})
