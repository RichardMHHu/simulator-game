import { describe, it, expect } from 'vitest'
import { generateDiaryEntry, getDiaryEntries } from './DiarySystem'
import { createMockState, makeNPC, makeProjectInstance } from '../test-utils/createMockState'

// ─── generateDiaryEntry ───────────────────────────────────────────────────────

describe('generateDiaryEntry', () => {
  describe('month-specific openings', () => {
    it('uses month-specific opening for month 1', () => {
      const state = createMockState({ time: { month: 1 } })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('新年第一个月')
    })

    it('uses month-specific opening for month 3', () => {
      const state = createMockState({ time: { month: 3 } })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('春暖花开')
    })

    it('uses month-specific opening for month 6', () => {
      const state = createMockState({ time: { month: 6 } })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('半年过去了')
    })

    it('uses month-specific opening for month 9', () => {
      const state = createMockState({ time: { month: 9 } })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('秋天来了')
    })

    it('uses month-specific opening for month 12', () => {
      const state = createMockState({ time: { month: 12 } })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('又一年结束了')
    })

    it('uses default opening for month without special text (month 5)', () => {
      const state = createMockState({ time: { month: 5 } })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('5月，日子照常过')
    })

    it('uses default opening for month 2', () => {
      const state = createMockState({ time: { month: 2 } })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('2月，日子照常过')
    })
  })

  describe('event log reference', () => {
    it('includes event reference when eventLog is non-empty', () => {
      const state = createMockState({
        time: { month: 5 },
        eventLog: [
          {
            month: 5,
            year: 2024,
            title: '年度考核',
            choiceText: '认真应对',
            changes: [],
          },
        ],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('这个月最大的事是')
      expect(entry.content).toContain('认真应对')
    })

    it('uses the last event in eventLog when multiple entries exist', () => {
      const state = createMockState({
        time: { month: 5 },
        eventLog: [
          { month: 4, year: 2024, title: '旧事件', choiceText: '随便选', changes: [] },
          { month: 5, year: 2024, title: '关于新项目的通知', choiceText: '全力配合', changes: [] },
        ],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('全力配合')
      expect(entry.content).not.toContain('随便选')
    })

    it('does not include event reference when eventLog is empty', () => {
      const state = createMockState({ time: { month: 5 }, eventLog: [] })
      const entry = generateDiaryEntry(state)
      expect(entry.content).not.toContain('这个月最大的事是')
    })
  })

  describe('stat-based mood', () => {
    it('sets negative mood when risk > 60', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { risk: 61 } },
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('negative')
      expect(entry.content).toContain('最近总觉得不安')
    })

    it('sets negative mood when health < 35', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { health: 34, risk: 20 } },
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('negative')
      expect(entry.content).toContain('身体发出了警告')
    })

    it('sets positive mood when impression > 65 and achievement > 60', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { impression: 66, achievement: 61, risk: 20, health: 80 } },
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('positive')
      expect(entry.content).toContain('工作状态不错')
    })

    it('sets negative mood when burnout > 60', () => {
      const state = createMockState({
        time: { month: 5 },
        player: {
          stats: { risk: 20, health: 80, impression: 40, achievement: 40 },
          hidden: { burnout: 61 },
        },
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('negative')
      expect(entry.content).toContain('太累了')
    })

    it('sets reflective mood when family < 30', () => {
      const state = createMockState({
        time: { month: 5 },
        player: {
          stats: { risk: 20, health: 80, impression: 40, achievement: 40 },
          hidden: { burnout: 20, family: 29 },
        },
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('reflective')
      expect(entry.content).toContain('又错过了')
    })

    it('default mood is neutral when no stat thresholds are crossed', () => {
      // All stats at safe defaults: risk=20, health=80, impression=50, achievement=50
      // hidden: burnout=20, family=60
      const state = createMockState({
        time: { month: 5 },
        npcs: [], // no NPCs to accidentally flip mood
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('neutral')
    })

    it('risk > 60 takes priority over health < 35 (first condition wins)', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { risk: 70, health: 30 } },
        npcs: [],
      })
      const entry = generateDiaryEntry(state)
      // risk branch is evaluated first, content should reflect risk
      expect(entry.content).toContain('最近总觉得不安')
      expect(entry.mood).toBe('negative')
    })
  })

  describe('NPC-related content', () => {
    it('mentions friendly NPC name in content when relationship > 40', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { risk: 20, health: 80, impression: 50, achievement: 50 } },
        npcs: [makeNPC({ name: '赵朋飞', relationship: 41, isActive: true })],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('赵朋飞')
      expect(entry.content).toContain('关系越来越好了')
    })

    it('sets mood to positive when only a friendly NPC exists and no negative stats', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { risk: 20, health: 80, impression: 50, achievement: 50 } },
        npcs: [makeNPC({ name: '赵朋飞', relationship: 41, isActive: true })],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('positive')
    })

    it('mentions hostile NPC name in content when relationship < -20', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { risk: 20, health: 80, impression: 50, achievement: 50 } },
        npcs: [makeNPC({ name: '钱进', relationship: -21, isActive: true })],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('钱进')
      expect(entry.content).toContain('得小心点')
    })

    it('does not mention inactive NPC', () => {
      const state = createMockState({
        time: { month: 5 },
        npcs: [makeNPC({ name: '孙晓梅', relationship: 50, isActive: false })],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).not.toContain('关系越来越好了')
    })
  })

  describe('project deadline reminder', () => {
    it('mentions project deadline when <= 1 month remaining', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { totalMonths: 15 },
        currentProject: makeProjectInstance({
          name: '党建示范项目',
          deadline: 16,    // 16 - 15 = 1 remaining month
          completed: false,
          failed: false,
        }),
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).toContain('党建示范项目')
      expect(entry.content).toContain('马上到期了')
    })

    it('does not mention project when more than 1 month remaining', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { totalMonths: 10 },
        currentProject: makeProjectInstance({
          name: '五年规划项目',
          deadline: 16,    // 16 - 10 = 6 remaining months
          completed: false,
          failed: false,
        }),
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).not.toContain('马上到期了')
    })

    it('does not mention project when project is already completed', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { totalMonths: 15 },
        currentProject: makeProjectInstance({
          name: '已完成项目',
          deadline: 16,
          completed: true,
          failed: false,
        }),
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).not.toContain('马上到期了')
    })

    it('does not mention project when currentProject is null', () => {
      const state = createMockState({
        time: { month: 5 },
        currentProject: null,
      })
      const entry = generateDiaryEntry(state)
      expect(entry.content).not.toContain('马上到期了')
    })
  })

  describe('closing line', () => {
    it('positive mood closes with 总的来说', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { impression: 70, achievement: 65, risk: 20, health: 80 } },
        npcs: [],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('positive')
      expect(entry.content).toContain('总的来说')
    })

    it('negative mood closes with 希望下个月', () => {
      const state = createMockState({
        time: { month: 5 },
        player: { stats: { risk: 70 } },
        npcs: [],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('negative')
      expect(entry.content).toContain('希望下个月')
    })

    it('neutral mood closes with 日子就这么', () => {
      const state = createMockState({
        time: { month: 5 },
        npcs: [],
      })
      const entry = generateDiaryEntry(state)
      expect(entry.mood).toBe('neutral')
      expect(entry.content).toContain('日子就这么')
    })
  })

  describe('return shape', () => {
    it('returns correct month, year, totalMonths fields', () => {
      const state = createMockState({
        time: { month: 7, year: 2026 },
        player: { totalMonths: 31 },
      })
      const entry = generateDiaryEntry(state)
      expect(entry.month).toBe(7)
      expect(entry.year).toBe(2026)
      expect(entry.totalMonths).toBe(31)
    })

    it('returns a non-empty content string', () => {
      const state = createMockState()
      const entry = generateDiaryEntry(state)
      expect(typeof entry.content).toBe('string')
      expect(entry.content.length).toBeGreaterThan(0)
    })

    it('mood is one of the four valid values', () => {
      const state = createMockState()
      const entry = generateDiaryEntry(state)
      expect(['positive', 'neutral', 'negative', 'reflective']).toContain(entry.mood)
    })
  })
})

