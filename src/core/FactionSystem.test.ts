import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  initFactions,
  reshuffleFactions,
  evaluateFactionStanding,
  isParachuteBondingWindow,
  getLeaderReactionModifier,
} from './FactionSystem'

// ─── Mock state factory ───────────────────────────────────────────────────────

function createMockFactions(overrides: Partial<ReturnType<typeof initFactions>> = {}): ReturnType<typeof initFactions> {
  return {
    a: { name: '赵系', power: 50 },
    b: { name: '钱系', power: 50 },
    relationship: 'cooperative',
    ...overrides,
  }
}

function createMockState(overrides: Record<string, any> = {}): any {
  return {
    player: {
      totalMonths: 12,
      hidden: {
        faction: 0,
        burnout: 20,
        family: 60,
        mentality: 50,
        luck: 0,
        orgScore: 50,
        network: 30,
        discipline: 10,
        stains: 0,
        tags: [],
      },
      ...overrides.player,
    },
    era: overrides.era ?? 'development',
    leader: {
      type: 'pragmatic',
      name: '张局长',
      tenure: 6,
      maxTenure: 60,
      faction: 0,
      ...overrides.leader,
    },
    factions: overrides.factions ?? createMockFactions(),
    ...overrides,
  }
}

// ─── initFactions ─────────────────────────────────────────────────────────────

describe('initFactions', () => {
  it('returns factions with two distinct names', () => {
    const factions = initFactions()
    expect(factions.a.name).not.toBe(factions.b.name)
  })

  it('faction power values are in range [45, 54]', () => {
    // power = 45 + Math.floor(Math.random() * 10), so 45..54
    for (let i = 0; i < 20; i++) {
      const factions = initFactions()
      expect(factions.a.power).toBeGreaterThanOrEqual(45)
      expect(factions.a.power).toBeLessThanOrEqual(54)
      expect(factions.b.power).toBeGreaterThanOrEqual(45)
      expect(factions.b.power).toBeLessThanOrEqual(54)
    }
  })

  it('faction names end with 系', () => {
    const factions = initFactions()
    expect(factions.a.name).toMatch(/系$/)
    expect(factions.b.name).toMatch(/系$/)
  })

  it('relationship is one of the four valid types', () => {
    const valid = new Set(['cooperative', 'competitive', 'hostile', 'covert'])
    for (let i = 0; i < 10; i++) {
      const factions = initFactions()
      expect(valid.has(factions.relationship)).toBe(true)
    }
  })

  it('multiple calls produce unique faction names (non-deterministic sanity check)', () => {
    const names = new Set<string>()
    for (let i = 0; i < 30; i++) {
      const f = initFactions()
      names.add(f.a.name)
      names.add(f.b.name)
    }
    // Should draw from the 12-surname pool, seeing at least 3 distinct names in 30 runs
    expect(names.size).toBeGreaterThanOrEqual(3)
  })
})

// ─── reshuffleFactions ────────────────────────────────────────────────────────

describe('reshuffleFactions', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockRestore()
  })

  it('returns changed=false when totalMonths is not a multiple of 24', () => {
    const state = createMockState({ player: { totalMonths: 13 } })
    const result = reshuffleFactions(state)
    expect(result.changed).toBe(false)
    expect(result.description).toBe('')
  })

  it('returns changed=false at totalMonths=0 (0 % 24 === 0 is true — edge case)', () => {
    // 0 is a valid multiple of 24, so it SHOULD trigger
    const state = createMockState({ player: { totalMonths: 0 } })
    vi.spyOn(Math, 'random').mockReturnValue(0.3) // <= 0.5, triggers soft reshuffle
    const result = reshuffleFactions(state)
    expect(result.changed).toBe(true)
  })

  it('at multiple of 24, random > 0.5: soft reshuffle shifts power and changes relationship', () => {
    const factions = createMockFactions({ a: { name: '赵系', power: 50 }, b: { name: '钱系', power: 50 } })
    const state = createMockState({ player: { totalMonths: 24 }, factions })
    // First random() call > 0.5 → soft reshuffle
    // Second random() call for relationship selection (index 0 = 'cooperative')
    // Third random() call for shift: Math.floor(0.3*20)-10 = Math.floor(6)-10 = -4
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.6)  // > 0.5 → soft reshuffle path
      .mockReturnValueOnce(0.0)  // relationship index → 'cooperative'
      .mockReturnValueOnce(0.3)  // shift = Math.floor(0.3*20)-10 = -4
    const result = reshuffleFactions(state)
    expect(result.changed).toBe(true)
    expect(result.description).toContain('赵系')
    expect(result.description).toContain('钱系')
  })

  it('at multiple of 24, random <= 0.5: hard reshuffle replaces factions entirely', () => {
    const factions = createMockFactions({ a: { name: '赵系', power: 50 }, b: { name: '钱系', power: 50 } })
    const state = createMockState({ player: { totalMonths: 24 }, factions })
    vi.spyOn(Math, 'random').mockReturnValue(0.4) // <= 0.5 → hard reshuffle
    const result = reshuffleFactions(state)
    expect(result.changed).toBe(true)
    expect(result.description).toContain('新的博弈')
    // The state.factions object should be a new one
    expect(state.factions).not.toBe(factions)
  })

  it('soft reshuffle clamps faction power to [20, 80]', () => {
    // Set power near boundary, apply large shift
    const factions = createMockFactions({ a: { name: '赵系', power: 22 }, b: { name: '钱系', power: 78 } })
    const state = createMockState({ player: { totalMonths: 24 }, factions })
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.6)   // soft reshuffle
      .mockReturnValueOnce(0.0)   // relationship
      .mockReturnValueOnce(0.0)   // shift = Math.floor(0*20)-10 = -10
    reshuffleFactions(state)
    // a.power = clamp(22 + (-10), 20, 80) = max(20, 12) = 20
    // b.power = clamp(78 - (-10), 20, 80) = min(80, 88) = 80
    expect(state.factions.a.power).toBeGreaterThanOrEqual(20)
    expect(state.factions.b.power).toBeLessThanOrEqual(80)
  })

  it('soft reshuffle does NOT replace the factions object', () => {
    const factions = createMockFactions()
    const state = createMockState({ player: { totalMonths: 24 }, factions })
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.6)
      .mockReturnValueOnce(0.0)
      .mockReturnValueOnce(0.5)
    reshuffleFactions(state)
    // Same object reference — soft reshuffle mutates in-place
    expect(state.factions).toBe(factions)
  })
})

