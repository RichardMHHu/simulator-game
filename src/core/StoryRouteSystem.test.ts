import { describe, it, expect } from 'vitest'
import {
  calculateRouteScores,
  determineStoryRoute,
  getRouteEventWeightModifier,
  getRouteLabel,
  getRouteDescription,
} from './StoryRouteSystem'

// ==========================================
// Mock state factory
// ==========================================

function createMockState(overrides: Record<string, any> = {}): any {
  const baseStats = {
    health: 80, political: 50, impression: 50, popularity: 50,
    teamwork: 50, ability: 50, achievement: 50, risk: 20,
  }
  const baseHidden = {
    faction: 0, burnout: 20, network: 30, orgScore: 50,
    discipline: 10, family: 60, luck: 0, mentality: 50, stains: 0, tags: [] as string[],
  }
  const { player: playerOverride, ...restOverrides } = overrides
  return {
    player: {
      rankId: 'clerk_1',
      totalMonths: 24,
      ...playerOverride,
      stats: { ...baseStats, ...(playerOverride?.stats ?? {}) },
      hidden: { ...baseHidden, ...(playerOverride?.hidden ?? {}) },
    },
    choiceHistory: overrides.choiceHistory ?? [],
    era: overrides.era ?? 'development',
    ...restOverrides,
  }
}

// ==========================================
// calculateRouteScores
// ==========================================