// ─── getDiaryEntries ──────────────────────────────────────────────────────────

describe('getDiaryEntries', () => {
  it('returns empty array when diary is undefined (state has no diary field)', () => {
    // Cast to any to simulate a save from an older version that lacks diary
    const state = createMockState()
    ;(state as any).diary = undefined
    expect(getDiaryEntries(state)).toEqual([])
  })

  it('returns empty array when diary is an empty array', () => {
    const state = createMockState()
    state.diary = []
    expect(getDiaryEntries(state)).toEqual([])
  })

  it('returns existing diary entries', () => {
    const entries = [
      { month: 1, year: 2024, totalMonths: 1, content: '新年好', mood: 'positive' as const },
      { month: 2, year: 2024, totalMonths: 2, content: '还行', mood: 'neutral' as const },
    ]
    const state = createMockState()
    state.diary = entries
    const result = getDiaryEntries(state)
    expect(result).toHaveLength(2)
    expect(result[0].month).toBe(1)
    expect(result[1].month).toBe(2)
  })

  it('returns the same array reference as state.diary', () => {
    const entries = [
      { month: 3, year: 2024, totalMonths: 3, content: '春暖花开', mood: 'positive' as const },
    ]
    const state = createMockState()
    state.diary = entries
    expect(getDiaryEntries(state)).toBe(entries)
  })
})
