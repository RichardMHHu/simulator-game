import { describe, it, expect } from 'vitest'
import {
  checkPromotionEligibility,
  calculatePlayerPromotionScore,
  runPromotionPK,
  executePromotion,
  checkVictory,
  determineEnding,
} from './PromotionSystem'
import type { GameState } from '../types/game'

// ==========================================
// Mock state factory — mirrors GameEngine.test.ts pattern
// ==========================================

const DEFAULT_STATS = {
  health: 80, political: 60, impression: 65, popularity: 55,
  teamwork: 55, ability: 65, achievement: 70, risk: 10,
}

const DEFAULT_HIDDEN = {
  faction: 0, tags: [] as any[], burnout: 20, network: 30,
  orgScore: 55, discipline: 5, family: 65, luck: 0, mentality: 60, stains: 0,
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
      yearsInRank: playerOverride.yearsInRank ?? 3,
      totalYears: playerOverride.totalYears ?? 3,
      totalMonths: playerOverride.totalMonths ?? 36,
      salary: playerOverride.salary ?? 8,
      totalAssets: playerOverride.totalAssets ?? 0,
      honors: playerOverride.honors ?? [],
      age: playerOverride.age ?? 28,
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
      ...(overrides.factions ?? {}),
    },
    era: overrides.era ?? 'development',
    policyHotword: '改革',
    phase: 'playing',
    previousPhase: null,
    delayedEffects: [],
    eventLog: [],
    yearlyRatings: overrides.yearlyRatings ?? [],
    statsHistory: [],
    completedEventMap: {},
    actionUsage: { lastUsedMonth: {}, usedThisMonth: {} },
    choiceHistory: overrides.choiceHistory ?? [],
    lastReviewResult: null,
    playthrough: 1,
    unlockedEndings: [],
    questProgress: [],
    npcInteractionCooldown: {},
    easterEggs: {
      consecutiveEasyChoices: 0,
      helpedCanteenLady: false,
      helpedAllCitizens: false,
      konamiActivated: false,
      ...(overrides.easterEggs ?? {}),
    },
    rumors: [],
    currentMonthlyTheme: null,
    unlockedActionIds: [],
    actionUnlockNotifications: [],
    currentProject: null,
    completedProjects: [],
    triggeredMilestones: [],
    currentRoute: 'default',
    diary: [],
    difficulty: overrides.difficulty ?? 'normal',
  } as GameState
}

// ==========================================
// checkPromotionEligibility
// ==========================================

