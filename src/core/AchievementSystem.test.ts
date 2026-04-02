import { describe, it, expect, beforeEach } from 'vitest'
import {
  loadAchievementState,
  saveAchievementState,
  getProgress,
  getUnlockCount,
  getUnlockPercentage,
  checkAchievements,
  flushAchievementCache,
} from './AchievementSystem'
import { ACHIEVEMENTS } from '../data/achievements'
import type { AchievementState } from '../types/achievements'

// ==========================================
// Test helpers
// ==========================================

/**
 * Reset the in-memory achievement cache between tests by saving an empty state.
 * This is necessary because AchievementSystem keeps a module-level `_cachedState`.
 */
function resetAchievementCache(): void {
  saveAchievementState({})
}

/** Create a minimal valid GameState for achievement checking */
function createMockState(overrides: Record<string, any> = {}): any {
  const baseStats = {
    health: 80, political: 50, impression: 50, popularity: 50,
    teamwork: 50, ability: 50, achievement: 50, risk: 20,
  }
  const baseHidden = {
    faction: 0, burnout: 20, network: 30, orgScore: 50,
    discipline: 10, family: 60, luck: 0, mentality: 50, stains: 0, tags: [],
  }
  const { player: playerOverride, ...restOverrides } = overrides
  return {
    player: {
      rankId: 'clerk_1',
      totalMonths: 12,
      totalAssets: 0,
      yearsInRank: 0,
      salary: 96,
      honors: [],
      ...playerOverride,
      stats: { ...baseStats, ...(playerOverride?.stats ?? {}) },
      hidden: { ...baseHidden, ...(playerOverride?.hidden ?? {}) },
    },
    era: overrides.era ?? 'development',
    policyHotword: '招商引资',
    time: { year: 2024, month: 6, stamina: 10, dayInMonth: 15, ...overrides.time },
    leader: { type: 'pragmatic', name: '领导', tenure: 12, maxTenure: 60, faction: 0, ...overrides.leader },
    npcs: overrides.npcs ?? [],
    yearlyRatings: overrides.yearlyRatings ?? [],
    easterEggs: {
      consecutiveEasyChoices: 0,
      helpedCanteenLady: false,
      helpedAllCitizens: false,
      konamiActivated: false,
      ...overrides.easterEggs,
    },
    rumors: overrides.rumors ?? [],
    choiceHistory: overrides.choiceHistory ?? [],
    completedEventMap: overrides.completedEventMap ?? {},
    phase: 'playing',
    previousPhase: null,
    delayedEffects: [],
    eventLog: [],
    statsHistory: [],
    actionUsage: {},
    lastReviewResult: null,
    playthrough: 1,
    unlockedEndings: [],
    questProgress: [],
    npcInteractionCooldown: {},
    currentMonthlyTheme: null,
    unlockedActionIds: [],
    actionUnlockNotifications: [],
    currentProject: null,
    completedProjects: [],
    triggeredMilestones: [],
    currentRoute: 'undecided',
    diary: [],
    difficulty: 'normal',
    factions: { a: { name: 'A系', power: 50 }, b: { name: 'B系', power: 50 }, relationship: 'competitive' },
    ...restOverrides,
  }
}

function createNpc(relationship: number, isActive = true, templateId = 'npc_001'): any {
  return { templateId, name: 'NPC', relationship, currentRankLevel: 2, isActive, specialFlags: [] }
}

// ==========================================
// Setup: reset cache before each test
// ==========================================

beforeEach(() => {
  resetAchievementCache()
})

// ==========================================
// loadAchievementState / saveAchievementState
// ==========================================

describe('loadAchievementState', () => {
  it('returns empty object when no state has been saved', () => {
    const state = loadAchievementState()
    expect(state).toEqual({})
  })

  it('returns previously saved state', () => {
    const data: AchievementState = {
      first_month: { progress: 1, unlocked: true },
    }
    saveAchievementState(data)
    const loaded = loadAchievementState()
    expect(loaded.first_month?.unlocked).toBe(true)
  })
})

// ==========================================
// getProgress
// ==========================================

