// ==========================================
// Integration: Game Over Paths & Ending Determination
// ==========================================
//
// Tests checkGameOver() via the Pinia store and determineEnding() from
// PromotionSystem.ts. All conditions verified against the actual source
// — do not adjust thresholds without reading the source files first.

import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useGameStore } from '../stores/gameStore'
import { determineEnding } from '../core/PromotionSystem'
import { createMockState } from '../test-utils/createMockState'

// ==========================================
// Helpers
// ==========================================

/**
 * Bootstrap a fresh store and overwrite its internal state via a
 * createMockState snapshot.  Returns the store so tests can call
 * checkGameOver() directly.
 */
function buildStore(overrides?: Parameters<typeof createMockState>[0]) {
  const store = useGameStore()
  // Replace the reactive state with our controlled snapshot
  Object.assign(store.state, createMockState(overrides))
  return store
}

// ==========================================
// checkGameOver — game over conditions
// ==========================================

describe('Integration: Game Over Paths', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  // ----------------------------------------
  // Stat-based game-over triggers
  // ----------------------------------------

  describe('game over conditions', () => {
    it('triggers health_zero when health reaches 0', () => {
      const store = buildStore({ player: { stats: { health: 0 } } })
      expect(store.checkGameOver()).toBe('health_zero')
    })

    it('does not trigger health_zero when health is 1', () => {
      const store = buildStore({ player: { stats: { health: 1 } } })
      const result = store.checkGameOver()
      expect(result).not.toBe('health_zero')
    })

    it('triggers political_zero when political reaches 0', () => {
      const store = buildStore({ player: { stats: { health: 80, political: 0 } } })
      expect(store.checkGameOver()).toBe('political_zero')
    })

    it('triggers impression_zero when impression reaches 0', () => {
      const store = buildStore({ player: { stats: { health: 80, political: 50, impression: 0 } } })
      expect(store.checkGameOver()).toBe('impression_zero')
    })

    it('triggers popularity_zero when popularity reaches 0', () => {
      const store = buildStore({
        player: { stats: { health: 80, political: 50, impression: 50, popularity: 0 } },
      })
      expect(store.checkGameOver()).toBe('popularity_zero')
    })

    it('triggers risk_max when risk reaches 100', () => {
      const store = buildStore({ player: { stats: { risk: 100 } } })
      expect(store.checkGameOver()).toBe('risk_max')
    })

    it('does not trigger risk_max when risk is 99', () => {
      const store = buildStore({ player: { stats: { risk: 99 } } })
      const result = store.checkGameOver()
      expect(result).not.toBe('risk_max')
    })

    it('triggers investigated when discipline > 70 and risk > 60', () => {
      const store = buildStore({
        player: {
          stats: { risk: 61 },
          hidden: { discipline: 71 },
        },
      })
      expect(store.checkGameOver()).toBe('investigated')
    })

    it('does not trigger investigated when discipline is exactly 70 (boundary)', () => {
      // Condition is discipline > 70, so 70 should NOT trigger
      const store = buildStore({
        player: {
          stats: { risk: 75 },
          hidden: { discipline: 70 },
        },
      })
      expect(store.checkGameOver()).not.toBe('investigated')
    })

    it('does not trigger investigated when risk is exactly 60 (boundary)', () => {
      // Condition is risk > 60, so 60 should NOT trigger
      const store = buildStore({
        player: {
          stats: { risk: 60 },
          hidden: { discipline: 80 },
        },
      })
      expect(store.checkGameOver()).not.toBe('investigated')
    })

    it('triggers fired when last 2 yearlyRatings are both 不称职', () => {
      const store = buildStore()
      // Inject two consecutive 不称职 ratings
      store.state.yearlyRatings = ['称职', '不称职', '不称职']
      expect(store.checkGameOver()).toBe('fired')
    })

    it('does not trigger fired with only one 不称职 in last 2 ratings', () => {
      const store = buildStore()
      store.state.yearlyRatings = ['不称职', '称职']
      expect(store.checkGameOver()).not.toBe('fired')
    })

    it('does not trigger fired when the most recent 不称职 is not consecutive', () => {
      const store = buildStore()
      // Last 2: '基本称职', '不称职' — only one 不称职
      store.state.yearlyRatings = ['不称职', '不称职', '基本称职', '不称职']
      expect(store.checkGameOver()).not.toBe('fired')
    })

    it('returns null when all stats are healthy', () => {
      const store = buildStore({
        player: {
          stats: {
            health: 80, political: 60, impression: 60,
            popularity: 55, risk: 20,
          },
          hidden: { discipline: 10 },
        },
      })
      store.state.yearlyRatings = ['称职']
      expect(store.checkGameOver()).toBeNull()
    })
  })

  // ==========================================
  // determineEnding — ending determination
  // ==========================================
  //
  // determineEnding() is a pure function that takes a GameState snapshot.
  // Conditions are checked in priority order — higher-priority checks
  // (easter eggs, then high-rank endings) shadow lower-priority ones.

  describe('ending determination', () => {
    it('determines sky_high for rank 7 with no stains', () => {
      // sky_high: rank.level >= 7 && stains === 0
      const state = createMockState({
        player: {
          rankId: 'deputy_bureau',    // level 7
          hidden: { stains: 0 },
          stats: {
            health: 80, political: 70, impression: 70,
            popularity: 60, ability: 70, achievement: 60,
            teamwork: 60, risk: 10,
          },
        },
      })
      expect(determineEnding(state)).toBe('sky_high')
    })

    it('sky_high is blocked when stains > 0 at rank 7', () => {
      // Falls through to pyrrhic_victory or pillar depending on family
      const state = createMockState({
        player: {
          rankId: 'deputy_bureau',    // level 7
          hidden: { stains: 1, family: 60 },
          stats: {
            health: 80, political: 70, impression: 70,
            popularity: 60, ability: 70, achievement: 60,
            teamwork: 60, risk: 10,
          },
        },
      })
      expect(determineEnding(state)).not.toBe('sky_high')
    })

    it('determines pillar ending for rank 5 (副处长) without perfect_life or pyrrhic_victory conditions', () => {
      // pillar: rank.level >= 5, family >= 20, and perfect_life conditions not met
      const state = createMockState({
        player: {
          rankId: 'deputy_division',  // level 5
          hidden: { stains: 0, family: 40 },
          stats: {
            health: 60, political: 55, impression: 55,
            popularity: 55, ability: 55, achievement: 55,
            teamwork: 55, risk: 10,
          },
        },
      })
      expect(determineEnding(state)).toBe('pillar')
    })

    it('determines pillar for rank 6 (处长) as well', () => {
      const state = createMockState({
        player: {
          rankId: 'full_division',    // level 6
          hidden: { stains: 0, family: 40 },
          stats: {
            health: 60, political: 55, impression: 55,
            popularity: 55, ability: 55, achievement: 55,
            teamwork: 55, risk: 10,
          },
        },
      })
      expect(determineEnding(state)).toBe('pillar')
    })

    it('determines safe_landing for rank 3 with good health and family', () => {
      // safe_landing: rank.level >= 3 && health > 60 && family > 60
      const state = createMockState({
        player: {
          rankId: 'section_chief',    // level 3
          hidden: { family: 65, stains: 0 },
          stats: {
            health: 65, political: 55, impression: 45,
            popularity: 35, ability: 55, achievement: 45,
            teamwork: 50, risk: 20,
          },
        },
      })
      expect(determineEnding(state)).toBe('safe_landing')
    })

    it('determines hidden_sage when consecutiveEasyChoices >= 24', () => {
      // hidden_sage is checked first — highest priority easter egg
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 24 },
      })
      expect(determineEnding(state)).toBe('hidden_sage')
    })

    it('does not trigger hidden_sage at 23 easy choices', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 23 },
      })
      expect(determineEnding(state)).not.toBe('hidden_sage')
    })

    it('determines peoples_servant with achievement < 30 and popularity > 90', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          stats: {
            health: 80, political: 50, impression: 50,
            popularity: 95, ability: 50, achievement: 25,
            teamwork: 50, risk: 10,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('peoples_servant')
    })

    it('does not trigger peoples_servant when achievement is 30 (boundary)', () => {
      // Condition is achievement < 30, so exactly 30 should NOT match
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          stats: {
            health: 80, political: 50, impression: 50,
            popularity: 95, ability: 50, achievement: 30,
            teamwork: 50, risk: 10,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).not.toBe('peoples_servant')
    })

    it('determines dream ending when luck <= -25', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          hidden: { luck: -25, stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('dream')
    })

    it('determines fallen with risk >= 90', () => {
      // fallen: risk >= 90 || discipline > 80
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          stats: {
            health: 50, political: 50, impression: 50,
            popularity: 50, ability: 50, achievement: 50,
            teamwork: 50, risk: 90,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('fallen')
    })

    it('determines fallen with discipline > 80 even without high risk', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          stats: {
            health: 50, political: 50, impression: 50,
            popularity: 50, ability: 50, achievement: 50,
            teamwork: 50, risk: 20,
          },
          hidden: { discipline: 81, stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('fallen')
    })

    it('determines burnout when health < 10', () => {
      // burnout ending: health < 10
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          stats: {
            health: 9, political: 50, impression: 50,
            popularity: 50, ability: 50, achievement: 50,
            teamwork: 50, risk: 20,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('burnout')
    })

    it('determines sidelined with low impression and low risk', () => {
      // sidelined: impression < 30 && risk < 40
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          totalMonths: 60,
          stats: {
            health: 60, political: 50, impression: 25,
            popularity: 50, ability: 50, achievement: 50,
            teamwork: 50, risk: 35,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('sidelined')
    })

    it('determines road_not_taken after 280+ months at rank 1 or 2', () => {
      // road_not_taken: totalMonths >= 280 && rank.level <= 2
      const state = createMockState({
        player: {
          rankId: 'clerk_1',           // level 1
          totalMonths: 285,
          stats: {
            health: 60, political: 50, impression: 40,
            popularity: 40, ability: 55, achievement: 40,
            teamwork: 50, risk: 20,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('road_not_taken')
    })

    it('does not trigger road_not_taken before 280 months', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          totalMonths: 279,
          stats: {
            health: 60, political: 50, impression: 40,
            popularity: 40, ability: 55, achievement: 40,
            teamwork: 50, risk: 20,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).not.toBe('road_not_taken')
    })

    it('determines unrecognized with ability > 80 at rank <= 2', () => {
      // unrecognized: rank.level <= 2 && ability > 80
      const state = createMockState({
        player: {
          rankId: 'clerk_1',           // level 1
          totalMonths: 60,
          stats: {
            health: 70, political: 50, impression: 50,
            popularity: 50, ability: 85, achievement: 50,
            teamwork: 50, risk: 15,
          },
          hidden: { stains: 0 },
        },
      })
      expect(determineEnding(state)).toBe('unrecognized')
    })

    it('determines pyrrhic_victory for rank 5+ with family < 20', () => {
      // pyrrhic_victory: rank.level >= 5 && family < 20
      const state = createMockState({
        player: {
          rankId: 'deputy_division',  // level 5
          hidden: { stains: 0, family: 15 },
          stats: {
            health: 65, political: 60, impression: 60,
            popularity: 55, ability: 65, achievement: 65,
            teamwork: 60, risk: 10,
          },
        },
      })
      expect(determineEnding(state)).toBe('pyrrhic_victory')
    })

    it('determines perfect_life for rank 5+ with all stats balanced', () => {
      // perfect_life: rank >= 5, health >= 70, family >= 70,
      //   political/impression/popularity/teamwork/ability all >= 50
      const state = createMockState({
        player: {
          rankId: 'deputy_division',  // level 5
          hidden: { stains: 0, family: 75, mentality: 70 },
          stats: {
            health: 75, political: 55, impression: 60,
            popularity: 55, ability: 55, achievement: 55,
            teamwork: 55, risk: 10,
          },
        },
      })
      expect(determineEnding(state)).toBe('perfect_life')
    })
  })
})
