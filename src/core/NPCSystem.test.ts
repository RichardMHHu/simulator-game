import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  getNPCTemplate,
  changeNPCRelation,
  evolveNPCs,
  calculateNPCCompetitionScore,
  getCompetitors,
  handleZhangMingYuanRivalry,
  checkHouseOfCardsEasterEgg,
  getRelationshipLabel,
  getNPCReaction,
} from './NPCSystem'
import type { NPCState } from '../types/game'

// ─── Mock state factory ───────────────────────────────────────────────────────

function makeNPC(overrides: Partial<NPCState> = {}): NPCState {
  return {
    templateId: 'zhang_mingyuan',
    name: '张明远',
    relationship: 30,
    currentRankLevel: 1,
    isActive: true,
    specialFlags: [],
    ...overrides,
  }
}

function createMockState(overrides: Record<string, any> = {}): any {
  return {
    player: {
      rankId: 'clerk_1',
      totalMonths: 12,
      ...overrides.player,
    },
    era: overrides.era ?? 'development',
    npcs: overrides.npcs ?? [makeNPC()],
    ...overrides,
  }
}

// ─── getNPCTemplate ────────────────────────────────────────────────────────────

describe('getNPCTemplate', () => {
  it('returns the template for a known NPC id', () => {
    const template = getNPCTemplate('zhang_mingyuan')
    expect(template).toBeDefined()
    expect(template!.name).toBe('张明远')
    expect(template!.personality).toBe('ambitious')
  })

  it('returns the template for li_wanqing', () => {
    const template = getNPCTemplate('li_wanqing')
    expect(template).toBeDefined()
    expect(template!.personality).toBe('social_butterfly')
  })

  it('returns undefined for an unknown NPC id', () => {
    expect(getNPCTemplate('nonexistent_npc')).toBeUndefined()
  })

  it('returns undefined for an empty string', () => {
    expect(getNPCTemplate('')).toBeUndefined()
  })

  it('all 8 NPC templates are retrievable', () => {
    const ids = [
      'zhang_mingyuan',
      'li_wanqing',
      'wang_jianguo',
      'zhao_pengfei',
      'sun_xiaomei',
      'qian_jin',
      'zhou_huimin',
      'chen_dazhi',
    ]
    for (const id of ids) {
      expect(getNPCTemplate(id)).toBeDefined()
    }
  })
})

// ─── changeNPCRelation ────────────────────────────────────────────────────────

describe('changeNPCRelation', () => {
  it('increases relationship by delta', () => {
    const state = createMockState({ npcs: [makeNPC({ templateId: 'zhang_mingyuan', relationship: 30 })] })
    const result = changeNPCRelation(state, 'zhang_mingyuan', 20)
    expect(result.oldRelation).toBe(30)
    expect(result.newRelation).toBe(50)
    expect(state.npcs[0].relationship).toBe(50)
  })

  it('decreases relationship by negative delta', () => {
    const state = createMockState({ npcs: [makeNPC({ templateId: 'zhang_mingyuan', relationship: 30 })] })
    const result = changeNPCRelation(state, 'zhang_mingyuan', -20)
    expect(result.newRelation).toBe(10)
  })

  it('clamps relationship to max 100', () => {
    const state = createMockState({ npcs: [makeNPC({ templateId: 'zhang_mingyuan', relationship: 90 })] })
    const result = changeNPCRelation(state, 'zhang_mingyuan', 50)
    expect(result.newRelation).toBe(100)
  })

  it('clamps relationship to min -100', () => {
    const state = createMockState({ npcs: [makeNPC({ templateId: 'zhang_mingyuan', relationship: -80 })] })
    const result = changeNPCRelation(state, 'zhang_mingyuan', -50)
    expect(result.newRelation).toBe(-100)
  })

  it('returns null npc when NPC id does not exist', () => {
    const state = createMockState({ npcs: [] })
    const result = changeNPCRelation(state, 'nonexistent', 10)
    expect(result.npc).toBeNull()
    expect(result.oldRelation).toBe(0)
    expect(result.newRelation).toBe(0)
  })

  it('returns null npc when NPC is inactive', () => {
    const state = createMockState({
      npcs: [makeNPC({ templateId: 'zhang_mingyuan', isActive: false })],
    })
    const result = changeNPCRelation(state, 'zhang_mingyuan', 10)
    expect(result.npc).toBeNull()
  })

  it('returns the updated npc reference on success', () => {
    const npc = makeNPC({ templateId: 'zhang_mingyuan', relationship: 0 })
    const state = createMockState({ npcs: [npc] })
    const result = changeNPCRelation(state, 'zhang_mingyuan', 5)
    expect(result.npc).toBe(npc)
  })
})

