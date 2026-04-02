import { describe, it, expect } from 'vitest'
import {
  getAvailableActions,
  isActionLocked,
  checkActionUnlocks,
  getActionUnlockHint,
  getActionCooldownRemaining,
  getActionRemainingUses,
  executeAction,
} from './ActionSystem'
import { ALL_ACTIONS } from '../data/actions'
import type { GameState } from '../types/game'
import type { ActionUsageState } from '../types/actions'

// ==========================================
// Mock state factory
// ==========================================

const DEFAULT_STATS = {
  health: 80, political: 60, impression: 65, popularity: 55,
  teamwork: 55, ability: 65, achievement: 50, risk: 10,
}

const DEFAULT_HIDDEN = {
  faction: 0, tags: [] as any[], burnout: 20, network: 30,
  orgScore: 50, discipline: 5, family: 65, luck: 0, mentality: 60, stains: 0,
}

function createMockState(overrides: Record<string, any> = {}): GameState {
  const playerOverride = overrides.player ?? {}
  return {
    player: {
      name: 'Test Player',
      gender: 'male',
      origin: playerOverride.origin ?? 'exam',
      specialty: playerOverride.specialty ?? 'writing',
      avatarId: 'avatar_1',
      rankId: playerOverride.rankId ?? 'clerk_1',
      yearsInRank: playerOverride.yearsInRank ?? 1,
      totalYears: playerOverride.totalYears ?? 1,
      totalMonths: playerOverride.totalMonths ?? 12,
      salary: playerOverride.salary ?? 8,
      totalAssets: playerOverride.totalAssets ?? 0,
      honors: playerOverride.honors ?? [],
      age: 25,
      education: '本科',
      university: '某大学',
      major: '公共管理',
      examScore: 85,
      department: '某局',
      stats: { ...DEFAULT_STATS, ...(playerOverride.stats ?? {}) },
      hidden: { ...DEFAULT_HIDDEN, ...(playerOverride.hidden ?? {}) },
    },
    time: { year: 2024, month: 6, stamina: 10, dayInMonth: 15, ...(overrides.time ?? {}) },
    leader: { type: 'pragmatic', name: 'Boss', tenure: 12, maxTenure: 60, faction: 0, ...(overrides.leader ?? {}) },
    npcs: overrides.npcs ?? [],
    factions: {
      a: { name: 'A派', power: 50 },
      b: { name: 'B派', power: 50 },
      relationship: 'competitive',
    },
    era: overrides.era ?? 'development',
    policyHotword: '改革',
    phase: 'playing',
    previousPhase: null,
    delayedEffects: [],
    eventLog: [],
    yearlyRatings: [],
    statsHistory: [],
    completedEventMap: {},
    actionUsage: { lastUsedMonth: {}, usedThisMonth: {} },
    choiceHistory: [],
    lastReviewResult: null,
    playthrough: overrides.playthrough ?? 1,
    unlockedEndings: [],
    questProgress: [],
    npcInteractionCooldown: {},
    easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    rumors: [],
    currentMonthlyTheme: null,
    unlockedActionIds: overrides.unlockedActionIds ?? [],
    actionUnlockNotifications: [],
    currentProject: overrides.currentProject ?? null,
    completedProjects: [],
    triggeredMilestones: [],
    currentRoute: 'default',
    diary: [],
    difficulty: overrides.difficulty ?? 'normal',
  } as GameState
}

function createUsage(overrides: Partial<ActionUsageState> = {}): ActionUsageState {
  return {
    lastUsedMonth: {},
    usedThisMonth: {},
    ...overrides,
  }
}

// ==========================================
// Helpers — find actions by ID
// ==========================================

function findAction(id: string) {
  const action = ALL_ACTIONS.find(a => a.id === id)
  if (!action) throw new Error(`Action '${id}' not found in ALL_ACTIONS`)
  return action
}

// ==========================================
// getAvailableActions
// ==========================================

