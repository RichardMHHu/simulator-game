// ==========================================
// EventSystem unit tests
// ==========================================

import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  checkCondition,
  calculateEventWeight,
  selectEvent,
  resolveEventVariant,
  getAvailableChoices,
  processChoice,
  createEventSystemState,
} from './EventSystem'
import type { GameEvent, EventChoice, Condition } from '../types/events'
import type { GameState, NPCState } from '../types/game'

// ==========================================
// Mock state factory — mirrors GameEngine.test.ts pattern
// ==========================================

function createMockState(overrides: Record<string, any> = {}): GameState {
  const playerOverride = overrides.player ?? {}
  return {
    player: {
      name: 'Test Player',
      gender: 'male',
      origin: playerOverride.origin ?? 'exam',
      specialty: playerOverride.specialty ?? 'writing',
      avatarId: '1',
      rankId: playerOverride.rankId ?? 'clerk_1',
      yearsInRank: 1,
      totalYears: 1,
      totalMonths: playerOverride.totalMonths ?? 12,
      salary: 96,
      totalAssets: 0,
      honors: playerOverride.honors ?? [],
      age: 25,
      education: '本科',
      university: '普通高校',
      major: '行政管理',
      examScore: 80,
      department: '某机关',
      stats: {
        health: 80,
        political: 50,
        impression: 50,
        popularity: 50,
        teamwork: 50,
        ability: 50,
        achievement: 0,
        risk: 10,
        ...playerOverride.stats,
      },
      hidden: {
        faction: 0,
        tags: [],
        burnout: 20,
        network: 30,
        orgScore: 50,
        discipline: 10,
        family: 70,
        luck: 0,
        mentality: 50,
        stains: 0,
        ...playerOverride.hidden,
      },
    },
    time: {
      year: 2024,
      month: 6 as const,
      stamina: 10,
      dayInMonth: 15,
      ...overrides.time,
    },
    era: overrides.era ?? 'development',
    leader: {
      type: 'pragmatic',
      name: '张局长',
      tenure: 12,
      maxTenure: 60,
      faction: 0,
      ...overrides.leader,
    },
    npcs: overrides.npcs ?? [],
    factions: {
      a: { name: 'A系', power: 50 },
      b: { name: 'B系', power: 50 },
      relationship: 'cooperative',
      ...overrides.factions,
    },
    phase: 'playing',
    previousPhase: null,
    policyHotword: '招商引资',
    delayedEffects: [],
    eventLog: [],
    yearlyRatings: [],
    statsHistory: [],
    completedEventMap: overrides.completedEventMap ?? {},
    actionUsage: { lastUsedMonth: {}, usedThisMonth: {} },
    choiceHistory: overrides.choiceHistory ?? [],
    lastReviewResult: null,
    playthrough: overrides.playthrough ?? 1,
    unlockedEndings: [],
    questProgress: [],
    npcInteractionCooldown: {},
    easterEggs: {
      consecutiveEasyChoices: 0,
      helpedCanteenLady: false,
      helpedAllCitizens: false,
      konamiActivated: false,
    },
    rumors: [],
    currentMonthlyTheme: null,
    unlockedActionIds: [],
    actionUnlockNotifications: [],
    currentProject: null,
    completedProjects: [],
    triggeredMilestones: [],
    currentRoute: 'undecided',
    diary: [],
    difficulty: 'normal',
  } as GameState
}

// ==========================================
// Minimal event factory
// ==========================================

function makeEvent(overrides: Partial<GameEvent> = {}): GameEvent {
  return {
    id: 'test_event',
    title: '测试事件',
    category: 'daily',
    description: '测试描述',
    triggerWeight: 5,
    choices: [
      {
        id: 'choice_a',
        text: '选项A',
        label: 'A',
        effects: { stats: { ability: 5 } },
        consequence: '结果A',
      },
    ],
    ...overrides,
  }
}

function makeChoice(overrides: Partial<EventChoice> = {}): EventChoice {
  return {
    id: 'choice_1',
    text: '选项',
    label: 'A',
    effects: { stats: { ability: 5 } },
    consequence: '结果',
    ...overrides,
  }
}

// ==========================================
// checkCondition
// ==========================================

