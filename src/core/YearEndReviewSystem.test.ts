// ==========================================
// YearEndReviewSystem — Comprehensive Tests
// ==========================================

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { calculateYearEndReview } from './YearEndReviewSystem'
import { createMockState, makeNPC } from '../test-utils/createMockState'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Build a minimal EventLogEntry for the given year.
 * delta > 5 on a non-risk stat => highlight candidate.
 */
function makeLogEntry(
  year: number,
  title: string,
  delta = 0,
  stat: string = 'ability',
) {
  return {
    month: 6,
    year,
    title,
    choiceText: '选择了A',
    changes: [{ stat: stat as any, delta, reason: 'test' }],
  }
}

// Suppress Math.random randomness so NPC scores are deterministic.
// calculateNPCReviewScore = round(50 + rankLevel*5 + random*20-10)
// With Math.random() = 0.5 => offset = 0.5*20-10 = 0, so score = 50 + rankLevel*5
function lockRandom(value = 0.5) {
  return vi.spyOn(Math, 'random').mockReturnValue(value)
}

// ---------------------------------------------------------------------------
// describe('YearEndReviewSystem')
// ---------------------------------------------------------------------------

describe('YearEndReviewSystem', () => {
  let randomSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    randomSpy = lockRandom(0.5)
  })

  afterEach(() => {
    randomSpy.mockRestore()
  })

  // =========================================================================
  // Dimension calculations
  // =========================================================================

  describe('dimension calculations', () => {
    // -----------------------------------------------------------------------
    // 德 (Virtue)
    // -----------------------------------------------------------------------
    describe('virtue (德)', () => {
      it('calculates virtue score from default stats', () => {
        // political=50 *0.35=17.5  risk=20→(100-20)*0.25=20
        // teamwork=50*0.15=7.5  discipline=10→(100-10)*0.15=13.5
        // stains=0→100*0.1=10  sum=68.5→round=69
        // exam origin bonus=0, writing spec bonus=0 → final=69
        const state = createMockState()
        const result = calculateYearEndReview(state)
        const virtue = result.dimensions.find(d => d.key === '德')!
        expect(virtue.score).toBe(69)
      })

      it('increases virtue score with higher political and lower risk', () => {
        const state = createMockState({
          player: { stats: { political: 90, risk: 0, teamwork: 90 } },
        })
        const result = calculateYearEndReview(state)
        const virtue = result.dimensions.find(d => d.key === '德')!
        // political=90*0.35=31.5  (100-0)*0.25=25  teamwork=90*0.15=13.5
        // discipline=10→90*0.15=13.5  stains=0→100*0.1=10  sum=93.5→round=94
        expect(virtue.score).toBe(94)
      })

      it('reduces virtue score with stains', () => {
        const state = createMockState({
          player: { hidden: { stains: 3 } },
        })
        const result = calculateYearEndReview(state)
        const virtue = result.dimensions.find(d => d.key === '德')!
        // stains=3 → max(0,100-60)=40, *0.1=4 (instead of 10)
        // sum = 17.5+20+7.5+13.5+4 = 62.5 → round=63
        expect(virtue.score).toBe(63)
      })

      it('stains penalty floors at 0 (5+ stains)', () => {
        const state = createMockState({
          player: { hidden: { stains: 5 } },
        })
        const result = calculateYearEndReview(state)
        const virtue = result.dimensions.find(d => d.key === '德')!
        // max(0,100-100)=0 *0.1=0
        // sum = 17.5+20+7.5+13.5+0 = 58.5 → round=59
        expect(virtue.score).toBe(59)
      })

      it('increases virtue score with higher discipline compliance (lower discipline hidden)', () => {
        const state = createMockState({
          player: { hidden: { discipline: 0 } },
        })
        const result = calculateYearEndReview(state)
        const virtue = result.dimensions.find(d => d.key === '德')!
        // (100-0)*0.15=15 instead of 13.5 → sum=70 → round=70
        expect(virtue.score).toBe(70)
      })

      it('virtue score is clamped to 100', () => {
        const state = createMockState({
          player: {
            stats: { political: 100, risk: 0, teamwork: 100 },
            hidden: { discipline: 0, stains: 0 },
          },
        })
        const result = calculateYearEndReview(state)
        const virtue = result.dimensions.find(d => d.key === '德')!
        expect(virtue.score).toBeLessThanOrEqual(100)
      })
    })

    // -----------------------------------------------------------------------
    // 能 (Competence)
    // -----------------------------------------------------------------------
    describe('competence (能)', () => {
      it('uses tagScore=40 when player has no skill tags', () => {
        const state = createMockState({ player: { hidden: { tags: [] } } })
        const result = calculateYearEndReview(state)
        const comp = result.dimensions.find(d => d.key === '能')!
        // ability=50*0.45=22.5  achievement=50*0.3=15  tagScore=40*0.15=6  teamwork=50*0.1=5
        // sum=48.5→round=49  + writing spec '能' bonus=5 → 54
        expect(comp.score).toBe(54)
      })

      it('uses tagScore=80 when player has 笔杆子 tag', () => {
        const state = createMockState({ player: { hidden: { tags: ['笔杆子'] } } })
        const result = calculateYearEndReview(state)
        const comp = result.dimensions.find(d => d.key === '能')!
        // tagScore=80*0.15=12 (instead of 6), diff=+6
        // sum=48.5-6+12=54.5→round=55  + writing '能' +5 → 60
        expect(comp.score).toBe(60)
      })

      it('uses tagScore=80 when player has 实干家 tag', () => {
        const state = createMockState({ player: { hidden: { tags: ['实干家'] } } })
        const result = calculateYearEndReview(state)
        const comp = result.dimensions.find(d => d.key === '能')!
        expect(comp.score).toBe(60)
      })

      it('uses tagScore=80 when player has 技术流 tag', () => {
        const state = createMockState({ player: { hidden: { tags: ['技术流'] } } })
        const result = calculateYearEndReview(state)
        const comp = result.dimensions.find(d => d.key === '能')!
        expect(comp.score).toBe(60)
      })

      it('increases with higher ability and achievement', () => {
        const state = createMockState({
          player: { stats: { ability: 100, achievement: 100, teamwork: 100 } },
        })
        const result = calculateYearEndReview(state)
        const comp = result.dimensions.find(d => d.key === '能')!
        // 100*0.45=45  100*0.3=30  40*0.15=6  100*0.1=10 = 91 + writing+5 = 96
        expect(comp.score).toBe(96)
      })
    })

    // -----------------------------------------------------------------------
    // 勤 (Diligence)
    // -----------------------------------------------------------------------
    describe('diligence (勤)', () => {
      it('scores 0 activity when event log is empty', () => {
        const state = createMockState({ eventLog: [] })
        const result = calculateYearEndReview(state)
        const diligence = result.dimensions.find(d => d.key === '勤')!
        // burnout=20→(100-20)*0.3=24  activityScore=0*0.3=0  health=80*0.2=16  mentality=60*0.2=12
        // sum=52→round=52  no bonuses for exam+writing
        expect(diligence.score).toBe(52)
      })

      it('caps activity score at 100 (13+ entries in year)', () => {
        const year = 2024
        const state = createMockState({
          time: { year, month: 12, stamina: 10, dayInMonth: 1 },
          eventLog: Array.from({ length: 13 }, (_, i) =>
            makeLogEntry(year, `事件${i + 1}`),
          ),
        })
        const result = calculateYearEndReview(state)
        const diligence = result.dimensions.find(d => d.key === '勤')!
        // activityScore=min(100,13*8)=100  *0.3=30
        // 24 + 30 + 16 + 12 = 82
        expect(diligence.score).toBe(82)
      })

      it('only counts entries for the current year', () => {
        const year = 2024
        const state = createMockState({
          time: { year, month: 12, stamina: 10, dayInMonth: 1 },
          eventLog: [
            makeLogEntry(year, '当年事件1'),
            makeLogEntry(year, '当年事件2'),
            makeLogEntry(year - 1, '去年事件'), // should NOT count
          ],
        })
        const result = calculateYearEndReview(state)
        const diligence = result.dimensions.find(d => d.key === '勤')!
        // yearEntries=2 → activityScore=min(100,16)=16 *0.3=4.8
        // 24 + 4.8 + 16 + 12 = 56.8 → round=57
        expect(diligence.score).toBe(57)
      })

      it('reduces diligence with high burnout', () => {
        const state = createMockState({ player: { hidden: { burnout: 80 } } })
        const result = calculateYearEndReview(state)
        const diligence = result.dimensions.find(d => d.key === '勤')!
        // (100-80)*0.3=6  0 + 16 + 12 = 34 → round=34
        expect(diligence.score).toBe(34)
      })

      it('activityScore per entry is 8 (6 entries = 48 capped at 48)', () => {
        const year = 2024
        const state = createMockState({
          time: { year, month: 12, stamina: 10, dayInMonth: 1 },
          eventLog: Array.from({ length: 6 }, (_, i) =>
            makeLogEntry(year, `事件${i + 1}`),
          ),
        })
        const result = calculateYearEndReview(state)
        const diligence = result.dimensions.find(d => d.key === '勤')!
        // activityScore=min(100,48)=48 *0.3=14.4
        // 24 + 14.4 + 16 + 12 = 66.4 → round=66
        expect(diligence.score).toBe(66)
      })
    })

    // -----------------------------------------------------------------------
    // 绩 (Performance)
    // -----------------------------------------------------------------------
    describe('performance (绩)', () => {
      it('scores 0 for honors when player has no honors', () => {
        const state = createMockState({ player: { honors: [] } })
        const result = calculateYearEndReview(state)
        const perf = result.dimensions.find(d => d.key === '绩')!
        // achievement=50*0.5=25  impression=50*0.25=12.5  honor=0*0.25=0
        // sum=37.5→round=38  no bonuses for exam+writing
        expect(perf.score).toBe(38)
      })

      it('counts honors up to 4 (caps at 100)', () => {
        const state = createMockState({
          player: { honors: ['先进个人', '优秀党员', '记功一次', '专项嘉奖'] },
        })
        const result = calculateYearEndReview(state)
        const perf = result.dimensions.find(d => d.key === '绩')!
        // honorScore=min(100,4*25)=100 *0.25=25
        // 25 + 12.5 + 25 = 62.5 → round=63  no bonuses
        expect(perf.score).toBe(63)
      })

      it('honors score caps at 100 even with 5+ honors', () => {
        const state = createMockState({
          player: { honors: ['A', 'B', 'C', 'D', 'E', 'F'] },
        })
        const result = calculateYearEndReview(state)
        const perf = result.dimensions.find(d => d.key === '绩')!
        // honorScore=min(100,150)=100 — same cap as 4 honors
        expect(perf.score).toBe(63)
      })

      it('increases performance with higher achievement and impression', () => {
        const state = createMockState({
          player: { stats: { achievement: 100, impression: 100 }, honors: ['荣誉'] },
        })
        const result = calculateYearEndReview(state)
        const perf = result.dimensions.find(d => d.key === '绩')!
        // 50 + 25 + 6.25 = 81.25 → round=81
        expect(perf.score).toBe(81)
      })
    })

    // -----------------------------------------------------------------------
    // 廉 (Integrity)
    // -----------------------------------------------------------------------
    describe('integrity (廉)', () => {
      it('uses networkScore=80 when network <= 70', () => {
        const state = createMockState({ player: { hidden: { network: 30 } } })
        const result = calculateYearEndReview(state)
        const integrity = result.dimensions.find(d => d.key === '廉')!
        // risk=20→80*0.4=32  discipline=10→90*0.3=27  stains=0→100*0.2=20  networkScore=80*0.1=8
        // sum=87→round=87
        expect(integrity.score).toBe(87)
      })

      it('uses networkScore=60 when network > 70', () => {
        const state = createMockState({ player: { hidden: { network: 71 } } })
        const result = calculateYearEndReview(state)
        const integrity = result.dimensions.find(d => d.key === '廉')!
        // networkScore=60 *0.1=6 (instead of 8), diff=-2 → 87-2=85
        expect(integrity.score).toBe(85)
      })

      it('network=70 exactly still uses score 80', () => {
        const state = createMockState({ player: { hidden: { network: 70 } } })
        const result = calculateYearEndReview(state)
        const integrity = result.dimensions.find(d => d.key === '廉')!
        // 70 is NOT > 70, so networkScore=80
        expect(integrity.score).toBe(87)
      })

      it('reduces integrity with stains', () => {
        const state = createMockState({ player: { hidden: { stains: 2 } } })
        const result = calculateYearEndReview(state)
        const integrity = result.dimensions.find(d => d.key === '廉')!
        // stains=2 → max(0,100-50)=50 *0.2=10 (instead of 20), diff=-10 → 87-10=77
        expect(integrity.score).toBe(77)
      })

      it('reduces integrity with high risk', () => {
        const state = createMockState({ player: { stats: { risk: 80 } } })
        const result = calculateYearEndReview(state)
        const integrity = result.dimensions.find(d => d.key === '廉')!
        // (100-80)*0.4=8 instead of 32, diff=-24 → 87-24=63
        expect(integrity.score).toBe(63)
      })
    })
  })

  // =========================================================================
  // Origin and specialty bonuses
  // =========================================================================

  describe('origin and specialty bonuses', () => {
    it('exam+writing: writing adds +5 to 能 only', () => {
      const state = createMockState({
        player: { origin: 'exam', specialty: 'writing' },
      })
      const result = calculateYearEndReview(state)
      // 能 base=49, writing bonus +5 → 54
      const comp = result.dimensions.find(d => d.key === '能')!
      expect(comp.score).toBe(54)
      // other dimensions have no writing bonus
      const virtue = result.dimensions.find(d => d.key === '德')!
      expect(virtue.score).toBe(69)
    })

    it('selection origin adds +3 to 能', () => {
      const state = createMockState({
        player: { origin: 'selection', specialty: 'writing' },
      })
      const result = calculateYearEndReview(state)
      const comp = result.dimensions.find(d => d.key === '能')!
      // base=49  selection+3  writing+5 → 57
      expect(comp.score).toBe(57)
    })

    it('grassroots origin adds +8 to 勤 and +5 to 廉', () => {
      const state = createMockState({
        player: { origin: 'grassroots', specialty: 'writing' },
      })
      const result = calculateYearEndReview(state)
      const diligence = result.dimensions.find(d => d.key === '勤')!
      // base=52 + grassroots +8 → 60
      expect(diligence.score).toBe(60)

      const integrity = result.dimensions.find(d => d.key === '廉')!
      // base=87 + grassroots +5 → 92
      expect(integrity.score).toBe(92)
    })

    it('connection origin subtracts from 廉 and 德', () => {
      const state = createMockState({
        player: { origin: 'connection', specialty: 'writing' },
      })
      const result = calculateYearEndReview(state)
      const virtue = result.dimensions.find(d => d.key === '德')!
      // base=69 + connection -3 → 66
      expect(virtue.score).toBe(66)

      const integrity = result.dimensions.find(d => d.key === '廉')!
      // base=87 + connection -5 → 82
      expect(integrity.score).toBe(82)
    })

    it('origin+specialty bonuses are clamped to 0-100', () => {
      // Push score very high so it would exceed 100 without clamping
      const state = createMockState({
        player: {
          origin: 'grassroots',    // 廉 +5
          specialty: 'writing',
          stats: { risk: 0 },      // integrity base near max
          hidden: { discipline: 0, stains: 0, network: 30 },
        },
      })
      const result = calculateYearEndReview(state)
      result.dimensions.forEach(d => {
        expect(d.score).toBeGreaterThanOrEqual(0)
        expect(d.score).toBeLessThanOrEqual(100)
      })
    })

    it('military origin adds +5 to 勤 and -3 to 能', () => {
      const state = createMockState({
        player: { origin: 'military', specialty: 'writing' },
      })
      const result = calculateYearEndReview(state)
      // 勤 base=52 + military +5 → 57
      const diligence = result.dimensions.find(d => d.key === '勤')!
      expect(diligence.score).toBe(57)
      // 能 base=49 + military -3 + writing +5 → 51
      const comp = result.dimensions.find(d => d.key === '能')!
      expect(comp.score).toBe(51)
    })
  })

  // =========================================================================
  // Total score calculation
  // =========================================================================

  describe('total score calculation', () => {
    it('computes weighted total from the five dimension scores', () => {
      // Default state: virtue=69, comp=54, diligence=52, perf=38, integrity=87
      // total = 69*0.15 + 54*0.20 + 52*0.15 + 38*0.30 + 87*0.20
      //       = 10.35 + 10.8 + 7.8 + 11.4 + 17.4 = 57.75 → round=58
      const state = createMockState()
      const result = calculateYearEndReview(state)
      expect(result.totalScore).toBe(58)
    })

    it('totalScore reflects changes when stats improve', () => {
      const state = createMockState({
        player: {
          stats: { political: 90, ability: 90, achievement: 90, impression: 90, teamwork: 90, risk: 0 },
          hidden: { burnout: 0, mentality: 100, discipline: 0, stains: 0, network: 30 },
          honors: ['荣誉1', '荣誉2', '荣誉3', '荣誉4'],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.totalScore).toBeGreaterThan(85)
    })

    it('totalScore is a rounded integer', () => {
      const state = createMockState()
      const result = calculateYearEndReview(state)
      expect(Number.isInteger(result.totalScore)).toBe(true)
    })

    it('totalScore with all stats at 0 is clamped to 0', () => {
      const state = createMockState({
        player: {
          stats: { political: 0, ability: 0, achievement: 0, impression: 0, teamwork: 0, health: 0, risk: 0, popularity: 0 },
          hidden: { burnout: 100, discipline: 100, stains: 10, network: 80, mentality: 0, tags: [] },
          honors: [],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.totalScore).toBeGreaterThanOrEqual(0)
    })
  })

  // =========================================================================
  // Peer ranking and competition
  // =========================================================================

  describe('peer ranking and competition', () => {
    it('player ranks 1st when totalScore beats all NPC scores', () => {
      // With Math.random=0.5: NPC score = 50 + rankLevel*5
      // Default NPCs: ranks 1,1,3,2,1,1 → scores 55,55,65,60,55,55
      // Player totalScore=58: player beats 55,55,55,55 but not 65 or 60
      // Sorted desc: 65,60,58,55,55,55,55 → player ranking=3
      const state = createMockState()
      const result = calculateYearEndReview(state)
      // peerCount = 7 (player + 6 active NPCs)
      expect(result.peerCount).toBe(7)
      expect(result.peerRanking).toBe(3)
    })

    it('player is ranked 1st when their score is highest', () => {
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 1, isActive: true })],
        player: {
          stats: { ability: 100, achievement: 100, impression: 100, political: 100, teamwork: 100, risk: 0 },
          hidden: { burnout: 0, discipline: 0, stains: 0, network: 30, mentality: 100 },
          honors: ['H1', 'H2', 'H3', 'H4'],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.peerRanking).toBe(1)
    })

    it('inactive NPCs are excluded from competition', () => {
      const state = createMockState({
        npcs: [
          makeNPC({ currentRankLevel: 1, isActive: true }),
          makeNPC({ currentRankLevel: 5, isActive: false }), // excluded
        ],
      })
      const result = calculateYearEndReview(state)
      // peerCount = player + 1 active NPC = 2
      expect(result.peerCount).toBe(2)
    })

    it('peerCount equals 1 when there are no active NPCs', () => {
      const state = createMockState({ npcs: [] })
      const result = calculateYearEndReview(state)
      expect(result.peerCount).toBe(1)
      expect(result.peerRanking).toBe(1)
    })

    it('NPC score uses random offset: rank=2, random=1.0 → score=60+10=70', () => {
      randomSpy.mockRestore()
      randomSpy = vi.spyOn(Math, 'random').mockReturnValue(1.0)
      // npcScore = round(50 + 2*5 + 1.0*20-10) = round(70) = 70
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 2, isActive: true })],
        player: {
          stats: { ability: 100, achievement: 100, impression: 100, political: 100, teamwork: 100, risk: 0 },
          hidden: { burnout: 0, discipline: 0, stains: 0, network: 30, mentality: 100 },
          honors: ['H1', 'H2', 'H3', 'H4'],
        },
      })
      const result = calculateYearEndReview(state)
      // Player score should be very high, NPC=70 → player ranks 1st
      expect(result.peerRanking).toBe(1)
    })

    it('all peer dimensions share the same peerAverage', () => {
      const state = createMockState()
      const result = calculateYearEndReview(state)
      const averages = result.dimensions.map(d => d.peerAverage)
      // All dimensions must have the same peerAverage value
      expect(new Set(averages).size).toBe(1)
    })

    it('peerAverage is 60 when there are no active NPCs', () => {
      const state = createMockState({ npcs: [] })
      const result = calculateYearEndReview(state)
      expect(result.dimensions[0].peerAverage).toBe(60)
    })
  })

  // =========================================================================
  // Rating determination
  // =========================================================================

  describe('rating determination', () => {
    it('rates 优秀 when top 20% and totalScore >= 70', () => {
      // Use a single low-rank NPC so player easily tops the ranking,
      // and boost player stats to score >= 70
      randomSpy.mockRestore()
      randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.0)
      // NPC rank=1, random=0 → score = round(50+5+0*20-10)=45
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 1, isActive: true })],
        player: {
          stats: { political: 90, ability: 90, achievement: 90, impression: 90, teamwork: 90, risk: 0 },
          hidden: { burnout: 0, discipline: 0, stains: 0, network: 30, mentality: 100 },
          honors: ['H1', 'H2', 'H3', 'H4'],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.totalScore).toBeGreaterThanOrEqual(70)
      expect(result.peerRanking).toBe(1)
      expect(result.rating).toBe('优秀')
    })

    it('rates 称职 when score >= 50', () => {
      // Default state totalScore=58 and default ranking is 3rd out of 7
      // quotaThreshold=ceil(7*0.2)=2 → player rank 3 is NOT in top 20%
      // → 称职
      const state = createMockState()
      const result = calculateYearEndReview(state)
      expect(result.totalScore).toBeGreaterThanOrEqual(50)
      expect(result.rating).toBe('称职')
    })

    it('rates 基本称职 when score >= 30 and < 50', () => {
      // Calibrated to totalScore=39:
      // virtue=47, comp=37, diligence=30, perf=23, integrity=65
      // total = 47*0.15+37*0.20+30*0.15+23*0.30+65*0.20 = 7.05+7.4+4.5+6.9+13 = 38.85 → 39
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 3, isActive: true })],
        player: {
          stats: { political: 30, ability: 30, achievement: 30, impression: 30, teamwork: 30, health: 50, risk: 40, popularity: 50 },
          hidden: { burnout: 60, discipline: 40, stains: 1, network: 30, mentality: 40, tags: [] },
          honors: [],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.totalScore).toBeGreaterThanOrEqual(30)
      expect(result.totalScore).toBeLessThan(50)
      expect(result.rating).toBe('基本称职')
    })

    it('rates 不称职 when totalScore < 30', () => {
      const state = createMockState({
        player: {
          stats: { political: 0, ability: 0, achievement: 0, impression: 0, teamwork: 0, health: 0, risk: 100 },
          hidden: { burnout: 100, discipline: 100, stains: 10, network: 80, mentality: 0, tags: [] },
          honors: [],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.totalScore).toBeLessThan(30)
      expect(result.rating).toBe('不称职')
    })

    it('edge case: top 20% ranking but score < 70 → 称职 not 优秀', () => {
      // Player is rank 1 of 2 (top 20%), but score is 50-69
      randomSpy.mockRestore()
      randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.0)
      // NPC rank=1, random=0 → score=45 → player with score~58 ranks 1st
      // quotaThreshold=ceil(2*0.2)=1 → player IS in top 20%
      // but totalScore=58 < 70 → should be 称职
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 1, isActive: true })],
      })
      const result = calculateYearEndReview(state)
      expect(result.peerRanking).toBe(1)
      expect(result.totalScore).toBeLessThan(70)
      expect(result.rating).toBe('称职')
    })

    it('ratingExplanation mentions score for 优秀', () => {
      randomSpy.mockRestore()
      randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.0)
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 1, isActive: true })],
        player: {
          stats: { political: 90, ability: 90, achievement: 90, impression: 90, teamwork: 90, risk: 0 },
          hidden: { burnout: 0, discipline: 0, stains: 0, network: 30, mentality: 100 },
          honors: ['H1', 'H2', 'H3', 'H4'],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.ratingExplanation).toContain('优秀')
      expect(result.ratingExplanation).toContain(String(result.totalScore))
    })

    it('ratingExplanation mentions 称职 reason when in top 20% but score < 70', () => {
      randomSpy.mockRestore()
      randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.0)
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 1, isActive: true })],
      })
      const result = calculateYearEndReview(state)
      // Player should be rank 1 with score < 70
      if (result.peerRanking === 1 && result.totalScore < 70) {
        expect(result.ratingExplanation).toContain('称职')
        expect(result.ratingExplanation).toContain('70')
      }
    })
  })

  // =========================================================================
  // Bonus calculation
  // =========================================================================

  describe('bonus calculation', () => {
    it('calculates 称职 bonus as salary × 1.0 × 0.3', () => {
      // Default state → 称职 (totalScore=58), salary=96
      // bonus = round(96 * 1.0 * 0.3 * 100) / 100 = round(28.8 * 100) / 100 = 28.8
      const state = createMockState()
      const result = calculateYearEndReview(state)
      expect(result.rating).toBe('称职')
      expect(result.bonus).toBe(28.8)
    })

    it('calculates 优秀 bonus as salary × 2.0 × 0.3', () => {
      randomSpy.mockRestore()
      randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.0)
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 1, isActive: true })],
        player: {
          salary: 100,
          stats: { political: 90, ability: 90, achievement: 90, impression: 90, teamwork: 90, risk: 0 },
          hidden: { burnout: 0, discipline: 0, stains: 0, network: 30, mentality: 100 },
          honors: ['H1', 'H2', 'H3', 'H4'],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.rating).toBe('优秀')
      // bonus = round(100 * 2.0 * 0.3 * 100) / 100 = 60
      expect(result.bonus).toBe(60)
    })

    it('calculates 基本称职 bonus as salary × 0.5 × 0.3', () => {
      // Same calibrated stats as rating test (totalScore=39 → 基本称职)
      const state = createMockState({
        npcs: [makeNPC({ currentRankLevel: 3, isActive: true })],
        player: {
          salary: 100,
          stats: { political: 30, ability: 30, achievement: 30, impression: 30, teamwork: 30, health: 50, risk: 40, popularity: 50 },
          hidden: { burnout: 60, discipline: 40, stains: 1, network: 30, mentality: 40, tags: [] },
          honors: [],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.rating).toBe('基本称职')
      // bonus = round(100 * 0.5 * 0.3 * 100) / 100 = 15
      expect(result.bonus).toBe(15)
    })

    it('calculates 不称职 bonus as 0', () => {
      const state = createMockState({
        player: {
          salary: 100,
          stats: { political: 0, ability: 0, achievement: 0, impression: 0, teamwork: 0, health: 0, risk: 100 },
          hidden: { burnout: 100, discipline: 100, stains: 10, network: 80, mentality: 0, tags: [] },
          honors: [],
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.rating).toBe('不称职')
      expect(result.bonus).toBe(0)
    })

    it('bonus scales with salary', () => {
      const low = createMockState({ player: { salary: 50 } })
      const high = createMockState({ player: { salary: 200 } })
      const lowResult = calculateYearEndReview(low)
      const highResult = calculateYearEndReview(high)
      // Same rating (称职), bonus should scale proportionally
      expect(lowResult.rating).toBe(highResult.rating)
      expect(highResult.bonus).toBeCloseTo(lowResult.bonus * 4, 1)
    })

    it('bonus is rounded to 2 decimal places', () => {
      const state = createMockState({ player: { salary: 7 } })
      const result = calculateYearEndReview(state)
      // salary=7, 称职: 7*1.0*0.3=2.1, round(210)/100=2.1 — verify it is a valid 2dp number
      const decimalPlaces = (result.bonus.toString().split('.')[1] ?? '').length
      expect(decimalPlaces).toBeLessThanOrEqual(2)
    })
  })

  // =========================================================================
  // Highlights generation
  // =========================================================================

  describe('highlights generation', () => {
    it('returns default highlight when event log is empty', () => {
      const state = createMockState({ eventLog: [] })
      const result = calculateYearEndReview(state)
      expect(result.highlights).toContain('按时完成日常工作任务')
    })

    it('returns default highlight when current year has no entries', () => {
      const state = createMockState({
        time: { year: 2025, month: 12, stamina: 10, dayInMonth: 1 },
        eventLog: [makeLogEntry(2024, '去年的事件', 10)], // different year
      })
      const result = calculateYearEndReview(state)
      expect(result.highlights).toContain('按时完成日常工作任务')
    })

    it('prioritises entries with delta > 5 (non-risk) as highlights', () => {
      // generateHighlights first collects up to 3 positives (delta>5, stat!=='risk'),
      // then back-fills from yearEntries to reach 5 total.
      // The risk-stat entry is excluded from the *positive* list but may appear as a gap-filler.
      // We verify: positive non-risk delta>5 entries are always included.
      const year = 2024
      const state = createMockState({
        time: { year, month: 12, stamina: 10, dayInMonth: 1 },
        eventLog: [
          makeLogEntry(year, '突出贡献事项', 10, 'ability'), // delta>5, non-risk → in positives
          makeLogEntry(year, '风险事项', 8, 'risk'),          // risk stat → NOT in positives list
          makeLogEntry(year, '普通事项', 2),                  // delta<=5 → not positive
        ],
      })
      const result = calculateYearEndReview(state)
      // The positive ability entry must appear as a highlight
      expect(result.highlights).toContain('突出贡献事项')
      // The default placeholder should not appear since there are real entries
      expect(result.highlights).not.toContain('按时完成日常工作任务')
    })

    it('fills up to 5 highlights with regular entries when positives are fewer than 3', () => {
      const year = 2024
      const state = createMockState({
        time: { year, month: 12, stamina: 10, dayInMonth: 1 },
        eventLog: [
          makeLogEntry(year, '一般工作1', 1),
          makeLogEntry(year, '一般工作2', 1),
          makeLogEntry(year, '一般工作3', 1),
          makeLogEntry(year, '一般工作4', 1),
          makeLogEntry(year, '一般工作5', 1),
        ],
      })
      const result = calculateYearEndReview(state)
      expect(result.highlights.length).toBeGreaterThanOrEqual(3)
      expect(result.highlights).not.toContain('按时完成日常工作任务')
    })

    it('caps highlights at 5 entries', () => {
      const year = 2024
      const state = createMockState({
        time: { year, month: 12, stamina: 10, dayInMonth: 1 },
        eventLog: Array.from({ length: 10 }, (_, i) =>
          makeLogEntry(year, `突出事项${i + 1}`, 10, 'ability'),
        ),
      })
      const result = calculateYearEndReview(state)
      expect(result.highlights.length).toBeLessThanOrEqual(5)
    })

    it('does not include duplicate titles in highlights', () => {
      const year = 2024
      const state = createMockState({
        time: { year, month: 12, stamina: 10, dayInMonth: 1 },
        eventLog: [
          makeLogEntry(year, '重复事项', 10, 'ability'),
          makeLogEntry(year, '重复事项', 3),               // same title
          makeLogEntry(year, '另一件事', 2),
        ],
      })
      const result = calculateYearEndReview(state)
      const titles = result.highlights
      const uniqueTitles = new Set(titles)
      expect(titles.length).toBe(uniqueTitles.size)
    })
  })

  // =========================================================================
  // Warnings generation
  // =========================================================================

  describe('warnings generation', () => {
    it('returns no warnings for healthy default state', () => {
      const state = createMockState()
      const result = calculateYearEndReview(state)
      // Default: health=80, political=50, impression=50, risk=20
      //          discipline=10, burnout=20, stains=0, family=60, teamwork=50
      expect(result.warnings).toHaveLength(0)
    })

    it('warns when health < 30', () => {
      const state = createMockState({ player: { stats: { health: 29 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('身体健康状况堪忧，需注意休息')
    })

    it('does not warn when health === 30 (boundary)', () => {
      const state = createMockState({ player: { stats: { health: 30 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).not.toContain('身体健康状况堪忧，需注意休息')
    })

    it('warns when political < 30', () => {
      const state = createMockState({ player: { stats: { political: 29 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('政治觉悟有待提升，加强理论学习')
    })

    it('warns when impression < 30', () => {
      const state = createMockState({ player: { stats: { impression: 29 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('领导印象分低，注意改善汇报关系')
    })

    it('warns when risk > 70', () => {
      const state = createMockState({ player: { stats: { risk: 71 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('风险指数过高，需谨慎处事')
    })

    it('does not warn when risk === 70 (boundary)', () => {
      const state = createMockState({ player: { stats: { risk: 70 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).not.toContain('风险指数过高，需谨慎处事')
    })

    it('warns when discipline > 60', () => {
      const state = createMockState({ player: { hidden: { discipline: 61 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('纪委关注度较高，务必严格自律')
    })

    it('warns when burnout > 80', () => {
      const state = createMockState({ player: { hidden: { burnout: 81 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('严重疲劳，建议适度休整')
    })

    it('warns when stains > 2', () => {
      const state = createMockState({ player: { hidden: { stains: 3 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('历史污点记录存在，影响仕途发展')
    })

    it('does not warn when stains === 2 (boundary)', () => {
      const state = createMockState({ player: { hidden: { stains: 2 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).not.toContain('历史污点记录存在，影响仕途发展')
    })

    it('warns when family < 20', () => {
      const state = createMockState({ player: { hidden: { family: 19 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('家庭关系紧张，注意工作生活平衡')
    })

    it('warns when teamwork < 30', () => {
      const state = createMockState({ player: { stats: { teamwork: 29 } } })
      const result = calculateYearEndReview(state)
      expect(result.warnings).toContain('同事关系紧张，需加强团结协作')
    })

    it('accumulates multiple warnings simultaneously', () => {
      const state = createMockState({
        player: {
          stats: { health: 10, political: 10, impression: 10, risk: 90, teamwork: 10 },
          hidden: { discipline: 80, burnout: 90, stains: 5, family: 5 },
        },
      })
      const result = calculateYearEndReview(state)
      expect(result.warnings.length).toBe(9)
    })
  })

  // =========================================================================
  // Return shape
  // =========================================================================

  describe('return shape', () => {
    it('always returns exactly 5 dimensions in order', () => {
      const state = createMockState()
      const result = calculateYearEndReview(state)
      const keys = result.dimensions.map(d => d.key)
      expect(keys).toEqual(['德', '能', '勤', '绩', '廉'])
    })

    it('each dimension includes a breakdown array', () => {
      const state = createMockState()
      const result = calculateYearEndReview(state)
      for (const dim of result.dimensions) {
        expect(Array.isArray(dim.breakdown)).toBe(true)
        expect(dim.breakdown.length).toBeGreaterThan(0)
        for (const item of dim.breakdown) {
          expect(typeof item.factor).toBe('string')
          expect(typeof item.value).toBe('number')
          expect(typeof item.weight).toBe('number')
          expect(typeof item.contribution).toBe('number')
        }
      }
    })
  })
})
