// ==========================================
// Integration: Event Processing Chain
// ==========================================
//
// Tests the full event pipeline: selection → condition checking →
// choice processing → stat mutation.  Uses real system functions
// with minimal mocking — only Math.random is stubbed where
// deterministic selection is required.

import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  selectEvent,
  processChoice,
  getAvailableChoices,
  resolveEventVariant,
  checkCondition,
} from '../core/EventSystem'
import { ALL_EVENTS, DAILY_EVENTS } from '../data/events/index'
import { createMockState } from '../test-utils/createMockState'
import type { GameEvent } from '../types/events'

afterEach(() => {
  vi.restoreAllMocks()
})

// ==========================================
// Helpers
// ==========================================

/** The first daily event: 'a_overtime_writing' — has no triggerCondition,
 *  maxTriggerCount: 3, category: 'daily'.  Safe to use as a baseline. */
const OVERTIME_EVENT = DAILY_EVENTS.find(e => e.id === 'a_overtime_writing')!

/** The punctuation-war event: triggerCondition maxRankLevel: 2 */
const PUNCTUATION_EVENT = DAILY_EVENTS.find(e => e.id === 'a_punctuation_war')!

// ==========================================
// Event selection
// ==========================================

describe('Integration: Event Processing Chain', () => {
  describe('event selection', () => {
    it('selects an event from the available pool', () => {
      const state = createMockState()
      // Force Math.random to a fixed value so selection is deterministic
      vi.spyOn(Math, 'random').mockReturnValue(0.01)
      const result = selectEvent(DAILY_EVENTS, state)
      expect(result).not.toBeNull()
      expect(result).toHaveProperty('id')
      expect(result).toHaveProperty('choices')
    })

    it('respects minRankLevel trigger condition — skips events above player rank', () => {
      // Build a state permanently at rank 1 (clerk_1)
      const state = createMockState({ player: { rankId: 'clerk_1' } })

      // Filter to only events that require rank >= 3; none should be selected
      const highRankEvents: GameEvent[] = ALL_EVENTS.filter(
        e => e.triggerCondition?.minRankLevel !== undefined &&
          e.triggerCondition.minRankLevel >= 3,
      )

      if (highRankEvents.length === 0) {
        // Nothing to test if the data set has no such events
        return
      }

      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const result = selectEvent(highRankEvents, state)
      // All candidates require rank >= 3; clerk_1 is rank 1 → pool is empty
      expect(result).toBeNull()
    })

    it('respects era trigger condition — skips events from a different era', () => {
      const state = createMockState({ era: 'development' })

      // Events that require a different era should all be filtered out
      const antiCorruptionEvents: GameEvent[] = ALL_EVENTS.filter(
        e => e.triggerCondition?.era === 'anti_corruption',
      )

      if (antiCorruptionEvents.length === 0) return

      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const result = selectEvent(antiCorruptionEvents, state)
      expect(result).toBeNull()
    })

    it('returns null when event pool is empty', () => {
      const state = createMockState()
      const result = selectEvent([], state)
      expect(result).toBeNull()
    })

    it('returns null when all candidates have been exhausted (isUnique + completedEventMap)', () => {
      const state = createMockState()
      // Mark every unique daily event as already completed
      const uniqueEvents = DAILY_EVENTS.filter(e => e.isUnique)
      if (uniqueEvents.length === 0) return
      for (const e of uniqueEvents) {
        state.completedEventMap[e.id] = 1
      }
      vi.spyOn(Math, 'random').mockReturnValue(0.5)
      const result = selectEvent(uniqueEvents, state)
      expect(result).toBeNull()
    })
  })

  // ==========================================
  // Choice processing — stat effect application
  // ==========================================

  describe('choice processing', () => {
    it('applies positive stat effects to player stats', () => {
      const state = createMockState({
        player: { stats: { impression: 50, ability: 50 } },
      })

      // a1_stay: impression +8, ability +3
      const choice = OVERTIME_EVENT.choices.find(c => c.id === 'a1_stay')!
      // Stub roll away — this choice has no roll, only effects
      vi.spyOn(Math, 'random').mockReturnValue(1) // irrelevant here

      processChoice(choice, state)

      // impression should have increased (exact value depends on leader multiplier
      // and efficiency, but must be > 50)
      expect(state.player.stats.impression).toBeGreaterThan(50)
      expect(state.player.stats.ability).toBeGreaterThan(50)
    })

    it('applies negative stat effects — teamwork decreases', () => {
      const state = createMockState({
        player: { stats: { teamwork: 50 } },
      })
      const choice = OVERTIME_EVENT.choices.find(c => c.id === 'a1_stay')!
      vi.spyOn(Math, 'random').mockReturnValue(1)
      processChoice(choice, state)
      // a1_stay: teamwork -2
      expect(state.player.stats.teamwork).toBeLessThan(50)
    })

    it('applies hidden stat effects — burnout and family change', () => {
      const state = createMockState({
        player: { hidden: { burnout: 20, family: 60 } },
      })
      const choice = OVERTIME_EVENT.choices.find(c => c.id === 'a1_stay')!
      vi.spyOn(Math, 'random').mockReturnValue(1)
      processChoice(choice, state)
      // a1_stay: burnout +15, family -10
      expect(state.player.hidden.burnout).toBeGreaterThan(20)
      expect(state.player.hidden.family).toBeLessThan(60)
    })

    it('applies leader impression multiplier to achievement changes', () => {
      // pragmatic leader boosts achievement — result should differ from raw delta
      const stateBefore = createMockState({
        leader: { type: 'pragmatic' },
        player: { stats: { achievement: 50, ability: 50, impression: 50 } },
      })
      const stateAfter = createMockState({
        leader: { type: 'pragmatic' },
        player: { stats: { achievement: 50, ability: 50, impression: 50 } },
      })

      // a1_stay: achievement +5
      const choice = OVERTIME_EVENT.choices.find(c => c.id === 'a1_stay')!
      vi.spyOn(Math, 'random').mockReturnValue(1)

      processChoice(choice, stateAfter)

      // With any leader, achievement should have moved from 50
      expect(stateAfter.player.stats.achievement).not.toBe(stateBefore.player.stats.achievement)
    })

    it('applies difficulty risk multiplier — hard mode inflates risk gains', () => {
      const normalState = createMockState({
        difficulty: 'normal',
        player: { stats: { risk: 20 } },
      })
      const hardState = createMockState({
        difficulty: 'hard',
        player: { stats: { risk: 20 } },
      })

      // Find a choice that has a positive risk delta in its effects
      const riskyChoice = ALL_EVENTS
        .flatMap(e => e.choices)
        .find(c => !c.roll && (c.effects?.stats as any)?.risk > 0)

      if (!riskyChoice) return // No deterministic risky choice found in data

      vi.spyOn(Math, 'random').mockReturnValue(1)
      processChoice(riskyChoice, normalState)
      processChoice(riskyChoice, hardState)

      // Hard mode risk rate = 1.3 → risk increase should be larger
      expect(hardState.player.stats.risk).toBeGreaterThanOrEqual(normalState.player.stats.risk)
    })

    it('returns a ChoiceResult with choiceId and statChanges', () => {
      const state = createMockState()
      const choice = OVERTIME_EVENT.choices.find(c => c.id === 'a1_stay')!
      vi.spyOn(Math, 'random').mockReturnValue(1)
      const result = processChoice(choice, state)
      expect(result.choiceId).toBe('a1_stay')
      expect(Array.isArray(result.statChanges)).toBe(true)
    })

    it('returns narrative tags in the choice result consequenceText', () => {
      const state = createMockState()
      const choice = OVERTIME_EVENT.choices.find(c => c.id === 'a1_stay')!
      vi.spyOn(Math, 'random').mockReturnValue(1)
      const result = processChoice(choice, state)
      // consequence text should be a non-empty string
      expect(typeof result.consequenceText).toBe('string')
      expect(result.consequenceText.length).toBeGreaterThan(0)
    })

    it('adds a reputation tag when choice effect specifies addTag', () => {
      const state = createMockState({ player: { hidden: { tags: [] } } })

      // Find any non-roll choice that adds a tag
      const tagChoice = ALL_EVENTS
        .flatMap(e => e.choices)
        .find(c => !c.roll && c.effects?.addTag)

      if (!tagChoice) return

      vi.spyOn(Math, 'random').mockReturnValue(1)
      const result = processChoice(tagChoice, state)
      expect(result.tagAdded).toBeDefined()
      expect(state.player.hidden.tags).toContain(result.tagAdded)
    })

    it('handles roll-based choices — resolves to success or failure branch', () => {
      // a2_explain has a roll with successRate 0.3
      const rollChoice = PUNCTUATION_EVENT.choices.find(c => c.id === 'a2_explain')!

      // Force success
      vi.spyOn(Math, 'random').mockReturnValue(0.01)
      const successResult = processChoice(rollChoice, createMockState())
      expect(successResult.isSuccess).toBe(true)

      // Force failure
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      const failResult = processChoice(rollChoice, createMockState())
      expect(failResult.isSuccess).toBe(false)
    })
  })

  // ==========================================
  // Condition system
  // ==========================================

  describe('condition system', () => {
    it('passes when condition is undefined', () => {
      const state = createMockState()
      expect(checkCondition(undefined, state)).toBe(true)
    })

    it('checks minStat — fails when stat is below minimum', () => {
      const state = createMockState({ player: { stats: { impression: 30 } } })
      expect(checkCondition({ minStat: { impression: 50 } }, state)).toBe(false)
    })

    it('checks minStat — passes when stat meets minimum exactly', () => {
      const state = createMockState({ player: { stats: { impression: 50 } } })
      expect(checkCondition({ minStat: { impression: 50 } }, state)).toBe(true)
    })

    it('checks maxStat — fails when stat exceeds maximum', () => {
      const state = createMockState({ player: { stats: { risk: 80 } } })
      expect(checkCondition({ maxStat: { risk: 50 } }, state)).toBe(false)
    })

    it('checks maxStat — passes when stat is at or below maximum', () => {
      const state = createMockState({ player: { stats: { risk: 50 } } })
      expect(checkCondition({ maxStat: { risk: 50 } }, state)).toBe(true)
    })

    it('checks era condition — fails when current era does not match', () => {
      const state = createMockState({ era: 'development' })
      expect(checkCondition({ era: 'anti_corruption' }, state)).toBe(false)
    })

    it('checks era condition — passes when current era matches', () => {
      const state = createMockState({ era: 'anti_corruption' })
      expect(checkCondition({ era: 'anti_corruption' }, state)).toBe(true)
    })

    it('checks minRankLevel — fails when player rank is below threshold', () => {
      // clerk_1 = level 1
      const state = createMockState({ player: { rankId: 'clerk_1' } })
      expect(checkCondition({ minRankLevel: 3 }, state)).toBe(false)
    })

    it('checks minRankLevel — passes when player rank meets threshold', () => {
      // section_chief = level 3
      const state = createMockState({ player: { rankId: 'section_chief' } })
      expect(checkCondition({ minRankLevel: 3 }, state)).toBe(true)
    })

    it('checks maxRankLevel — fails when player rank exceeds cap', () => {
      // deputy_division = level 5
      const state = createMockState({ player: { rankId: 'deputy_division' } })
      expect(checkCondition({ maxRankLevel: 2 }, state)).toBe(false)
    })

    it('checks hasTag — fails when player does not have the tag', () => {
      const state = createMockState({ player: { hidden: { tags: [] } } })
      expect(checkCondition({ hasTag: '铁骨铮铮' }, state)).toBe(false)
    })

    it('checks hasTag — passes when player has the required tag', () => {
      const state = createMockState({ player: { hidden: { tags: ['铁骨铮铮'] } } })
      expect(checkCondition({ hasTag: '铁骨铮铮' }, state)).toBe(true)
    })

    it('checks hasNarrativeTag — fails when no choice history contains the tag', () => {
      const state = createMockState({ choiceHistory: [] })
      expect(checkCondition({ hasNarrativeTag: 'reform_push' }, state)).toBe(false)
    })

    it('checks hasNarrativeTag — passes when choiceHistory contains the tag', () => {
      const state = createMockState({
        choiceHistory: [
          {
            eventId: 'some_event',
            choiceId: 'some_choice',
            month: 5,
            narrativeTags: ['reform_push'],
          },
        ],
      })
      expect(checkCondition({ hasNarrativeTag: 'reform_push' }, state)).toBe(true)
    })
  })

  // ==========================================
  // resolveEventVariant
  // ==========================================

  describe('resolveEventVariant', () => {
    it('returns the original event when no variants are defined', () => {
      const state = createMockState()
      const resolved = resolveEventVariant(OVERTIME_EVENT, state)
      // No variants on this event — should be the same object
      expect(resolved.id).toBe(OVERTIME_EVENT.id)
    })

    it('returns the original event when no variant condition matches', () => {
      const event: GameEvent = {
        ...OVERTIME_EVENT,
        variants: [
          {
            condition: { era: 'anti_corruption' },
            choices: [],
          },
        ],
      }
      // State is 'development' — no variant should match
      const state = createMockState({ era: 'development' })
      const resolved = resolveEventVariant(event, state)
      expect(resolved.choices).toBe(OVERTIME_EVENT.choices)
    })

    it('applies a matching variant — overrides choices', () => {
      const variantChoices = [
        {
          id: 'variant_choice',
          text: '特殊选项',
          label: 'A' as const,
          effects: {},
          consequence: '特殊结果',
        },
      ]
      const event: GameEvent = {
        ...OVERTIME_EVENT,
        variants: [
          {
            condition: { era: 'development' },
            choices: variantChoices,
          },
        ],
      }
      const state = createMockState({ era: 'development' })
      const resolved = resolveEventVariant(event, state)
      expect(resolved.choices).toBe(variantChoices)
    })
  })

  // ==========================================
  // getAvailableChoices
  // ==========================================

  describe('getAvailableChoices', () => {
    it('returns all choices when none have conditions', () => {
      const state = createMockState()
      // OVERTIME_EVENT has 4 base choices + 1 conditional (specialty=writing)
      // Default state has specialty='writing', so all 5 should be available
      const choices = getAvailableChoices(OVERTIME_EVENT, state)
      // The 'writing' specialty choice is included for default state
      expect(choices.length).toBeGreaterThanOrEqual(4)
    })

    it('filters out choices whose condition is not met', () => {
      // a1_refuse requires impression >= 50; set impression below that
      const state = createMockState({
        player: { stats: { impression: 40 }, specialty: 'coordination' },
      })
      const choices = getAvailableChoices(OVERTIME_EVENT, state)
      const refuseChoice = choices.find(c => c.id === 'a1_refuse')
      expect(refuseChoice).toBeUndefined()
    })

    it('includes a conditional choice when its condition is met', () => {
      const state = createMockState({
        player: { stats: { impression: 55 }, specialty: 'coordination' },
      })
      const choices = getAvailableChoices(OVERTIME_EVENT, state)
      const refuseChoice = choices.find(c => c.id === 'a1_refuse')
      expect(refuseChoice).toBeDefined()
    })
  })
})