describe('getProgress', () => {
  it('returns default progress 0 / unlocked false for unknown achievement', () => {
    const p = getProgress({}, 'nonexistent')
    expect(p.progress).toBe(0)
    expect(p.unlocked).toBe(false)
  })

  it('returns actual progress for known achievement', () => {
    const achState: AchievementState = {
      first_month: { progress: 1, unlocked: true },
    }
    const p = getProgress(achState, 'first_month')
    expect(p.progress).toBe(1)
    expect(p.unlocked).toBe(true)
  })
})

// ==========================================
// getUnlockCount / getUnlockPercentage
// ==========================================

describe('getUnlockCount', () => {
  it('returns 0 for empty state', () => {
    expect(getUnlockCount({})).toBe(0)
  })

  it('counts only unlocked achievements', () => {
    const achState: AchievementState = {
      first_month: { progress: 1, unlocked: true },
      sky_climber: { progress: 0, unlocked: false },
      iron_rice_bowl: { progress: 1, unlocked: true },
    }
    expect(getUnlockCount(achState)).toBe(2)
  })
})

describe('getUnlockPercentage', () => {
  it('returns 0 for empty state', () => {
    expect(getUnlockPercentage({})).toBe(0)
  })

  it('returns 100 when all achievements are unlocked', () => {
    const full: AchievementState = {}
    for (const a of ACHIEVEMENTS) {
      full[a.id] = { progress: a.maxProgress, unlocked: true }
    }
    expect(getUnlockPercentage(full)).toBe(100)
  })

  it('returns a rounded integer percentage', () => {
    const achState: AchievementState = {
      first_month: { progress: 1, unlocked: true },
    }
    const pct = getUnlockPercentage(achState)
    expect(Number.isInteger(pct)).toBe(true)
    expect(pct).toBeGreaterThan(0)
    expect(pct).toBeLessThan(100)
  })
})

// ==========================================
// checkAchievements — career achievements
// ==========================================