// ─── evolveNPCs ───────────────────────────────────────────────────────────────

describe('evolveNPCs', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockRestore()
  })

  it('skips inactive NPCs', () => {
    const state = createMockState({
      npcs: [makeNPC({ isActive: false })],
      player: { totalMonths: 12 },
    })
    const events = evolveNPCs(state)
    expect(events).toHaveLength(0)
  })

  it('skips NPCs whose template is not found', () => {
    const state = createMockState({
      npcs: [makeNPC({ templateId: 'ghost_npc' })],
      player: { totalMonths: 12 },
    })
    const events = evolveNPCs(state)
    expect(events).toHaveLength(0)
  })

  it('decays relationship above 10 on multiples of 3 months', () => {
    const npc = makeNPC({ templateId: 'zhang_mingyuan', relationship: 50 })
    // totalMonths = 3 → triggers decay; random always returns 0 (never triggers personality events)
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 3 } })
    evolveNPCs(state)
    expect(npc.relationship).toBe(49)
  })

  it('does NOT decay relationship of exactly 10', () => {
    const npc = makeNPC({ templateId: 'zhang_mingyuan', relationship: 10 })
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 3 } })
    evolveNPCs(state)
    // relationship > 10 condition is false at 10, so no decay
    expect(npc.relationship).toBe(10)
  })

  it('does NOT decay relationship when totalMonths is not a multiple of 3', () => {
    const npc = makeNPC({ templateId: 'zhang_mingyuan', relationship: 50 })
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 4 } })
    evolveNPCs(state)
    expect(npc.relationship).toBe(50)
  })

  it('promotes NPC on multiples of 12 months when random is low enough', () => {
    // zhang_mingyuan has promotionSpeed 1.5 → 0.1 * 1.5 = 0.15 threshold
    const npc = makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 1 })
    vi.spyOn(Math, 'random').mockReturnValue(0.1) // < 0.15
    const state = createMockState({ npcs: [npc], player: { totalMonths: 12 } })
    const events = evolveNPCs(state)
    expect(npc.currentRankLevel).toBe(2)
    expect(events.some(e => e.event.includes('晋升'))).toBe(true)
  })

  it('does NOT promote NPC when already at max level 7', () => {
    const npc = makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 7 })
    vi.spyOn(Math, 'random').mockReturnValue(0.0)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 12 } })
    evolveNPCs(state)
    expect(npc.currentRankLevel).toBe(7)
  })

  it('schemer with negative relationship and high random emits backstab event', () => {
    const npc = makeNPC({ templateId: 'qian_jin', relationship: -10 })
    vi.spyOn(Math, 'random').mockReturnValue(0.04) // < 0.05
    const state = createMockState({ npcs: [npc], player: { totalMonths: 4 } })
    const events = evolveNPCs(state)
    expect(events.some(e => e.npcId === 'qian_jin')).toBe(true)
  })

  it('schemer with positive relationship does NOT emit backstab event', () => {
    const npc = makeNPC({ templateId: 'qian_jin', relationship: 10 })
    vi.spyOn(Math, 'random').mockReturnValue(0.04)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 4 } })
    const events = evolveNPCs(state)
    expect(events.some(e => e.npcId === 'qian_jin')).toBe(false)
  })

  it('social_butterfly with high relationship and low random emits intel event', () => {
    const npc = makeNPC({ templateId: 'li_wanqing', relationship: 50 })
    vi.spyOn(Math, 'random').mockReturnValue(0.06) // < 0.07
    const state = createMockState({ npcs: [npc], player: { totalMonths: 4 } })
    const events = evolveNPCs(state)
    expect(events.some(e => e.npcId === 'li_wanqing')).toBe(true)
  })

  it('social_butterfly with low relationship does NOT emit intel event', () => {
    const npc = makeNPC({ templateId: 'li_wanqing', relationship: 20 })
    vi.spyOn(Math, 'random').mockReturnValue(0.06)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 4 } })
    const events = evolveNPCs(state)
    expect(events.some(e => e.npcId === 'li_wanqing')).toBe(false)
  })

  it('veteran retires after 180+ months with low random', () => {
    const npc = makeNPC({ templateId: 'wang_jianguo', isActive: true })
    vi.spyOn(Math, 'random').mockReturnValue(0.01) // < 0.017
    const state = createMockState({ npcs: [npc], player: { totalMonths: 181 } })
    const events = evolveNPCs(state)
    expect(npc.isActive).toBe(false)
    expect(events.some(e => e.npcId === 'wang_jianguo' && e.event.includes('退休'))).toBe(true)
  })

  it('veteran does NOT retire before 180 months', () => {
    const npc = makeNPC({ templateId: 'wang_jianguo', isActive: true })
    vi.spyOn(Math, 'random').mockReturnValue(0.0)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 100 } })
    evolveNPCs(state)
    expect(npc.isActive).toBe(true)
  })

  it('connected NPC gets removed in anti_corruption era with low random', () => {
    const npc = makeNPC({ templateId: 'zhao_pengfei', isActive: true })
    vi.spyOn(Math, 'random').mockReturnValue(0.005) // < 0.01
    const state = createMockState({ npcs: [npc], player: { totalMonths: 4 }, era: 'anti_corruption' })
    const events = evolveNPCs(state)
    expect(npc.isActive).toBe(false)
    expect(events.some(e => e.npcId === 'zhao_pengfei')).toBe(true)
  })

  it('connected NPC is safe in non-anti_corruption era', () => {
    const npc = makeNPC({ templateId: 'zhao_pengfei', isActive: true })
    vi.spyOn(Math, 'random').mockReturnValue(0.005)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 4 }, era: 'development' })
    evolveNPCs(state)
    expect(npc.isActive).toBe(true)
  })

  it('principled NPC gains 纪检 flag after 90+ months at rank >= 3', () => {
    const npc = makeNPC({ templateId: 'zhou_huimin', currentRankLevel: 3, specialFlags: [] })
    vi.spyOn(Math, 'random').mockReturnValue(0.01) // < 0.017
    const state = createMockState({ npcs: [npc], player: { totalMonths: 100 } })
    const events = evolveNPCs(state)
    expect(npc.specialFlags).toContain('纪检')
    expect(events.some(e => e.npcId === 'zhou_huimin')).toBe(true)
  })

  it('principled NPC does NOT gain 纪检 flag if already flagged', () => {
    const npc = makeNPC({ templateId: 'zhou_huimin', currentRankLevel: 3, specialFlags: ['纪检'] })
    vi.spyOn(Math, 'random').mockReturnValue(0.01)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 100 } })
    evolveNPCs(state)
    // Flag should not be duplicated
    expect(npc.specialFlags.filter(f => f === '纪检')).toHaveLength(1)
  })

  it('principled NPC does NOT gain 纪检 flag if rank < 3', () => {
    const npc = makeNPC({ templateId: 'zhou_huimin', currentRankLevel: 2, specialFlags: [] })
    vi.spyOn(Math, 'random').mockReturnValue(0.01)
    const state = createMockState({ npcs: [npc], player: { totalMonths: 100 } })
    evolveNPCs(state)
    expect(npc.specialFlags).not.toContain('纪检')
  })
})

