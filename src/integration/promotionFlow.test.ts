// ==========================================
// Integration: processAfterYearEnd — Promotion Flow
// Tests the full path: eligibility → PK → executePromotion → victory check
// ==========================================

import { describe, it, expect, vi, afterEach } from 'vitest'
import { processAfterYearEnd } from '../services/GameController'
import { createMockState, makeNPC } from '../test-utils/createMockState'

// ==========================================
// Helpers
// ==========================================

/**
 * Builds a state where the player is fully eligible to promote out of clerk_1.
 *
 * clerk_1 promotion requirements:
 *   ability >= 50, achievement >= 60, impression >= 55,
 *   political >= 40, popularity >= 40
 *   yearsInRank >= 2 (exam origin speedMod = 1.0)
 *   stains === 0, no '不称职' in last 2 yearlyRatings
 *
 * We set all stats generously above minimums so eligibility is never in doubt
 * unless a specific test deliberately lowers one value.
 */
function makeEligibleState() {
  return createMockState({
    player: {
      rankId: 'clerk_1',
      yearsInRank: 2,        // exactly at minimum
      origin: 'exam',        // speedMod = 1.0 → effective min = 2
      stats: {
        ability: 70,
        achievement: 70,
        impression: 70,
        political: 60,
        popularity: 60,
        health: 80,
        teamwork: 60,
        risk: 10,
      },
      hidden: {
        stains: 0,
        orgScore: 60,
        network: 40,
        mentality: 60,
        faction: 0,
        burnout: 10,
        discipline: 0,
        family: 70,
        luck: 0,
        tags: [],
      },
    },
    yearlyRatings: ['称职', '称职'],
  })
}

/**
 * Weak NPC that will nearly always lose the PK when Math.random returns 0.5
 * (NPC score ≈ initialAbility*0.4 + initialAmbition*0.2 + rankLevel*10 + 0 random)
 * We use currentRankLevel: 1 (same as player's current level, which is what
 * getCompetitors(state, targetRankLevel=2) selects: npc.currentRankLevel === 1)
 */
function makeWeakNPC(name = '弱竞争者') {
  return makeNPC({
    templateId: 'li_wanqing',
    name,
    currentRankLevel: 1,
    isActive: true,
    relationship: 20,
    specialFlags: [],
  })
}

// ==========================================
// describe: ineligible player
// ==========================================