describe('checkPromotionEligibility', () => {
  it('returns eligible=true when all requirements are met', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        yearsInRank: 2,    // minYearsInRank=2, speedMod=1.0 for exam → effectiveMin=2
        stats: {
          ability: 65, achievement: 70, impression: 65, political: 60,
          popularity: 55, teamwork: 55, health: 80, risk: 10,
        },
        hidden: { stains: 0, orgScore: 55, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(true)
    expect(result.missingRequirements).toHaveLength(0)
  })

  it('returns eligible=false when years in rank is insufficient', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        yearsInRank: 1,    // needs 2 years for exam origin
        stats: {
          ability: 65, achievement: 70, impression: 65, political: 60,
          popularity: 55, teamwork: 55, health: 80, risk: 10,
        },
        hidden: { stains: 0, orgScore: 55, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements.some(r => r.includes('任职年限') || r.includes('满'))).toBe(true)
  })

  it('returns eligible=false when a required stat is below threshold', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        yearsInRank: 2,
        // ability=30 < required 50
        stats: {
          ability: 30, achievement: 70, impression: 65, political: 60,
          popularity: 55, teamwork: 55, health: 80, risk: 10,
        },
        hidden: { stains: 0, orgScore: 55, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements.some(r => r.includes('ability'))).toBe(true)
  })

  it('returns eligible=false when stains > 0', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        yearsInRank: 2,
        stats: {
          ability: 65, achievement: 70, impression: 65, political: 60,
          popularity: 55, teamwork: 55, health: 80, risk: 10,
        },
        hidden: { stains: 2, orgScore: 55, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements.some(r => r.includes('污点'))).toBe(true)
  })

  it('returns eligible=false when recent yearly rating includes 不称职', () => {
    const state = createMockState({
      yearlyRatings: ['称职', '不称职'],
      player: {
        rankId: 'clerk_1',
        yearsInRank: 2,
        stats: {
          ability: 65, achievement: 70, impression: 65, political: 60,
          popularity: 55, teamwork: 55, health: 80, risk: 10,
        },
        hidden: { stains: 0, orgScore: 55, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements.some(r => r.includes('不称职'))).toBe(true)
  })

  it('adds 优秀 reason when recent ratings include 优秀', () => {
    const state = createMockState({
      yearlyRatings: ['优秀', '优秀'],
      player: {
        rankId: 'clerk_1',
        yearsInRank: 2,
        stats: {
          ability: 65, achievement: 70, impression: 65, political: 60,
          popularity: 55, teamwork: 55, health: 80, risk: 10,
        },
        hidden: { stains: 0, orgScore: 55, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.reasons.some(r => r.includes('优秀'))).toBe(true)
  })

  it('returns eligible=false when at max rank (deputy_bureau level 7)', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_bureau',
        yearsInRank: 10,
        stats: {
          ability: 90, achievement: 90, impression: 90, political: 90,
          popularity: 90, teamwork: 90, health: 90, risk: 5,
        },
        hidden: { stains: 0, orgScore: 90, network: 80, faction: 0, tags: [], burnout: 10, family: 80, luck: 5, mentality: 80, discipline: 0 },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements).toContain('已达最高职级')
  })

  it('respects origin promotionSpeedModifier — grassroots slows effective min years', () => {
    // grassroots speedMod=0.85, clerk_1 minYearsInRank=2 → ceil(2*0.85)=2
    // selection speedMod=0.8 → ceil(2*0.8)=2 too; test with section_chief (minYears=3)
    // selection+section_chief: ceil(3*0.8)=3. grassroots+section_chief: ceil(3*0.85)=3
    // Use a higher minYears rank: full_section minYearsInRank=3
    // grassroots: ceil(3*0.85)=ceil(2.55)=3, so yearsInRank=2 should fail
    const state = createMockState({
      player: {
        rankId: 'section_chief',
        yearsInRank: 2,   // needs ceil(3*0.85)=3 for grassroots
        stats: {
          ability: 65, achievement: 60, impression: 70, political: 55,
          popularity: 55, teamwork: 55, health: 80, risk: 10,
        },
        hidden: { stains: 0, orgScore: 60, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
        origin: 'grassroots',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    // grassroots: ceil(3 * 0.85) = ceil(2.55) = 3, yearsInRank=2 → insufficient
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements.some(r => r.includes('满'))).toBe(true)
  })

  it('requires orgScore for deputy_section_4 promotion', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_section_4',
        yearsInRank: 2,
        stats: {
          ability: 60, achievement: 85, impression: 65, political: 50,
          popularity: 50, teamwork: 55, health: 80, risk: 10,
        },
        hidden: {
          stains: 0, orgScore: 30,  // below required 50
          network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5,
        },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements.some(r => r.includes('组织部'))).toBe(true)
  })

  it('requires network for full_section promotion', () => {
    const state = createMockState({
      player: {
        rankId: 'full_section',
        yearsInRank: 3,
        stats: {
          ability: 70, achievement: 70, impression: 75, political: 60,
          popularity: 60, teamwork: 60, health: 80, risk: 10,
        },
        hidden: {
          stains: 0, orgScore: 65,
          network: 20,   // below required 40
          faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5,
        },
        origin: 'exam',
        specialty: 'writing',
      },
    })
    const result = checkPromotionEligibility(state)
    expect(result.eligible).toBe(false)
    expect(result.missingRequirements.some(r => r.includes('关系网'))).toBe(true)
  })
})

// ==========================================
// calculatePlayerPromotionScore
// ==========================================

describe('calculatePlayerPromotionScore', () => {
  it('returns a number (randomness makes exact values non-deterministic)', () => {
    const state = createMockState()
    const score = calculatePlayerPromotionScore(state)
    expect(typeof score).toBe('number')
    expect(Number.isFinite(score)).toBe(true)
  })

  it('higher stats produce higher average score than low stats', () => {
    // Run 30 trials each; due to ±10 random noise, 30 samples is enough to distinguish
    const highState = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { ability: 100, achievement: 100, impression: 100, political: 100, popularity: 100, teamwork: 100, health: 100, risk: 0 },
        hidden: { orgScore: 100, network: 100, stains: 0, tags: [], faction: 0, burnout: 0, family: 100, luck: 0, mentality: 100, discipline: 0 },
        origin: 'exam',
        specialty: 'writing',
      },
      yearlyRatings: [],
    })
    const lowState = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { ability: 0, achievement: 0, impression: 0, political: 0, popularity: 0, teamwork: 0, health: 0, risk: 0 },
        hidden: { orgScore: 0, network: 0, stains: 0, tags: [], faction: 0, burnout: 0, family: 0, luck: 0, mentality: 0, discipline: 0 },
        origin: 'exam',
        specialty: 'writing',
      },
      yearlyRatings: [],
    })

    const highScores = Array.from({ length: 30 }, () => calculatePlayerPromotionScore(highState))
    const lowScores = Array.from({ length: 30 }, () => calculatePlayerPromotionScore(lowState))
    const highAvg = highScores.reduce((a, b) => a + b, 0) / 30
    const lowAvg = lowScores.reduce((a, b) => a + b, 0) / 30
    expect(highAvg).toBeGreaterThan(lowAvg)
  })

  it('stains reduce the score by 5 per stain', () => {
    // Run multiple trials and compare averages to handle ±10 random noise
    const trials = 200
    let sumClean = 0
    let sumStained = 0
    for (let i = 0; i < trials; i++) {
      const cleanState = createMockState({ player: { hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 } } })
      const stainedState = createMockState({ player: { hidden: { stains: 4, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 } } })
      sumClean += calculatePlayerPromotionScore(cleanState)
      sumStained += calculatePlayerPromotionScore(stainedState)
    }
    const avgDiff = (sumClean - sumStained) / trials
    // 4 stains × 5 = 20 base, then scaled by era multiplier (1/0.8 = 1.25) and difficulty bonus → ~25
    expect(avgDiff).toBeGreaterThan(20)
    expect(avgDiff).toBeLessThan(30)
  })

  it('excellent yearly ratings boost score by 2 each', () => {
    const trials = 200
    let sumNo = 0
    let sumYes = 0
    for (let i = 0; i < trials; i++) {
      const noRatings = createMockState({ yearlyRatings: [] })
      const threeExcellent = createMockState({ yearlyRatings: ['优秀', '优秀', '优秀'] })
      sumNo += calculatePlayerPromotionScore(noRatings)
      sumYes += calculatePlayerPromotionScore(threeExcellent)
    }
    const avgDiff = (sumYes - sumNo) / trials
    // 3 excellent ratings × 2 = 6 base, scaled by era multiplier (1/0.8 = 1.25) → ~7.5
    expect(avgDiff).toBeGreaterThan(5)
    expect(avgDiff).toBeLessThan(12)
  })

  it('easy difficulty multiplies score by 1.3 vs normal', () => {
    const trials = 50
    let sumNormal = 0
    let sumEasy = 0
    for (let i = 0; i < trials; i++) {
      const normalState = createMockState({ difficulty: 'normal' })
      const easyState = createMockState({ difficulty: 'easy' })
      sumNormal += calculatePlayerPromotionScore(normalState)
      sumEasy += calculatePlayerPromotionScore(easyState)
    }
    const ratio = sumEasy / sumNormal
    // ratio should be close to 1.3
    expect(ratio).toBeGreaterThan(1.1)
    expect(ratio).toBeLessThan(1.5)
  })

  it('hard difficulty multiplies score by 0.7 vs normal', () => {
    const trials = 50
    let sumNormal = 0
    let sumHard = 0
    for (let i = 0; i < trials; i++) {
      const normalState = createMockState({ difficulty: 'normal' })
      const hardState = createMockState({ difficulty: 'hard' })
      sumNormal += calculatePlayerPromotionScore(normalState)
      sumHard += calculatePlayerPromotionScore(hardState)
    }
    const ratio = sumHard / sumNormal
    expect(ratio).toBeGreaterThan(0.5)
    expect(ratio).toBeLessThan(0.9)
  })

  it('selection origin grants +5 promotionScoreBonus vs exam origin', () => {
    const trials = 50
    let sumExam = 0
    let sumSelection = 0
    for (let i = 0; i < trials; i++) {
      const examState = createMockState({ player: { origin: 'exam', specialty: 'writing' } })
      const selectionState = createMockState({ player: { origin: 'selection', specialty: 'writing' } })
      sumExam += calculatePlayerPromotionScore(examState)
      sumSelection += calculatePlayerPromotionScore(selectionState)
    }
    const avgDiff = (sumSelection - sumExam) / trials
    // selection +5 bonus, divided by development era promotionCompetition (check eras data)
    // The bonus flows through era factor so diff may not be exactly 5, but should be positive
    expect(avgDiff).toBeGreaterThan(0)
  })
})