// ─── calculateNPCCompetitionScore ─────────────────────────────────────────────

describe('calculateNPCCompetitionScore', () => {
  it('returns 0 for an NPC whose template does not exist', () => {
    const npc = makeNPC({ templateId: 'ghost_npc' })
    expect(calculateNPCCompetitionScore(npc)).toBe(0)
  })

  it('returns a positive number for a valid NPC', () => {
    const npc = makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 1 })
    const score = calculateNPCCompetitionScore(npc)
    expect(score).toBeGreaterThan(0)
  })

  it('higher rank level produces a higher base score', () => {
    // Fix random component so we can compare cleanly — spy returns same value for both
    vi.spyOn(Math, 'random').mockReturnValue(0.5) // produces random = 0 (Math.floor(0.5*21)-10=0)
    const lowRank = makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 1 })
    const highRank = makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 5 })
    expect(calculateNPCCompetitionScore(highRank)).toBeGreaterThan(calculateNPCCompetitionScore(lowRank))
    vi.spyOn(Math, 'random').mockRestore()
  })

  it('score formula: ability*0.4 + ambition*0.2 + rankLevel*10 (± random 0-10)', () => {
    // zhang: initialAbility=75, initialAmbition=90, rankLevel=1
    // base = (75 + 1*3)*0.4 + 90*0.2 + 1*10 = 78*0.4 + 18 + 10 = 31.2 + 18 + 10 = 59.2
    vi.spyOn(Math, 'random').mockReturnValue(0.5) // random = Math.floor(0.5*21)-10 = 0
    const npc = makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 1 })
    const score = calculateNPCCompetitionScore(npc)
    expect(score).toBe(Math.round(59.2)) // = 59
    vi.spyOn(Math, 'random').mockRestore()
  })
})

