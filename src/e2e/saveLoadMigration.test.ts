// ==========================================
// E2E: Save/Load Migration System
// Tests the versioned migration framework in gameStore.ts
// ==========================================

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useGameStore } from '../stores/gameStore'

// ==========================================
// localStorage mock factory
// ==========================================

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

// ==========================================
// Fixture builders
// ==========================================

/** Minimal v1.0.0 game state — missing all v2.x fields */
function buildV1GameState(): Record<string, any> {
  return {
    player: {
      name: '张伟',
      gender: 'male',
      origin: 'exam',
      specialty: 'writing',
      avatarId: '',
      stats: {
        health: 80,
        political: 50,
        impression: 45,
        popularity: 55,
        teamwork: 55,
        ability: 65,
        achievement: 0,
        risk: 5,
      },
      hidden: {
        faction: 0,
        tags: [],
        burnout: 0,
        network: 20,
        orgScore: 50,
        discipline: 0,
        family: 70,
        luck: 0,
        mentality: 60,
        stains: 0,
      },
      rankId: 'clerk_1',
      yearsInRank: 0,
      totalYears: 0,
      totalMonths: 3,
      salary: 8,
      totalAssets: 0,
      honors: [],
      age: 25,
      education: '本科',
      university: '中南大学',
      major: '行政管理',
      examScore: 142,
      department: '某市行政办公室',
    },
    time: {
      year: 2024,
      month: 3,
      stamina: 8,
      dayInMonth: 15,
    },
    leader: {
      type: 'pragmatic',
      name: '王建国局长',
      tenure: 3,
      maxTenure: 36,
      faction: 30,
    },
    npcs: [
      { templateId: 'npc_zhao', name: '赵磊', relationship: 20, currentRankLevel: 1, isActive: true, specialFlags: [] },
    ],
    factions: {
      a: { name: '赵系', power: 50 },
      b: { name: '李系', power: 50 },
      relationship: 'competitive',
    },
    era: 'development',
    policyHotword: '招商引资',
    phase: 'playing',
    previousPhase: null,
    delayedEffects: [],
    eventLog: [],
    yearlyRatings: [],
    statsHistory: [],
    // v1 uses array, not map
    completedEventIds: ['event_001', 'event_002', 'event_001'],
    // No actionUsage, choiceHistory, lastReviewResult, questProgress,
    // npcInteractionCooldown, rumors, currentMonthlyTheme, unlockedActionIds,
    // actionUnlockNotifications, currentProject, completedProjects,
    // triggeredMilestones, currentRoute, diary, difficulty, easterEggs,
    // playthrough, unlockedEndings
  }
}

/** v2.0.0 game state — has v1 fields, missing v2.1+ fields */
function buildV200GameState(): Record<string, any> {
  return {
    ...buildV1GameState(),
    // v1→v2 fields present
    actionUsage: { lastUsedMonth: {}, usedThisMonth: {} },
    choiceHistory: [],
    lastReviewResult: null,
    questProgress: [],
    npcInteractionCooldown: {},
    rumors: [],
    currentMonthlyTheme: null,
    unlockedActionIds: ['report_to_leader', 'overtime_writing', 'slack_off'],
    actionUnlockNotifications: [],
    playthrough: 1,
    unlockedEndings: [],
    easterEggs: {
      consecutiveEasyChoices: 0,
      helpedCanteenLady: false,
      helpedAllCitizens: false,
      konamiActivated: false,
    },
    // Still uses completedEventIds (array) — v2.1 migration converts it
    // Missing: currentProject, completedProjects, triggeredMilestones,
    //          currentRoute, diary, difficulty
  }
}

/** v2.1.0 game state — completedEventIds array (not yet map), no difficulty */
function buildV210GameState(): Record<string, any> {
  return {
    ...buildV200GameState(),
    currentProject: null,
    completedProjects: [],
    triggeredMilestones: [],
    currentRoute: 'undecided',
    diary: [],
    // Still has completedEventIds — v2.2 migration converts to completedEventMap
    // Missing: difficulty
  }
}

/** Wrap a gameState in the standard save envelope */
function makeSaveEnvelope(version: string, gameState: Record<string, any>) {
  return {
    version,
    timestamp: Date.now(),
    slotName: `存档 1`,
    gameState,
  }
}

// ==========================================
// Test suite
// ==========================================