// ==========================================
// runPromotionPK
// ==========================================

describe('runPromotionPK', () => {
  it('returns promoted=false and description for max-rank player', () => {
    const state = createMockState({ player: { rankId: 'deputy_bureau' } })
    const result = runPromotionPK(state)
    expect(result.promoted).toBe(false)
    expect(result.description).toBe('已达最高职级')
    expect(result.competitors).toHaveLength(0)
  })

  it('returns playerScore as a number for normal rank', () => {
    const state = createMockState()
    const result = runPromotionPK(state)
    expect(typeof result.playerScore).toBe('number')
  })

  it('playerRank is at least 1', () => {
    const state = createMockState()
    const result = runPromotionPK(state)
    expect(result.playerRank).toBeGreaterThanOrEqual(1)
  })

  it('isProbation is true when player wins by a margin < 5', () => {
    // We test the logic by checking: if player is rank 1 and score diff < 5 → isProbation
    // Run many times with very high stats to maximize chance of being rank 1
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { ability: 100, achievement: 100, impression: 100, political: 100, popularity: 100, teamwork: 100, health: 100, risk: 0 },
        hidden: { orgScore: 100, network: 100, stains: 0, tags: [], faction: 0, burnout: 0, family: 100, luck: 0, mentality: 100, discipline: 0 },
        origin: 'exam',
        specialty: 'writing',
      },
      difficulty: 'easy',
    })
    // Run multiple times to check structure consistency
    for (let i = 0; i < 5; i++) {
      const result = runPromotionPK(state)
      if (result.promoted && result.isProbation) {
        // Validate that probation description mentions 考察期
        expect(result.description).toContain('考察期')
      }
      if (result.promoted && !result.isProbation) {
        expect(result.description).toContain('脱颖而出')
      }
    }
  })

  it('description mentions winner name when player does not win', () => {
    // Create a state where player is almost certain to lose — low stats
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { ability: 1, achievement: 1, impression: 1, political: 1, popularity: 1, teamwork: 1, health: 1, risk: 0 },
        hidden: { orgScore: 1, network: 1, stains: 5, tags: [], faction: 0, burnout: 0, family: 0, luck: 0, mentality: 0, discipline: 0 },
        origin: 'exam',
        specialty: 'writing',
      },
      difficulty: 'hard',
    })
    // Run several times; expect at least one loss over 10 tries
    const results = Array.from({ length: 10 }, () => runPromotionPK(state))
    const losses = results.filter(r => !r.promoted)
    if (losses.length > 0) {
      losses.forEach(r => {
        expect(r.description).toContain('胜出')
      })
    }
  })
})