// ─── getCompetitors ───────────────────────────────────────────────────────────

describe('getCompetitors', () => {
  it('returns NPCs at (targetRankLevel - 1) that are active', () => {
    const state = createMockState({
      npcs: [
        makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 2, isActive: true }),
        makeNPC({ templateId: 'li_wanqing', currentRankLevel: 3, isActive: true }),
        makeNPC({ templateId: 'wang_jianguo', currentRankLevel: 2, isActive: false }), // inactive
      ],
    })
    // targetRankLevel = 3, so we want NPCs at level 2 that are active
    const competitors = getCompetitors(state, 3)
    expect(competitors).toHaveLength(1)
    expect(competitors[0].templateId).toBe('zhang_mingyuan')
  })

  it('returns empty array when no NPC matches the target level', () => {
    const state = createMockState({
      npcs: [makeNPC({ currentRankLevel: 1 })],
    })
    expect(getCompetitors(state, 5)).toHaveLength(0)
  })

  it('excludes inactive NPCs even if rank matches', () => {
    const state = createMockState({
      npcs: [makeNPC({ currentRankLevel: 2, isActive: false })],
    })
    expect(getCompetitors(state, 3)).toHaveLength(0)
  })
})

// ─── handleZhangMingYuanRivalry ───────────────────────────────────────────────