describe('checkCondition', () => {
  it('returns true for null/undefined condition', () => {
    const state = createMockState()
    expect(checkCondition(undefined, state)).toBe(true)
    expect(checkCondition(null as any, state)).toBe(true)
  })

  it('returns true for empty condition object', () => {
    const state = createMockState()
    expect(checkCondition({}, state)).toBe(true)
  })

  // --- minStat / maxStat ---

  it('passes when stats meet minStat threshold', () => {
    const state = createMockState({ player: { stats: { ability: 60 } } })
    expect(checkCondition({ minStat: { ability: 50 } }, state)).toBe(true)
  })

  it('fails when stat is below minStat', () => {
    const state = createMockState({ player: { stats: { ability: 40 } } })
    expect(checkCondition({ minStat: { ability: 50 } }, state)).toBe(false)
  })

  it('passes when stat exactly equals minStat', () => {
    const state = createMockState({ player: { stats: { ability: 50 } } })
    expect(checkCondition({ minStat: { ability: 50 } }, state)).toBe(true)
  })

  it('fails when stat exceeds maxStat', () => {
    const state = createMockState({ player: { stats: { risk: 80 } } })
    expect(checkCondition({ maxStat: { risk: 50 } }, state)).toBe(false)
  })

  it('passes when stat is at maxStat boundary', () => {
    const state = createMockState({ player: { stats: { risk: 50 } } })
    expect(checkCondition({ maxStat: { risk: 50 } }, state)).toBe(true)
  })

  it('checks multiple minStat conditions — all must pass', () => {
    const state = createMockState({ player: { stats: { ability: 60, political: 40 } } })
    expect(checkCondition({ minStat: { ability: 50, political: 50 } }, state)).toBe(false)
  })

  // --- minHidden / maxHidden ---

  it('passes when hidden stat meets minHidden', () => {
    const state = createMockState({ player: { hidden: { network: 50 } } })
    expect(checkCondition({ minHidden: { network: 40 } }, state)).toBe(true)
  })

  it('fails when hidden stat is below minHidden', () => {
    const state = createMockState({ player: { hidden: { network: 20 } } })
    expect(checkCondition({ minHidden: { network: 40 } }, state)).toBe(false)
  })

  it('fails when hidden stat exceeds maxHidden', () => {
    const state = createMockState({ player: { hidden: { discipline: 80 } } })
    expect(checkCondition({ maxHidden: { discipline: 50 } }, state)).toBe(false)
  })

  // --- hasTag / notHasTag ---

  it('passes hasTag when tag is present', () => {
    const state = createMockState({ player: { hidden: { tags: ['实干家'] } } })
    expect(checkCondition({ hasTag: '实干家' }, state)).toBe(true)
  })

  it('fails hasTag when tag is absent', () => {
    const state = createMockState({ player: { hidden: { tags: [] } } })
    expect(checkCondition({ hasTag: '实干家' }, state)).toBe(false)
  })

  it('passes notHasTag when tag is absent', () => {
    const state = createMockState({ player: { hidden: { tags: [] } } })
    expect(checkCondition({ notHasTag: '滑头' }, state)).toBe(true)
  })

  it('fails notHasTag when tag is present', () => {
    const state = createMockState({ player: { hidden: { tags: ['滑头'] } } })
    expect(checkCondition({ notHasTag: '滑头' }, state)).toBe(false)
  })

  // --- rank level ---

  it('passes minRankLevel for sufficient rank', () => {
    // clerk_1 = level 1, section_chief = level 3
    const state = createMockState({ player: { rankId: 'section_chief' } })
    expect(checkCondition({ minRankLevel: 3 }, state)).toBe(true)
  })

  it('fails minRankLevel when rank is too low', () => {
    const state = createMockState({ player: { rankId: 'clerk_1' } })
    expect(checkCondition({ minRankLevel: 3 }, state)).toBe(false)
  })

  it('passes maxRankLevel when rank is within limit', () => {
    const state = createMockState({ player: { rankId: 'clerk_1' } })
    expect(checkCondition({ maxRankLevel: 3 }, state)).toBe(true)
  })

  it('fails maxRankLevel when rank exceeds limit', () => {
    const state = createMockState({ player: { rankId: 'full_section' } }) // level 4
    expect(checkCondition({ maxRankLevel: 3 }, state)).toBe(false)
  })

  it('passes when rank is between min and max', () => {
    const state = createMockState({ player: { rankId: 'full_section' } }) // level 4
    expect(checkCondition({ minRankLevel: 3, maxRankLevel: 5 }, state)).toBe(true)
  })

  // --- era ---

  it('passes when era matches condition', () => {
    const state = createMockState({ era: 'anti_corruption' })
    expect(checkCondition({ era: 'anti_corruption' }, state)).toBe(true)
  })

  it('fails when era does not match', () => {
    const state = createMockState({ era: 'development' })
    expect(checkCondition({ era: 'anti_corruption' }, state)).toBe(false)
  })

  // --- leaderType ---

  it('passes when leader type matches', () => {
    const state = createMockState({ leader: { type: 'academic' } })
    expect(checkCondition({ leaderType: 'academic' }, state)).toBe(true)
  })

  it('fails when leader type does not match', () => {
    const state = createMockState({ leader: { type: 'pragmatic' } })
    expect(checkCondition({ leaderType: 'academic' }, state)).toBe(false)
  })

  // --- minPlaythrough ---

  it('passes minPlaythrough on sufficient playthrough', () => {
    const state = createMockState({ playthrough: 2 })
    expect(checkCondition({ minPlaythrough: 2 }, state)).toBe(true)
  })

  it('fails minPlaythrough on first playthrough', () => {
    const state = createMockState({ playthrough: 1 })
    expect(checkCondition({ minPlaythrough: 2 }, state)).toBe(false)
  })

  // --- npcRelation ---

  it('fails npcRelation when npc is not found', () => {
    const state = createMockState({ npcs: [] })
    expect(checkCondition({ npcRelation: { npcId: 'mentor', min: 30 } }, state)).toBe(false)
  })

  it('fails npcRelation when npc is inactive', () => {
    const npc: NPCState = {
      templateId: 'mentor',
      name: '导师',
      relationship: 80,
      currentRankLevel: 3,
      isActive: false,
      specialFlags: [],
    }
    const state = createMockState({ npcs: [npc] })
    expect(checkCondition({ npcRelation: { npcId: 'mentor', min: 30 } }, state)).toBe(false)
  })

  it('passes npcRelation when npc is active and relationship meets min', () => {
    const npc: NPCState = {
      templateId: 'mentor',
      name: '导师',
      relationship: 80,
      currentRankLevel: 3,
      isActive: true,
      specialFlags: [],
    }
    const state = createMockState({ npcs: [npc] })
    expect(checkCondition({ npcRelation: { npcId: 'mentor', min: 30 } }, state)).toBe(true)
  })

  it('fails npcRelation when relationship is below min', () => {
    const npc: NPCState = {
      templateId: 'mentor',
      name: '导师',
      relationship: 20,
      currentRankLevel: 3,
      isActive: true,
      specialFlags: [],
    }
    const state = createMockState({ npcs: [npc] })
    expect(checkCondition({ npcRelation: { npcId: 'mentor', min: 30 } }, state)).toBe(false)
  })

  it('fails npcRelation when relationship exceeds max', () => {
    const npc: NPCState = {
      templateId: 'mentor',
      name: '导师',
      relationship: 90,
      currentRankLevel: 3,
      isActive: true,
      specialFlags: [],
    }
    const state = createMockState({ npcs: [npc] })
    expect(checkCondition({ npcRelation: { npcId: 'mentor', max: 70 } }, state)).toBe(false)
  })

  // --- hasNarrativeTag / notHasNarrativeTag ---

  it('passes hasNarrativeTag when tag is in choiceHistory', () => {
    const state = createMockState({
      choiceHistory: [
        { eventId: 'e1', choiceId: 'c1', eventTitle: '事件', choiceText: '选择', month: 5, year: 2024, category: 'daily', narrativeTags: ['integrity'] },
      ],
    })
    expect(checkCondition({ hasNarrativeTag: 'integrity' }, state)).toBe(true)
  })

  it('fails hasNarrativeTag when tag is absent from choiceHistory', () => {
    const state = createMockState({ choiceHistory: [] })
    expect(checkCondition({ hasNarrativeTag: 'integrity' }, state)).toBe(false)
  })

  it('passes notHasNarrativeTag when tag is absent from choiceHistory', () => {
    const state = createMockState({ choiceHistory: [] })
    expect(checkCondition({ notHasNarrativeTag: 'corruption' }, state)).toBe(true)
  })

  it('fails notHasNarrativeTag when tag is in choiceHistory', () => {
    const state = createMockState({
      choiceHistory: [
        { eventId: 'e1', choiceId: 'c1', eventTitle: '事件', choiceText: '选择', month: 5, year: 2024, category: 'daily', narrativeTags: ['corruption'] },
      ],
    })
    expect(checkCondition({ notHasNarrativeTag: 'corruption' }, state)).toBe(false)
  })

  // --- hasRecentNarrativeTag ---

  it('passes hasRecentNarrativeTag within window', () => {
    const state = createMockState({
      player: { totalMonths: 15 },
      choiceHistory: [
        { eventId: 'e1', choiceId: 'c1', eventTitle: '事件', choiceText: '选择', month: 10, year: 2024, category: 'daily', narrativeTags: ['brave'] },
      ],
    })
    // totalMonths=15, entry month=10, diff=5, withinMonths=6 → should pass
    expect(checkCondition({ hasRecentNarrativeTag: { tag: 'brave', withinMonths: 6 } }, state)).toBe(true)
  })

  it('fails hasRecentNarrativeTag outside window', () => {
    const state = createMockState({
      player: { totalMonths: 20 },
      choiceHistory: [
        { eventId: 'e1', choiceId: 'c1', eventTitle: '事件', choiceText: '选择', month: 5, year: 2024, category: 'daily', narrativeTags: ['brave'] },
      ],
    })
    // totalMonths=20, entry month=5, diff=15, withinMonths=6 → should fail
    expect(checkCondition({ hasRecentNarrativeTag: { tag: 'brave', withinMonths: 6 } }, state)).toBe(false)
  })

  // --- origin ---

  it('passes origin condition when player origin matches string', () => {
    const state = createMockState({ player: { origin: 'selection' } })
    expect(checkCondition({ origin: 'selection' }, state)).toBe(true)
  })

  it('fails origin condition when player origin does not match string', () => {
    const state = createMockState({ player: { origin: 'exam' } })
    expect(checkCondition({ origin: 'selection' }, state)).toBe(false)
  })

  it('passes origin condition when player origin is in array', () => {
    const state = createMockState({ player: { origin: 'grassroots' } })
    expect(checkCondition({ origin: ['grassroots', 'military'] }, state)).toBe(true)
  })

  it('fails origin condition when player origin not in array', () => {
    const state = createMockState({ player: { origin: 'exam' } })
    expect(checkCondition({ origin: ['grassroots', 'military'] }, state)).toBe(false)
  })

  // --- specialty ---

  it('passes specialty condition when player specialty matches', () => {
    const state = createMockState({ player: { specialty: 'writing' } })
    expect(checkCondition({ specialty: 'writing' }, state)).toBe(true)
  })

  it('fails specialty condition when specialty does not match', () => {
    const state = createMockState({ player: { specialty: 'technical' } })
    expect(checkCondition({ specialty: 'writing' }, state)).toBe(false)
  })

  it('passes specialty condition when specialty is in array', () => {
    const state = createMockState({ player: { specialty: 'social' } })
    expect(checkCondition({ specialty: ['writing', 'social'] }, state)).toBe(true)
  })

  // --- month ---

  it('passes month condition when current month matches', () => {
    const state = createMockState({ time: { month: 3 } })
    expect(checkCondition({ month: 3 }, state)).toBe(true)
  })

  it('fails month condition when current month does not match', () => {
    const state = createMockState({ time: { month: 6 } })
    expect(checkCondition({ month: 3 }, state)).toBe(false)
  })

  // --- combined conditions ---

  it('passes combined condition when all sub-conditions are met', () => {
    const state = createMockState({
      era: 'anti_corruption',
      player: {
        rankId: 'section_chief', // level 3
        stats: { ability: 60, political: 55 },
        hidden: { discipline: 20 },
      },
    })
    const cond: Condition = {
      era: 'anti_corruption',
      minRankLevel: 3,
      minStat: { ability: 50 },
      maxHidden: { discipline: 30 },
    }
    expect(checkCondition(cond, state)).toBe(true)
  })

  it('fails combined condition when one sub-condition is unmet', () => {
    const state = createMockState({
      era: 'development', // wrong era
      player: {
        rankId: 'section_chief',
        stats: { ability: 60 },
      },
    })
    const cond: Condition = {
      era: 'anti_corruption',
      minRankLevel: 3,
    }
    expect(checkCondition(cond, state)).toBe(false)
  })
})