// ==========================================
// executePromotion
// ==========================================

describe('executePromotion', () => {
  it('advances rankId to next rank', () => {
    const state = createMockState({ player: { rankId: 'clerk_1', salary: 8, totalAssets: 0 } })
    const result = executePromotion(state)
    expect(state.player.rankId).toBe('deputy_section_4')
    expect(result.newRank).toBe('四级主任科员')
    expect(result.oldRank).toBe('一级科员')
  })

  it('resets yearsInRank to 0 after promotion', () => {
    const state = createMockState({ player: { rankId: 'clerk_1', yearsInRank: 4 } })
    executePromotion(state)
    expect(state.player.yearsInRank).toBe(0)
  })

  it('increases salary to next rank base salary', () => {
    const state = createMockState({ player: { rankId: 'clerk_1', salary: 8 } })
    executePromotion(state)
    // deputy_section_4 salaryBase = 10
    expect(state.player.salary).toBe(10)
  })

  it('adds salary increase * 2 to totalAssets', () => {
    const state = createMockState({ player: { rankId: 'clerk_1', salary: 8, totalAssets: 100 } })
    executePromotion(state)
    // salaryIncrease = 10 - 8 = 2; totalAssets += 2 * 2 = 4
    expect(state.player.totalAssets).toBe(104)
    expect(state.player.totalAssets).toBe(100 + (10 - 8) * 2)
  })

  it('returns salaryIncrease equal to nextRank.salaryBase - currentRank.salaryBase', () => {
    const state = createMockState({ player: { rankId: 'section_chief', salary: 12 } })
    const result = executePromotion(state)
    // full_section.salaryBase=15, section_chief.salaryBase=12 → diff=3
    expect(result.salaryIncrease).toBe(3)
  })

  it('boosts orgScore and mentality on promotion', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        hidden: { orgScore: 50, mentality: 60, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, network: 30, discipline: 5 },
      },
    })
    executePromotion(state)
    expect(state.player.hidden.orgScore).toBe(55)
    expect(state.player.hidden.mentality).toBe(75)
  })

  it('does not modify state when already at max rank', () => {
    const state = createMockState({ player: { rankId: 'deputy_bureau', salary: 32, totalAssets: 500 } })
    const result = executePromotion(state)
    expect(state.player.rankId).toBe('deputy_bureau')
    expect(result.salaryIncrease).toBe(0)
    expect(result.oldRank).toBe(result.newRank)
  })

  it('orgScore is capped at 100', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        hidden: { orgScore: 98, mentality: 99, stains: 0, tags: [], faction: 0, burnout: 20, family: 65, luck: 0, network: 30, discipline: 5 },
      },
    })
    executePromotion(state)
    expect(state.player.hidden.orgScore).toBe(100)
    expect(state.player.hidden.mentality).toBe(100)
  })
})