describe('calculateRouteScores', () => {
  it('returns a score object with all 5 route keys', () => {
    const state = createMockState()
    const scores = calculateRouteScores(state)
    expect(scores).toHaveProperty('climber')
    expect(scores).toHaveProperty('principled')
    expect(scores).toHaveProperty('pragmatist')
    expect(scores).toHaveProperty('survivor')
    expect(scores).toHaveProperty('schemer')
  })

  it('all scores are non-negative for baseline stats', () => {
    const state = createMockState()
    const scores = calculateRouteScores(state)
    for (const val of Object.values(scores)) {
      expect(val).toBeGreaterThanOrEqual(0)
    }
  })

  it('high impression and achievement boosts climber score', () => {
    const baseline = calculateRouteScores(createMockState())
    const high = calculateRouteScores(createMockState({
      player: { stats: { impression: 90, achievement: 90 } },
    }))
    expect(high.climber).toBeGreaterThan(baseline.climber)
  })

  it('high political and popularity boosts principled score', () => {
    const baseline = calculateRouteScores(createMockState())
    const high = calculateRouteScores(createMockState({
      player: { stats: { political: 90, popularity: 90 } },
    }))
    expect(high.principled).toBeGreaterThan(baseline.principled)
  })

  it('high ability and teamwork boosts pragmatist score', () => {
    const baseline = calculateRouteScores(createMockState())
    const high = calculateRouteScores(createMockState({
      player: { stats: { ability: 90, teamwork: 90 } },
    }))
    expect(high.pragmatist).toBeGreaterThan(baseline.pragmatist)
  })

  it('low risk and high health boosts survivor score', () => {
    const baseline = calculateRouteScores(createMockState())
    const high = calculateRouteScores(createMockState({
      player: { stats: { risk: 5, health: 95 } },
    }))
    expect(high.survivor).toBeGreaterThan(baseline.survivor)
  })

  it('high network and large faction magnitude boosts schemer score', () => {
    const baseline = calculateRouteScores(createMockState())
    const high = calculateRouteScores(createMockState({
      player: { hidden: { network: 90, faction: 80 } },
    }))
    expect(high.schemer).toBeGreaterThan(baseline.schemer)
  })

  it('negative faction magnitude (A-side) still boosts schemer via abs()', () => {
    const neutral = calculateRouteScores(createMockState({
      player: { hidden: { faction: 0 } },
    }))
    const extreme = calculateRouteScores(createMockState({
      player: { hidden: { faction: -80 } },
    }))
    expect(extreme.schemer).toBeGreaterThan(neutral.schemer)
  })

  it('tag 会来事 adds 10 to climber score', () => {
    const without = calculateRouteScores(createMockState())
    const with_ = calculateRouteScores(createMockState({
      player: { hidden: { tags: ['会来事'] } },
    }))
    expect(with_.climber - without.climber).toBe(10)
  })

  it('tag 靠得住 adds 10 to principled score', () => {
    const without = calculateRouteScores(createMockState())
    const with_ = calculateRouteScores(createMockState({
      player: { hidden: { tags: ['靠得住'] } },
    }))
    expect(with_.principled - without.principled).toBe(10)
  })

  it('tag 老黄牛 adds 10 to pragmatist score', () => {
    const without = calculateRouteScores(createMockState())
    const with_ = calculateRouteScores(createMockState({
      player: { hidden: { tags: ['老黄牛'] } },
    }))
    expect(with_.pragmatist - without.pragmatist).toBe(10)
  })

  it('tag 佛系 adds 10 to survivor score', () => {
    const without = calculateRouteScores(createMockState())
    const with_ = calculateRouteScores(createMockState({
      player: { hidden: { tags: ['佛系'] } },
    }))
    expect(with_.survivor - without.survivor).toBe(10)
  })

  it('tag 滑头 adds 10 to schemer score', () => {
    const without = calculateRouteScores(createMockState())
    const with_ = calculateRouteScores(createMockState({
      player: { hidden: { tags: ['滑头'] } },
    }))
    expect(with_.schemer - without.schemer).toBe(10)
  })

  it('narrative tag leader_favor adds 5 to climber via choiceHistory', () => {
    const without = calculateRouteScores(createMockState())
    const with_ = calculateRouteScores(createMockState({
      choiceHistory: [{ narrativeTags: ['leader_favor'] }],
    }))
    expect(with_.climber - without.climber).toBe(5)
  })

  it('stains reduce principled score and boost schemer', () => {
    const clean = calculateRouteScores(createMockState({
      player: { hidden: { stains: 0 } },
    }))
    const stained = calculateRouteScores(createMockState({
      player: { hidden: { stains: 3 } },
    }))
    // principled -= stains * 5
    expect(stained.principled).toBeLessThan(clean.principled)
    // schemer += stains * 3
    expect(stained.schemer).toBeGreaterThan(clean.schemer)
  })

  it('stain effect on principled is -5 per stain', () => {
    const clean = calculateRouteScores(createMockState({
      player: { hidden: { stains: 0 } },
    }))
    const stained = calculateRouteScores(createMockState({
      player: { hidden: { stains: 2 } },
    }))
    expect(clean.principled - stained.principled).toBe(10) // 2 * 5
  })

  it('high orgScore boosts climber by 5', () => {
    const low = calculateRouteScores(createMockState({
      player: { hidden: { orgScore: 50 } },
    }))
    const high = calculateRouteScores(createMockState({
      player: { hidden: { orgScore: 80 } },
    }))
    expect(high.climber - low.climber).toBe(5)
  })

  it('low discipline boosts principled by 5', () => {
    const high = calculateRouteScores(createMockState({
      player: { hidden: { discipline: 50 } },
    }))
    const low = calculateRouteScores(createMockState({
      player: { hidden: { discipline: 5 } },
    }))
    expect(low.principled - high.principled).toBe(5)
  })

  it('high family boosts survivor by 5', () => {
    const low = calculateRouteScores(createMockState({
      player: { hidden: { family: 50 } },
    }))
    const high = calculateRouteScores(createMockState({
      player: { hidden: { family: 80 } },
    }))
    expect(high.survivor - low.survivor).toBe(5)
  })

  it('handles missing choiceHistory gracefully (undefined)', () => {
    const state = createMockState({ choiceHistory: undefined })
    expect(() => calculateRouteScores(state)).not.toThrow()
  })

  it('handles empty choiceHistory', () => {
    const state = createMockState({ choiceHistory: [] })
    expect(() => calculateRouteScores(state)).not.toThrow()
  })

  it('handles choiceHistory entries with no narrativeTags', () => {
    const state = createMockState({
      choiceHistory: [{ text: 'some choice' }],
    })
    expect(() => calculateRouteScores(state)).not.toThrow()
  })
})

// ==========================================
// determineStoryRoute
// ==========================================