// ==========================================
// calculateEventWeight
// ==========================================

describe('calculateEventWeight', () => {
  it('returns 0 when triggerCondition is not met', () => {
    const state = createMockState({ player: { rankId: 'clerk_1' } })
    const event = makeEvent({ triggerCondition: { minRankLevel: 5 } })
    expect(calculateEventWeight(event, state)).toBe(0)
  })

  it('returns 0 when event is in recentEventIds', () => {
    const state = createMockState()
    const event = makeEvent({ id: 'recent_evt' })
    expect(calculateEventWeight(event, state, ['recent_evt'])).toBe(0)
  })

  it('returns 0 for unique event already triggered', () => {
    const state = createMockState({ completedEventMap: { unique_evt: 1 } })
    const event = makeEvent({ id: 'unique_evt', isUnique: true })
    expect(calculateEventWeight(event, state)).toBe(0)
  })

  it('returns positive weight for unique event not yet triggered', () => {
    const state = createMockState({ completedEventMap: {} })
    const event = makeEvent({ id: 'unique_evt', isUnique: true })
    expect(calculateEventWeight(event, state)).toBeGreaterThan(0)
  })

  it('returns 0 when maxTriggerCount is reached', () => {
    const state = createMockState({ completedEventMap: { limited_evt: 2 } })
    const event = makeEvent({ id: 'limited_evt', maxTriggerCount: 2 })
    expect(calculateEventWeight(event, state)).toBe(0)
  })

  it('returns positive weight when maxTriggerCount is not yet reached', () => {
    const state = createMockState({ completedEventMap: { limited_evt: 1 } })
    const event = makeEvent({ id: 'limited_evt', maxTriggerCount: 2 })
    expect(calculateEventWeight(event, state)).toBeGreaterThan(0)
  })

  it('returns 0 when seasonalMonth does not match current month', () => {
    const state = createMockState({ time: { month: 6 } })
    const event = makeEvent({ seasonalMonth: 12 as const })
    expect(calculateEventWeight(event, state)).toBe(0)
  })

  it('returns positive weight when seasonalMonth matches current month', () => {
    const state = createMockState({ time: { month: 12 } })
    const event = makeEvent({ seasonalMonth: 12 as const })
    expect(calculateEventWeight(event, state)).toBeGreaterThan(0)
  })

  it('returns 0 when required NPC is not active in state', () => {
    const state = createMockState({ npcs: [] })
    const event = makeEvent({ requiresNPC: 'mentor' })
    expect(calculateEventWeight(event, state)).toBe(0)
  })

  it('returns positive weight when required NPC is active', () => {
    const npc: NPCState = {
      templateId: 'mentor',
      name: '导师',
      relationship: 50,
      currentRankLevel: 3,
      isActive: true,
      specialFlags: [],
    }
    const state = createMockState({ npcs: [npc] })
    const event = makeEvent({ requiresNPC: 'mentor' })
    expect(calculateEventWeight(event, state)).toBeGreaterThan(0)
  })

  it('doubles weight for era special events', () => {
    // 'era_investment' is in development era's specialEvents
    const state = createMockState({ era: 'development' })
    const normalEvent = makeEvent({ id: 'normal_event', triggerWeight: 5, category: 'daily' })
    const specialEvent = makeEvent({ id: 'era_investment', triggerWeight: 5, category: 'daily' })

    const normalWeight = calculateEventWeight(normalEvent, state)
    const specialWeight = calculateEventWeight(specialEvent, state)

    // Special event should be 2x higher (before category multiplier, same category so ratio holds)
    expect(specialWeight).toBeCloseTo(normalWeight * 2)
  })

  it('applies category weight multiplier — daily gets 4x boost', () => {
    const state = createMockState()
    const dailyEvent = makeEvent({ category: 'daily', triggerWeight: 1 })
    const fateEvent = makeEvent({ id: 'fate_evt', category: 'fate', triggerWeight: 1 })

    const dailyWeight = calculateEventWeight(dailyEvent, state)
    const fateWeight = calculateEventWeight(fateEvent, state)

    // daily = 4.0x, fate = 1.0x — ratio should be 4:1
    expect(dailyWeight / fateWeight).toBeCloseTo(4.0)
  })

  it('reduces daily event weight when impression is below 20', () => {
    const stateNormal = createMockState({ player: { stats: { impression: 50 } } })
    const stateLowImpression = createMockState({ player: { stats: { impression: 15 } } })
    const event = makeEvent({ category: 'daily', triggerWeight: 5 })

    const normalWeight = calculateEventWeight(event, stateNormal)
    const lowImpressionWeight = calculateEventWeight(event, stateLowImpression)

    expect(lowImpressionWeight).toBeLessThan(normalWeight)
    // Exactly 0.5x reduction
    expect(lowImpressionWeight).toBeCloseTo(normalWeight * 0.5)
  })

  it('boosts fate event weight when impression is below 20', () => {
    const stateNormal = createMockState({ player: { stats: { impression: 50 } } })
    const stateLowImpression = createMockState({ player: { stats: { impression: 15 } } })
    const event = makeEvent({ id: 'fate_evt', category: 'fate', triggerWeight: 5 })

    const normalWeight = calculateEventWeight(event, stateNormal)
    const lowImpressionWeight = calculateEventWeight(event, stateLowImpression)

    expect(lowImpressionWeight).toBeGreaterThan(normalWeight)
    expect(lowImpressionWeight).toBeCloseTo(normalWeight * 1.3)
  })

  it('boosts fate/life_choice events in New Game Plus (playthrough >= 2)', () => {
    const stateNg = createMockState({ playthrough: 2 })
    const stateFirst = createMockState({ playthrough: 1 })
    const fateEvent = makeEvent({ id: 'fate_evt', category: 'fate', triggerWeight: 4 })
    const lifeEvent = makeEvent({ id: 'life_evt', category: 'life_choice', triggerWeight: 4 })

    const fateWeightNg = calculateEventWeight(fateEvent, stateNg)
    const fateWeightFirst = calculateEventWeight(fateEvent, stateFirst)
    expect(fateWeightNg).toBeCloseTo(fateWeightFirst * 1.5)

    const lifeWeightNg = calculateEventWeight(lifeEvent, stateNg)
    const lifeWeightFirst = calculateEventWeight(lifeEvent, stateFirst)
    expect(lifeWeightNg).toBeCloseTo(lifeWeightFirst * 1.5)
  })

  it('does not apply NG+ boost to daily events', () => {
    const stateNg = createMockState({ playthrough: 2 })
    const stateFirst = createMockState({ playthrough: 1 })
    const dailyEvent = makeEvent({ category: 'daily', triggerWeight: 4 })

    const weightNg = calculateEventWeight(dailyEvent, stateNg)
    const weightFirst = calculateEventWeight(dailyEvent, stateFirst)
    expect(weightNg).toBeCloseTo(weightFirst)
  })

  it('uses completedCounts parameter over state.completedEventMap when provided', () => {
    const state = createMockState({ completedEventMap: {} })
    const event = makeEvent({ id: 'counted_evt', maxTriggerCount: 1 })
    const completedCounts = new Map([['counted_evt', 1]])

    // Should return 0 based on completedCounts, even though state.completedEventMap says 0
    expect(calculateEventWeight(event, state, [], completedCounts)).toBe(0)
  })

  it('never returns a negative weight', () => {
    const state = createMockState({ player: { stats: { impression: 10 } } })
    const event = makeEvent({ category: 'daily', triggerWeight: 0 })
    expect(calculateEventWeight(event, state)).toBeGreaterThanOrEqual(0)
  })
})