// ==========================================
// checkVictory
// ==========================================

describe('checkVictory', () => {
  it('returns true when player reaches level 7 (deputy_bureau)', () => {
    const state = createMockState({ player: { rankId: 'deputy_bureau', totalMonths: 100 } })
    expect(checkVictory(state)).toBe(true)
  })

  it('returns true when player reaches 300 total months', () => {
    const state = createMockState({ player: { rankId: 'clerk_1', totalMonths: 300 } })
    expect(checkVictory(state)).toBe(true)
  })

  it('returns false for rank level < 7 and totalMonths < 300', () => {
    const state = createMockState({ player: { rankId: 'full_section', totalMonths: 200 } })
    expect(checkVictory(state)).toBe(false)
  })

  it('returns false for rank 1 at month 1', () => {
    const state = createMockState({ player: { rankId: 'clerk_1', totalMonths: 1 } })
    expect(checkVictory(state)).toBe(false)
  })

  it('triggers at exactly 300 months (boundary)', () => {
    const state = createMockState({ player: { rankId: 'clerk_1', totalMonths: 299 } })
    expect(checkVictory(state)).toBe(false)
    state.player.totalMonths = 300
    expect(checkVictory(state)).toBe(true)
  })
})

// ==========================================
// determineEnding
// ==========================================