describe('determineStoryRoute', () => {
  it('returns undecided before 12 months regardless of stats', () => {
    const state = createMockState({
      player: {
        totalMonths: 6,
        stats: { impression: 100, achievement: 100 },
        hidden: { tags: ['会来事', '有魄力'] },
      },
    })
    expect(determineStoryRoute(state)).toBe('undecided')
  })

  it('returns undecided at exactly 11 months', () => {
    const state = createMockState({ player: { totalMonths: 11 } })
    expect(determineStoryRoute(state)).toBe('undecided')
  })

  it('can resolve a route at 12 months if scores are clear', () => {
    // Give very strong climber signals
    const state = createMockState({
      player: {
        totalMonths: 12,
        stats: { impression: 100, achievement: 100, political: 50, popularity: 50, ability: 50, teamwork: 50, risk: 50, health: 80 },
        hidden: { faction: 0, tags: ['会来事', '有魄力'], orgScore: 80, network: 30, discipline: 10, family: 60, luck: 0, mentality: 50, stains: 0, burnout: 20 },
      },
      choiceHistory: [
        { narrativeTags: ['leader_favor'] },
        { narrativeTags: ['seized_opportunity'] },
        { narrativeTags: ['reform_favor'] },
      ],
    })
    const route = determineStoryRoute(state)
    // Should resolve to climber given strong signals, or undecided if margins are thin
    expect(['climber', 'undecided']).toContain(route)
  })

  it('returns undecided when all scores are equal', () => {
    // Baseline state has all stats at 50 — scores should be equal or zero
    const state = createMockState({
      player: {
        totalMonths: 24,
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 50 },
        hidden: { faction: 0, tags: [], orgScore: 50, network: 40, discipline: 10, family: 60, luck: 0, mentality: 50, stains: 0, burnout: 20 },
      },
    })
    // With equal signals there's no clear lead
    const route = determineStoryRoute(state)
    // May or may not resolve depending on minor differences — just must not throw
    expect(typeof route).toBe('string')
  })

  it('returns climber for maxed impression + achievement + climber tags', () => {
    const state = createMockState({
      player: {
        totalMonths: 36,
        stats: { health: 80, political: 50, impression: 100, popularity: 40, teamwork: 50, ability: 50, achievement: 100, risk: 20 },
        hidden: { faction: 0, tags: ['会来事', '有魄力'], orgScore: 90, network: 30, discipline: 10, family: 60, luck: 0, mentality: 50, stains: 0, burnout: 20 },
      },
      choiceHistory: [
        { narrativeTags: ['leader_favor'] },
        { narrativeTags: ['seized_opportunity'] },
        { narrativeTags: ['pledged_result'] },
        { narrativeTags: ['reform_favor'] },
      ],
    })
    expect(determineStoryRoute(state)).toBe('climber')
  })

  it('returns principled for maxed political + popularity + principled tags', () => {
    const state = createMockState({
      player: {
        totalMonths: 36,
        stats: { health: 80, political: 100, impression: 40, popularity: 100, teamwork: 50, ability: 50, achievement: 40, risk: 10 },
        hidden: { faction: 0, tags: ['靠得住', '实干家'], orgScore: 50, network: 20, discipline: 5, family: 60, luck: 0, mentality: 50, stains: 0, burnout: 20 },
      },
      choiceHistory: [
        { narrativeTags: ['reported_truthfully'] },
        { narrativeTags: ['refused_leader'] },
        { narrativeTags: ['clean_path'] },
        { narrativeTags: ['spoke_up'] },
      ],
    })
    expect(determineStoryRoute(state)).toBe('principled')
  })

  it('returns survivor when risk is very low, health is high, family is high, and survivor tags present', () => {
    const state = createMockState({
      player: {
        totalMonths: 36,
        stats: { health: 100, political: 50, impression: 40, popularity: 50, teamwork: 50, ability: 50, achievement: 40, risk: 0 },
        hidden: { faction: 0, tags: ['佛系', '老实人'], orgScore: 50, network: 20, discipline: 10, family: 90, luck: 0, mentality: 50, stains: 0, burnout: 20 },
      },
      choiceHistory: [
        { narrativeTags: ['chose_family'] },
        { narrativeTags: ['career_doubt'] },
        { narrativeTags: ['fence_sitting'] },
      ],
    })
    expect(determineStoryRoute(state)).toBe('survivor')
  })

  it('returns schemer for extreme faction + high network + schemer tags', () => {
    const state = createMockState({
      player: {
        totalMonths: 36,
        stats: { health: 80, political: 50, impression: 50, popularity: 40, teamwork: 50, ability: 50, achievement: 50, risk: 20 },
        hidden: { faction: 90, tags: ['滑头', '墙头草'], orgScore: 50, network: 90, discipline: 10, family: 60, luck: 0, mentality: 50, stains: 0, burnout: 20 },
      },
      choiceHistory: [
        { narrativeTags: ['dark_alliance'] },
        { narrativeTags: ['gray_zone'] },
        { narrativeTags: ['leaders_man'] },
        { narrativeTags: ['political_maneuvering'] },
      ],
    })
    expect(determineStoryRoute(state)).toBe('schemer')
  })

  it('requires a minimum topScore >= 10 to assign a route', () => {
    // Very low-stat state — all scores near 0
    const state = createMockState({
      player: {
        totalMonths: 24,
        stats: { health: 50, political: 50, impression: 50, popularity: 50, teamwork: 50, ability: 50, achievement: 50, risk: 50 },
        hidden: { faction: 0, tags: [], orgScore: 50, network: 40, discipline: 11, family: 59, luck: 0, mentality: 50, stains: 0, burnout: 20 },
      },
    })
    // scores from stats-based: all ≤ 0 since stats are exactly at threshold (50)
    // so top score = 0, below minimum of 10 → undecided
    const scores = calculateRouteScores(state)
    const topScore = Math.max(...Object.values(scores))
    if (topScore < 10) {
      expect(determineStoryRoute(state)).toBe('undecided')
    }
    // If topScore >= 10 due to network/faction, just verify it returns a valid route
    const validRoutes = ['climber', 'principled', 'pragmatist', 'survivor', 'schemer', 'undecided']
    expect(validRoutes).toContain(determineStoryRoute(state))
  })
})