// ==========================================
// selectEvent
// ==========================================

describe('selectEvent', () => {
  it('returns null for an empty event pool', () => {
    const state = createMockState()
    expect(selectEvent([], state)).toBeNull()
  })

  it('returns null when all events are filtered out', () => {
    const state = createMockState({ player: { rankId: 'clerk_1' } })
    const events = [
      makeEvent({ id: 'e1', triggerCondition: { minRankLevel: 7 } }),
      makeEvent({ id: 'e2', triggerCondition: { minRankLevel: 6 } }),
    ]
    expect(selectEvent(events, state)).toBeNull()
  })

  it('returns the only eligible event', () => {
    const state = createMockState()
    const events = [makeEvent({ id: 'only_event' })]
    const result = selectEvent(events, state)
    expect(result).not.toBeNull()
    expect(result!.id).toBe('only_event')
  })

  it('never selects a unique event that was already triggered', () => {
    const state = createMockState({ completedEventMap: { unique_one: 1 } })
    const events = [
      makeEvent({ id: 'unique_one', isUnique: true }),
      makeEvent({ id: 'repeatable', triggerWeight: 5 }),
    ]

    // Run 20 times — should never pick unique_one
    for (let i = 0; i < 20; i++) {
      const result = selectEvent(events, state)
      expect(result?.id).not.toBe('unique_one')
    }
  })

  it('never selects a recent event', () => {
    const state = createMockState()
    const events = [
      makeEvent({ id: 'recent_one', triggerWeight: 100 }),
      makeEvent({ id: 'fresh_one', triggerWeight: 1 }),
    ]

    for (let i = 0; i < 20; i++) {
      const result = selectEvent(events, state, ['recent_one'])
      expect(result?.id).not.toBe('recent_one')
    }
  })

  it('distributes selections proportional to weight over many draws', () => {
    const state = createMockState()
    const events = [
      makeEvent({ id: 'low_weight', category: 'fate', triggerWeight: 1 }),   // fate × 1.0 = 1
      makeEvent({ id: 'high_weight', category: 'fate', triggerWeight: 9 }),  // fate × 1.0 = 9
    ]

    const counts: Record<string, number> = { low_weight: 0, high_weight: 0 }
    const TRIALS = 1000
    for (let i = 0; i < TRIALS; i++) {
      const result = selectEvent(events, state)
      if (result) counts[result.id]++
    }

    // Expect high_weight to be selected roughly 9x more often (allow generous tolerance)
    const ratio = counts.high_weight / counts.low_weight
    expect(ratio).toBeGreaterThan(4)
    expect(ratio).toBeLessThan(20)
  })
})