// ─── evaluateFactionStanding ──────────────────────────────────────────────────

describe('evaluateFactionStanding', () => {
  it('faction=0 → alignment is neutral', () => {
    const state = createMockState({ player: { hidden: { faction: 0 } } })
    const result = evaluateFactionStanding(state)
    expect(result.alignment).toBe('neutral')
  })

  it('faction=-21 → alignment is faction_a', () => {
    const state = createMockState({ player: { hidden: { faction: -21 } } })
    const result = evaluateFactionStanding(state)
    expect(result.alignment).toBe('faction_a')
  })

  it('faction=21 → alignment is faction_b', () => {
    const state = createMockState({ player: { hidden: { faction: 21 } } })
    const result = evaluateFactionStanding(state)
    expect(result.alignment).toBe('faction_b')
  })

  it('faction=-20 → neutral (boundary: only < -20 is faction_a)', () => {
    const state = createMockState({ player: { hidden: { faction: -20 } } })
    const result = evaluateFactionStanding(state)
    expect(result.alignment).toBe('neutral')
  })

  it('faction=20 → neutral (boundary: only > 20 is faction_b)', () => {
    const state = createMockState({ player: { hidden: { faction: 20 } } })
    const result = evaluateFactionStanding(state)
    expect(result.alignment).toBe('neutral')
  })

  it('depth is the absolute value of faction', () => {
    const state = createMockState({ player: { hidden: { faction: -45 } } })
    const result = evaluateFactionStanding(state)
    expect(result.depth).toBe(45)
  })

  it('absDepth > 60 → high risk and high benefit messages', () => {
    const state = createMockState({ player: { hidden: { faction: 70 } } })
    const result = evaluateFactionStanding(state)
    expect(result.risk).toContain('清洗')
    expect(result.benefit).toContain('核心圈子')
  })

  it('absDepth 31-60 → medium risk and benefit messages', () => {
    const state = createMockState({ player: { hidden: { faction: -40 } } })
    const result = evaluateFactionStanding(state)
    expect(result.risk).toContain('领导更替')
    expect(result.benefit).toContain('受到关照')
  })

  it('absDepth 11-30 → low risk messages', () => {
    const state = createMockState({ player: { hidden: { faction: 25 } } })
    const result = evaluateFactionStanding(state)
    expect(result.risk).toBe('低风险')
    expect(result.benefit).toBe('一般受益')
  })

  it('absDepth <= 10 → no risk or benefit messages', () => {
    const state = createMockState({ player: { hidden: { faction: 5 } } })
    const result = evaluateFactionStanding(state)
    expect(result.risk).toBe('无明显风险')
    expect(result.benefit).toBe('无明显收益')
  })

  it('faction=-100 (max negative) → faction_a alignment, depth=100, high risk', () => {
    const state = createMockState({ player: { hidden: { faction: -100 } } })
    const result = evaluateFactionStanding(state)
    expect(result.alignment).toBe('faction_a')
    expect(result.depth).toBe(100)
    expect(result.risk).toContain('清洗')
  })

  it('faction=100 (max positive) → faction_b alignment, depth=100, high risk', () => {
    const state = createMockState({ player: { hidden: { faction: 100 } } })
    const result = evaluateFactionStanding(state)
    expect(result.alignment).toBe('faction_b')
    expect(result.depth).toBe(100)
    expect(result.risk).toContain('清洗')
  })
})

