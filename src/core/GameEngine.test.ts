import { describe, it, expect } from 'vitest'
import { getDifficultyMultiplier, getMentalityEfficiency, settleMonthlyIncome } from './GameEngine'
import { clampHidden } from '../types/game'

// Minimal mock state factory
function createMockState(overrides: Record<string, any> = {}): any {
  return {
    player: {
      rankId: 'clerk_1',
      salary: 96,
      totalAssets: 0,
      totalMonths: 12,
      stats: { ability: 50, political: 50, impression: 50, teamwork: 50, health: 80, achievement: 50, risk: 20, popularity: 50 },
      hidden: { burnout: 20, family: 60, mentality: 50, luck: 0, orgScore: 50, network: 30, discipline: 10, faction: 0 },
      origin: 'grassroots',
      specialty: 'writing',
      ...overrides.player,
    },
    era: overrides.era ?? 'development',
    leader: { type: 'pragmatic', ...overrides.leader },
    time: { year: 2024, month: 6, stamina: 10, ...overrides.time },
    ...overrides,
  }
}

describe('getDifficultyMultiplier', () => {
  it('returns correct coefficient for clerk_1 (level 1)', () => {
    const state = createMockState()
    const result = getDifficultyMultiplier(state)
    // level 1 = 0.7, development era = 0.8
    expect(result).toBeCloseTo(0.7 * 0.8)
  })

  it('returns correct coefficient for section_chief (level 3)', () => {
    const state = createMockState({ player: { rankId: 'section_chief' } })
    const result = getDifficultyMultiplier(state)
    // level 3 = 1.3, development = 0.8
    expect(result).toBeCloseTo(1.3 * 0.8)
  })

  it('returns correct coefficient for deputy_bureau (level 7) in anti_corruption era', () => {
    const state = createMockState({ player: { rankId: 'deputy_bureau' }, era: 'anti_corruption' })
    const result = getDifficultyMultiplier(state)
    // level 7 has no explicit coefficient so fallback = 1.0, anti_corruption = 1.5
    expect(result).toBeCloseTo(1.0 * 1.5)
  })

  it('does NOT return 0.7 for all ranks (the old parseInt bug)', () => {
    const results = new Set<number>()
    for (const rankId of ['clerk_1', 'deputy_section_4', 'section_chief', 'full_section', 'deputy_division']) {
      const state = createMockState({ player: { rankId } })
      results.add(getDifficultyMultiplier(state))
    }
    // Should have at least 3 different values, not all the same
    expect(results.size).toBeGreaterThanOrEqual(3)
  })
})

describe('getMentalityEfficiency', () => {
  it('returns 1.3 for high mentality', () => {
    expect(getMentalityEfficiency(90)).toBe(1.3)
  })
  it('returns 0.5 for low mentality', () => {
    expect(getMentalityEfficiency(10)).toBe(0.5)
  })
  it('returns 1.1 for mid mentality (50)', () => {
    expect(getMentalityEfficiency(50)).toBe(1.1)
  })
})

describe('settleMonthlyIncome', () => {
  it('adds monthly salary to totalAssets', () => {
    const state = createMockState()
    const income = settleMonthlyIncome(state)
    expect(income).toBe(8) // salary 96 / 12
    expect(state.player.totalAssets).toBe(8)
  })
})

describe('clampHidden', () => {
  it('clamps luck to [-30, 30]', () => {
    expect(clampHidden('luck', 50)).toBe(30)
    expect(clampHidden('luck', -50)).toBe(-30)
  })
  it('clamps faction to [-100, 100]', () => {
    expect(clampHidden('faction', 150)).toBe(100)
    expect(clampHidden('faction', -150)).toBe(-100)
  })
  it('clamps burnout to [0, 100]', () => {
    expect(clampHidden('burnout', 120)).toBe(100)
    expect(clampHidden('burnout', -10)).toBe(0)
  })
})
