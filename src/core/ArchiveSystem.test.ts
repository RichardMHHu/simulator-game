import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  createPlaythroughRecord,
  saveToArchive,
  loadArchive,
  hasArchive,
} from './ArchiveSystem'
import { createMockState } from '../test-utils/createMockState'
import type { EventLogEntry } from '../types/game'
import type { PlaythroughRecord } from '../types/archive'

// ---------------------------------------------------------------------------
// localStorage mock factory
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

// Helper: build a minimal EventLogEntry
function makeLogEntry(overrides: Partial<EventLogEntry> = {}): EventLogEntry {
  return {
    month: 1,
    year: 2024,
    title: '测试事件',
    choiceText: '选择A',
    changes: [],
    ...overrides,
  }
}

// Helper: build a minimal PlaythroughRecord
function makeRecord(overrides: Partial<PlaythroughRecord> = {}): PlaythroughRecord {
  return {
    id: 1,
    timestamp: 1000000,
    playerName: '测试员',
    gender: 'male',
    origin: 'exam',
    specialty: 'writing',
    avatarId: 'avatar_1',
    finalRankId: 'clerk_1',
    totalMonths: 12,
    endingType: 'safe_landing',
    totalAssets: 96,
    yearlyRatings: [],
    honors: [],
    tags: [],
    finalStats: {
      health: 80, political: 50, impression: 50, popularity: 50,
      teamwork: 50, ability: 50, achievement: 50, risk: 20,
    },
    keyMoments: [],
    ...overrides,
  }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('ArchiveSystem', () => {

  // -------------------------------------------------------------------------
  // createPlaythroughRecord
  // -------------------------------------------------------------------------

  describe('createPlaythroughRecord', () => {
    it('extracts correct player info (name, gender, origin, specialty, avatarId)', () => {
      const state = createMockState({
        player: {
          name: '王小明',
          gender: 'female',
          origin: 'selection',
          specialty: 'research',
          avatarId: 'avatar_3',
        },
      })

      const record = createPlaythroughRecord(state)

      expect(record.playerName).toBe('王小明')
      expect(record.gender).toBe('female')
      expect(record.origin).toBe('selection')
      expect(record.specialty).toBe('research')
      expect(record.avatarId).toBe('avatar_3')
    })

    it('uses finalRankId from current player state', () => {
      const state = createMockState({ player: { rankId: 'section_chief' } })
      const record = createPlaythroughRecord(state)
      expect(record.finalRankId).toBe('section_chief')
    })

    it('extracts totalMonths correctly', () => {
      const state = createMockState({ player: { totalMonths: 84 } })
      const record = createPlaythroughRecord(state)
      expect(record.totalMonths).toBe(84)
    })

    it('takes last element from unlockedEndings as endingType', () => {
      const state = createMockState({
        unlockedEndings: ['unrecognized', 'burnout', 'sky_high'],
      })
      const record = createPlaythroughRecord(state)
      expect(record.endingType).toBe('sky_high')
    })

    it('defaults to safe_landing when unlockedEndings is empty', () => {
      const state = createMockState({ unlockedEndings: [] })
      const record = createPlaythroughRecord(state)
      expect(record.endingType).toBe('safe_landing')
    })

    it('copies yearlyRatings as a new array (not the same reference)', () => {
      const ratings: import('../types/game').AnnualRating[] = ['优秀', '称职', '优秀']
      const state = createMockState({ yearlyRatings: ratings })

      const record = createPlaythroughRecord(state)

      expect(record.yearlyRatings).toEqual(ratings)
      expect(record.yearlyRatings).not.toBe(state.yearlyRatings)
    })

    it('copies honors as a new array (not the same reference)', () => {
      const honors = ['先进个人', '优秀公务员']
      const state = createMockState({ player: { honors } })

      const record = createPlaythroughRecord(state)

      expect(record.honors).toEqual(honors)
      expect(record.honors).not.toBe(state.player.honors)
    })

    it('copies tags as a new array (not the same reference)', () => {
      const state = createMockState({
        player: { hidden: { tags: ['实干家', '靠得住'] } },
      })

      const record = createPlaythroughRecord(state)

      expect(record.tags).toEqual(['实干家', '靠得住'])
      expect(record.tags).not.toBe(state.player.hidden.tags)
    })

    it('copies finalStats as a new object (not the same reference)', () => {
      const state = createMockState({
        player: {
          stats: {
            health: 90, political: 75, impression: 80, popularity: 65,
            teamwork: 70, ability: 85, achievement: 60, risk: 15,
          },
        },
      })

      const record = createPlaythroughRecord(state)

      expect(record.finalStats).toEqual(state.player.stats)
      expect(record.finalStats).not.toBe(state.player.stats)
    })

    it('sets playthrough id from state.playthrough', () => {
      const state = createMockState({ playthrough: 7 })
      const record = createPlaythroughRecord(state)
      expect(record.id).toBe(7)
    })

    it('sets timestamp from Date.now()', () => {
      const spy = vi.spyOn(Date, 'now').mockReturnValue(1234567890)

      const state = createMockState()
      const record = createPlaythroughRecord(state)

      expect(record.timestamp).toBe(1234567890)

      spy.mockRestore()
    })
  })

  // -------------------------------------------------------------------------
  // extractKeyMoments (exercised via createPlaythroughRecord)
  // -------------------------------------------------------------------------

  describe('extractKeyMoments', () => {
    it('returns top 5 events ordered by total stat impact (highest first)', () => {
      const state = createMockState({
        eventLog: [
          makeLogEntry({ month: 1, title: '事件A', changes: [{ stat: 'health', delta: 5, reason: '' }] }),
          makeLogEntry({ month: 2, title: '事件B', changes: [{ stat: 'health', delta: 30, reason: '' }] }),
          makeLogEntry({ month: 3, title: '事件C', changes: [{ stat: 'health', delta: 10, reason: '' }] }),
          makeLogEntry({ month: 4, title: '事件D', changes: [{ stat: 'health', delta: 20, reason: '' }] }),
          makeLogEntry({ month: 5, title: '事件E', changes: [{ stat: 'health', delta: 15, reason: '' }] }),
          makeLogEntry({ month: 6, title: '事件F', changes: [{ stat: 'health', delta: 25, reason: '' }] }),
        ],
      })

      const record = createPlaythroughRecord(state)

      expect(record.keyMoments).toHaveLength(5)
      // Highest impact first: B(30), F(25), D(20), E(15), C(10) — A(5) excluded
      expect(record.keyMoments[0].title).toBe('事件B')
      expect(record.keyMoments[1].title).toBe('事件F')
      expect(record.keyMoments[2].title).toBe('事件D')
      expect(record.keyMoments[3].title).toBe('事件E')
      expect(record.keyMoments[4].title).toBe('事件C')
    })

    it('calculates totalImpact as sum of absolute deltas across all changes', () => {
      // Event with two changes: +10 and -8 => impact 18
      // Event with one change: +15 => impact 15
      const state = createMockState({
        eventLog: [
          makeLogEntry({
            month: 1, title: '多变化事件',
            changes: [
              { stat: 'health', delta: 10, reason: '' },
              { stat: 'ability', delta: -8, reason: '' },
            ],
          }),
          makeLogEntry({
            month: 2, title: '单变化事件',
            changes: [{ stat: 'political', delta: 15, reason: '' }],
          }),
        ],
      })

      const record = createPlaythroughRecord(state)

      // totalImpact: event1=18, event2=15 => event1 is first
      expect(record.keyMoments[0].title).toBe('多变化事件')
      expect(record.keyMoments[1].title).toBe('单变化事件')
    })

    it('returns fewer than 5 if eventLog has fewer than 5 entries', () => {
      const state = createMockState({
        eventLog: [
          makeLogEntry({ month: 1, title: '事件1', changes: [{ stat: 'health', delta: 5, reason: '' }] }),
          makeLogEntry({ month: 2, title: '事件2', changes: [{ stat: 'health', delta: 3, reason: '' }] }),
          makeLogEntry({ month: 3, title: '事件3', changes: [{ stat: 'health', delta: 7, reason: '' }] }),
        ],
      })

      const record = createPlaythroughRecord(state)

      expect(record.keyMoments).toHaveLength(3)
    })

    it('returns empty array when eventLog is empty', () => {
      const state = createMockState({ eventLog: [] })
      const record = createPlaythroughRecord(state)
      expect(record.keyMoments).toEqual([])
    })

    it('each KeyMoment contains month, title, and choiceText', () => {
      const state = createMockState({
        eventLog: [
          makeLogEntry({
            month: 42, title: '关键抉择', choiceText: '选择沉默',
            changes: [{ stat: 'health', delta: 10, reason: '' }],
          }),
        ],
      })

      const record = createPlaythroughRecord(state)

      expect(record.keyMoments[0]).toEqual({
        month: 42,
        title: '关键抉择',
        choiceText: '选择沉默',
      })
    })
  })

  // -------------------------------------------------------------------------
  // saveToArchive / loadArchive
  // -------------------------------------------------------------------------

  describe('saveToArchive / loadArchive', () => {
    let mockStorage: Storage

    beforeEach(() => {
      mockStorage = createMockStorage()
      vi.stubGlobal('localStorage', mockStorage)
    })

    afterEach(() => {
      vi.unstubAllGlobals()
    })

    it('saves a record and loads it back correctly', () => {
      const record = makeRecord({ id: 1, playerName: '张三', totalMonths: 24 })

      saveToArchive(record)
      const archive = loadArchive()

      expect(archive).toHaveLength(1)
      expect(archive[0].playerName).toBe('张三')
      expect(archive[0].totalMonths).toBe(24)
    })

    it('appends to existing archive (does not overwrite)', () => {
      const r1 = makeRecord({ id: 1, playerName: '第一次' })
      const r2 = makeRecord({ id: 2, playerName: '第二次' })

      saveToArchive(r1)
      saveToArchive(r2)

      const archive = loadArchive()
      expect(archive).toHaveLength(2)
      expect(archive[0].playerName).toBe('第一次')
      expect(archive[1].playerName).toBe('第二次')
    })

    it('returns [] when localStorage has no archive entry', () => {
      const archive = loadArchive()
      expect(archive).toEqual([])
    })

    it('returns [] and does not throw when localStorage contains corrupted JSON', () => {
      mockStorage.setItem('gov_sim_archive', '{ this is not valid json !!!]')

      let archive: PlaythroughRecord[]
      expect(() => { archive = loadArchive() }).not.toThrow()
      expect(archive!).toEqual([])
    })

    it('removes oldest record when localStorage is full on first write attempt', () => {
      // Pre-populate archive with two records
      const r1 = makeRecord({ id: 1, playerName: '最旧的' })
      const r2 = makeRecord({ id: 2, playerName: '次旧的' })
      mockStorage.setItem('gov_sim_archive', JSON.stringify([r1, r2]))

      // Replace setItem so the first call (full archive) throws QuotaExceededError,
      // then the second call (trimmed archive) succeeds
      const store: Record<string, string> = {}
      // Copy the existing key into our inner store so loadArchive() still works
      store['gov_sim_archive'] = mockStorage.getItem('gov_sim_archive')!

      let callCount = 0
      mockStorage.setItem = (key: string, value: string) => {
        callCount++
        if (callCount === 1) throw new DOMException('QuotaExceededError', 'QuotaExceededError')
        store[key] = value
      }
      mockStorage.getItem = (key: string) => store[key] ?? null

      const r3 = makeRecord({ id: 3, playerName: '新记录' })
      expect(() => saveToArchive(r3)).not.toThrow()

      // setItem was called twice
      expect(callCount).toBe(2)

      // After the shift, the saved archive should contain r2 and r3 (r1 was evicted)
      const saved = JSON.parse(store['gov_sim_archive']) as PlaythroughRecord[]
      expect(saved).toHaveLength(2)
      expect(saved[0].playerName).toBe('次旧的')
      expect(saved[1].playerName).toBe('新记录')
    })

    it('does not throw when archive has >1 entries and first write fails but second succeeds', () => {
      // With two entries the shift() guard fires, second setItem receives trimmed archive.
      // As long as the second call doesn't throw, saveToArchive must not propagate.
      const r1 = makeRecord({ id: 1, playerName: '最旧的' })
      const r2 = makeRecord({ id: 2, playerName: '次旧的' })
      const innerStore: Record<string, string> = {
        'gov_sim_archive': JSON.stringify([r1, r2]),
      }

      let callCount = 0
      mockStorage.setItem = (key: string, value: string) => {
        callCount++
        if (callCount === 1) throw new DOMException('QuotaExceededError', 'QuotaExceededError')
        innerStore[key] = value   // second call succeeds
      }
      mockStorage.getItem = (key: string) => innerStore[key] ?? null

      const r3 = makeRecord({ id: 3, playerName: '新记录' })
      expect(() => saveToArchive(r3)).not.toThrow()
      expect(callCount).toBe(2)
    })

    it('propagates the storage error when archive has only 1 entry (no fallback possible)', () => {
      // With a single entry archive.length > 1 is false, so the inner shift() branch
      // is skipped entirely and the first-write exception is not caught by saveToArchive.
      const r1 = makeRecord({ id: 1, playerName: '唯一记录' })
      const innerStore: Record<string, string> = {
        'gov_sim_archive': JSON.stringify([r1]),
      }

      mockStorage.setItem = (_key: string, _value: string) => {
        throw new DOMException('QuotaExceededError', 'QuotaExceededError')
      }
      mockStorage.getItem = (key: string) => innerStore[key] ?? null

      const r2 = makeRecord({ id: 2, playerName: '新记录' })
      expect(() => saveToArchive(r2)).toThrow('QuotaExceededError')
    })
  })

  // -------------------------------------------------------------------------
  // hasArchive
  // -------------------------------------------------------------------------

  describe('hasArchive', () => {
    beforeEach(() => {
      vi.stubGlobal('localStorage', createMockStorage())
    })

    afterEach(() => {
      vi.unstubAllGlobals()
    })

    it('returns false when no archive exists', () => {
      expect(hasArchive()).toBe(false)
    })

    it('returns true when archive has at least one entry', () => {
      saveToArchive(makeRecord({ id: 1 }))
      expect(hasArchive()).toBe(true)
    })
  })
})