// ==========================================
// resolveEventVariant
// ==========================================

describe('resolveEventVariant', () => {
  it('returns original event when no variants defined', () => {
    const state = createMockState()
    const event = makeEvent()
    const result = resolveEventVariant(event, state)
    expect(result).toBe(event)
  })

  it('returns original event when no variant condition matches', () => {
    const state = createMockState({ era: 'development' })
    const variantChoice = makeChoice({ id: 'variant_choice' })
    const event = makeEvent({
      variants: [
        {
          condition: { era: 'anti_corruption' },
          choices: [variantChoice],
        },
      ],
    })
    const result = resolveEventVariant(event, state)
    expect(result.choices).not.toContain(variantChoice)
  })

  it('applies first matching variant', () => {
    const state = createMockState({ era: 'anti_corruption' })
    const variantChoice = makeChoice({ id: 'variant_choice_ac' })
    const event = makeEvent({
      title: '原始标题',
      variants: [
        {
          condition: { era: 'anti_corruption' },
          title: '反腐变体标题',
          choices: [variantChoice],
        },
      ],
    })
    const result = resolveEventVariant(event, state)
    expect(result.title).toBe('反腐变体标题')
    expect(result.choices).toContain(variantChoice)
  })

  it('uses original title when variant does not override title', () => {
    const state = createMockState({ era: 'anti_corruption' })
    const variantChoice = makeChoice({ id: 'vc' })
    const event = makeEvent({
      title: '原始标题',
      description: '原始描述',
      variants: [
        {
          condition: { era: 'anti_corruption' },
          // No title override — should keep original
          choices: [variantChoice],
        },
      ],
    })
    const result = resolveEventVariant(event, state)
    expect(result.title).toBe('原始标题')
    expect(result.description).toBe('原始描述')
  })

  it('strips variants from resolved event (no further resolution)', () => {
    const state = createMockState({ era: 'anti_corruption' })
    const event = makeEvent({
      variants: [
        {
          condition: { era: 'anti_corruption' },
          choices: [makeChoice()],
        },
      ],
    })
    const result = resolveEventVariant(event, state)
    expect(result.variants).toBeUndefined()
  })

  it('uses first matching variant when multiple variants exist', () => {
    const state = createMockState({ era: 'anti_corruption', player: { rankId: 'section_chief' } })
    const choice1 = makeChoice({ id: 'first_match' })
    const choice2 = makeChoice({ id: 'second_match' })
    const event = makeEvent({
      variants: [
        { condition: { era: 'anti_corruption' }, choices: [choice1] },
        { condition: { minRankLevel: 3 }, choices: [choice2] },
      ],
    })
    // Both conditions match, but first variant wins
    const result = resolveEventVariant(event, state)
    expect(result.choices[0].id).toBe('first_match')
  })
})