describe('handleZhangMingYuanRivalry', () => {
  it('returns no event and 0 delta when zhang_mingyuan is not in npcs', () => {
    const state = createMockState({ npcs: [] })
    const result = handleZhangMingYuanRivalry(state, true)
    expect(result.event).toBeNull()
    expect(result.relationDelta).toBe(0)
  })

  it('returns no event and 0 delta when zhang_mingyuan is inactive', () => {
    const state = createMockState({
      npcs: [makeNPC({ templateId: 'zhang_mingyuan', isActive: false })],
    })
    const result = handleZhangMingYuanRivalry(state, true)
    expect(result.event).toBeNull()
    expect(result.relationDelta).toBe(0)
  })

  it('when player is promoted: random < 0.2 → resentment event with -15 delta', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1) // < 0.2
    const state = createMockState({
      npcs: [makeNPC({ templateId: 'zhang_mingyuan', isActive: true })],
    })
    const result = handleZhangMingYuanRivalry(state, true)
    expect(result.event).toContain('张明远')
    expect(result.relationDelta).toBe(-15)
    vi.spyOn(Math, 'random').mockRestore()
  })

  it('when player is promoted: random >= 0.2 → no event, -5 delta', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5) // >= 0.2
    const state = createMockState({
      npcs: [makeNPC({ templateId: 'zhang_mingyuan', isActive: true })],
    })
    const result = handleZhangMingYuanRivalry(state, true)
    expect(result.event).toBeNull()
    expect(result.relationDelta).toBe(-5)
    vi.spyOn(Math, 'random').mockRestore()
  })

  it('when player is NOT promoted and zhang outranks player: random < 0.3 → recommendation event', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.2) // < 0.3
    const state = createMockState({
      player: { rankId: 'clerk_1', totalMonths: 12 }, // player level = 1
      npcs: [makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 3, isActive: true })],
    })
    const result = handleZhangMingYuanRivalry(state, false)
    expect(result.event).toContain('张明远')
    expect(result.relationDelta).toBe(10)
    vi.spyOn(Math, 'random').mockRestore()
  })

  it('when player is NOT promoted and zhang does not outrank player: no event, 0 delta', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.2)
    const state = createMockState({
      player: { rankId: 'full_section', totalMonths: 12 }, // player level = 4
      npcs: [makeNPC({ templateId: 'zhang_mingyuan', currentRankLevel: 2, isActive: true })],
    })
    const result = handleZhangMingYuanRivalry(state, false)
    expect(result.event).toBeNull()
    expect(result.relationDelta).toBe(0)
    vi.spyOn(Math, 'random').mockRestore()
  })
})

// ─── checkHouseOfCardsEasterEgg ───────────────────────────────────────────────

describe('checkHouseOfCardsEasterEgg', () => {
  it('returns true when 3+ active NPCs have relationship < -50', () => {
    const state = createMockState({
      npcs: [
        makeNPC({ templateId: 'zhang_mingyuan', relationship: -60, isActive: true }),
        makeNPC({ templateId: 'li_wanqing', relationship: -70, isActive: true }),
        makeNPC({ templateId: 'wang_jianguo', relationship: -55, isActive: true }),
      ],
    })
    expect(checkHouseOfCardsEasterEgg(state)).toBe(true)
  })

  it('returns false when fewer than 3 active NPCs are hostile', () => {
    const state = createMockState({
      npcs: [
        makeNPC({ templateId: 'zhang_mingyuan', relationship: -60, isActive: true }),
        makeNPC({ templateId: 'li_wanqing', relationship: -70, isActive: true }),
        makeNPC({ templateId: 'wang_jianguo', relationship: 40, isActive: true }),
      ],
    })
    expect(checkHouseOfCardsEasterEgg(state)).toBe(false)
  })

  it('does not count inactive hostile NPCs toward the threshold', () => {
    const state = createMockState({
      npcs: [
        makeNPC({ templateId: 'zhang_mingyuan', relationship: -60, isActive: false }),
        makeNPC({ templateId: 'li_wanqing', relationship: -70, isActive: false }),
        makeNPC({ templateId: 'wang_jianguo', relationship: -80, isActive: false }),
      ],
    })
    expect(checkHouseOfCardsEasterEgg(state)).toBe(false)
  })

  it('returns false when relationship is exactly -50 (not strictly less than)', () => {
    const state = createMockState({
      npcs: [
        makeNPC({ templateId: 'zhang_mingyuan', relationship: -50, isActive: true }),
        makeNPC({ templateId: 'li_wanqing', relationship: -50, isActive: true }),
        makeNPC({ templateId: 'wang_jianguo', relationship: -50, isActive: true }),
      ],
    })
    expect(checkHouseOfCardsEasterEgg(state)).toBe(false)
  })

  it('returns false with empty NPC list', () => {
    const state = createMockState({ npcs: [] })
    expect(checkHouseOfCardsEasterEgg(state)).toBe(false)
  })
})

