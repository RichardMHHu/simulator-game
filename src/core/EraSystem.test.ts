import { describe, it, expect } from 'vitest'
import {
  checkEraTransition,
  updatePolicyHotword,
  checkPolicyAlignment,
  getPolicyAlignmentBonus,
  getEraEventModifiers,
  checkFateTurningPoint,
  getEraDisplayInfo,
} from './EraSystem'
import { ERAS, getEraByMonth } from '../data/eras'

// ==========================================
// Shared mock state factory
// ==========================================

function createMockState(overrides: Record<string, any> = {}): any {
  return {
    player: {
      rankId: 'clerk_1',
      totalMonths: 1,
      stats: {
        health: 80, political: 50, impression: 50, popularity: 50,
        teamwork: 50, ability: 50, achievement: 50, risk: 20,
      },
      hidden: {
        faction: 0, burnout: 20, network: 30, orgScore: 50,
        discipline: 10, family: 60, luck: 0, mentality: 50, stains: 0, tags: [],
      },
      ...overrides.player,
    },
    era: overrides.era ?? 'development',
    policyHotword: overrides.policyHotword ?? '招商引资',
    time: { year: 2024, month: 1, stamina: 10, ...overrides.time },
    completedEventMap: overrides.completedEventMap ?? {},
    ...overrides,
  }
}

// ==========================================
// getEraByMonth (data layer)
// ==========================================

describe('getEraByMonth', () => {
  it('returns development for month 1 (era start boundary)', () => {
    expect(getEraByMonth(1)).toBe('development')
  })

  it('returns development for month 60 (era end boundary)', () => {
    expect(getEraByMonth(60)).toBe('development')
  })

  it('returns transition for month 61 (boundary with previous era)', () => {
    expect(getEraByMonth(61)).toBe('transition')
  })

  it('returns transition for month 120 (end boundary)', () => {
    expect(getEraByMonth(120)).toBe('transition')
  })

  it('returns anti_corruption for month 121', () => {
    expect(getEraByMonth(121)).toBe('anti_corruption')
  })

  it('returns anti_corruption for month 180', () => {
    expect(getEraByMonth(180)).toBe('anti_corruption')
  })

  it('returns new_normal for month 181', () => {
    expect(getEraByMonth(181)).toBe('new_normal')
  })

  it('returns new_normal for month 240', () => {
    expect(getEraByMonth(240)).toBe('new_normal')
  })

  it('returns digital for month 241', () => {
    expect(getEraByMonth(241)).toBe('digital')
  })

  it('returns digital for month 300 (last month of game)', () => {
    expect(getEraByMonth(300)).toBe('digital')
  })

  it('returns digital as fallback for month > 300', () => {
    expect(getEraByMonth(999)).toBe('digital')
  })

  it('covers all 5 eras with no gaps', () => {
    const eras = new Set<string>()
    for (let m = 1; m <= 300; m++) {
      eras.add(getEraByMonth(m))
    }
    expect(eras).toEqual(new Set(['development', 'transition', 'anti_corruption', 'new_normal', 'digital']))
  })
})

// ==========================================
// checkEraTransition
// ==========================================

describe('checkEraTransition', () => {
  it('returns changed=false when era in state matches current month era', () => {
    const state = createMockState({ era: 'development', player: { totalMonths: 30 } })
    const result = checkEraTransition(state)
    expect(result.changed).toBe(false)
    expect(result.newEra).toBe('development')
    expect(result.oldEra).toBeNull()
    expect(result.description).toBe('')
  })

  it('detects development -> transition at month 61', () => {
    const state = createMockState({ era: 'development', player: { totalMonths: 61 } })
    const result = checkEraTransition(state)
    expect(result.changed).toBe(true)
    expect(result.oldEra).toBe('development')
    expect(result.newEra).toBe('transition')
    expect(result.description.length).toBeGreaterThan(0)
  })

  it('detects transition -> anti_corruption at month 121', () => {
    const state = createMockState({ era: 'transition', player: { totalMonths: 121 } })
    const result = checkEraTransition(state)
    expect(result.changed).toBe(true)
    expect(result.oldEra).toBe('transition')
    expect(result.newEra).toBe('anti_corruption')
    expect(result.description).toContain('巡视组')
  })

  it('detects anti_corruption -> new_normal at month 181', () => {
    const state = createMockState({ era: 'anti_corruption', player: { totalMonths: 181 } })
    const result = checkEraTransition(state)
    expect(result.changed).toBe(true)
    expect(result.oldEra).toBe('anti_corruption')
    expect(result.newEra).toBe('new_normal')
  })

  it('detects new_normal -> digital at month 241', () => {
    const state = createMockState({ era: 'new_normal', player: { totalMonths: 241 } })
    const result = checkEraTransition(state)
    expect(result.changed).toBe(true)
    expect(result.oldEra).toBe('new_normal')
    expect(result.newEra).toBe('digital')
  })

  it('returns non-empty description for all 4 transitions', () => {
    const transitions: Array<[any, any, number]> = [
      ['development', 'transition', 61],
      ['transition', 'anti_corruption', 121],
      ['anti_corruption', 'new_normal', 181],
      ['new_normal', 'digital', 241],
    ]
    for (const [oldEra, , month] of transitions) {
      const state = createMockState({ era: oldEra, player: { totalMonths: month } })
      const result = checkEraTransition(state)
      expect(result.description.length).toBeGreaterThan(10)
    }
  })
})