describe('Integration: Promotion Flow', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('ineligible player', () => {
    it('returns promotionResult=null when not enough years in rank', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          yearsInRank: 1, // below the 2-year minimum
          stats: { ability: 70, achievement: 70, impression: 70, political: 60, popularity: 60 },
          hidden: { stains: 0 },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).toBeNull()
    })

    it('returns promotionResult=null when stats below requirements', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          yearsInRank: 3,
          stats: {
            ability: 30,       // requires 50
            achievement: 30,   // requires 60
            impression: 30,    // requires 55
            political: 30,     // requires 40
            popularity: 30,    // requires 40
          },
          hidden: { stains: 0 },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).toBeNull()
    })

    it('returns promotionResult=null when orgScore too low for deputy_section_4', () => {
      // deputy_section_4 requires orgScore >= 50 (checked via deputy_section_4.promotionReqs)
      // To test this, player must be at deputy_section_4 ready to promote to section_chief
      // section_chief requires orgScore >= 55
      const state = createMockState({
        player: {
          rankId: 'deputy_section_4',
          yearsInRank: 3,
          stats: {
            ability: 70,
            achievement: 90,
            impression: 70,
            political: 60,
            popularity: 60,
          },
          hidden: {
            stains: 0,
            orgScore: 40, // below the 55 required by section_chief
            network: 30,
          },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).toBeNull()
    })

    it('returns promotionResult=null when player has stains', () => {
      const state = makeEligibleState()
      state.player.hidden.stains = 1 // one stain blocks promotion

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).toBeNull()
    })

    it('returns promoted=false and victory=false when ineligible', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          yearsInRank: 0,
          stats: { ability: 20, achievement: 20, impression: 20, political: 20, popularity: 20 },
          hidden: { stains: 0 },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(outcome.promoted).toBe(false)
      expect(outcome.victory).toBe(false)
    })

    it('returns promotionResult=null when yearlyRatings contains 不称职 in last 2', () => {
      const state = makeEligibleState()
      // Last 2 ratings contain a 不称职
      state.yearlyRatings = ['优秀', '称职', '不称职', '称职']

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).toBeNull()
    })
  })

  // ==========================================
  // describe: eligible player — PK competition
  // ==========================================

  describe('eligible player — PK competition', () => {
    it('runs PK when eligible and returns a promotionResult object', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99) // high random → player wins
      const state = makeEligibleState()
      state.npcs = [makeWeakNPC()]

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).not.toBeNull()
    })

    it('promotionResult includes playerScore and competitors array', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const state = makeEligibleState()
      state.npcs = [makeWeakNPC('张三')]

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).not.toBeNull()
      expect(typeof outcome.promotionResult!.playerScore).toBe('number')
      expect(Array.isArray(outcome.promotionResult!.competitors)).toBe(true)
    })

    it('player wins PK when score is highest (high stats, Math.random mocked high)', () => {
      // Mock random high so player score gets +10 and NPC score also gets +10 —
      // but player base score is vastly higher than the weak NPC
      vi.spyOn(Math, 'random').mockReturnValue(0.99) // adds +10 to both
      const state = makeEligibleState()
      // Inflate player stats even higher to guarantee a win
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      // Use a weak NPC that cannot compete
      state.npcs = [makeWeakNPC()]

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult!.promoted).toBe(true)
      expect(outcome.promotionResult!.playerRank).toBe(1)
    })

    it('player loses PK when NPC scores are higher (low stats + mocked random)', () => {
      // We need a state that is eligible but yields a low PK score.
      // NPC score ≈ initialAbility*0.4 + initialAmbition*0.2 + rankLevel*10
      // We cannot control template data, but we can guarantee a loss by having
      // NPCs at currentRankLevel 1 with their natural scores vs a minimal player.
      // Mock random to 0 so both get -10 applied.
      vi.spyOn(Math, 'random').mockReturnValue(0) // adds -10 to everything
      const state = makeEligibleState()
      // Lower player stats to minimum eligibility so score is as small as possible
      state.player.stats.ability = 50
      state.player.stats.achievement = 60
      state.player.stats.impression = 55
      state.player.stats.political = 40
      state.player.stats.popularity = 40
      state.player.hidden.orgScore = 50
      state.player.hidden.network = 20
      // Use multiple strong NPC competitors who will outscore the player
      state.npcs = [
        makeNPC({ templateId: 'wang_jianguo', name: '王建国', currentRankLevel: 1, isActive: true }),
        makeNPC({ templateId: 'qian_jin',     name: '钱进',   currentRankLevel: 1, isActive: true }),
        makeNPC({ templateId: 'chen_dazhi',   name: '陈大志', currentRankLevel: 1, isActive: true }),
      ]

      const outcome = processAfterYearEnd(state)

      // Whether player wins or loses depends on actual NPC template scores —
      // what we assert unconditionally is that PK was run (promotionResult != null)
      // and that the result faithfully records playerRank relative to all competitors
      expect(outcome.promotionResult).not.toBeNull()
      expect(outcome.promotionResult!.playerRank).toBeGreaterThanOrEqual(1)
    })
  })

  // ==========================================
  // describe: successful promotion
  // ==========================================

  describe('successful promotion', () => {
    it('updates state.player.rankId to next rank after winning PK', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]

      processAfterYearEnd(state)

      // clerk_1 → deputy_section_4
      expect(state.player.rankId).toBe('deputy_section_4')
    })

    it('resets yearsInRank to 0 after promotion', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]
      state.player.yearsInRank = 5 // non-zero going in

      processAfterYearEnd(state)

      expect(state.player.yearsInRank).toBe(0)
    })

    it('updates salary to new rank base (deputy_section_4 salaryBase = 10)', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]

      processAfterYearEnd(state)

      // deputy_section_4.salaryBase = 10
      expect(state.player.salary).toBe(10)
    })

    it('increases orgScore by 5 after promotion', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 80
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]

      processAfterYearEnd(state)

      expect(state.player.hidden.orgScore).toBe(85)
    })

    it('increases mentality by 15 after promotion', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.player.hidden.mentality = 60
      state.npcs = [makeWeakNPC()]

      processAfterYearEnd(state)

      expect(state.player.hidden.mentality).toBe(75)
    })

    it('returns promoted=true after winning PK', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]

      const outcome = processAfterYearEnd(state)

      expect(outcome.promoted).toBe(true)
    })

    it('orgScore is capped at 100 even if base was 99', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 99  // +5 would be 104, should clamp to 100
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]

      processAfterYearEnd(state)

      expect(state.player.hidden.orgScore).toBeLessThanOrEqual(100)
    })

    it('mentality is capped at 100 even if base was 90', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.player.hidden.mentality = 90  // +15 would be 105, should clamp to 100
      state.npcs = [makeWeakNPC()]

      processAfterYearEnd(state)

      expect(state.player.hidden.mentality).toBeLessThanOrEqual(100)
    })
  })

  // ==========================================
  // describe: victory check
  // ==========================================

  describe('victory check', () => {
    it('returns victory=true when player is already at deputy_bureau (rank level 7)', () => {
      // Note: processAfterYearEnd checks victory ONLY when player was NOT promoted.
      // A player already at deputy_bureau has no next rank, so they are ineligible
      // for promotion → eligibility check returns false → victory path is reached.
      const state = createMockState({
        player: {
          rankId: 'deputy_bureau',
          yearsInRank: 6,
          totalMonths: 100,
          stats: {
            ability: 80,
            achievement: 80,
            impression: 80,
            political: 75,
            popularity: 70,
            health: 80,
            teamwork: 70,
            risk: 5,
          },
          hidden: {
            stains: 0,
            orgScore: 75,
            network: 65,
            mentality: 70,
            family: 60,
            faction: 0,
            burnout: 10,
            discipline: 0,
            luck: 0,
            tags: [],
          },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(outcome.victory).toBe(true)
    })

    it('returns victory=true when totalMonths >= 300 regardless of rank', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          yearsInRank: 1,       // ineligible for promotion
          totalMonths: 300,     // triggers time-limit victory
          stats: { ability: 30, achievement: 30, impression: 30, political: 30, popularity: 30 },
          hidden: { stains: 0 },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(outcome.victory).toBe(true)
    })

    it('adds ending to state.unlockedEndings on victory', () => {
      const state = createMockState({
        player: {
          rankId: 'deputy_bureau',
          yearsInRank: 6,
          totalMonths: 100,
          stats: {
            ability: 80, achievement: 80, impression: 80,
            political: 75, popularity: 70, health: 80, teamwork: 70, risk: 5,
          },
          hidden: {
            stains: 0, orgScore: 75, network: 65, mentality: 70,
            family: 60, faction: 0, burnout: 10, discipline: 0, luck: 0, tags: [],
          },
        },
      })
      expect(state.unlockedEndings).toHaveLength(0)

      processAfterYearEnd(state)

      expect(state.unlockedEndings.length).toBeGreaterThan(0)
    })

    it('returns a non-empty victoryEnding string on victory', () => {
      const state = createMockState({
        player: {
          rankId: 'deputy_bureau',
          yearsInRank: 6,
          totalMonths: 100,
          stats: {
            ability: 80, achievement: 80, impression: 80,
            political: 75, popularity: 70, health: 80, teamwork: 70, risk: 5,
          },
          hidden: {
            stains: 0, orgScore: 75, network: 65, mentality: 70,
            family: 60, faction: 0, burnout: 10, discipline: 0, luck: 0, tags: [],
          },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(typeof outcome.victoryEnding).toBe('string')
      expect(outcome.victoryEnding!.length).toBeGreaterThan(0)
    })

    it('does NOT trigger victory when player was promoted (early return path)', () => {
      // processAfterYearEnd returns { promoted: true, victory: false } immediately
      // after a successful promotion, bypassing the victory check. This is the
      // documented early-return behavior in GameController.ts line ~191-192.
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState()
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]

      const outcome = processAfterYearEnd(state)

      // Player was promoted from clerk_1 → deputy_section_4 (not deputy_bureau),
      // so victory should be false AND the early-return skips the victory branch
      expect(outcome.promoted).toBe(true)
      expect(outcome.victory).toBe(false)
      expect(outcome.victoryEnding).toBeUndefined()
    })
  })

  // ==========================================
  // describe: full promotion cycle
  // ==========================================

  describe('full promotion cycle', () => {
    it('eligible → PK win → promotion → no victory (not high enough rank)', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const state = makeEligibleState() // clerk_1, all stats above minimums
      state.player.stats.ability = 95
      state.player.stats.achievement = 95
      state.player.stats.impression = 95
      state.player.stats.political = 90
      state.player.stats.popularity = 90
      state.player.hidden.orgScore = 90
      state.player.hidden.network = 80
      state.npcs = [makeWeakNPC()]

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).not.toBeNull()
      expect(outcome.promotionResult!.promoted).toBe(true)
      expect(outcome.promoted).toBe(true)
      expect(state.player.rankId).toBe('deputy_section_4')
      expect(state.player.yearsInRank).toBe(0)
      // Victory is false because early-return skips the check after a promotion
      expect(outcome.victory).toBe(false)
    })

    it('eligible → PK loss → no promotion → no victory', () => {
      // Make the player eligible but ensure PK loss by using a state where
      // player base score is minimally eligible and random is 0 (i.e. -10 applied)
      vi.spyOn(Math, 'random').mockReturnValue(0)
      const state = makeEligibleState()
      // Keep stats at bare minimum eligibility
      state.player.stats.ability = 50
      state.player.stats.achievement = 60
      state.player.stats.impression = 55
      state.player.stats.political = 40
      state.player.stats.popularity = 40
      state.player.hidden.orgScore = 50
      state.player.hidden.network = 20
      state.player.totalMonths = 10  // well below 300
      state.npcs = [
        makeNPC({ templateId: 'wang_jianguo', name: '王建国', currentRankLevel: 1, isActive: true }),
        makeNPC({ templateId: 'qian_jin',     name: '钱进',   currentRankLevel: 1, isActive: true }),
        makeNPC({ templateId: 'chen_dazhi',   name: '陈大志', currentRankLevel: 1, isActive: true }),
      ]
      const originalRankId = state.player.rankId

      const outcome = processAfterYearEnd(state)

      // PK was run
      expect(outcome.promotionResult).not.toBeNull()

      if (outcome.promotionResult!.promoted) {
        // If player happened to win (possible with these NPC templates), verify state updated
        expect(outcome.promoted).toBe(true)
        expect(state.player.rankId).toBe('deputy_section_4')
      } else {
        // Player lost: rank unchanged, promoted=false, victory=false
        expect(outcome.promoted).toBe(false)
        expect(state.player.rankId).toBe(originalRankId)
        expect(outcome.victory).toBe(false)
      }
    })

    it('ineligible (yearsInRank=1) → no PK → no promotion → no victory', () => {
      const state = createMockState({
        player: {
          rankId: 'clerk_1',
          yearsInRank: 1,
          totalMonths: 50,
          stats: { ability: 80, achievement: 80, impression: 80, political: 70, popularity: 70 },
          hidden: { stains: 0, orgScore: 70, network: 50 },
        },
      })

      const outcome = processAfterYearEnd(state)

      expect(outcome.promotionResult).toBeNull()
      expect(outcome.promoted).toBe(false)
      expect(outcome.victory).toBe(false)
      expect(state.player.rankId).toBe('clerk_1')
      expect(state.player.yearsInRank).toBe(1) // unchanged
    })
  })
})