// ─── getRelationshipLabel ─────────────────────────────────────────────────────

describe('getRelationshipLabel', () => {
  it('returns 知己 for relation >= 80', () => {
    expect(getRelationshipLabel(80)).toBe('知己')
    expect(getRelationshipLabel(100)).toBe('知己')
  })

  it('returns 好友 for relation 60-79', () => {
    expect(getRelationshipLabel(60)).toBe('好友')
    expect(getRelationshipLabel(79)).toBe('好友')
  })

  it('returns 友善 for relation 30-59', () => {
    expect(getRelationshipLabel(30)).toBe('友善')
    expect(getRelationshipLabel(59)).toBe('友善')
  })

  it('returns 普通 for relation 0-29', () => {
    expect(getRelationshipLabel(0)).toBe('普通')
    expect(getRelationshipLabel(29)).toBe('普通')
  })

  it('returns 冷淡 for relation -30 to -1', () => {
    expect(getRelationshipLabel(-1)).toBe('冷淡')
    expect(getRelationshipLabel(-30)).toBe('冷淡')
  })

  it('returns 敌对 for relation -60 to -31', () => {
    expect(getRelationshipLabel(-31)).toBe('敌对')
    expect(getRelationshipLabel(-60)).toBe('敌对')
  })

  it('returns 死敌 for relation below -60', () => {
    expect(getRelationshipLabel(-61)).toBe('死敌')
    expect(getRelationshipLabel(-100)).toBe('死敌')
  })
})

// ─── getNPCReaction ───────────────────────────────────────────────────────────

describe('getNPCReaction', () => {
  it('returns 0 for an NPC with no matching template', () => {
    const npc = makeNPC({ templateId: 'ghost_npc' })
    expect(getNPCReaction(npc, 'cooperative')).toBe(0)
  })

  it('ambitious NPC (zhang_mingyuan): cooperative = +5, competitive = -10', () => {
    const npc = makeNPC({ templateId: 'zhang_mingyuan' })
    expect(getNPCReaction(npc, 'cooperative')).toBe(5)
    expect(getNPCReaction(npc, 'competitive')).toBe(-10)
  })

  it('principled NPC (zhou_huimin): risky = -10', () => {
    const npc = makeNPC({ templateId: 'zhou_huimin' })
    expect(getNPCReaction(npc, 'risky')).toBe(-10)
  })

  it('zen NPC (chen_dazhi): lazy = +8', () => {
    const npc = makeNPC({ templateId: 'chen_dazhi' })
    expect(getNPCReaction(npc, 'lazy')).toBe(8)
  })

  it('schemer NPC (qian_jin): cooperative = -5', () => {
    const npc = makeNPC({ templateId: 'qian_jin' })
    expect(getNPCReaction(npc, 'cooperative')).toBe(-5)
  })

  it('veteran NPC (wang_jianguo): lazy = +5', () => {
    const npc = makeNPC({ templateId: 'wang_jianguo' })
    expect(getNPCReaction(npc, 'lazy')).toBe(5)
  })

  it('social_butterfly (li_wanqing): cooperative = +8', () => {
    const npc = makeNPC({ templateId: 'li_wanqing' })
    expect(getNPCReaction(npc, 'cooperative')).toBe(8)
  })
})