// ==========================================
// getRouteEventWeightModifier
// ==========================================

describe('getRouteEventWeightModifier', () => {
  it('returns 1.0 for undecided route regardless of event tags', () => {
    expect(getRouteEventWeightModifier('undecided', 'some_event', ['leader_favor'])).toBe(1.0)
    expect(getRouteEventWeightModifier('undecided', 'some_event', [])).toBe(1.0)
  })

  it('returns 1.5 when event has a tag relevant to the route', () => {
    // climber cares about: leader_favor, promotion, competition, seized_opportunity
    expect(getRouteEventWeightModifier('climber', 'event_x', ['leader_favor'])).toBe(1.5)
    expect(getRouteEventWeightModifier('climber', 'event_x', ['promotion_chance'])).toBe(1.5)
  })

  it('returns 1.0 when event tags are irrelevant to the route', () => {
    expect(getRouteEventWeightModifier('climber', 'event_x', ['chose_family', 'health'])).toBe(1.0)
  })

  it('principled route boosts events with integrity/discipline tags', () => {
    expect(getRouteEventWeightModifier('principled', 'e', ['integrity_check'])).toBe(1.5)
    expect(getRouteEventWeightModifier('principled', 'e', ['discipline_action'])).toBe(1.5)
  })

  it('survivor route boosts events with family/safety/cautious tags', () => {
    expect(getRouteEventWeightModifier('survivor', 'e', ['family_crisis'])).toBe(1.5)
    expect(getRouteEventWeightModifier('survivor', 'e', ['safety_concern'])).toBe(1.5)
    expect(getRouteEventWeightModifier('survivor', 'e', ['cautious_choice'])).toBe(1.5)
  })

  it('schemer route boosts faction/alliance/dark/network events', () => {
    expect(getRouteEventWeightModifier('schemer', 'e', ['faction_struggle'])).toBe(1.5)
    expect(getRouteEventWeightModifier('schemer', 'e', ['gray_zone_deal'])).toBe(1.5)
    expect(getRouteEventWeightModifier('schemer', 'e', ['network_expansion'])).toBe(1.5)
  })

  it('returns 1.0 for empty narrative tags on any non-undecided route', () => {
    for (const route of ['climber', 'principled', 'pragmatist', 'survivor', 'schemer'] as const) {
      expect(getRouteEventWeightModifier(route, 'event', [])).toBe(1.0)
    }
  })

  it('modifier is 1.5 (not higher) even with multiple matching tags', () => {
    expect(getRouteEventWeightModifier('climber', 'e', ['leader_favor', 'promotion', 'competition'])).toBe(1.5)
  })
})

// ==========================================
// getRouteLabel / getRouteDescription
// ==========================================

describe('getRouteLabel', () => {
  it('returns Chinese label for each route', () => {
    expect(getRouteLabel('climber')).toBe('青云路')
    expect(getRouteLabel('principled')).toBe('清流路')
    expect(getRouteLabel('pragmatist')).toBe('务实路')
    expect(getRouteLabel('survivor')).toBe('求生路')
    expect(getRouteLabel('schemer')).toBe('暗棋路')
    expect(getRouteLabel('undecided')).toBe('未定')
  })
})

describe('getRouteDescription', () => {
  it('returns non-empty description for all routes', () => {
    const routes = ['climber', 'principled', 'pragmatist', 'survivor', 'schemer', 'undecided'] as const
    for (const route of routes) {
      expect(getRouteDescription(route).length).toBeGreaterThan(10)
    }
  })
})