// ==========================================
// getAvailableChoices
// ==========================================

describe('getAvailableChoices', () => {
  it('returns all choices when none have conditions', () => {
    const state = createMockState()
    const event = makeEvent({
      choices: [
        makeChoice({ id: 'c1' }),
        makeChoice({ id: 'c2' }),
        makeChoice({ id: 'c3' }),
      ],
    })
    expect(getAvailableChoices(event, state)).toHaveLength(3)
  })

  it('filters out choices whose condition is not met', () => {
    const state = createMockState({ player: { stats: { ability: 30 } } })
    const event = makeEvent({
      choices: [
        makeChoice({ id: 'always_visible' }),
        makeChoice({ id: 'requires_high_ability', condition: { minStat: { ability: 70 } } }),
      ],
    })
    const available = getAvailableChoices(event, state)
    expect(available).toHaveLength(1)
    expect(available[0].id).toBe('always_visible')
  })

  it('includes conditional choices when condition is met', () => {
    const state = createMockState({ player: { stats: { ability: 80 } } })
    const event = makeEvent({
      choices: [
        makeChoice({ id: 'always' }),
        makeChoice({ id: 'high_ability', condition: { minStat: { ability: 70 } } }),
      ],
    })
    const available = getAvailableChoices(event, state)
    expect(available).toHaveLength(2)
  })

  it('returns empty array when all choices are filtered', () => {
    const state = createMockState({ player: { rankId: 'clerk_1' } })
    const event = makeEvent({
      choices: [
        makeChoice({ id: 'needs_high_rank', condition: { minRankLevel: 7 } }),
      ],
    })
    expect(getAvailableChoices(event, state)).toHaveLength(0)
  })
})

// ==========================================
// processChoice — deterministic effects
// ==========================================