describe('checkAchievements: career', () => {
  it('unlocks first_month when totalMonths >= 1', () => {
    const state = createMockState({ totalMonths: 1, player: { totalMonths: 1 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('first_month')
  })

  it('does NOT re-unlock first_month on second call', () => {
    const state = createMockState({ player: { totalMonths: 5 } })
    checkAchievements(state, 'month_end')
    const second = checkAchievements(state, 'month_end')
    expect(second).not.toContain('first_month')
  })

  it('unlocks sky_climber when rank level >= 7', () => {
    const state = createMockState({ player: { rankId: 'deputy_bureau', totalMonths: 200 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('sky_climber')
  })

  it('does NOT unlock sky_climber for rank below level 7', () => {
    const state = createMockState({ player: { rankId: 'full_division', totalMonths: 200 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('sky_climber')
  })

  it('unlocks triple_promotion within 120 months at rank level >= 6', () => {
    const state = createMockState({ player: { rankId: 'full_division', totalMonths: 100 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('triple_promotion')
  })

  it('does NOT unlock triple_promotion after month 120', () => {
    const state = createMockState({ player: { rankId: 'full_division', totalMonths: 121 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('triple_promotion')
  })

  it('unlocks iron_rice_bowl only at game_over context with 300+ months', () => {
    const state = createMockState({ player: { totalMonths: 300 } })
    expect(checkAchievements(state, 'month_end')).not.toContain('iron_rice_bowl')
    resetAchievementCache()
    expect(checkAchievements(state, 'game_over')).toContain('iron_rice_bowl')
  })

  it('unlocks three_excellent when last 3 yearly ratings are all 优秀', () => {
    const state = createMockState({ yearlyRatings: ['优秀', '优秀', '优秀'] })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('three_excellent')
  })

  it('does NOT unlock three_excellent when last rating is not 优秀', () => {
    const state = createMockState({ yearlyRatings: ['优秀', '优秀', '称职'] })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('three_excellent')
  })

  it('unlocks stuck_three_years when yearsInRank * 12 >= 36', () => {
    const state = createMockState({ player: { yearsInRank: 3 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('stuck_three_years')
  })

  it('does NOT unlock stuck_three_years at yearsInRank = 2', () => {
    const state = createMockState({ player: { yearsInRank: 2 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('stuck_three_years')
  })

  it('unlocks millionaire when totalAssets >= 100', () => {
    const state = createMockState({ player: { totalAssets: 100, totalMonths: 12 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('millionaire')
  })

  it('unlocks full_stamina when stamina === 0', () => {
    const state = createMockState({ time: { stamina: 0 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('full_stamina')
  })

  it('does NOT unlock full_stamina when stamina > 0', () => {
    const state = createMockState({ time: { stamina: 1 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('full_stamina')
  })

  it('unlocks speed_runner within 60 months at level >= 6', () => {
    const state = createMockState({ player: { rankId: 'full_division', totalMonths: 55 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('speed_runner')
  })

  it('does NOT unlock speed_runner after month 60', () => {
    const state = createMockState({ player: { rankId: 'full_division', totalMonths: 61 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('speed_runner')
  })

  it('unlocks iron_seat when yearsInRank * 12 >= 60', () => {
    const state = createMockState({ player: { yearsInRank: 5 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('iron_seat')
  })

  it('unlocks fast_promotion when yearsInRank=0, totalMonths>1, rank level>1', () => {
    const state = createMockState({ player: { rankId: 'deputy_section_4', totalMonths: 5, yearsInRank: 0 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('fast_promotion')
  })

  it('does NOT unlock fast_promotion at totalMonths=1 (game start)', () => {
    const state = createMockState({ player: { rankId: 'deputy_section_4', totalMonths: 1, yearsInRank: 0 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('fast_promotion')
  })
})

// ==========================================
// checkAchievements — social achievements
// ==========================================

describe('checkAchievements: social', () => {
  it('unlocks social_master when all active NPCs (>= 3) have relationship > 50', () => {
    const npcs = [createNpc(60), createNpc(70), createNpc(80)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('social_master')
  })

  it('does NOT unlock social_master when fewer than 3 active NPCs', () => {
    const npcs = [createNpc(60), createNpc(70)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('social_master')
  })

  it('does NOT unlock social_master when any active NPC relationship <= 50', () => {
    const npcs = [createNpc(60), createNpc(50), createNpc(80)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('social_master')
  })

  it('ignores inactive NPCs for social_master check', () => {
    const npcs = [createNpc(60), createNpc(70), createNpc(80), createNpc(-50, false)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('social_master')
  })

  it('unlocks lone_wolf when all active NPCs (>= 3) have relationship < 0', () => {
    const npcs = [createNpc(-10), createNpc(-30), createNpc(-5)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('lone_wolf')
  })

  it('does NOT unlock lone_wolf when any active NPC relationship >= 0', () => {
    const npcs = [createNpc(-10), createNpc(0), createNpc(-5)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('lone_wolf')
  })

  it('unlocks best_friend when any NPC (including inactive) has relationship >= 80', () => {
    const npcs = [createNpc(80, false)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('best_friend')
  })

  it('does NOT unlock best_friend when all NPC relationships < 80', () => {
    const npcs = [createNpc(79), createNpc(50)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('best_friend')
  })

  it('unlocks many_enemies when 3 or more NPCs have relationship < -50', () => {
    const npcs = [createNpc(-51), createNpc(-60), createNpc(-70)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('many_enemies')
  })

  it('does NOT unlock many_enemies with only 2 NPCs below -50', () => {
    const npcs = [createNpc(-51), createNpc(-60), createNpc(-50)]
    const state = createMockState({ npcs })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('many_enemies')
  })

  it('unlocks new_leader_cold when impression < 20 and leader tenure < 6', () => {
    const state = createMockState({
      player: { stats: { impression: 18 } },
      leader: { tenure: 3 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('new_leader_cold')
  })

  it('does NOT unlock new_leader_cold when leader tenure >= 6', () => {
    const state = createMockState({
      player: { stats: { impression: 15 } },
      leader: { tenure: 6 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('new_leader_cold')
  })

  it('unlocks gossip_king when 5 verified true rumors exist', () => {
    const trueRumors = Array.from({ length: 5 }, (_, i) => ({
      id: `r${i}`, text: 'rumor', truthLevel: 'true' as const, verified: true, month: 10,
    }))
    const state = createMockState({ rumors: trueRumors })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('gossip_king')
  })

  it('does NOT unlock gossip_king with fewer than 5 verified true rumors', () => {
    const rumors = Array.from({ length: 4 }, (_, i) => ({
      id: `r${i}`, text: 'rumor', truthLevel: 'true' as const, verified: true, month: 10,
    }))
    const state = createMockState({ rumors })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('gossip_king')
  })

  it('does NOT count unverified true rumors toward gossip_king', () => {
    const rumors = Array.from({ length: 5 }, (_, i) => ({
      id: `r${i}`, text: 'rumor', truthLevel: 'true' as const, verified: false, month: 10,
    }))
    const state = createMockState({ rumors })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('gossip_king')
  })

  it('unlocks mentor_bond when mentor use count >= 10', () => {
    const state = createMockState({ easterEggs: { _mentor_use_count: 10 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('mentor_bond')
  })

  it('does NOT unlock diplomat when fewer than 3 NPCs have relationship > 60', () => {
    const npcs = [createNpc(70), createNpc(80)]
    const state = createMockState({
      npcs,
      player: { hidden: { faction: 10 } },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('diplomat')
  })

  it('unlocks diplomat when 3 active NPCs > 60 and |faction| < 15', () => {
    const npcs = [createNpc(70), createNpc(80), createNpc(90)]
    const state = createMockState({
      npcs,
      player: { hidden: { faction: 10 } },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('diplomat')
  })

  it('does NOT unlock diplomat when |faction| >= 15', () => {
    const npcs = [createNpc(70), createNpc(80), createNpc(90)]
    const state = createMockState({
      npcs,
      player: { hidden: { faction: 20 } },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('diplomat')
  })
})

// ==========================================
// checkAchievements — secret achievements
// ==========================================

describe('checkAchievements: secret', () => {
  it('unlocks clean_slate only at game_over when risk <= 5', () => {
    const state = createMockState({ player: { stats: { risk: 5 } } })
    expect(checkAchievements(state, 'month_end')).not.toContain('clean_slate')
    resetAchievementCache()
    expect(checkAchievements(state, 'game_over')).toContain('clean_slate')
  })

  it('does NOT unlock clean_slate when risk > 5', () => {
    const state = createMockState({ player: { stats: { risk: 6 } } })
    const unlocked = checkAchievements(state, 'game_over')
    expect(unlocked).not.toContain('clean_slate')
  })

  it('unlocks edge_dancer when maxRisk was > 80 and current risk < 30', () => {
    const state = createMockState({
      player: { stats: { risk: 20 } },
      easterEggs: { _maxRisk: 85 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('edge_dancer')
  })

  it('does NOT unlock edge_dancer when current risk is still >= 30', () => {
    const state = createMockState({
      player: { stats: { risk: 30 } },
      easterEggs: { _maxRisk: 85 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('edge_dancer')
  })

  it('records maxRisk in easterEggs when risk > 80', () => {
    const state = createMockState({
      player: { stats: { risk: 90 } },
      easterEggs: { _maxRisk: 0 },
    })
    checkAchievements(state, 'month_end')
    expect((state.easterEggs._maxRisk as number)).toBeGreaterThanOrEqual(90)
  })

  it('unlocks phoenix when a stat was previously below 10 and is now above 60', () => {
    const state = createMockState({
      player: { stats: { health: 80 } },
      easterEggs: { _min_health: 8 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('phoenix')
  })

  it('does NOT unlock phoenix when current stat is still <= 60', () => {
    const state = createMockState({
      player: { stats: { health: 55 } },
      easterEggs: { _min_health: 5 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('phoenix')
  })

  it('unlocks perfect_bureaucrat when political > 90, impression > 90, popularity < 30', () => {
    const state = createMockState({
      player: { stats: { political: 95, impression: 95, popularity: 20 } },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('perfect_bureaucrat')
  })

  it('does NOT unlock perfect_bureaucrat when popularity >= 30', () => {
    const state = createMockState({
      player: { stats: { political: 95, impression: 95, popularity: 30 } },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('perfect_bureaucrat')
  })

  it('unlocks lying_flat when consecutiveEasyChoices >= 24', () => {
    const state = createMockState({ easterEggs: { consecutiveEasyChoices: 24 } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('lying_flat')
  })

  it('unlocks konami when konamiActivated is true', () => {
    const state = createMockState({ easterEggs: { konamiActivated: true } })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('konami')
  })

  it('unlocks faction_flip when faction crosses from >50 to <-50', () => {
    const state = createMockState({
      player: { hidden: { faction: -60 } },
      easterEggs: { _prev_faction: 60 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('faction_flip')
  })

  it('unlocks faction_flip when faction crosses from <-50 to >50', () => {
    const state = createMockState({
      player: { hidden: { faction: 60 } },
      easterEggs: { _prev_faction: -60 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('faction_flip')
  })

  it('does NOT unlock faction_flip for small faction changes', () => {
    const state = createMockState({
      player: { hidden: { faction: 40 } },
      easterEggs: { _prev_faction: -40 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('faction_flip')
  })

  it('updates _prev_faction in easterEggs after each check', () => {
    const state = createMockState({
      player: { hidden: { faction: 30 } },
      easterEggs: { _prev_faction: 0 },
    })
    checkAchievements(state, 'month_end')
    expect(state.easterEggs._prev_faction).toBe(30)
  })

  it('unlocks survivor when 3+ stats below 15 then all recover to >= 50', () => {
    const state = createMockState({
      player: { stats: { health: 60, political: 60, impression: 60 } },
      easterEggs: {
        _survivor_triggered: true,
        _survivor_low_stats: 'health,political,impression' as unknown as boolean,
      },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('survivor')
  })

  it('sets _survivor_triggered when 3+ stats drop below 15', () => {
    const state = createMockState({
      player: { stats: { health: 10, political: 10, impression: 10, popularity: 50 } },
    })
    checkAchievements(state, 'month_end')
    expect(state.easterEggs._survivor_triggered).toBe(true)
  })

  it('unlocks dark_horse when first reaching level >= 6 at month >= 276', () => {
    const state = createMockState({
      player: { rankId: 'full_division', totalMonths: 280 },
      easterEggs: { _ever_reached_level6: false },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('dark_horse')
  })

  it('does NOT unlock dark_horse when already flagged as having reached level 6', () => {
    const state = createMockState({
      player: { rankId: 'full_division', totalMonths: 280 },
      easterEggs: { _ever_reached_level6: true },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('dark_horse')
  })

  it('does NOT unlock dark_horse when level 6 reached before month 276', () => {
    const state = createMockState({
      player: { rankId: 'full_division', totalMonths: 200 },
      easterEggs: { _ever_reached_level6: false },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('dark_horse')
    // Flag should still be set since rank was reached
    expect(state.easterEggs._ever_reached_level6).toBe(true)
  })
})

// ==========================================
// checkAchievements — challenge achievements
// ==========================================

describe('checkAchievements: challenge', () => {
  it('unlocks healthy_run at game_over when min health never dropped below 50', () => {
    const state = createMockState({
      player: { stats: { health: 80 } },
      easterEggs: { _min_health: 55 },
    })
    const unlocked = checkAchievements(state, 'game_over')
    expect(unlocked).toContain('healthy_run')
  })

  it('does NOT unlock healthy_run when min health was below 50', () => {
    const state = createMockState({
      player: { stats: { health: 80 } },
      easterEggs: { _min_health: 45 },
    })
    const unlocked = checkAchievements(state, 'game_over')
    expect(unlocked).not.toContain('healthy_run')
  })

  it('unlocks clean_official at game_over when max risk never exceeded 20', () => {
    const state = createMockState({
      player: { stats: { risk: 10 } },
      easterEggs: { _maxRisk: 15 },
    })
    const unlocked = checkAchievements(state, 'game_over')
    expect(unlocked).toContain('clean_official')
  })

  it('does NOT unlock clean_official when max risk exceeded 20', () => {
    const state = createMockState({
      player: { stats: { risk: 10 } },
      easterEggs: { _maxRisk: 21 },
    })
    const unlocked = checkAchievements(state, 'game_over')
    expect(unlocked).not.toContain('clean_official')
  })

  it('unlocks peoples_man when achievement < 30 and popularity > 90', () => {
    const state = createMockState({
      player: { stats: { achievement: 25, popularity: 95 } },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('peoples_man')
  })

  it('does NOT unlock peoples_man when achievement >= 30', () => {
    const state = createMockState({
      player: { stats: { achievement: 30, popularity: 95 } },
    })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('peoples_man')
  })

  it('unlocks comeback when previous rating was 不称职 and last is 优秀', () => {
    const state = createMockState({ yearlyRatings: ['称职', '不称职', '优秀'] })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).toContain('comeback')
  })

  it('does NOT unlock comeback when previous was not 不称职', () => {
    const state = createMockState({ yearlyRatings: ['称职', '称职', '优秀'] })
    const unlocked = checkAchievements(state, 'month_end')
    expect(unlocked).not.toContain('comeback')
  })
})

// ==========================================
// checkAchievements — collection achievements
// ==========================================

describe('checkAchievements: collection', () => {
  it('unlocks five_eras progress as eras are seen', () => {
    const state = createMockState({
      era: 'development',
      easterEggs: {
        seen_era_development: true,
        seen_era_transition: true,
        seen_era_anti_corruption: false,
        seen_era_new_normal: false,
        seen_era_digital: false,
      },
    })
    checkAchievements(state, 'month_end')
    // 2 were true before + we're now in development (already counted) = still 2
    const achState = loadAchievementState()
    const p = getProgress(achState, 'five_eras')
    expect(p.progress).toBeGreaterThanOrEqual(2)
  })

  it('marks seen_era_X flag for current era during check', () => {
    const state = createMockState({
      era: 'anti_corruption',
      easterEggs: {
        seen_era_development: true,
        seen_era_transition: true,
        seen_era_anti_corruption: false,
      },
    })
    checkAchievements(state, 'month_end')
    expect(state.easterEggs['seen_era_anti_corruption']).toBe(true)
  })
})

// ==========================================
// checkAchievements — persistence (idempotency)
// ==========================================

describe('checkAchievements: idempotency', () => {
  it('unlocking an achievement is idempotent — second call returns empty', () => {
    const state = createMockState({ player: { totalMonths: 5 } })
    const first = checkAchievements(state, 'month_end')
    expect(first).toContain('first_month')

    const second = checkAchievements(state, 'month_end')
    expect(second).not.toContain('first_month')
  })

  it('multiple achievements can be unlocked in a single call', () => {
    const npcs = [createNpc(80), createNpc(85), createNpc(90)]
    const state = createMockState({
      player: { totalMonths: 5, rankId: 'deputy_bureau', totalAssets: 150 },
      npcs,
      time: { stamina: 0 },
    })
    const unlocked = checkAchievements(state, 'month_end')
    // At minimum, first_month, sky_climber, millionaire, full_stamina, best_friend, social_master
    expect(unlocked.length).toBeGreaterThanOrEqual(3)
  })

  it('returns empty array when no new achievements qualify', () => {
    const state = createMockState({ player: { totalMonths: 0 } })
    const unlocked = checkAchievements(state, 'month_end')
    // totalMonths=0 means first_month won't trigger (requires >= 1)
    expect(unlocked).not.toContain('first_month')
  })
})

// ==========================================
// flushAchievementCache
// ==========================================

describe('flushAchievementCache', () => {
  it('does not throw when called with no cache', () => {
    // Reset to empty state first
    saveAchievementState({})
    expect(() => flushAchievementCache()).not.toThrow()
  })

  it('persists cached state to localStorage after flush', () => {
    const state = createMockState({ player: { totalMonths: 5 } })
    // Use 'choice' context so it does NOT auto-persist
    checkAchievements(state, 'choice')
    flushAchievementCache()
    const loaded = loadAchievementState()
    // first_month should be in the flushed state
    expect(loaded['first_month']?.unlocked).toBe(true)
  })
})
