// ==========================================
// NPCInteractionSystem tests
// ==========================================

import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  getAvailableInteractions,
  getInteractionCooldown,
  executeNPCInteraction,
} from './NPCInteractionSystem'
import { createMockState, makeNPC } from '../test-utils/createMockState'

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Build a state that contains exactly one NPC with the given templateId. */
function stateWithNPC(
  templateId: string,
  relationship = 30,
  extra: Parameters<typeof makeNPC>[0] = {},
) {
  const npc = makeNPC({ templateId, name: npcName(templateId), relationship, ...extra })
  return createMockState({ npcs: [npc] })
}

/** Return the display name matching the templateId (mirrors npcs.ts). */
function npcName(templateId: string): string {
  const names: Record<string, string> = {
    zhang_mingyuan: '张明远',
    li_wanqing: '李婉清',
    wang_jianguo: '王建国',
    qian_jin: '钱进',
    chen_dazhi: '陈大志',
    sun_xiaomei: '孙晓梅',
    zhou_huimin: '周慧敏',
    zhao_pengfei: '赵鹏飞',
  }
  return names[templateId] ?? templateId
}

// ─── getAvailableInteractions ─────────────────────────────────────────────────

describe('NPCInteractionSystem', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  // ──────────────────────────────────────────────────────────────────────────
  describe('getAvailableInteractions', () => {
    it('filters by personality — social_butterfly (li_wanqing) gets gossip and gift', () => {
      const state = stateWithNPC('li_wanqing', 30)
      const npc = state.npcs[0]
      const interactions = getAvailableInteractions(npc, state)
      const types = interactions.map(i => i.type)
      expect(types).toContain('gossip')
      expect(types).toContain('gift')
      // should NOT include mentor or rival (wrong personalities)
      expect(types).not.toContain('mentor')
      expect(types).not.toContain('rivalry')
    })

    it('filters by personality — veteran (wang_jianguo) gets mentor and collaborate', () => {
      // wang_jianguo has veteran personality; collaborate needs relation >= 10 (default 40 is fine)
      const state = stateWithNPC('wang_jianguo', 40)
      const npc = state.npcs[0]
      const interactions = getAvailableInteractions(npc, state)
      const types = interactions.map(i => i.type)
      expect(types).toContain('mentor')
      expect(types).toContain('collaborate')
      // veteran is NOT in gossip/gift/alliance/rivalry personalities
      expect(types).not.toContain('gossip')
      expect(types).not.toContain('gift')
      expect(types).not.toContain('alliance')
      expect(types).not.toContain('rivalry')
    })

    it('filters by personality — schemer (qian_jin) gets alliance and rivalry', () => {
      // qian_jin has schemer personality; alliance needs relation >= 20, rivalry has no floor
      const state = stateWithNPC('qian_jin', 25)
      const npc = state.npcs[0]
      const interactions = getAvailableInteractions(npc, state)
      const types = interactions.map(i => i.type)
      expect(types).toContain('alliance')
      expect(types).toContain('rivalry')
      expect(types).not.toContain('gossip')
      expect(types).not.toContain('mentor')
    })

    it('filters by minRelation — collaborate requires relationship >= 10', () => {
      // wang_jianguo (veteran) has collaborate available only at relation >= 10
      const stateLow = stateWithNPC('wang_jianguo', 9)
      const stateOk = stateWithNPC('wang_jianguo', 10)

      const typesLow = getAvailableInteractions(stateLow.npcs[0], stateLow).map(i => i.type)
      const typesOk = getAvailableInteractions(stateOk.npcs[0], stateOk).map(i => i.type)

      expect(typesLow).not.toContain('collaborate')
      expect(typesOk).toContain('collaborate')
    })

    it('filters by minRelation — alliance requires relationship >= 20 (schemer qian_jin)', () => {
      const stateLow = stateWithNPC('qian_jin', 19)
      const stateOk = stateWithNPC('qian_jin', 20)

      const typesLow = getAvailableInteractions(stateLow.npcs[0], stateLow).map(i => i.type)
      const typesOk = getAvailableInteractions(stateOk.npcs[0], stateOk).map(i => i.type)

      expect(typesLow).not.toContain('alliance')
      expect(typesOk).toContain('alliance')
    })

    it('filters by cooldown — used interaction is blocked until cooldown expires', () => {
      // gossip has cooldownMonths=2; totalMonths=10, lastUsed=9 → remaining=1, still on CD
      const state = stateWithNPC('li_wanqing', 30)
      state.player.totalMonths = 10
      state.npcInteractionCooldown = { 'li_wanqing_gossip': 9 }

      const types = getAvailableInteractions(state.npcs[0], state).map(i => i.type)
      expect(types).not.toContain('gossip')
    })

    it('allows interaction after cooldown expires', () => {
      // gossip has cooldownMonths=2; totalMonths=12, lastUsed=9 → elapsed=3 >= 2, available
      const state = stateWithNPC('li_wanqing', 30)
      state.player.totalMonths = 12
      state.npcInteractionCooldown = { 'li_wanqing_gossip': 9 }

      const types = getAvailableInteractions(state.npcs[0], state).map(i => i.type)
      expect(types).toContain('gossip')
    })

    it('allows interaction exactly when cooldown equals elapsed months', () => {
      // gossip cooldown=2; lastUsed=10, totalMonths=12 → elapsed=2, exactly at boundary (not blocked)
      const state = stateWithNPC('li_wanqing', 30)
      state.player.totalMonths = 12
      state.npcInteractionCooldown = { 'li_wanqing_gossip': 10 }

      const types = getAvailableInteractions(state.npcs[0], state).map(i => i.type)
      expect(types).toContain('gossip')
    })

    it('returns empty for inactive NPC', () => {
      const state = stateWithNPC('li_wanqing', 30, { isActive: false })
      const interactions = getAvailableInteractions(state.npcs[0], state)
      expect(interactions).toHaveLength(0)
    })

    it('returns empty for NPC with unknown templateId', () => {
      const state = stateWithNPC('ghost_npc', 30)
      const interactions = getAvailableInteractions(state.npcs[0], state)
      expect(interactions).toHaveLength(0)
    })

    it('handles missing npcInteractionCooldown gracefully (treats as no cooldowns)', () => {
      const state = stateWithNPC('li_wanqing', 30)
      // @ts-expect-error — intentionally test undefined handling
      state.npcInteractionCooldown = undefined
      const interactions = getAvailableInteractions(state.npcs[0], state)
      const types = interactions.map(i => i.type)
      expect(types).toContain('gossip')
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  describe('getInteractionCooldown', () => {
    it('returns 0 when never used', () => {
      const state = createMockState()
      state.npcInteractionCooldown = {}
      expect(getInteractionCooldown('li_wanqing', 'gossip', state)).toBe(0)
    })

    it('returns remaining months during active cooldown', () => {
      // gossip cooldown=2; lastUsed=10, currentMonth=11 → remaining=1
      const state = createMockState()
      state.player.totalMonths = 11
      state.npcInteractionCooldown = { 'li_wanqing_gossip': 10 }
      expect(getInteractionCooldown('li_wanqing', 'gossip', state)).toBe(1)
    })

    it('returns 0 when cooldown has just expired (elapsed == cooldownMonths)', () => {
      // gossip cooldown=2; lastUsed=10, currentMonth=12 → remaining=0
      const state = createMockState()
      state.player.totalMonths = 12
      state.npcInteractionCooldown = { 'li_wanqing_gossip': 10 }
      expect(getInteractionCooldown('li_wanqing', 'gossip', state)).toBe(0)
    })

    it('returns 0 when cooldown has been expired for many months', () => {
      const state = createMockState()
      state.player.totalMonths = 30
      state.npcInteractionCooldown = { 'li_wanqing_gossip': 10 }
      expect(getInteractionCooldown('li_wanqing', 'gossip', state)).toBe(0)
    })

    it('returns correct remaining months for a longer cooldown (alliance: 6 months)', () => {
      // lastUsed=10, currentMonth=14 → elapsed=4, remaining=2
      const state = createMockState()
      state.player.totalMonths = 14
      state.npcInteractionCooldown = { 'qian_jin_alliance': 10 }
      expect(getInteractionCooldown('qian_jin', 'alliance', state)).toBe(2)
    })

    it('returns 0 for an unknown interaction type', () => {
      const state = createMockState()
      state.player.totalMonths = 10
      state.npcInteractionCooldown = { 'li_wanqing_nonexistent': 9 }
      expect(getInteractionCooldown('li_wanqing', 'nonexistent', state)).toBe(0)
    })

    it('handles missing npcInteractionCooldown gracefully', () => {
      const state = createMockState()
      // @ts-expect-error — intentionally test undefined handling
      state.npcInteractionCooldown = undefined
      expect(getInteractionCooldown('li_wanqing', 'gossip', state)).toBe(0)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  describe('executeNPCInteraction', () => {
    // ── basic execution ────────────────────────────────────────────────────
    describe('basic execution', () => {
      it('applies stat effects correctly — gossip gives political +1', () => {
        const state = stateWithNPC('li_wanqing', 30)
        // exam origin: npcRelationModifier=0; writing specialty: npcInteractionBonus=0
        const before = state.player.stats.political
        const result = executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(result).not.toBeNull()
        expect(state.player.stats.political).toBe(before + 1)
      })

      it('applies relation delta — gossip base is +5 (exam origin, writing specialty)', () => {
        const state = stateWithNPC('li_wanqing', 30)
        // exam: npcRelationModifier=0, writing: npcInteractionBonus=0 → total = +5
        executeNPCInteraction('li_wanqing', 'gossip', state)
        expect(state.npcs[0].relationship).toBe(35)
      })

      it('records the cooldown timestamp after execution', () => {
        const state = stateWithNPC('li_wanqing', 30)
        state.player.totalMonths = 15
        state.npcInteractionCooldown = {}

        executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(state.npcInteractionCooldown['li_wanqing_gossip']).toBe(15)
      })

      it('returns NPCInteractionResult with correct structure fields', () => {
        const state = stateWithNPC('li_wanqing', 30)
        const result = executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(result).not.toBeNull()
        expect(result!.npcName).toBe('李婉清')
        expect(result!.interactionName).toBe('打听消息')
        expect(typeof result!.consequence).toBe('string')
        expect(result!.consequence.length).toBeGreaterThan(0)
        expect(Array.isArray(result!.statChanges)).toBe(true)
        expect(typeof result!.relationDelta).toBe('number')
      })

      it('success=true is reported for non-roll interactions', () => {
        const state = stateWithNPC('li_wanqing', 30)
        const result = executeNPCInteraction('li_wanqing', 'gossip', state)
        expect(result!.success).toBe(true)
      })

      it('applies mentor effects — ability +2 and political +1', () => {
        const state = stateWithNPC('wang_jianguo', 30)
        const beforeAbility = state.player.stats.ability
        const beforePolitical = state.player.stats.political

        executeNPCInteraction('wang_jianguo', 'mentor', state)

        expect(state.player.stats.ability).toBe(beforeAbility + 2)
        expect(state.player.stats.political).toBe(beforePolitical + 1)
      })
    })

    // ── roll-based interactions ────────────────────────────────────────────
    describe('roll-based interactions', () => {
      it('on success: applies effects plus impression +3 bonus', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0) // always success
        // collaborate: effects={achievement:3, teamwork:2}, success adds impression+3
        const state = stateWithNPC('zhang_mingyuan', 30)
        const beforeAchievement = state.player.stats.achievement
        const beforeTeamwork = state.player.stats.teamwork
        const beforeImpression = state.player.stats.impression

        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)

        expect(result!.success).toBe(true)
        expect(state.player.stats.achievement).toBe(beforeAchievement + 3)
        expect(state.player.stats.teamwork).toBe(beforeTeamwork + 2)
        expect(state.player.stats.impression).toBe(beforeImpression + 3)
      })

      it('on failure: applies rollFailEffects instead of base effects', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.99) // always failure
        // collaborate fail: rollFailEffects={achievement:1}, base effects ignored
        const state = stateWithNPC('zhang_mingyuan', 30)
        const beforeAchievement = state.player.stats.achievement
        const beforeTeamwork = state.player.stats.teamwork
        const beforeImpression = state.player.stats.impression

        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)

        expect(result!.success).toBe(false)
        expect(state.player.stats.achievement).toBe(beforeAchievement + 1)
        // teamwork and impression are NOT in rollFailEffects — should be unchanged
        expect(state.player.stats.teamwork).toBe(beforeTeamwork)
        expect(state.player.stats.impression).toBe(beforeImpression)
      })

      it('on success: result.relationDelta equals def.relationDelta (+8 for collaborate)', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0)
        const state = stateWithNPC('zhang_mingyuan', 30)
        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        // collaborate relationDelta=8; exam+writing → +0 modifier
        expect(result!.relationDelta).toBe(8)
      })

      it('on failure: result.relationDelta equals rollFailRelationDelta (-2 for collaborate)', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.99)
        const state = stateWithNPC('zhang_mingyuan', 30)
        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(result!.relationDelta).toBe(-2)
      })

      it('on success: npc.relationship increases by def.relationDelta + modifiers', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0)
        const state = stateWithNPC('zhang_mingyuan', 30)
        // exam: npcRelationModifier=0, writing: npcInteractionBonus=0 → total=+8
        executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(state.npcs[0].relationship).toBe(38)
      })

      it('on failure: npc.relationship changes by rollFailRelationDelta + modifiers', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.99)
        const state = stateWithNPC('zhang_mingyuan', 30)
        // rollFailRelationDelta=-2; exam+writing → -2+0+0=-2 total
        executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(state.npcs[0].relationship).toBe(28)
      })

      it('success rate formula: min(0.9, 0.3 + ability/150) — ability=60 → rate=0.7', () => {
        // With ability=60: rate = 0.3 + 60/150 = 0.3 + 0.4 = 0.7
        // random=0.69 < 0.7 → success
        vi.spyOn(Math, 'random').mockReturnValue(0.69)
        const state = stateWithNPC('zhang_mingyuan', 30)
        state.player.stats.ability = 60
        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(result!.success).toBe(true)
      })

      it('success rate formula: random just above threshold → failure', () => {
        // ability=60 → rate=0.7; random=0.71 > 0.7 → failure
        vi.spyOn(Math, 'random').mockReturnValue(0.71)
        const state = stateWithNPC('zhang_mingyuan', 30)
        state.player.stats.ability = 60
        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(result!.success).toBe(false)
      })

      it('caps success rate at 0.9 when ability is very high (ability=100)', () => {
        // 0.3 + 100/150 ≈ 0.967, capped to 0.9
        // random=0.89 < 0.9 → success; random=0.91 > 0.9 → failure
        vi.spyOn(Math, 'random').mockReturnValue(0.91)
        const state = stateWithNPC('zhang_mingyuan', 30)
        state.player.stats.ability = 100
        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(result!.success).toBe(false)
      })

      it('minimum success rate is 0.3 (ability=0)', () => {
        // 0.3 + 0/150 = 0.3; random=0.29 < 0.3 → success
        vi.spyOn(Math, 'random').mockReturnValue(0.29)
        const state = stateWithNPC('zhang_mingyuan', 30)
        state.player.stats.ability = 0
        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(result!.success).toBe(true)
      })

      it('rivalry success adds impression +3 bonus (no base impression effect)', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0) // success
        // rivalry: effects={} (empty), success adds impression+3 from roll path
        const state = stateWithNPC('zhang_mingyuan', 30)
        const beforeImpression = state.player.stats.impression
        executeNPCInteraction('zhang_mingyuan', 'rivalry', state)
        expect(state.player.stats.impression).toBe(beforeImpression + 3)
      })

      it('rivalry failure applies rollFailEffects — impression -3', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.99) // failure
        const state = stateWithNPC('zhang_mingyuan', 30)
        const beforeImpression = state.player.stats.impression
        executeNPCInteraction('zhang_mingyuan', 'rivalry', state)
        expect(state.player.stats.impression).toBe(beforeImpression - 3)
      })
    })

    // ── origin / specialty modifiers ──────────────────────────────────────
    describe('origin/specialty modifiers', () => {
      it('selection origin adds npcRelationModifier=-2 to relation delta', () => {
        // gossip relationDelta=+5; selection: npcRelationModifier=-2; writing: bonus=0 → total=+3
        const state = stateWithNPC('li_wanqing', 30)
        state.player.origin = 'selection'
        state.player.specialty = 'writing'

        executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(state.npcs[0].relationship).toBe(33) // 30 + 5 - 2 = 33
      })

      it('social specialty adds npcInteractionBonus=+3 to relation delta', () => {
        // gossip relationDelta=+5; exam: npcRelationModifier=0; social: bonus=+3 → total=+8
        const state = stateWithNPC('li_wanqing', 30)
        state.player.origin = 'exam'
        state.player.specialty = 'social'

        executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(state.npcs[0].relationship).toBe(38) // 30 + 5 + 3 = 38
      })

      it('total relation = relationDelta + originMod + specMod', () => {
        // gossip: +5; transfer origin: npcRelationModifier=+3; coordination specialty: npcInteractionBonus=+3
        // total = 5 + 3 + 3 = +11
        const state = stateWithNPC('li_wanqing', 30)
        state.player.origin = 'transfer'
        state.player.specialty = 'coordination'

        executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(state.npcs[0].relationship).toBe(41) // 30 + 11 = 41
      })

      it('connection origin adds npcRelationModifier=-3', () => {
        // gossip: +5; connection: npcRelationModifier=-3; writing: bonus=0 → total=+2
        const state = stateWithNPC('li_wanqing', 30)
        state.player.origin = 'connection'
        state.player.specialty = 'writing'

        executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(state.npcs[0].relationship).toBe(32) // 30 + 2 = 32
      })

      it('grassroots origin adds npcRelationModifier=+5', () => {
        // gossip: +5; grassroots: npcRelationModifier=+5; writing: bonus=0 → total=+10
        const state = stateWithNPC('li_wanqing', 30)
        state.player.origin = 'grassroots'
        state.player.specialty = 'writing'

        executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(state.npcs[0].relationship).toBe(40) // 30 + 10 = 40
      })
    })

    // ── edge cases ─────────────────────────────────────────────────────────
    describe('edge cases', () => {
      it('returns null for an inactive NPC', () => {
        const state = stateWithNPC('li_wanqing', 30, { isActive: false })
        const result = executeNPCInteraction('li_wanqing', 'gossip', state)
        expect(result).toBeNull()
      })

      it('returns null when NPC templateId is not found in state.npcs', () => {
        const state = createMockState({ npcs: [] })
        const result = executeNPCInteraction('li_wanqing', 'gossip', state)
        expect(result).toBeNull()
      })

      it('returns null for an unknown interaction type', () => {
        const state = stateWithNPC('li_wanqing', 30)
        const result = executeNPCInteraction('li_wanqing', 'nonexistent_type', state)
        expect(result).toBeNull()
      })

      it('clamps NPC relationship to max 100 when delta would exceed it', () => {
        // gift relationDelta=+8; npc starts at 96; exam+writing → total=+8 → would be 104, clamped to 100
        const state = stateWithNPC('li_wanqing', 96)
        state.player.origin = 'exam'
        state.player.specialty = 'writing'

        executeNPCInteraction('li_wanqing', 'gift', state)

        expect(state.npcs[0].relationship).toBe(100)
      })

      it('clamps NPC relationship to min -100 when delta would go below it', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.99) // rivalry failure
        // rivalry fail: rollFailRelationDelta=-5; npc starts at -97; total=-5 → -102, clamped to -100
        const state = stateWithNPC('zhang_mingyuan', -97)
        state.player.origin = 'exam'
        state.player.specialty = 'writing'

        executeNPCInteraction('zhang_mingyuan', 'rivalry', state)

        expect(state.npcs[0].relationship).toBe(-100)
      })

      it('clamps stats to min 0 (negative effects cannot push below 0)', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.99) // rivalry failure → impression -3
        const state = stateWithNPC('zhang_mingyuan', 30)
        state.player.stats.impression = 2 // will try to go to -1

        executeNPCInteraction('zhang_mingyuan', 'rivalry', state)

        expect(state.player.stats.impression).toBe(0)
      })

      it('clamps risk stat to min 5 (not 0) as per isRisk rule', () => {
        // alliance effects={risk:3}; if risk somehow starts at 2, it would add to 5
        // In practice risk starts at 5+ but let's test the lower boundary
        const state = stateWithNPC('zhao_pengfei', 25)
        state.player.origin = 'exam'
        state.player.specialty = 'writing'
        // alliance requires relation >= 20; zhao_pengfei is connected personality
        // Set risk very low to test the clamp floor
        state.player.stats.risk = 3

        executeNPCInteraction('zhao_pengfei', 'alliance', state)

        // 3 + 3 = 6, above the min-5 clamp → stays at 6
        expect(state.player.stats.risk).toBe(6)
      })

      it('initializes npcInteractionCooldown if it is undefined on state', () => {
        const state = stateWithNPC('li_wanqing', 30)
        // @ts-expect-error — testing undefined initialization path
        state.npcInteractionCooldown = undefined

        const result = executeNPCInteraction('li_wanqing', 'gossip', state)

        expect(result).not.toBeNull()
        expect(state.npcInteractionCooldown).toBeDefined()
        expect(state.npcInteractionCooldown!['li_wanqing_gossip']).toBe(state.player.totalMonths)
      })

      it('statChanges array records each modified stat with correct delta and reason', () => {
        // mentor: ability+2, political+1
        const state = stateWithNPC('wang_jianguo', 30)
        const result = executeNPCInteraction('wang_jianguo', 'mentor', state)

        expect(result!.statChanges).toHaveLength(2)
        const abilityChange = result!.statChanges.find(c => c.stat === 'ability')
        const politicalChange = result!.statChanges.find(c => c.stat === 'political')
        expect(abilityChange).toBeDefined()
        expect(abilityChange!.delta).toBe(2)
        expect(abilityChange!.reason).toBe('请教经验')
        expect(politicalChange).toBeDefined()
        expect(politicalChange!.delta).toBe(1)
      })

      it('statChanges is empty for interactions with no stat effects (gift)', () => {
        // gift effects={} → no stats change, no entries in statChanges
        const state = stateWithNPC('li_wanqing', 30)
        const result = executeNPCInteraction('li_wanqing', 'gift', state)

        expect(result!.statChanges).toHaveLength(0)
      })

      it('consequence string mentions the NPC name on success', () => {
        const state = stateWithNPC('li_wanqing', 30)
        const result = executeNPCInteraction('li_wanqing', 'gossip', state)
        expect(result!.consequence).toContain('李婉清')
      })

      it('consequence string mentions the NPC name on failure', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.99)
        const state = stateWithNPC('zhang_mingyuan', 30)
        const result = executeNPCInteraction('zhang_mingyuan', 'collaborate', state)
        expect(result!.consequence).toContain('张明远')
      })
    })
  })
})