describe('E2E: Save/Load Migration', () => {
  let store: ReturnType<typeof useGameStore>
  let mockStorage: Storage

  beforeEach(() => {
    setActivePinia(createPinia())
    mockStorage = createMockStorage()
    vi.stubGlobal('localStorage', mockStorage)
    store = useGameStore()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  // ==========================================
  // Basic save/load round-trip
  // ==========================================

  describe('basic save/load', () => {
    it('saves game state and can detect the save exists', () => {
      store.createCharacter('李明', 'male', 'exam', 'writing', '', 'normal')
      store.saveGame(1)
      expect(store.hasSave(1)).toBe(true)
    })

    it('loads saved state and restores player name', () => {
      store.createCharacter('李明', 'male', 'exam', 'writing', '', 'normal')
      store.saveGame(1)

      // Mutate state to prove load restores from save, not from memory
      store.state.player.name = '张三'
      expect(store.state.player.name).toBe('张三')

      const ok = store.loadGame(1)
      expect(ok).toBe(true)
      expect(store.state.player.name).toBe('李明')
    })

    it('preserves all 8 player stats after save/load', () => {
      store.createCharacter('王芳', 'female', 'selection', 'coordination', '', 'normal')
      const statsBefore = { ...store.state.player.stats }
      store.saveGame(1)

      // Overwrite stats in memory
      store.state.player.stats.health = 1
      store.state.player.stats.political = 1

      store.loadGame(1)
      expect(store.state.player.stats).toEqual(statsBefore)
    })

    it('preserves NPC states after save/load', () => {
      store.createCharacter('陈刚', 'male', 'grassroots', 'research', '', 'normal')
      const npcsBefore = JSON.stringify(store.state.npcs)
      store.saveGame(2)

      store.state.npcs = []
      store.loadGame(2)

      expect(JSON.stringify(store.state.npcs)).toBe(npcsBefore)
    })

    it('embeds CURRENT_SAVE_VERSION (2.2.0) in the save envelope', () => {
      store.createCharacter('赵强', 'male', 'exam', 'writing', '', 'normal')
      store.saveGame(0)

      const raw = localStorage.getItem('gov_sim_save_0')
      expect(raw).not.toBeNull()
      const parsed = JSON.parse(raw!)
      expect(parsed.version).toBe('2.2.0')
    })
  })

  // ==========================================
  // Migration: v1.0.0 → current (2.2.0)
  // ==========================================

  describe('migration: v1.0.0 → current', () => {
    it('adds all missing v2 fields when loading a v1.0.0 save', () => {
      const v1 = makeSaveEnvelope('1.0.0', buildV1GameState())
      localStorage.setItem('gov_sim_save_1', JSON.stringify(v1))

      const ok = store.loadGame(1)
      expect(ok).toBe(true)

      const s = store.state

      // v1→v2.0 fields
      expect(s.actionUsage).toBeDefined()
      expect(s.actionUsage.lastUsedMonth).toBeDefined()
      expect(s.actionUsage.usedThisMonth).toBeDefined()
      expect(Array.isArray(s.choiceHistory)).toBe(true)
      expect(s.lastReviewResult).toBeNull()
      expect(s.player.stats.teamwork).toBeDefined()
      expect(Array.isArray(s.questProgress)).toBe(true)
      expect(s.npcInteractionCooldown).toBeDefined()
      expect(Array.isArray(s.rumors)).toBe(true)
      expect(s.currentMonthlyTheme).toBeNull()
      expect(Array.isArray(s.unlockedActionIds)).toBe(true)
      expect(s.unlockedActionIds).toContain('report_to_leader')
      expect(Array.isArray(s.actionUnlockNotifications)).toBe(true)

      // v2.0→v2.1 fields
      expect(s.currentProject).toBeNull()
      expect(Array.isArray(s.completedProjects)).toBe(true)
      expect(Array.isArray(s.triggeredMilestones)).toBe(true)
      expect(s.currentRoute).toBe('undecided')
      expect(Array.isArray(s.diary)).toBe(true)

      // v2.1→v2.2 fields
      expect(s.difficulty).toBe('normal')
      expect(s.completedEventMap).toBeDefined()
      expect(typeof s.completedEventMap).toBe('object')
      // completedEventIds should have been removed
      expect((s as any).completedEventIds).toBeUndefined()
    })

    it('converts completedEventIds array to completedEventMap record during v1 migration', () => {
      // v1 save has completedEventIds: ['event_001', 'event_002', 'event_001']
      const v1 = makeSaveEnvelope('1.0.0', buildV1GameState())
      localStorage.setItem('gov_sim_save_1', JSON.stringify(v1))

      store.loadGame(1)

      // event_001 appeared twice, event_002 once
      expect(store.state.completedEventMap['event_001']).toBe(2)
      expect(store.state.completedEventMap['event_002']).toBe(1)
      expect((store.state as any).completedEventIds).toBeUndefined()
    })
  })

  // ==========================================
  // Migration: v2.0.0 → current (2.2.0)
  // ==========================================

  describe('migration: v2.0.0 → current', () => {
    it('adds project and diary fields when loading a v2.0.0 save', () => {
      const v200 = makeSaveEnvelope('2.0.0', buildV200GameState())
      localStorage.setItem('gov_sim_save_1', JSON.stringify(v200))

      const ok = store.loadGame(1)
      expect(ok).toBe(true)

      const s = store.state
      expect(s.currentProject).toBeNull()
      expect(Array.isArray(s.completedProjects)).toBe(true)
      expect(Array.isArray(s.triggeredMilestones)).toBe(true)
      expect(s.currentRoute).toBe('undecided')
      expect(Array.isArray(s.diary)).toBe(true)
      expect(s.difficulty).toBe('normal')
    })

    it('converts completedEventIds to completedEventMap on a v2.0.0 save', () => {
      const gs = buildV200GameState()
      // v2.0 save may still have array format
      gs.completedEventIds = ['ev_a', 'ev_b', 'ev_a', 'ev_a']
      delete gs.completedEventMap

      const v200 = makeSaveEnvelope('2.0.0', gs)
      localStorage.setItem('gov_sim_save_1', JSON.stringify(v200))

      store.loadGame(1)

      expect(store.state.completedEventMap['ev_a']).toBe(3)
      expect(store.state.completedEventMap['ev_b']).toBe(1)
      expect((store.state as any).completedEventIds).toBeUndefined()
    })
  })

  // ==========================================
  // Migration: v2.1.0 → current (2.2.0)
  // ==========================================

  describe('migration: v2.1.0 → current', () => {
    it('converts completedEventIds array to completedEventMap on v2.1.0 save', () => {
      const gs = buildV210GameState()
      gs.completedEventIds = ['ev_x', 'ev_y', 'ev_x']
      delete gs.completedEventMap

      const v210 = makeSaveEnvelope('2.1.0', gs)
      localStorage.setItem('gov_sim_save_1', JSON.stringify(v210))

      store.loadGame(1)

      expect(store.state.completedEventMap['ev_x']).toBe(2)
      expect(store.state.completedEventMap['ev_y']).toBe(1)
      expect((store.state as any).completedEventIds).toBeUndefined()
    })

    it('adds difficulty field with default normal on v2.1.0 save', () => {
      const gs = buildV210GameState()
      // Ensure difficulty is absent
      delete (gs as any).difficulty

      const v210 = makeSaveEnvelope('2.1.0', gs)
      localStorage.setItem('gov_sim_save_1', JSON.stringify(v210))

      store.loadGame(1)
      expect(store.state.difficulty).toBe('normal')
    })

    it('does not overwrite an existing completedEventMap if already present', () => {
      const gs = buildV210GameState()
      // v2.1 save that already has a map (no array)
      delete (gs as any).completedEventIds
      gs.completedEventMap = { ev_existing: 5 }

      const v210 = makeSaveEnvelope('2.1.0', gs)
      localStorage.setItem('gov_sim_save_1', JSON.stringify(v210))

      store.loadGame(1)

      // The existing map must be preserved
      expect(store.state.completedEventMap['ev_existing']).toBe(5)
    })
  })

  // ==========================================
  // Error handling
  // ==========================================

  describe('error handling', () => {
    it('returns false and does not throw when save data is corrupted JSON', () => {
      localStorage.setItem('gov_sim_save_1', '{ this is not valid json {{{{')

      let result: boolean
      expect(() => {
        result = store.loadGame(1)
      }).not.toThrow()
      expect(result!).toBe(false)
    })

    it('returns false when the localStorage key does not exist', () => {
      // No data written to slot 9
      const result = store.loadGame(9)
      expect(result).toBe(false)
    })

    it('hasSave returns false for a slot that was never written', () => {
      expect(store.hasSave(7)).toBe(false)
    })

    it('hasSave returns true after writing and false after deleting', () => {
      store.createCharacter('刘洋', 'male', 'exam', 'writing', '', 'normal')
      store.saveGame(2)
      expect(store.hasSave(2)).toBe(true)

      store.deleteSave(2)
      expect(store.hasSave(2)).toBe(false)
    })
  })
})