describe('getAvailableActions', () => {
  it('always includes initial actions (report_to_leader, overtime_writing, slack_off)', () => {
    const state = createMockState()
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    const ids = available.map(a => a.id)
    expect(ids).toContain('report_to_leader')
    expect(ids).toContain('overtime_writing')
    expect(ids).toContain('slack_off')
  })

  it('excludes locked actions that are not unlocked and not initial', () => {
    const state = createMockState({
      // ability=10 far below unlockCondition minStat.ability=72 for study_training
      player: { stats: { ability: 10, political: 60, impression: 65, popularity: 55, teamwork: 55, health: 80, achievement: 50, risk: 10 } },
      unlockedActionIds: [],
    })
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).not.toContain('study_training')
  })

  it('excludes actions when stamina is insufficient', () => {
    const state = createMockState({ time: { year: 2024, month: 6, stamina: 0, dayInMonth: 15 } })
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    // All actions cost at least 1 stamina; stamina=0 → none available
    expect(available).toHaveLength(0)
  })

  it('excludes actions when monthly use limit is reached', () => {
    const state = createMockState()
    // slack_off maxPerMonth=2; mark it as used 2 times this month
    const usage = createUsage({ usedThisMonth: { slack_off: 2 } })
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).not.toContain('slack_off')
  })

  it('includes slack_off when used 1 time (maxPerMonth=2)', () => {
    const state = createMockState()
    const usage = createUsage({ usedThisMonth: { slack_off: 1 } })
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).toContain('slack_off')
  })

  it('excludes action still in cooldown', () => {
    // networking has cooldownMonths=2; used at month 10, current month 11 → still cooling
    const state = createMockState({
      player: {
        totalMonths: 11,
        hidden: { network: 30, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      unlockedActionIds: ['networking'],
    })
    const usage = createUsage({ lastUsedMonth: { networking: 10 } })
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).not.toContain('networking')
  })

  it('includes action after cooldown expires', () => {
    // networking cooldown=2; used at month 8, current month 11 → expired (11-8=3 >= 2)
    const state = createMockState({
      player: {
        totalMonths: 11,
        hidden: { network: 25, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      unlockedActionIds: ['networking'],
    })
    const usage = createUsage({ lastUsedMonth: { networking: 8 } })
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).toContain('networking')
  })

  it('excludes work_on_project when no active project exists', () => {
    const state = createMockState({ currentProject: null })
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).not.toContain('work_on_project')
  })

  it('excludes work_on_project when project is completed', () => {
    const state = createMockState({
      currentProject: {
        id: 'proj_1', templateId: 'some_project', name: 'Test Project',
        startMonth: 1, deadlineMonth: 12, completed: true, failed: false,
        progress: 100, requiredProgress: 100, assignedTo: [],
      },
    })
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).not.toContain('work_on_project')
  })

  it('includes work_on_project when an active project exists', () => {
    const state = createMockState({
      currentProject: {
        id: 'proj_1', templateId: 'some_project', name: 'Test Project',
        startMonth: 1, deadlineMonth: 24, completed: false, failed: false,
        progress: 30, requiredProgress: 100, assignedTo: [],
      },
    })
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).toContain('work_on_project')
  })

  it('excludes NG+ actions on first playthrough (playthrough=1)', () => {
    const state = createMockState({ playthrough: 1 })
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).not.toContain('retrospective_insight')
    expect(available.map(a => a.id)).not.toContain('behind_the_scenes')
  })

  it('includes NG+ actions on second playthrough (playthrough=2)', () => {
    const state = createMockState({ playthrough: 2 })
    const usage = createUsage()
    const available = getAvailableActions(ALL_ACTIONS, state, usage)
    expect(available.map(a => a.id)).toContain('retrospective_insight')
    expect(available.map(a => a.id)).toContain('behind_the_scenes')
  })
})

// ==========================================
// isActionLocked
// ==========================================

describe('isActionLocked', () => {
  it('returns false for an initial action (report_to_leader)', () => {
    const state = createMockState()
    const action = findAction('report_to_leader')
    expect(isActionLocked(action, state)).toBe(false)
  })

  it('returns true for an action not in unlockedActionIds that has an unlockCondition', () => {
    const state = createMockState({ unlockedActionIds: [] })
    const action = findAction('study_training')
    expect(isActionLocked(action, state)).toBe(true)
  })

  it('returns false when action is in unlockedActionIds', () => {
    const state = createMockState({ unlockedActionIds: ['study_training'] })
    const action = findAction('study_training')
    expect(isActionLocked(action, state)).toBe(false)
  })

  it('returns true for NG+ action on first playthrough even if conditions met', () => {
    const state = createMockState({ playthrough: 1 })
    const action = findAction('retrospective_insight')
    expect(isActionLocked(action, state)).toBe(true)
  })

  it('returns false for NG+ action on second playthrough', () => {
    const state = createMockState({ playthrough: 2 })
    const action = findAction('retrospective_insight')
    expect(isActionLocked(action, state)).toBe(false)
  })
})

