import { describe, it, expect, vi, afterEach } from 'vitest'
import { generateLocalRumors, verifyRumor } from './RumorSystem'
import { createMockState, makeNPC } from '../test-utils/createMockState'

afterEach(() => {
  vi.restoreAllMocks()
})

// ─── generateLocalRumors ──────────────────────────────────────────────────────

describe('generateLocalRumors', () => {
  describe('count and structure', () => {
    it('generates 2 rumors when Math.random() <= 0.5', () => {
      // count = 2 + (Math.random() > 0.5 ? 1 : 0) — first call decides count,
      // subsequent calls are used by shuffle sort and truthChecks.
      // We pin the first call to 0.5 (not > 0.5) → count = 2.
      // Then keep returning 0.5 so shuffle is deterministic and truthChecks are stable.
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const state = createMockState({ player: { totalMonths: 12 } })
      const rumors = generateLocalRumors(state)
      expect(rumors).toHaveLength(2)
    })

    it('generates 3 rumors when Math.random() > 0.5', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.9)
      const state = createMockState({ player: { totalMonths: 12 } })
      const rumors = generateLocalRumors(state)
      expect(rumors).toHaveLength(3)
    })

    it('each rumor has valid id format rumor_<totalMonths>_<index>', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const state = createMockState({ player: { totalMonths: 24 } })
      const rumors = generateLocalRumors(state)
      rumors.forEach((r, i) => {
        expect(r.id).toBe(`rumor_24_${i}`)
      })
    })

    it('each rumor has a non-empty text string', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const state = createMockState()
      const rumors = generateLocalRumors(state)
      for (const r of rumors) {
        expect(typeof r.text).toBe('string')
        expect(r.text.length).toBeGreaterThan(0)
      }
    })

    it('each rumor has a valid truthLevel (true / false / half)', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const state = createMockState()
      const rumors = generateLocalRumors(state)
      for (const r of rumors) {
        expect(['true', 'false', 'half']).toContain(r.truthLevel)
      }
    })

    it('rumors start as unverified', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const state = createMockState()
      const rumors = generateLocalRumors(state)
      for (const r of rumors) {
        expect(r.verified).toBe(false)
      }
    })

    it('rumors carry the correct month from state.player.totalMonths', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const state = createMockState({ player: { totalMonths: 37 } })
      const rumors = generateLocalRumors(state)
      for (const r of rumors) {
        expect(r.month).toBe(37)
      }
    })
  })

  describe('truth checks — leader tenure', () => {
    it('leader leaving rumor is true when tenure > 70% of maxTenure', () => {
      vi.restoreAllMocks()
      const state = createMockState({
        leader: { tenure: 26, maxTenure: 36 }, // 26/36 ≈ 0.72 > 0.7
        player: { totalMonths: 12 },
      })
      let leaderRumor: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 30 && !leaderRumor; i++) {
        const rumors = generateLocalRumors(state)
        leaderRumor = rumors.find(r => r.relatedSystem === 'leader' && r.text.includes('调走'))
      }
      expect(leaderRumor).toBeDefined()
      expect(leaderRumor!.truthLevel).toBe('true')
    })

    it('leader leaving rumor is false when tenure <= 70% of maxTenure', () => {
      vi.restoreAllMocks()
      const state = createMockState({
        leader: { tenure: 12, maxTenure: 36 }, // 12/36 ≈ 0.33 ≤ 0.7
        player: { totalMonths: 12 },
      })
      let leaderRumor: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 30 && !leaderRumor; i++) {
        const rumors = generateLocalRumors(state)
        leaderRumor = rumors.find(r => r.relatedSystem === 'leader' && r.text.includes('调走'))
      }
      expect(leaderRumor).toBeDefined()
      expect(leaderRumor!.truthLevel).toBe('false')
    })
  })

  // For templates beyond index 1 we use a mockImplementation sequence:
  // - Call 1 (count check): return 0.9 → count = 3
  // - Calls 2-N (sort comparisons): return a value that rotates the target
  //   template to position 0 by always returning 1 (comparator = +0.5,
  //   "a > b"), which reverses the array. With 15 elements reversed,
  //   original index 14 → position 0, ..., original index 0 → position 14.
  //   We use a two-pass approach: first reverse to bring high-index templates
  //   forward, then pick the first 3.
  //
  // Reverse order of 15-element array:
  //   [14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
  //   Positions 0-2: original indices 14, 13, 12
  //
  // We need templates 4, 5, 10. None are in top-3 of the reversed array.
  //
  // Better approach: use mockReturnValueOnce to feed a custom interleaved
  // sequence. Since we cannot deterministically control V8's internal sort
  // comparison sequence, the most robust strategy is to use a spy that,
  // after the count call, returns alternating 0/1 values that produce a
  // known permutation. However, this is fragile across JS engine versions.
  //
  // Safest solution: generate rumors in a loop until the desired template
  // appears, then assert on it. Cap iterations to avoid infinite loops.
  // We restore/re-spy inside the loop so each call gets a fresh random stream.

  describe('truth checks — era / inspection', () => {
    it('inspection rumor is true in anti_corruption era', () => {
      // Run up to 20 generations with real Math.random to find the '纪委' rumor,
      // then assert its truthLevel given state with era=anti_corruption.
      // We restore any prior spy so this uses genuine randomness.
      vi.restoreAllMocks()
      const state = createMockState({
        era: 'anti_corruption',
        time: { month: 5 },
        player: { totalMonths: 12 },
      })
      let inspection: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 30 && !inspection; i++) {
        const rumors = generateLocalRumors(state)
        inspection = rumors.find(r => r.text.includes('纪委'))
      }
      expect(inspection).toBeDefined()
      expect(inspection!.truthLevel).toBe('true')
    })

    it('inspection rumor is true when month === 9', () => {
      vi.restoreAllMocks()
      const state = createMockState({
        era: 'development',
        time: { month: 9 },
        player: { totalMonths: 12 },
      })
      let inspection: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 30 && !inspection; i++) {
        const rumors = generateLocalRumors(state)
        inspection = rumors.find(r => r.text.includes('纪委'))
      }
      expect(inspection).toBeDefined()
      expect(inspection!.truthLevel).toBe('true')
    })

    it('inspection rumor is false in development era on a non-September month', () => {
      vi.restoreAllMocks()
      const state = createMockState({
        era: 'development',
        time: { month: 5 },
        player: { totalMonths: 12 },
      })
      let inspection: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 30 && !inspection; i++) {
        const rumors = generateLocalRumors(state)
        inspection = rumors.find(r => r.text.includes('纪委'))
      }
      expect(inspection).toBeDefined()
      expect(inspection!.truthLevel).toBe('false')
    })
  })

  describe('truth checks — hostile NPC backstab', () => {
    it('backstab rumor is true when a hostile NPC (relationship < -20) exists', () => {
      vi.restoreAllMocks()
      const state = createMockState({
        player: { totalMonths: 12 },
        npcs: [makeNPC({ name: '钱进', relationship: -30, isActive: true })],
      })
      let backstab: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 100 && !backstab; i++) {
        const rumors = generateLocalRumors(state)
        backstab = rumors.find(r => r.text.includes('背后说你坏话') || r.text.includes('在背后议论你'))
      }
      expect(backstab).toBeDefined()
      expect(backstab!.truthLevel).toBe('true')
    })

    it('backstab rumor is false when no hostile NPC exists', () => {
      vi.restoreAllMocks()
      const state = createMockState({
        player: { totalMonths: 12 },
        npcs: [makeNPC({ name: '张明远', relationship: 30, isActive: true })],
      })
      let backstab: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 100 && !backstab; i++) {
        const rumors = generateLocalRumors(state)
        backstab = rumors.find(r => r.text.includes('背后说你坏话') || r.text.includes('在背后议论你'))
      }
      expect(backstab).toBeDefined()
      expect(backstab!.truthLevel).toBe('false')
    })
  })

  describe('truth checks — orgScore', () => {
    it('promotion opportunity rumor is true when orgScore > 65', () => {
      vi.restoreAllMocks()
      const state = createMockState({
        player: { totalMonths: 12, hidden: { orgScore: 70 } },
      })
      let orgRumor: ReturnType<typeof generateLocalRumors>[number] | undefined
      for (let i = 0; i < 30 && !orgRumor; i++) {
        const rumors = generateLocalRumors(state)
        orgRumor = rumors.find(r => r.relatedSystem === 'promotion' && r.text.includes('组织部'))
      }
      expect(orgRumor).toBeDefined()
      expect(orgRumor!.truthLevel).toBe('true')
    })
  })
})