// ─── isParachuteBondingWindow ─────────────────────────────────────────────────

describe('isParachuteBondingWindow', () => {
  it('returns true for parachute leader with tenure < 12', () => {
    const state = createMockState({ leader: { type: 'parachute', tenure: 6 } })
    expect(isParachuteBondingWindow(state)).toBe(true)
  })

  it('returns false for parachute leader with tenure = 12', () => {
    const state = createMockState({ leader: { type: 'parachute', tenure: 12 } })
    expect(isParachuteBondingWindow(state)).toBe(false)
  })

  it('returns false for parachute leader with tenure > 12', () => {
    const state = createMockState({ leader: { type: 'parachute', tenure: 24 } })
    expect(isParachuteBondingWindow(state)).toBe(false)
  })

  it('returns false for non-parachute leader even with low tenure', () => {
    const state = createMockState({ leader: { type: 'pragmatic', tenure: 3 } })
    expect(isParachuteBondingWindow(state)).toBe(false)
  })

  it('returns false for pragmatic type regardless of tenure', () => {
    for (const tenure of [0, 1, 6, 11, 12, 24]) {
      const state = createMockState({ leader: { type: 'pragmatic', tenure } })
      expect(isParachuteBondingWindow(state)).toBe(false)
    }
  })

  it('returns true when tenure is 0 (just arrived)', () => {
    const state = createMockState({ leader: { type: 'parachute', tenure: 0 } })
    expect(isParachuteBondingWindow(state)).toBe(true)
  })

  it('returns true when tenure is 11 (last month of window)', () => {
    const state = createMockState({ leader: { type: 'parachute', tenure: 11 } })
    expect(isParachuteBondingWindow(state)).toBe(true)
  })
})

// ─── getLeaderReactionModifier ────────────────────────────────────────────────

describe('getLeaderReactionModifier', () => {
  it('pragmatic leader: work = 1.5, social = 0.5', () => {
    const state = createMockState({ leader: { type: 'pragmatic' } })
    expect(getLeaderReactionModifier(state, 'work')).toBe(1.5)
    expect(getLeaderReactionModifier(state, 'social')).toBe(0.5)
  })

  it('relationship leader: social = 1.5, work = 0.7', () => {
    const state = createMockState({ leader: { type: 'relationship' } })
    expect(getLeaderReactionModifier(state, 'social')).toBe(1.5)
    expect(getLeaderReactionModifier(state, 'work')).toBe(0.7)
  })

  it('academic leader: political = 1.5, social = 0.5', () => {
    const state = createMockState({ leader: { type: 'academic' } })
    expect(getLeaderReactionModifier(state, 'political')).toBe(1.5)
    expect(getLeaderReactionModifier(state, 'social')).toBe(0.5)
  })

  it('passive leader: work = 0.5, risky = 0.5', () => {
    const state = createMockState({ leader: { type: 'passive' } })
    expect(getLeaderReactionModifier(state, 'work')).toBe(0.5)
    expect(getLeaderReactionModifier(state, 'risky')).toBe(0.5)
  })

  it('new_broom leader: work = 1.5, risky = 1.5', () => {
    const state = createMockState({ leader: { type: 'new_broom' } })
    expect(getLeaderReactionModifier(state, 'work')).toBe(1.5)
    expect(getLeaderReactionModifier(state, 'risky')).toBe(1.5)
  })

  it('parachute leader: social = 1.3', () => {
    const state = createMockState({ leader: { type: 'parachute' } })
    expect(getLeaderReactionModifier(state, 'social')).toBe(1.3)
  })

  it('unknown leader type falls back to 1.0', () => {
    const state = createMockState({ leader: { type: 'unknown_type' } })
    expect(getLeaderReactionModifier(state, 'work')).toBe(1.0)
  })

  it('all four action types return a positive modifier for all valid leader types', () => {
    const leaderTypes = ['pragmatic', 'relationship', 'academic', 'passive', 'new_broom', 'parachute']
    const actionTypes: Array<'work' | 'social' | 'political' | 'risky'> = ['work', 'social', 'political', 'risky']
    for (const leaderType of leaderTypes) {
      for (const action of actionTypes) {
        const state = createMockState({ leader: { type: leaderType } })
        const mod = getLeaderReactionModifier(state, action)
        expect(mod).toBeGreaterThan(0)
      }
    }
  })
})