// ==========================================
// checkActionUnlocks
// ==========================================

describe('checkActionUnlocks', () => {
  it('returns empty array when no conditions are newly met', () => {
    const state = createMockState({
      player: {
        stats: { ability: 30, political: 30, impression: 30, popularity: 30, teamwork: 30, health: 80, achievement: 30, risk: 10 },
        hidden: { network: 10, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        rankId: 'clerk_1',
      },
    })
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).toEqual([])
  })

  it('does not re-unlock already unlocked actions', () => {
    const state = createMockState({
      player: {
        stats: { ability: 80, political: 60, impression: 65, popularity: 70, teamwork: 55, health: 80, achievement: 50, risk: 10 },
        hidden: { network: 30, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        rankId: 'clerk_1',
      },
      unlockedActionIds: ['study_training'],
    })
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).not.toContain('study_training')
  })

  it('unlocks study_training when ability >= 72', () => {
    const state = createMockState({
      player: {
        stats: { ability: 75, political: 60, impression: 65, popularity: 55, teamwork: 55, health: 80, achievement: 50, risk: 10 },
        hidden: { network: 30, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        rankId: 'clerk_1',
      },
      unlockedActionIds: [],
    })
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).toContain('study_training')
  })

  it('does NOT unlock networking when network < 20 (special guard)', () => {
    // networking has placeholder unlockCondition but real check is network>=20
    const state = createMockState({
      player: {
        stats: { ability: 0, political: 60, impression: 65, popularity: 55, teamwork: 55, health: 80, achievement: 50, risk: 10 },
        hidden: { network: 15, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        rankId: 'clerk_1',
      },
      unlockedActionIds: [],
    })
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).not.toContain('networking')
  })

  it('unlocks networking when network >= 20 and unlock condition is satisfied', () => {
    const state = createMockState({
      player: {
        stats: { ability: 0, political: 60, impression: 65, popularity: 55, teamwork: 55, health: 80, achievement: 50, risk: 10 },
        hidden: { network: 25, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        rankId: 'clerk_1',
      },
      unlockedActionIds: [],
    })
    // networking unlockCondition is { minStat: { ability: 0 } } which is always satisfied when ability>=0
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).toContain('networking')
  })

  it('unlocks lead_team when rank level >= 3 (section_chief)', () => {
    const state = createMockState({
      player: {
        stats: { ability: 65, political: 60, impression: 65, popularity: 55, teamwork: 55, health: 80, achievement: 50, risk: 10 },
        hidden: { network: 30, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        rankId: 'section_chief',   // level 3
      },
      unlockedActionIds: [],
    })
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).toContain('lead_team')
  })

  it('does not unlock lead_team at rank level 2', () => {
    const state = createMockState({
      player: {
        stats: { ability: 65, political: 60, impression: 65, popularity: 55, teamwork: 55, health: 80, achievement: 50, risk: 10 },
        hidden: { network: 30, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        rankId: 'deputy_section_4',   // level 2
      },
      unlockedActionIds: [],
    })
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).not.toContain('lead_team')
  })

  it('does not include initial actions in unlock results', () => {
    const state = createMockState()
    const result = checkActionUnlocks(ALL_ACTIONS, state)
    expect(result).not.toContain('report_to_leader')
    expect(result).not.toContain('overtime_writing')
    expect(result).not.toContain('slack_off')
  })
})

// ==========================================
// getActionUnlockHint
// ==========================================