// ==========================================
// updatePolicyHotword
// ==========================================

describe('updatePolicyHotword', () => {
  it('does NOT update hotword on non-12-multiple months', () => {
    for (const month of [1, 6, 11, 13, 25]) {
      const state = createMockState({ player: { totalMonths: month }, policyHotword: 'ORIGINAL' })
      const result = updatePolicyHotword(state)
      expect(result.changed).toBe(false)
      expect(result.newHotword).toBe('ORIGINAL')
      expect(state.policyHotword).toBe('ORIGINAL')
    }
  })

  it('updates hotword at every 12-month boundary', () => {
    for (const month of [12, 24, 36, 60, 120]) {
      const era = getEraByMonth(month)
      const state = createMockState({ era, player: { totalMonths: month }, policyHotword: 'OLD' })
      const result = updatePolicyHotword(state)
      expect(result.changed).toBe(true)
      // New hotword must be from the era's hotword pool
      expect(ERAS[era as keyof typeof ERAS].policyHotwords).toContain(result.newHotword)
      // State must be mutated
      expect(state.policyHotword).toBe(result.newHotword)
    }
  })
})

// ==========================================
// checkPolicyAlignment
// ==========================================

describe('checkPolicyAlignment', () => {
  it('returns true when keyword matches hotword substring', () => {
    const state = createMockState({ policyHotword: '招商引资' })
    expect(checkPolicyAlignment(['招商', 'GDP'], state)).toBe(true)
  })

  it('returns true when hotword contains the keyword', () => {
    const state = createMockState({ policyHotword: '高质量发展' })
    expect(checkPolicyAlignment(['发展'], state)).toBe(true)
  })

  it('returns false when no keywords match the hotword', () => {
    const state = createMockState({ policyHotword: '数字政府' })
    expect(checkPolicyAlignment(['招商引资', 'GDP'], state)).toBe(false)
  })

  it('is case-insensitive', () => {
    const state = createMockState({ policyHotword: 'GDP增长' })
    expect(checkPolicyAlignment(['gdp'], state)).toBe(true)
  })

  it('returns false for empty keyword array', () => {
    const state = createMockState({ policyHotword: '招商引资' })
    expect(checkPolicyAlignment([], state)).toBe(false)
  })
})

// ==========================================
// getPolicyAlignmentBonus
// ==========================================

describe('getPolicyAlignmentBonus', () => {
  it('returns fixed bonus values', () => {
    const bonus = getPolicyAlignmentBonus()
    expect(bonus.achievementMultiplier).toBe(1.4)
    expect(bonus.orgScoreBonus).toBe(5)
  })
})

// ==========================================
// getEraEventModifiers
// ==========================================

describe('getEraEventModifiers', () => {
  it('returns correct modifiers for development era', () => {
    const state = createMockState({ era: 'development' })
    const mods = getEraEventModifiers(state)
    expect(mods.riskSensitivity).toBe(0.5)
    expect(mods.achievementBonus).toBe(1.5)
    expect(mods.disciplineGrowth).toBe(0.5)
    expect(mods.hiddenExposureRate).toBe(0.5)
  })

  it('returns highest riskSensitivity for anti_corruption era', () => {
    const state = createMockState({ era: 'anti_corruption' })
    const mods = getEraEventModifiers(state)
    expect(mods.riskSensitivity).toBe(2.0)
    expect(mods.disciplineGrowth).toBe(2.0)
  })

  it('returns modifiers for all 5 eras without throwing', () => {
    const eras: string[] = ['development', 'transition', 'anti_corruption', 'new_normal', 'digital']
    for (const era of eras) {
      const state = createMockState({ era })
      const mods = getEraEventModifiers(state)
      expect(typeof mods.riskSensitivity).toBe('number')
      expect(typeof mods.achievementBonus).toBe('number')
      expect(typeof mods.disciplineGrowth).toBe('number')
      expect(typeof mods.hiddenExposureRate).toBe('number')
    }
  })

  it('anti_corruption era has higher riskSensitivity than development era', () => {
    const dev = getEraEventModifiers(createMockState({ era: 'development' }))
    const anti = getEraEventModifiers(createMockState({ era: 'anti_corruption' }))
    expect(anti.riskSensitivity).toBeGreaterThan(dev.riskSensitivity)
  })
})