describe('processChoice — deterministic effects', () => {
  it('applies positive stat change', () => {
    const state = createMockState({ player: { stats: { ability: 50 } } })
    const choice = makeChoice({ effects: { stats: { ability: 10 } } })
    const result = processChoice(choice, state)

    // applyEfficiency scales positive delta by mentality efficiency (mentality=50 → 1.1x)
    // Math.round(10 * 1.1) = 11, so ability = 50 + 11 = 61
    expect(state.player.stats.ability).toBe(61)
    const change = result.statChanges.find(c => c.stat === 'ability')
    expect(change?.delta).toBeGreaterThan(0)
  })

  it('applies negative stat change', () => {
    const state = createMockState({ player: { stats: { health: 70 } } })
    const choice = makeChoice({ effects: { stats: { health: -10 } } })
    processChoice(choice, state)

    expect(state.player.stats.health).toBeLessThan(70)
  })

  it('clamps stat at max 100', () => {
    const state = createMockState({ player: { stats: { ability: 98 } } })
    const choice = makeChoice({ effects: { stats: { ability: 10 } } })
    processChoice(choice, state)

    expect(state.player.stats.ability).toBeLessThanOrEqual(100)
  })

  it('clamps risk stat at minimum 5', () => {
    const state = createMockState({ player: { stats: { risk: 6 } } })
    const choice = makeChoice({ effects: { stats: { risk: -20 } } })
    processChoice(choice, state)

    expect(state.player.stats.risk).toBeGreaterThanOrEqual(5)
  })

  it('does not record stat change when delta is zero', () => {
    const state = createMockState({ player: { stats: { ability: 50 } } })
    const choice = makeChoice({ effects: { stats: { ability: 0 } } })
    const result = processChoice(choice, state)

    const abilityChange = result.statChanges.find(c => c.stat === 'ability')
    expect(abilityChange).toBeUndefined()
  })

  it('applies hidden stat change', () => {
    const state = createMockState({ player: { hidden: { network: 30 } } })
    const choice = makeChoice({ effects: { hidden: { network: 20 } } })
    const result = processChoice(choice, state)

    expect(state.player.hidden.network).toBe(50)
    expect(result.hiddenChanges.find(c => c.key === 'network')?.delta).toBe(20)
  })

  it('clamps hidden faction to [-100, 100]', () => {
    const state = createMockState({ player: { hidden: { faction: 90 } } })
    const choice = makeChoice({ effects: { hidden: { faction: 50 } } })
    processChoice(choice, state)

    expect(state.player.hidden.faction).toBe(100)
  })

  it('clamps hidden luck to [-30, 30]', () => {
    const state = createMockState({ player: { hidden: { luck: 25 } } })
    const choice = makeChoice({ effects: { hidden: { luck: 20 } } })
    processChoice(choice, state)

    expect(state.player.hidden.luck).toBe(30)
  })

  it('adds a reputation tag', () => {
    const state = createMockState({ player: { hidden: { tags: [] } } })
    const choice = makeChoice({ effects: { addTag: '实干家' } })
    const result = processChoice(choice, state)

    expect(state.player.hidden.tags).toContain('实干家')
    expect(result.tagAdded).toBe('实干家')
  })

  it('does not add tag if already present', () => {
    const state = createMockState({ player: { hidden: { tags: ['实干家'] } } })
    const choice = makeChoice({ effects: { addTag: '实干家' } })
    processChoice(choice, state)

    // Should not duplicate
    const count = state.player.hidden.tags.filter(t => t === '实干家').length
    expect(count).toBe(1)
  })

  it('removes oldest tag when 3 tags are present and new tag is added', () => {
    const state = createMockState({ player: { hidden: { tags: ['老黄牛', '笔杆子', '会来事'] } } })
    const choice = makeChoice({ effects: { addTag: '靠得住' } })
    processChoice(choice, state)

    expect(state.player.hidden.tags).toHaveLength(3)
    expect(state.player.hidden.tags).not.toContain('老黄牛') // oldest removed
    expect(state.player.hidden.tags).toContain('靠得住')
  })

  it('removes a reputation tag', () => {
    const state = createMockState({ player: { hidden: { tags: ['滑头', '实干家'] } } })
    const choice = makeChoice({ effects: { removeTag: '滑头' } })
    const result = processChoice(choice, state)

    expect(state.player.hidden.tags).not.toContain('滑头')
    expect(result.tagRemoved).toBe('滑头')
  })

  it('does not error when removing a tag not present', () => {
    const state = createMockState({ player: { hidden: { tags: ['实干家'] } } })
    const choice = makeChoice({ effects: { removeTag: '滑头' } })
    const result = processChoice(choice, state)

    expect(result.tagRemoved).toBeUndefined()
    expect(state.player.hidden.tags).toEqual(['实干家'])
  })

  it('adds a stain', () => {
    const state = createMockState({ player: { hidden: { stains: 0 } } })
    const choice = makeChoice({ effects: { addStain: true } })
    const result = processChoice(choice, state)

    expect(state.player.hidden.stains).toBe(1)
    expect(result.stainAdded).toBe(true)
  })

  it('adds an honor', () => {
    const state = createMockState({ player: { honors: [] } })
    const choice = makeChoice({ effects: { addHonor: '优秀公务员' } })
    const result = processChoice(choice, state)

    expect(state.player.honors).toContain('优秀公务员')
    expect(result.honorAdded).toBe('优秀公务员')
  })

  it('reduces luck after a good outcome (stats improved, no risk)', () => {
    const state = createMockState({ player: { stats: { ability: 50 }, hidden: { luck: 10 } } })
    const choice = makeChoice({ effects: { stats: { ability: 10 } } })
    processChoice(choice, state)

    // luck should decrease by 5 after a good outcome
    expect(state.player.hidden.luck).toBe(5)
  })

  it('increases luck after a bad outcome', () => {
    const state = createMockState({ player: { stats: { health: 60 }, hidden: { luck: 0 } } })
    const choice = makeChoice({ effects: { stats: { health: -10 } } })
    processChoice(choice, state)

    // luck should increase by 8 after a bad outcome
    expect(state.player.hidden.luck).toBe(8)
  })

  it('returns the choiceId', () => {
    const state = createMockState()
    const choice = makeChoice({ id: 'my_choice' })
    const result = processChoice(choice, state)
    expect(result.choiceId).toBe('my_choice')
  })

  it('returns consequence text from choice', () => {
    const state = createMockState()
    const choice = makeChoice({ consequence: '你完成了任务' })
    const result = processChoice(choice, state)
    expect(result.consequenceText).toBe('你完成了任务')
  })

  it('applies stat explanations from effects when provided', () => {
    const state = createMockState({ player: { stats: { ability: 50 } } })
    const choice = makeChoice({
      effects: {
        stats: { ability: 10 },
        statExplanations: { ability: '你展现出了卓越的业务能力' },
      },
    })
    const result = processChoice(choice, state)
    const change = result.statChanges.find(c => c.stat === 'ability')
    expect(change?.explanation).toBe('你展现出了卓越的业务能力')
  })
})

// ==========================================
// processChoice — roll (probabilistic) effects
// ==========================================