describe('getActionUnlockHint', () => {
  it('returns 条件未知 for action with no unlockCondition', () => {
    const action = findAction('report_to_leader')  // initial action, no unlockCondition
    // initial actions have no unlockCondition
    expect(getActionUnlockHint(action)).toBe('条件未知')
  })

  it('returns a hint string containing minRankLevel for lead_team', () => {
    const action = findAction('lead_team')  // unlockCondition: { minRankLevel: 3 }
    const hint = getActionUnlockHint(action)
    expect(hint).toContain('职级')
    expect(hint).toContain('3')
  })

  it('returns a hint string containing ability threshold for study_training', () => {
    const action = findAction('study_training')  // unlockCondition: { minStat: { ability: 72 } }
    const hint = getActionUnlockHint(action)
    expect(hint).toContain('业务能力')
    expect(hint).toContain('72')
  })

  it('returns fallback message when hints array is empty', () => {
    // networking has unlockCondition: { minStat: { ability: 0 } } — value=0 is skipped in hint loop
    const action = findAction('networking')
    const hint = getActionUnlockHint(action)
    // ability: 0 is skipped (not > 0), so hints is empty
    expect(hint).toBe('满足特定条件后解锁')
  })

  it('includes maxHidden conditions in hint for family_time', () => {
    const action = findAction('family_time')  // unlockCondition: { maxHidden: { family: 60 } }
    const hint = getActionUnlockHint(action)
    expect(hint).toContain('家庭幸福')
    expect(hint).toContain('60')
  })
})

// ==========================================
// getActionCooldownRemaining
// ==========================================

describe('getActionCooldownRemaining', () => {
  it('returns 0 for an action with no cooldown', () => {
    const action = findAction('report_to_leader')  // no cooldownMonths
    const state = createMockState()
    const usage = createUsage()
    expect(getActionCooldownRemaining(action, state, usage)).toBe(0)
  })

  it('returns 0 when action has never been used', () => {
    const action = findAction('networking')  // cooldownMonths=2
    const state = createMockState({ player: { totalMonths: 20 } })
    const usage = createUsage()
    expect(getActionCooldownRemaining(action, state, usage)).toBe(0)
  })

  it('returns correct remaining months when in cooldown', () => {
    const action = findAction('networking')  // cooldownMonths=2
    const state = createMockState({ player: { totalMonths: 15 } })
    // Used at month 14; remaining = 2 - (15-14) = 1
    const usage = createUsage({ lastUsedMonth: { networking: 14 } })
    expect(getActionCooldownRemaining(action, state, usage)).toBe(1)
  })

  it('returns 0 when cooldown has fully expired', () => {
    const action = findAction('networking')  // cooldownMonths=2
    const state = createMockState({ player: { totalMonths: 17 } })
    // Used at month 14; remaining = 2 - (17-14) = -1 → clamped to 0
    const usage = createUsage({ lastUsedMonth: { networking: 14 } })
    expect(getActionCooldownRemaining(action, state, usage)).toBe(0)
  })

  it('returns exactly 0 when cooldown just expired (monthsSince === cooldownMonths)', () => {
    const action = findAction('networking')  // cooldownMonths=2
    const state = createMockState({ player: { totalMonths: 16 } })
    // Used at month 14; remaining = 2 - (16-14) = 0
    const usage = createUsage({ lastUsedMonth: { networking: 14 } })
    expect(getActionCooldownRemaining(action, state, usage)).toBe(0)
  })
})

// ==========================================
// getActionRemainingUses
// ==========================================

describe('getActionRemainingUses', () => {
  it('returns maxPerMonth when action has not been used', () => {
    const action = findAction('report_to_leader')  // maxPerMonth=2
    const usage = createUsage()
    expect(getActionRemainingUses(action, usage)).toBe(2)
  })

  it('returns 0 when all uses are exhausted', () => {
    const action = findAction('report_to_leader')  // maxPerMonth=2
    const usage = createUsage({ usedThisMonth: { report_to_leader: 2 } })
    expect(getActionRemainingUses(action, usage)).toBe(0)
  })

  it('returns 1 for default maxPerMonth=1 action that has not been used', () => {
    // networking maxPerMonth=1 (default)
    const networkingAction = findAction('networking')
    const usage = createUsage()
    expect(getActionRemainingUses(networkingAction, usage)).toBe(1)
  })

  it('does not go negative when overused (returns 0)', () => {
    const action = findAction('slack_off')  // maxPerMonth=2
    const usage = createUsage({ usedThisMonth: { slack_off: 5 } })
    expect(getActionRemainingUses(action, usage)).toBe(0)
  })

  it('treats missing maxPerMonth as 1 by default', () => {
    // Create a mock action with no maxPerMonth defined
    const mockAction = {
      id: 'test_action',
      name: 'Test',
      category: 'career' as const,
      description: 'test',
      staminaCost: 1,
      // maxPerMonth intentionally omitted
    }
    const usage = createUsage()
    expect(getActionRemainingUses(mockAction as any, usage)).toBe(1)
  })
})

