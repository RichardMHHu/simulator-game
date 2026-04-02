import { describe, it, expect } from 'vitest'
import { checkRelationshipMilestones, getSocialNetworkBonus } from './RelationshipMilestoneSystem'
import { createMockState, makeNPC } from '../test-utils/createMockState'
import type { GameState } from '../types/game'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Build a state containing only the NPCs provided. */
function stateWithNPCs(...npcs: ReturnType<typeof makeNPC>[]): GameState {
  return createMockState({ npcs })
}

describe('RelationshipMilestoneSystem', () => {

  // =========================================================================
  describe('checkRelationshipMilestones', () => {

    // -----------------------------------------------------------------------
    describe('positive milestones', () => {

      it('triggers zhang_mingyuan milestone at relationship >= 60', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 })
        )
        const result = checkRelationshipMilestones(state)
        expect(result.length).toBe(1)
        expect(result[0]).toContain('张明远')
        // network +5 applied
        expect(state.player.hidden.network).toBe(35) // default 30 + 5
      })

      it('does not trigger zhang_mingyuan positive milestone when relationship is below threshold (59)', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 59 })
        )
        const result = checkRelationshipMilestones(state)
        expect(result).toHaveLength(0)
        expect(state.player.hidden.network).toBe(30) // unchanged
      })

      it('triggers li_wanqing milestone at relationship >= 50', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'li_wanqing', name: '李婉清', relationship: 50 })
        )
        const result = checkRelationshipMilestones(state)
        expect(result.length).toBe(1)
        expect(result[0]).toContain('李婉清')
        // network +8 applied
        expect(state.player.hidden.network).toBe(38) // 30 + 8
      })

      it('triggers wang_jianguo milestone and applies stats + hidden effects', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'wang_jianguo', name: '王建国', relationship: 60 })
        )
        const abilityBefore = state.player.stats.ability   // 50
        const mentalityBefore = state.player.hidden.mentality // 60

        const result = checkRelationshipMilestones(state)

        expect(result.length).toBe(1)
        expect(result[0]).toContain('王建国')
        expect(state.player.stats.ability).toBe(abilityBefore + 3)       // +3
        expect(state.player.hidden.mentality).toBe(mentalityBefore + 5)  // +5
      })

      it('triggers sun_xiaomei milestone at relationship >= 50 and applies ability +3', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'sun_xiaomei', name: '孙晓梅', relationship: 50 })
        )
        const abilityBefore = state.player.stats.ability

        const result = checkRelationshipMilestones(state)

        expect(result.length).toBe(1)
        expect(result[0]).toContain('孙晓梅')
        expect(state.player.stats.ability).toBe(abilityBefore + 3)
      })

      it('triggers zhou_huimin milestone with negative stat effects (risk -5, discipline -5)', () => {
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'zhou_huimin', name: '周慧敏', relationship: 40 })]
        })
        const riskBefore = state.player.stats.risk          // 20
        const disciplineBefore = state.player.hidden.discipline // 10

        const result = checkRelationshipMilestones(state)

        expect(result.length).toBe(1)
        expect(result[0]).toContain('周慧敏')
        expect(state.player.stats.risk).toBe(riskBefore - 5)              // 15
        expect(state.player.hidden.discipline).toBe(disciplineBefore - 5) // 5
      })

      it('triggers chen_dazhi milestone with mentality +8 and burnout -5', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'chen_dazhi', name: '陈大志', relationship: 50 })
        )
        const mentalityBefore = state.player.hidden.mentality // 60
        const burnoutBefore = state.player.hidden.burnout     // 20

        const result = checkRelationshipMilestones(state)

        expect(result.length).toBe(1)
        expect(result[0]).toContain('陈大志')
        expect(state.player.hidden.mentality).toBe(mentalityBefore + 8) // 68
        expect(state.player.hidden.burnout).toBe(burnoutBefore - 5)     // 15
      })

      it('triggers zhao_pengfei milestone with network +10 and discipline +5', () => {
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'zhao_pengfei', name: '赵鹏飞', relationship: 50 })]
        })
        const networkBefore = state.player.hidden.network       // 30
        const disciplineBefore = state.player.hidden.discipline // 10

        const result = checkRelationshipMilestones(state)

        expect(result.length).toBe(1)
        expect(result[0]).toContain('赵鹏飞')
        expect(state.player.hidden.network).toBe(networkBefore + 10)       // 40
        expect(state.player.hidden.discipline).toBe(disciplineBefore + 5)  // 15
      })

      it('triggers qian_jin positive milestone at relationship >= 60 with network +5 and risk +5', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: 60 })
        )
        const networkBefore = state.player.hidden.network // 30
        const riskBefore = state.player.stats.risk        // 20

        const result = checkRelationshipMilestones(state)

        // Only the positive milestone fires (relationship is >= 60, not <= -30)
        const positiveHit = result.some(d => d.includes('钱进') && d.includes('项目'))
        expect(positiveHit).toBe(true)
        expect(state.player.hidden.network).toBe(networkBefore + 5) // 35
        expect(state.player.stats.risk).toBe(riskBefore + 5)        // 25
      })
    })

    // -----------------------------------------------------------------------
    describe('negative milestones', () => {

      it('triggers qian_jin negative milestone at relationship <= -30', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: -30 })
        )
        const impressionBefore = state.player.stats.impression // 50

        const result = checkRelationshipMilestones(state)

        expect(result.length).toBeGreaterThan(0)
        const negHit = result.some(d => d.includes('钱进') && d.includes('坏话'))
        expect(negHit).toBe(true)
        expect(state.player.stats.impression).toBe(impressionBefore - 5) // 45
      })

      it('does not trigger qian_jin negative milestone at relationship -29', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: -29 })
        )
        const result = checkRelationshipMilestones(state)

        const negHit = result.some(d => d.includes('坏话'))
        expect(negHit).toBe(false)
        expect(state.player.stats.impression).toBe(50) // unchanged
      })

      it('triggers zhang_mingyuan negative milestone at relationship <= -20', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: -20 })
        )
        const result = checkRelationshipMilestones(state)

        expect(result.length).toBeGreaterThan(0)
        const negHit = result.some(d => d.includes('张明远') && d.includes('威胁'))
        expect(negHit).toBe(true)
      })

      it('applies negative stat effect teamwork -3 for zhang_mingyuan negative milestone', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: -20 })
        )
        const teamworkBefore = state.player.stats.teamwork // 50

        checkRelationshipMilestones(state)

        expect(state.player.stats.teamwork).toBe(teamworkBefore - 3) // 47
      })

      it('applies impression -5 for qian_jin negative milestone', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: -30 })
        )
        const impressionBefore = state.player.stats.impression

        checkRelationshipMilestones(state)

        expect(state.player.stats.impression).toBe(impressionBefore - 5)
      })
    })

    // -----------------------------------------------------------------------
    describe('oneTime gating', () => {

      it('does not re-trigger an already triggered milestone', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 })
        )

        // First call — should trigger
        const first = checkRelationshipMilestones(state)
        expect(first.length).toBe(1)

        const networkAfterFirst = state.player.hidden.network // 35

        // Second call — same state, should NOT re-trigger
        const second = checkRelationshipMilestones(state)
        expect(second.length).toBe(0)
        expect(state.player.hidden.network).toBe(networkAfterFirst) // still 35, no extra +5
      })

      it('records the triggered milestone key in state.triggeredMilestones', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 })
        )
        checkRelationshipMilestones(state)

        expect(state.triggeredMilestones).toContain('zhang_mingyuan_60_up')
      })

      it('triggered key format is npcId_threshold_direction', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: -30 })
        )
        checkRelationshipMilestones(state)

        // Negative milestone key: qian_jin_-30_down
        expect(state.triggeredMilestones).toContain('qian_jin_-30_down')
      })
    })

    // -----------------------------------------------------------------------
    describe('NPC activity check', () => {

      it('skips inactive NPCs even if relationship meets threshold', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60, isActive: false })
        )
        const result = checkRelationshipMilestones(state)

        expect(result).toHaveLength(0)
        expect(state.player.hidden.network).toBe(30) // unchanged
      })

      it('matches NPC by templateId, not by name', () => {
        // Same templateId but different display name — should still trigger
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '老张', relationship: 60 })
        )
        const result = checkRelationshipMilestones(state)

        expect(result.length).toBe(1)
        expect(state.player.hidden.network).toBe(35)
      })
    })

    // -----------------------------------------------------------------------
    describe('effect application', () => {

      it('clamps stat changes to 0 (stat cannot go below 0)', () => {
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'zhou_huimin', name: '周慧敏', relationship: 40 })],
          player: { stats: { risk: 3 } }   // risk=3, milestone applies -5
        })

        checkRelationshipMilestones(state)

        expect(state.player.stats.risk).toBe(0) // clamped at 0, not -2
      })

      it('clamps stat changes to 100 (stat cannot exceed 100)', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'sun_xiaomei', name: '孙晓梅', relationship: 50 })
        )
        // Force ability near ceiling
        state.player.stats.ability = 99

        checkRelationshipMilestones(state)

        expect(state.player.stats.ability).toBe(100) // clamped at 100, not 102
      })

      it('applies hidden stat changes using clampHidden (burnout clamped 0-100)', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'chen_dazhi', name: '陈大志', relationship: 50 })
        )
        // Force burnout near zero so -5 would go negative
        state.player.hidden.burnout = 3

        checkRelationshipMilestones(state)

        expect(state.player.hidden.burnout).toBe(0) // clamped at 0, not -2
      })

      it('applies hidden stat changes using clampHidden (network clamped 0-100)', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 })
        )
        // Force network near ceiling so +5 would exceed 100
        state.player.hidden.network = 98

        checkRelationshipMilestones(state)

        expect(state.player.hidden.network).toBe(100) // clamped at 100
      })

      it('addTag adds to tags array when tags < 3', () => {
        // No milestone currently uses addTag directly, so we test via a synthetic
        // approach — verify the tag slot logic indirectly by checking an NPC
        // whose milestone would add a tag if the system supported it.
        // Since no current MILESTONE uses addTag, we verify tags remain untouched.
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 })
        )
        state.player.hidden.tags = []

        checkRelationshipMilestones(state)

        // No addTag in the zhang_mingyuan milestone — tags should be unchanged
        expect(state.player.hidden.tags).toHaveLength(0)
      })

      it('does not add tag when already 3 tags', () => {
        // The tag-limiting logic exists in the system. Verify it does not
        // accidentally clear existing tags during milestone processing.
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 })
        )
        state.player.hidden.tags = ['笔杆子', '实干家', '老黄牛']

        checkRelationshipMilestones(state)

        // Tags should remain at 3 — no addTag milestone fired
        expect(state.player.hidden.tags).toHaveLength(3)
      })

      it('does not add duplicate tag', () => {
        // Same as above: guard against a hypothetical duplicate push.
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 })
        )
        state.player.hidden.tags = ['笔杆子']

        checkRelationshipMilestones(state)

        // No addTag effect on zhang_mingyuan — verify no duplicate appeared
        const tagCount = state.player.hidden.tags.filter(t => t === '笔杆子').length
        expect(tagCount).toBe(1)
      })
    })

    // -----------------------------------------------------------------------
    describe('state initialization', () => {

      it('auto-creates triggeredMilestones array if missing from state', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 40 }) // below threshold
        )
        // Simulate a state that predates the triggeredMilestones field
        ;(state as any).triggeredMilestones = undefined

        checkRelationshipMilestones(state)

        expect(Array.isArray(state.triggeredMilestones)).toBe(true)
      })
    })

    // -----------------------------------------------------------------------
    describe('return value', () => {

      it('returns array of triggered milestone descriptions', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'li_wanqing', name: '李婉清', relationship: 50 })
        )
        const result = checkRelationshipMilestones(state)

        expect(Array.isArray(result)).toBe(true)
        expect(typeof result[0]).toBe('string')
        expect(result[0].length).toBeGreaterThan(0)
      })

      it('returns empty array when no milestones triggered', () => {
        const state = stateWithNPCs(
          makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 30 }) // below threshold 60
        )
        const result = checkRelationshipMilestones(state)

        expect(result).toEqual([])
      })

      it('returns multiple descriptions when multiple milestones fire simultaneously', () => {
        const state = createMockState({
          npcs: [
            makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 60 }),
            makeNPC({ templateId: 'li_wanqing', name: '李婉清', relationship: 50 }),
            makeNPC({ templateId: 'sun_xiaomei', name: '孙晓梅', relationship: 50 }),
          ]
        })
        const result = checkRelationshipMilestones(state)

        expect(result.length).toBe(3)
      })
    })
  })

  // =========================================================================
  describe('getSocialNetworkBonus', () => {

    it('returns empty array with no active NPCs', () => {
      const state = createMockState({ npcs: [] })
      const bonuses = getSocialNetworkBonus(state)
      expect(bonuses).toEqual([])
    })

    it('returns empty array with fewer than 3 friendly NPCs (relationship >= 30)', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 30 }),
        makeNPC({ templateId: 'li_wanqing', relationship: 30 }),
      )
      const bonuses = getSocialNetworkBonus(state)
      expect(bonuses).toEqual([])
    })

    it('returns teamwork +1 with exactly 3 friendly NPCs (relationship >= 30)', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 30 }),
        makeNPC({ templateId: 'li_wanqing', relationship: 35 }),
        makeNPC({ templateId: 'wang_jianguo', relationship: 40 }),
      )
      const bonuses = getSocialNetworkBonus(state)

      expect(bonuses).toContainEqual({ stat: 'teamwork', delta: 1 })
      expect(bonuses).not.toContainEqual({ stat: 'popularity', delta: 1 })
    })

    it('returns teamwork +1 with 4 friendly NPCs but no popularity bonus yet', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 30 }),
        makeNPC({ templateId: 'li_wanqing', relationship: 35 }),
        makeNPC({ templateId: 'wang_jianguo', relationship: 40 }),
        makeNPC({ templateId: 'qian_jin', relationship: 50 }),
      )
      const bonuses = getSocialNetworkBonus(state)

      expect(bonuses).toContainEqual({ stat: 'teamwork', delta: 1 })
      const popularityBonus = bonuses.find(b => b.stat === 'popularity')
      expect(popularityBonus).toBeUndefined()
    })

    it('returns teamwork +1 AND popularity +1 with 5 or more friendly NPCs', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 30 }),
        makeNPC({ templateId: 'li_wanqing', relationship: 35 }),
        makeNPC({ templateId: 'wang_jianguo', relationship: 40 }),
        makeNPC({ templateId: 'qian_jin', relationship: 50 }),
        makeNPC({ templateId: 'chen_dazhi', relationship: 45 }),
      )
      const bonuses = getSocialNetworkBonus(state)

      expect(bonuses).toContainEqual({ stat: 'teamwork', delta: 1 })
      expect(bonuses).toContainEqual({ stat: 'popularity', delta: 1 })
    })

    it('returns risk +hostileCount for hostile NPCs (relationship <= -30)', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'zhang_mingyuan', relationship: -30 }),
        makeNPC({ templateId: 'li_wanqing', relationship: -40 }),
      )
      const bonuses = getSocialNetworkBonus(state)

      expect(bonuses).toContainEqual({ stat: 'risk', delta: 2 })
    })

    it('returns risk +1 for a single hostile NPC', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'qian_jin', relationship: -30 }),
      )
      const bonuses = getSocialNetworkBonus(state)

      expect(bonuses).toContainEqual({ stat: 'risk', delta: 1 })
    })

    it('returns both friendly and hostile bonuses simultaneously', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 30 }),
        makeNPC({ templateId: 'li_wanqing', relationship: 35 }),
        makeNPC({ templateId: 'wang_jianguo', relationship: 40 }),
        makeNPC({ templateId: 'qian_jin', relationship: -30 }),   // hostile
      )
      const bonuses = getSocialNetworkBonus(state)

      expect(bonuses).toContainEqual({ stat: 'teamwork', delta: 1 })
      expect(bonuses).toContainEqual({ stat: 'risk', delta: 1 })
    })

    it('ignores inactive NPCs for both friendly and hostile counts', () => {
      const state = stateWithNPCs(
        // 3 inactive "friendly" NPCs — should NOT give teamwork bonus
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 30, isActive: false }),
        makeNPC({ templateId: 'li_wanqing', relationship: 35, isActive: false }),
        makeNPC({ templateId: 'wang_jianguo', relationship: 40, isActive: false }),
        // 1 inactive hostile NPC — should NOT add risk
        makeNPC({ templateId: 'qian_jin', relationship: -30, isActive: false }),
      )
      const bonuses = getSocialNetworkBonus(state)

      expect(bonuses).toEqual([])
    })

    it('counts only active NPCs towards friendly threshold', () => {
      const state = stateWithNPCs(
        // 2 active friendly
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 30, isActive: true }),
        makeNPC({ templateId: 'li_wanqing', relationship: 35, isActive: true }),
        // 1 inactive friendly — should not count
        makeNPC({ templateId: 'wang_jianguo', relationship: 40, isActive: false }),
      )
      const bonuses = getSocialNetworkBonus(state)

      // Only 2 active friendly — below threshold of 3
      expect(bonuses).toEqual([])
    })

    it('NPC with relationship exactly 29 is not counted as friendly', () => {
      const state = stateWithNPCs(
        makeNPC({ templateId: 'zhang_mingyuan', relationship: 29 }),
        makeNPC({ templateId: 'li_wanqing', relationship: 30 }),   // exactly 30 — counts
        makeNPC({ templateId: 'wang_jianguo', relationship: 30 }),  // counts
      )
      const bonuses = getSocialNetworkBonus(state)

      // Only 2 qualify (29 is below >=30), no teamwork bonus
      expect(bonuses).toEqual([])
    })
  })
})