describe('processChoice — roll effects', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('uses success effects when roll succeeds', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1) // always succeed (rate 0.7)
    const state = createMockState({ player: { stats: { ability: 50 }, hidden: { luck: 0 } } })
    const choice = makeChoice({
      effects: undefined,
      roll: {
        successRate: 0.7,
        successEffects: { stats: { ability: 10 } },
        failureEffects: { stats: { ability: -10 } },
        successText: '成功了',
        failureText: '失败了',
      },
    })
    const result = processChoice(choice, state)
    expect(result.isSuccess).toBe(true)
    expect(result.consequenceText).toBe('成功了')
  })

  it('uses failure effects when roll fails', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99) // always fail
    const state = createMockState({ player: { stats: { ability: 50 }, hidden: { luck: 0 } } })
    const choice = makeChoice({
      effects: undefined,
      roll: {
        successRate: 0.7,
        successEffects: { stats: { ability: 10 } },
        failureEffects: { stats: { health: -5 } },
        successText: '成功了',
        failureText: '失败了',
      },
    })
    const result = processChoice(choice, state)
    expect(result.isSuccess).toBe(false)
    expect(result.consequenceText).toBe('失败了')
  })

  it('relevant stat above 50 increases success rate', () => {
    // With ability=80, bonus = (80-50)/200 = +0.15
    // Base rate = 0.5 → effective ≈ 0.65
    // We need random() to be 0.63 → succeeds with high ability but not with low
    vi.spyOn(Math, 'random').mockReturnValue(0.63)
    const stateHigh = createMockState({ player: { stats: { ability: 80 }, hidden: { luck: 0 } } })
    const stateLow = createMockState({ player: { stats: { ability: 20 }, hidden: { luck: 0 } } })
    const rollChoice: EventChoice = {
      id: 'roll_choice',
      text: '测试',
      label: 'A',
      consequence: '.',
      roll: {
        successRate: 0.5,
        relevantStat: 'ability',
        successEffects: { stats: { ability: 5 } },
        failureEffects: { stats: { health: -5 } },
        successText: 'WIN',
        failureText: 'LOSE',
      },
    }

    const highResult = processChoice(rollChoice, stateHigh)
    const lowResult = processChoice(stateLow.player.stats.ability < 50 ? rollChoice : rollChoice, stateLow)
    expect(highResult.isSuccess).toBe(true)
    expect(lowResult.isSuccess).toBe(false)
  })

  it('specialty roll bonus applies to relevant stat', () => {
    // writing specialty has rollBonusForStat: { ability: 0.08 }
    // base rate 0.5, ability=50 (no stat bonus), but specialty bonus = +0.08 → 0.58
    // random() = 0.55 → should succeed for writing but fail for technical (has +0.12 for ability, so also passes)
    // Let's use social specialty (no ability bonus) vs writing specialty
    // random() = 0.55 → writing (0.5 + 0.08 = 0.58) passes, social (no bonus = 0.5) fails

    vi.spyOn(Math, 'random').mockReturnValue(0.55)
    const stateWriting = createMockState({ player: { specialty: 'writing', stats: { ability: 50 }, hidden: { luck: 0 } } })
    const stateSocial = createMockState({ player: { specialty: 'social', stats: { ability: 50 }, hidden: { luck: 0 } } })

    const rollChoice: EventChoice = {
      id: 'roll_c',
      text: '测试',
      label: 'A',
      consequence: '.',
      roll: {
        successRate: 0.5,
        relevantStat: 'ability',
        successEffects: {},
        failureEffects: {},
        successText: 'WIN',
        failureText: 'LOSE',
      },
    }

    const writingResult = processChoice(rollChoice, stateWriting)
    const socialResult = processChoice(rollChoice, stateSocial)

    expect(writingResult.isSuccess).toBe(true)
    expect(socialResult.isSuccess).toBe(false)
  })
})

// ==========================================
// createEventSystemState
// ==========================================

describe('createEventSystemState', () => {
  it('returns default state with null currentEvent', () => {
    const s = createEventSystemState()
    expect(s.currentEvent).toBeNull()
  })

  it('returns default state with null pendingChoiceResult', () => {
    const s = createEventSystemState()
    expect(s.pendingChoiceResult).toBeNull()
  })

  it('returns default state with empty recentEventIds', () => {
    const s = createEventSystemState()
    expect(s.recentEventIds).toEqual([])
  })
})

// ==========================================
// Edge cases
// ==========================================

describe('edge cases', () => {
  it('selectEvent falls back to last item when floating-point roll overshoots', () => {
    // This tests the fallback `return weighted[weighted.length - 1].event` branch.
    // Force Math.random to return exactly 1 (edge of range) so roll exhausts the list.
    vi.spyOn(Math, 'random').mockReturnValue(0.9999999)
    const state = createMockState()
    const events = [
      makeEvent({ id: 'only', category: 'fate', triggerWeight: 1 }),
    ]
    const result = selectEvent(events, state)
    expect(result).not.toBeNull()
    vi.restoreAllMocks()
  })

  it('processChoice with empty effects object does not crash', () => {
    const state = createMockState()
    const choice = makeChoice({ effects: {} })
    expect(() => processChoice(choice, state)).not.toThrow()
  })

  it('processChoice with no effects and no roll does not crash', () => {
    const state = createMockState()
    const choice: EventChoice = {
      id: 'c',
      text: '无效果',
      label: 'A',
      consequence: '什么都没发生',
    }
    expect(() => processChoice(choice, state)).not.toThrow()
  })

  it('calculateEventWeight returns 0 for event with triggerWeight 0', () => {
    const state = createMockState()
    const event = makeEvent({ triggerWeight: 0, category: 'fate' })
    // fate category multiplier is 1.0, so weight stays 0
    expect(calculateEventWeight(event, state)).toBe(0)
  })

  it('checkCondition handles unknown rankId gracefully (fallback level 1)', () => {
    const state = createMockState({ player: { rankId: 'unknown_rank_xyz' } })
    // Unknown rank defaults to level 1, so minRankLevel: 2 should fail
    expect(checkCondition({ minRankLevel: 2 }, state)).toBe(false)
    // minRankLevel: 1 should pass
    expect(checkCondition({ minRankLevel: 1 }, state)).toBe(true)
  })

  it('processChoice — risk delta of 0 is skipped', () => {
    const state = createMockState({ player: { stats: { risk: 10 } } })
    const choice = makeChoice({ effects: { stats: { risk: 0 } } })
    const result = processChoice(choice, state)
    const riskChange = result.statChanges.find(c => c.stat === 'risk')
    expect(riskChange).toBeUndefined()
  })
})