// ==========================================
// executeAction
// ==========================================

describe('executeAction', () => {
  it('returns a ChoiceResult object with expected shape', () => {
    const state = createMockState()
    const action = findAction('slack_off')
    const result = executeAction(action, state)
    expect(result).toBeDefined()
    expect(typeof result).toBe('object')
    // ChoiceResult fields as defined in EventSystem.ts
    expect(result).toHaveProperty('choiceId')
    expect(result).toHaveProperty('statChanges')
    expect(result).toHaveProperty('consequenceText')
    expect(result).toHaveProperty('stainAdded')
  })

  it('fixedEffects action (organize_team_building) always produces deterministic result', () => {
    const state = createMockState({
      // organize_team_building requires teamwork>=65 and popularity>=60 to be unlocked,
      // but executeAction does not check locks — it just runs the action
      player: {
        stats: { ability: 65, political: 60, impression: 65, popularity: 65, teamwork: 70, health: 80, achievement: 50, risk: 10 },
        hidden: { network: 30, orgScore: 50, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'exam',
        specialty: 'writing',
      },
      unlockedActionIds: ['organize_team_building'],
    })
    const action = findAction('organize_team_building')
    // Run 10 times: fixedEffects always gives a deterministic result (no roll)
    for (let i = 0; i < 10; i++) {
      const result = executeAction(action, state)
      expect(result).toBeDefined()
      // fixedEffects means no isSuccess flag (no roll was performed)
      expect(result.isSuccess).toBeUndefined()
      // choiceId should be prefixed with action_
      expect(result.choiceId).toBe('action_organize_team_building')
    }
  })

  it('roll-based action (slack_off) sets isSuccess on result', () => {
    const state = createMockState()
    const action = findAction('slack_off')
    const successValues = new Set<boolean | undefined>()
    // Run 30 times to observe variance from the roll
    for (let i = 0; i < 30; i++) {
      const result = executeAction(action, state)
      // roll-based actions always set isSuccess
      expect(typeof result.isSuccess).toBe('boolean')
      successValues.add(result.isSuccess)
    }
    // Over 30 runs with 75% success rate, we expect both true and false to appear
    expect(successValues.has(true)).toBe(true)
    expect(successValues.has(false)).toBe(true)
  })

  it('action effectiveness multiplier is applied — writing specialty boosts overtime_writing achievement gains', () => {
    // writing specialty: actionEffectivenessMap.overtime_writing = 1.5
    // A writing+exam player should get higher achievement stat gains than a social+exam player (multiplier=1.0)
    const action = findAction('overtime_writing')

    let writingAchTotal = 0
    let socialAchTotal = 0
    const trials = 40

    for (let i = 0; i < trials; i++) {
      // Create a fresh state each trial to avoid mutation accumulation
      const ws = createMockState({ player: { origin: 'exam', specialty: 'writing' } })
      const ss = createMockState({ player: { origin: 'exam', specialty: 'social' } })
      const wr = executeAction(action, ws)
      const sr = executeAction(action, ss)
      // Sum achievement changes (success: 6 base × 1.5 = 9; failure: 2 base × 1.0 = 2)
      writingAchTotal += (wr.statChanges.find(c => c.stat === 'achievement')?.delta ?? 0)
      socialAchTotal += (sr.statChanges.find(c => c.stat === 'achievement')?.delta ?? 0)
    }
    // writing specialty gets 1.5x multiplier on positive stats → should average higher achievement gains
    expect(writingAchTotal).toBeGreaterThan(socialAchTotal)
  })

  it('retrospective_insight (NG+ fixedEffects) can be executed directly', () => {
    const state = createMockState({ playthrough: 2 })
    const action = findAction('retrospective_insight')
    const result = executeAction(action, state)
    expect(result).toBeDefined()
    expect(result.consequenceText).toBeTruthy()
  })
})