// ─── verifyRumor ──────────────────────────────────────────────────────────────

describe('verifyRumor', () => {
  function makeState(rumorOverrides: Partial<import('../types/game').Rumor> = {}) {
    const rumor: import('../types/game').Rumor = {
      id: 'rumor_12_0',
      text: '听说领导要调走了。',
      truthLevel: 'true',
      verified: false,
      month: 12,
      relatedSystem: 'leader',
      ...rumorOverrides,
    }
    const state = createMockState()
    state.rumors = [rumor]
    return { state, rumor }
  }

  it('returns not-found result for an unknown rumor ID', () => {
    const state = createMockState()
    state.rumors = []
    const result = verifyRumor('rumor_99_0', state)
    expect(result.verified).toBe(false)
    expect(result.result).toBe('找不到这条消息。')
  })

  it('verifies a true rumor with correct result text', () => {
    const { state } = makeState({ truthLevel: 'true' })
    const result = verifyRumor('rumor_12_0', state)
    expect(result.verified).toBe(true)
    expect(result.result).toContain('属实')
  })

  it('verifies a false rumor with correct result text', () => {
    const { state } = makeState({ truthLevel: 'false' })
    const result = verifyRumor('rumor_12_0', state)
    expect(result.verified).toBe(true)
    expect(result.result).toContain('谣言')
  })

  it('verifies a half-true rumor with correct result text', () => {
    const { state } = makeState({ truthLevel: 'half' })
    const result = verifyRumor('rumor_12_0', state)
    expect(result.verified).toBe(true)
    expect(result.result).toContain('半真半假')
  })

  it('marks the rumor as verified in state', () => {
    const { state, rumor } = makeState({ truthLevel: 'true' })
    expect(rumor.verified).toBe(false)
    verifyRumor('rumor_12_0', state)
    expect(rumor.verified).toBe(true)
  })

  it('marks the correct rumor when multiple rumors are present', () => {
    const state = createMockState()
    state.rumors = [
      { id: 'rumor_12_0', text: '消息A', truthLevel: 'true', verified: false, month: 12 },
      { id: 'rumor_12_1', text: '消息B', truthLevel: 'false', verified: false, month: 12 },
    ]
    verifyRumor('rumor_12_1', state)
    expect(state.rumors[0].verified).toBe(false)  // unrelated rumor untouched
    expect(state.rumors[1].verified).toBe(true)
  })

  it('verifying an already-verified rumor keeps verified = true', () => {
    const { state } = makeState({ verified: true, truthLevel: 'true' })
    const result = verifyRumor('rumor_12_0', state)
    expect(result.verified).toBe(true)
    expect(state.rumors[0].verified).toBe(true)
  })
})
