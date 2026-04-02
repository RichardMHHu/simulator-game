import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  generateCareerSummary,
  generateShareText,
  saveToLeaderboard,
  getLeaderboard,
} from './ShareSystem'
import type { CareerSummary, LeaderboardEntry } from './ShareSystem'
import { createMockState } from '../test-utils/createMockState'

// ---------------------------------------------------------------------------
// localStorage mock factory (same pattern as ArchiveSystem tests)
// ---------------------------------------------------------------------------

function createMockStorage(): Storage {
  const store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { Object.keys(store).forEach(k => delete store[k]) },
    get length() { return Object.keys(store).length },
    key: (i: number) => Object.keys(store)[i] ?? null,
  }
}

// ---------------------------------------------------------------------------
// Helper: build a minimal LeaderboardEntry
// ---------------------------------------------------------------------------

function makeEntry(overrides: Partial<LeaderboardEntry> = {}): LeaderboardEntry {
  return {
    playerName: '测试员',
    route: 'pragmatist',
    score: 60,
    totalMonths: 60,
    rank: 'clerk_1',
    ending: 'safe_landing',
    timestamp: 1000000,
    ...overrides,
  }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('ShareSystem', () => {

  // -------------------------------------------------------------------------
  // generateCareerSummary
  // -------------------------------------------------------------------------

  describe('generateCareerSummary', () => {
    it('calculates score with correct weights', () => {
      // Use known stat values so we can compute expected score manually
      const state = createMockState({
        player: {
          stats: {
            health: 80,
            political: 60,
            impression: 70,
            popularity: 40,
            teamwork: 50,
            ability: 65,
            achievement: 55,
            risk: 20,
          },
        },
      })

      const summary = generateCareerSummary(state)

      // score = round(60×0.15 + 70×0.15 + 40×0.1 + 50×0.1 + 65×0.15 + 55×0.2 + 80×0.1 + max(0,80)×0.05)
      // = round(9 + 10.5 + 4 + 5 + 9.75 + 11 + 8 + 4) = round(61.25) = 61
      expect(summary.score).toBe(61)
    })

    it('identifies maxStat correctly', () => {
      const state = createMockState({
        player: {
          stats: {
            health: 40,
            political: 95,
            impression: 50,
            popularity: 50,
            teamwork: 50,
            ability: 50,
            achievement: 50,
            risk: 20,
          },
        },
      })

      const summary = generateCareerSummary(state)

      expect(summary.maxStat.value).toBe(95)
    })

    it('maps stat key to Chinese label for maxStat', () => {
      const state = createMockState({
        player: {
          stats: {
            health: 40,
            political: 95,
            impression: 50,
            popularity: 50,
            teamwork: 50,
            ability: 50,
            achievement: 50,
            risk: 20,
          },
        },
      })

      const summary = generateCareerSummary(state)

      expect(summary.maxStat.name).toBe('政治觉悟')
    })

    it('includes highlight for achievement > 70', () => {
      const state = createMockState({
        player: { stats: { achievement: 71 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).toContain('政绩卓著')
    })

    it('does not include achievement highlight when achievement === 70', () => {
      const state = createMockState({
        player: { stats: { achievement: 70 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).not.toContain('政绩卓著')
    })

    it('includes highlight for risk < 20', () => {
      const state = createMockState({
        player: { stats: { risk: 19 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).toContain('零风险通关')
    })

    it('does not include risk highlight when risk === 20', () => {
      const state = createMockState({
        player: { stats: { risk: 20 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).not.toContain('零风险通关')
    })

    it('includes highlight for stains === 0', () => {
      const state = createMockState({
        player: { hidden: { stains: 0 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).toContain('清白一生')
    })

    it('does not include stains highlight when stains > 0', () => {
      const state = createMockState({
        player: { hidden: { stains: 1 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).not.toContain('清白一生')
    })

    it('includes highlight for family > 60', () => {
      const state = createMockState({
        player: { hidden: { family: 61 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).toContain('家庭幸福')
    })

    it('does not include family highlight when family === 60', () => {
      const state = createMockState({
        player: { hidden: { family: 60 } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).not.toContain('家庭幸福')
    })

    it('includes highlight for completed projects when length > 0', () => {
      const state = createMockState({
        completedProjects: [
          {
            projectId: 'proj_1',
            name: '重点项目',
            startMonth: 1,
            deadline: 6,
            effort: 100,
            requiredEffort: 100,
            milestonesReached: 2,
            completed: true,
            failed: false,
          },
        ],
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights.some(h => h.includes('专项任务'))).toBe(true)
    })

    it('does not include project highlight when completedProjects is empty', () => {
      const state = createMockState({ completedProjects: [] })

      const summary = generateCareerSummary(state)

      expect(summary.highlights.some(h => h.includes('专项任务'))).toBe(false)
    })

    it('includes highlight for 3 or more tags', () => {
      const state = createMockState({
        player: { hidden: { tags: ['实干家', '靠得住', '敢担当'] as any } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).toContain('口碑满分')
    })

    it('does not include tags highlight when fewer than 3 tags', () => {
      const state = createMockState({
        player: { hidden: { tags: ['实干家', '靠得住'] } },
      })

      const summary = generateCareerSummary(state)

      expect(summary.highlights).not.toContain('口碑满分')
    })

    it('returns correct route and routeLabel from currentRoute', () => {
      const state = createMockState({ currentRoute: 'climber' })

      const summary = generateCareerSummary(state)

      expect(summary.route).toBe('climber')
      expect(summary.routeLabel).toBe('青云路')
    })

    it('defaults route to undecided when currentRoute is not set', () => {
      const state = createMockState({ currentRoute: 'undecided' })

      const summary = generateCareerSummary(state)

      expect(summary.route).toBe('undecided')
    })

    it('keyDecisions reflects choiceHistory length', () => {
      const state = createMockState({
        choiceHistory: [
          { month: 1, eventId: 'evt_1', choiceId: 'c0', choiceText: '选A', narrativeTags: [] },
          { month: 2, eventId: 'evt_2', choiceId: 'c1', choiceText: '选B', narrativeTags: [] },
          { month: 3, eventId: 'evt_3', choiceId: 'c0', choiceText: '选A', narrativeTags: [] },
        ],
      })

      const summary = generateCareerSummary(state)

      expect(summary.keyDecisions).toBe(3)
    })

    it('keyDecisions is 0 when choiceHistory is empty', () => {
      const state = createMockState({ choiceHistory: [] })

      const summary = generateCareerSummary(state)

      expect(summary.keyDecisions).toBe(0)
    })
  })

  // -------------------------------------------------------------------------
  // generateShareText
  // -------------------------------------------------------------------------

  describe('generateShareText', () => {
    function makeSummary(overrides: Partial<CareerSummary> = {}): CareerSummary {
      return {
        playerName: '王小明',
        route: 'pragmatist',
        routeLabel: '务实路',
        totalMonths: 36,
        totalYears: 3,
        finalRank: 'section_chief',
        maxStat: { name: '业务能力', value: 85 },
        keyDecisions: 12,
        score: 72,
        highlights: [],
        ...overrides,
      }
    }

    it('includes player name in the output', () => {
      const text = generateShareText(makeSummary({ playerName: '李芳' }))
      expect(text).toContain('李芳')
    })

    it('includes score in the output', () => {
      const text = generateShareText(makeSummary({ score: 88 }))
      expect(text).toContain('88')
    })

    it('includes total years in the output', () => {
      const text = generateShareText(makeSummary({ totalYears: 5 }))
      expect(text).toContain('5')
    })

    it('includes total months in the output', () => {
      const text = generateShareText(makeSummary({ totalMonths: 60 }))
      expect(text).toContain('60')
    })

    it('includes highlights when present', () => {
      const text = generateShareText(makeSummary({ highlights: ['政绩卓著', '清白一生'] }))
      expect(text).toContain('政绩卓著')
      expect(text).toContain('清白一生')
    })

    it('does not include highlights section when highlights is empty', () => {
      const text = generateShareText(makeSummary({ highlights: [] }))
      // The highlights line is only added when highlights.length > 0
      expect(text).not.toContain('✨')
    })

    it('includes routeLabel in the output', () => {
      const text = generateShareText(makeSummary({ routeLabel: '青云路' }))
      expect(text).toContain('青云路')
    })
  })

  // -------------------------------------------------------------------------
  // saveToLeaderboard / getLeaderboard
  // -------------------------------------------------------------------------

  describe('saveToLeaderboard / getLeaderboard', () => {
    beforeEach(() => {
      vi.stubGlobal('localStorage', createMockStorage())
    })

    afterEach(() => {
      vi.unstubAllGlobals()
    })

    it('saves and retrieves an entry', () => {
      const entry = makeEntry({ playerName: '赵刚', score: 75 })

      saveToLeaderboard(entry)
      const board = getLeaderboard()

      expect(board).toHaveLength(1)
      expect(board[0].playerName).toBe('赵刚')
      expect(board[0].score).toBe(75)
    })

    it('sorts entries by score descending', () => {
      saveToLeaderboard(makeEntry({ playerName: '低分', score: 40 }))
      saveToLeaderboard(makeEntry({ playerName: '高分', score: 90 }))
      saveToLeaderboard(makeEntry({ playerName: '中分', score: 65 }))

      const board = getLeaderboard()

      expect(board[0].playerName).toBe('高分')
      expect(board[1].playerName).toBe('中分')
      expect(board[2].playerName).toBe('低分')
    })

    it('limits leaderboard to 20 entries', () => {
      // Save 22 entries with scores 1..22
      for (let i = 1; i <= 22; i++) {
        saveToLeaderboard(makeEntry({ playerName: `选手${i}`, score: i, timestamp: i }))
      }

      const board = getLeaderboard()

      expect(board).toHaveLength(20)
      // Top 20 should be scores 22..3 (highest 20 out of 22)
      expect(board[0].score).toBe(22)
      expect(board[19].score).toBe(3)
    })

    it('returns empty array when leaderboard has no entries', () => {
      const board = getLeaderboard()
      expect(board).toEqual([])
    })

    it('handles corrupted localStorage gracefully and returns empty array', () => {
      localStorage.setItem('simulator_leaderboard', '{ not valid json !!!]')

      let board: LeaderboardEntry[]
      expect(() => { board = getLeaderboard() }).not.toThrow()
      expect(board!).toEqual([])
    })

    it('accumulates multiple saves (does not overwrite previous entries)', () => {
      saveToLeaderboard(makeEntry({ playerName: '第一', score: 50 }))
      saveToLeaderboard(makeEntry({ playerName: '第二', score: 60 }))

      const board = getLeaderboard()

      expect(board).toHaveLength(2)
    })
  })
})