// ==========================================
// checkFateTurningPoint
// ==========================================

describe('checkFateTurningPoint', () => {
  it('returns null for non-turning-point months', () => {
    for (const month of [1, 12, 30, 100, 150]) {
      const state = createMockState({ player: { totalMonths: month } })
      expect(checkFateTurningPoint(state)).toBeNull()
    }
  })

  it('detects first_alignment turning point at month 24', () => {
    const state = createMockState({ player: { totalMonths: 24 } })
    const result = checkFateTurningPoint(state)
    expect(result).not.toBeNull()
    expect(result!.isTurningPoint).toBe(true)
    expect(result!.type).toBe('first_alignment')
    expect(result!.description.length).toBeGreaterThan(0)
  })

  it('detects first_promotion at month 60', () => {
    const state = createMockState({ player: { totalMonths: 60 } })
    const result = checkFateTurningPoint(state)
    expect(result).not.toBeNull()
    expect(result!.type).toBe('first_promotion')
  })

  it('detects great_reshuffle at month 120', () => {
    const state = createMockState({ player: { totalMonths: 120 } })
    const result = checkFateTurningPoint(state)
    expect(result).not.toBeNull()
    expect(result!.type).toBe('great_reshuffle')
  })

  it('detects reckoning at month 180', () => {
    const state = createMockState({ player: { totalMonths: 180 } })
    const result = checkFateTurningPoint(state)
    expect(result).not.toBeNull()
    expect(result!.type).toBe('reckoning')
  })

  it('detects last_window at month 240', () => {
    const state = createMockState({ player: { totalMonths: 240 } })
    const result = checkFateTurningPoint(state)
    expect(result).not.toBeNull()
    expect(result!.type).toBe('last_window')
  })

  it('covers exactly 5 turning points total', () => {
    let count = 0
    // Use a persistent state so completedEventMap tracks dedup across months
    const state = createMockState({ player: { totalMonths: 1 } })
    for (let m = 1; m <= 300; m++) {
      state.player.totalMonths = m
      if (checkFateTurningPoint(state) !== null) count++
    }
    expect(count).toBe(5)
  })
})

// ==========================================
// getEraDisplayInfo
// ==========================================

describe('getEraDisplayInfo', () => {
  it('returns correct label for each era', () => {
    expect(getEraDisplayInfo('development').label).toBe('发展优先期')
    expect(getEraDisplayInfo('transition').label).toBe('转型阵痛期')
    expect(getEraDisplayInfo('anti_corruption').label).toBe('反腐高压期')
    expect(getEraDisplayInfo('new_normal').label).toBe('新常态期')
    expect(getEraDisplayInfo('digital').label).toBe('数字治理期')
  })

  it('returns non-empty icon and color for all eras', () => {
    const eras: string[] = ['development', 'transition', 'anti_corruption', 'new_normal', 'digital']
    for (const era of eras) {
      const info = getEraDisplayInfo(era as any)
      expect(info.icon.length).toBeGreaterThan(0)
      expect(info.color).toMatch(/^#[0-9A-Fa-f]{6}$/)
    }
  })

  it('returns description matching the era definition', () => {
    const info = getEraDisplayInfo('anti_corruption')
    expect(info.description).toBe(ERAS.anti_corruption.description)
  })
})

// ==========================================
// ERAS data integrity checks
// ==========================================

describe('ERAS data integrity', () => {
  it('all 5 eras are defined', () => {
    const keys = Object.keys(ERAS)
    expect(keys).toContain('development')
    expect(keys).toContain('transition')
    expect(keys).toContain('anti_corruption')
    expect(keys).toContain('new_normal')
    expect(keys).toContain('digital')
  })

  it('era month ranges are contiguous and cover 1-300', () => {
    const sorted = Object.values(ERAS).sort((a, b) => a.monthRange[0] - b.monthRange[0])
    expect(sorted[0].monthRange[0]).toBe(1)
    expect(sorted[sorted.length - 1].monthRange[1]).toBe(300)
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].monthRange[0]).toBe(sorted[i - 1].monthRange[1] + 1)
    }
  })

  it('each era has at least 3 policy hotwords', () => {
    for (const era of Object.values(ERAS)) {
      expect(era.policyHotwords.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('each era has exactly 3 special events', () => {
    for (const era of Object.values(ERAS)) {
      expect(era.specialEvents.length).toBe(3)
    }
  })
})