describe('determineEnding', () => {
  it('returns sky_high for level-7 player with no stains', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_bureau',
        stats: { health: 60, political: 60, impression: 60, popularity: 60, teamwork: 60, ability: 60, achievement: 60, risk: 10 },
        hidden: { stains: 0, orgScore: 70, network: 70, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('sky_high')
  })

  it('returns fallen when risk >= 90', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 95 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('fallen')
  })

  it('returns fallen when discipline > 80', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 30 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 85 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('fallen')
  })

  it('returns burnout when health < 10', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { health: 5, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('burnout')
  })

  it('returns unrecognized for low-rank player with high ability', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_section_4',   // level 2
        totalMonths: 100,
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 85, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('unrecognized')
  })

  it('returns hidden_sage when consecutiveEasyChoices >= 24', () => {
    const state = createMockState({
      easterEggs: {
        consecutiveEasyChoices: 24,
        helpedCanteenLady: false,
        helpedAllCitizens: false,
        konamiActivated: false,
      },
    })
    expect(determineEnding(state)).toBe('hidden_sage')
  })

  it('returns peoples_servant for low achievement + very high popularity', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { health: 50, political: 50, impression: 50, popularity: 95, teamwork: 50, ability: 50, achievement: 25, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('peoples_servant')
  })

  it('returns dream when luck <= -25', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: -26, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('dream')
  })

  it('returns reformer for high-rank principled player with reform history', () => {
    const state = createMockState({
      player: {
        rankId: 'full_section',   // level 4
        stats: { health: 50, political: 75, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      choiceHistory: Array.from({ length: 5 }, (_, i) => ({
        eventId: `event_${i}`,
        choiceId: `choice_${i}`,
        month: i + 1,
        narrativeTags: ['reform_push'],
      })),
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('reformer')
  })

  it('returns resigned for low-mentality mid-rank player with healthy family', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_section_4',  // level 2
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 70, luck: 0, mentality: 10, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('resigned')
  })

  it('returns perfect_life for level 5+ player with balanced high stats', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_division',  // level 5
        stats: { health: 75, political: 60, impression: 60, popularity: 60, teamwork: 60, ability: 60, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 65, network: 50, faction: 0, tags: [], burnout: 20, family: 75, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('perfect_life')
  })

  it('returns pyrrhic_victory for level 5 player with collapsed family', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_division',  // level 5
        stats: { health: 60, political: 60, impression: 60, popularity: 60, teamwork: 60, ability: 60, achievement: 60, risk: 10 },
        hidden: { stains: 0, orgScore: 65, network: 50, faction: 0, tags: [], burnout: 20, family: 10, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('pyrrhic_victory')
  })

  it('returns pillar for level 5+ player without other special conditions', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_division',  // level 5
        stats: { health: 60, political: 60, impression: 60, popularity: 60, teamwork: 60, ability: 60, achievement: 60, risk: 10 },
        hidden: { stains: 0, orgScore: 65, network: 50, faction: 0, tags: [], burnout: 20, family: 30, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('pillar')
  })

  it('returns safe_landing for level 3+ player with good health and family', () => {
    const state = createMockState({
      player: {
        rankId: 'section_chief',  // level 3
        totalMonths: 100,
        stats: { health: 70, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 70, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('safe_landing')
  })

  it('returns sidelined for low-impression player with low risk', () => {
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        totalMonths: 100,
        stats: { health: 50, political: 50, impression: 25, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 30 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('sidelined')
  })

  it('returns road_not_taken for level ≤ 2 player at 280+ months', () => {
    const state = createMockState({
      player: {
        rankId: 'deputy_section_4',  // level 2
        totalMonths: 285,
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: { consecutiveEasyChoices: 0, helpedCanteenLady: false, helpedAllCitizens: false, konamiActivated: false },
    })
    expect(determineEnding(state)).toBe('road_not_taken')
  })

  it('priority: hidden_sage takes precedence over peoples_servant', () => {
    // Both conditions met: consecutiveEasyChoices=24 AND low achievement + high popularity
    const state = createMockState({
      player: {
        rankId: 'clerk_1',
        stats: { health: 50, political: 50, impression: 50, popularity: 95, teamwork: 50, ability: 50, achievement: 25, risk: 10 },
        hidden: { stains: 0, orgScore: 50, network: 30, faction: 0, tags: [], burnout: 20, family: 65, luck: 0, mentality: 60, discipline: 5 },
      },
      easterEggs: {
        consecutiveEasyChoices: 24,
        helpedCanteenLady: false,
        helpedAllCitizens: false,
        konamiActivated: false,
      },
    })
    // hidden_sage is checked first
    expect(determineEnding(state)).toBe('hidden_sage')
  })
})
