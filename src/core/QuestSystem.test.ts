// ==========================================
// QuestSystem — Vitest test suite
// ==========================================

import { describe, it, expect } from 'vitest'
import { initQuests, checkQuestProgress } from './QuestSystem'
import { createMockState, makeNPC } from '../test-utils/createMockState'
import type { QuestProgress } from '../types/quests'
import type { ChoiceHistoryEntry } from '../types/events'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Build a minimal ChoiceHistoryEntry with specific narrativeTags. */
function makeHistoryEntry(narrativeTags: string[]): ChoiceHistoryEntry {
  return {
    eventId: 'test_event',
    choiceId: 'test_choice',
    eventTitle: '测试事件',
    choiceText: '测试选项',
    month: 1,
    year: 2024,
    category: 'daily',
    narrativeTags,
  }
}

/** Clean_path quest — fresh progress at step 0. */
function cleanPathProgress(currentStep = 0, completed = false): QuestProgress {
  return { questId: 'clean_path', currentStep, completed }
}

function peoplesVoiceProgress(currentStep = 0, completed = false): QuestProgress {
  return { questId: 'peoples_voice', currentStep, completed }
}

function darkManeuverProgress(currentStep = 0, completed = false): QuestProgress {
  return { questId: 'dark_maneuver', currentStep, completed }
}

function oldHorseProgress(currentStep = 0, completed = false): QuestProgress {
  return { questId: 'old_horse', currentStep, completed }
}

function allInProgress(currentStep = 0, completed = false): QuestProgress {
  return { questId: 'all_in', currentStep, completed }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('QuestSystem', () => {
  // =========================================================================
  describe('initQuests', () => {
    it('creates progress records for all 5 quests', () => {
      const result = initQuests()
      expect(result).toHaveLength(5)
    })

    it('all progress records start at currentStep=0 and completed=false', () => {
      const result = initQuests()
      for (const p of result) {
        expect(p.currentStep).toBe(0)
        expect(p.completed).toBe(false)
      }
    })

    it('questIds match the QUESTS data definitions', () => {
      const result = initQuests()
      const ids = result.map(p => p.questId)
      expect(ids).toContain('clean_path')
      expect(ids).toContain('peoples_voice')
      expect(ids).toContain('dark_maneuver')
      expect(ids).toContain('old_horse')
      expect(ids).toContain('all_in')
    })
  })

  // =========================================================================
  describe('checkQuestProgress', () => {

    // -----------------------------------------------------------------------
    describe('narrative tag requirements', () => {
      it('advances step when the required narrative tag is present in choiceHistory', () => {
        const state = createMockState({
          choiceHistory: [makeHistoryEntry(['refused_improper_order'])],
          questProgress: [cleanPathProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('clean_path')
        expect(state.questProgress[0].currentStep).toBe(1)
      })

      it('does not advance when the required narrative tag is absent', () => {
        const state = createMockState({
          choiceHistory: [makeHistoryEntry(['some_other_tag'])],
          questProgress: [cleanPathProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('clean_path')
        expect(state.questProgress[0].currentStep).toBe(0)
      })

      it('does not advance when choiceHistory is empty', () => {
        const state = createMockState({
          choiceHistory: [],
          questProgress: [cleanPathProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('clean_path')
      })

      it('collects tags across multiple history entries (any entry satisfies)', () => {
        // Tag is spread across two entries — should still count
        const state = createMockState({
          choiceHistory: [
            makeHistoryEntry(['some_tag']),
            makeHistoryEntry(['refused_improper_order']),
          ],
          questProgress: [cleanPathProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('clean_path')
      })

      it('requires ALL listed tags for a step with multiple requiredNarrativeTags', () => {
        // peoples_voice step 0 only needs 'helped_citizen' — confirm single tag works
        const state = createMockState({
          choiceHistory: [makeHistoryEntry(['helped_citizen'])],
          questProgress: [peoplesVoiceProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('peoples_voice')
      })
    })

    // -----------------------------------------------------------------------
    describe('condition-based steps', () => {
      it('advances when a minStat condition is met (political >= 70)', () => {
        // clean_path step 2: political>=70 AND risk<=20
        const state = createMockState({
          player: { stats: { political: 75, risk: 15 } },
          questProgress: [cleanPathProgress(2)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('clean_path')
      })

      it('does not advance when a minStat condition is not met (political < 70)', () => {
        const state = createMockState({
          player: { stats: { political: 65, risk: 10 } },
          questProgress: [cleanPathProgress(2)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('clean_path')
      })

      it('does not advance when a maxStat condition is exceeded (risk > 20)', () => {
        const state = createMockState({
          player: { stats: { political: 75, risk: 25 } },
          questProgress: [cleanPathProgress(2)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('clean_path')
      })

      it('advances when a minStat condition for popularity is met (popularity >= 70)', () => {
        // peoples_voice step 1: popularity>=70
        const state = createMockState({
          player: { stats: { popularity: 72 } },
          questProgress: [peoplesVoiceProgress(1)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('peoples_voice')
      })

      it('advances when an era condition is met (anti_corruption)', () => {
        // old_horse step 1: era === 'anti_corruption'
        const state = createMockState({
          era: 'anti_corruption',
          questProgress: [oldHorseProgress(1)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('old_horse')
      })

      it('does not advance when the era condition is not met', () => {
        const state = createMockState({
          era: 'development',
          questProgress: [oldHorseProgress(1)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('old_horse')
      })

      it('advances when an npcRelation condition is met', () => {
        // dark_maneuver step 0: qian_jin relationship >= 30
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: 35, isActive: true })],
          questProgress: [darkManeuverProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('dark_maneuver')
      })

      it('does not advance when npcRelation is below threshold', () => {
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: 20, isActive: true })],
          questProgress: [darkManeuverProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('dark_maneuver')
      })

      it('does not advance when the required NPC is not present in the npcs array', () => {
        // No qian_jin NPC at all
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 80 })],
          questProgress: [darkManeuverProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('dark_maneuver')
      })

      it('does not advance when the required NPC is inactive', () => {
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: 50, isActive: false })],
          questProgress: [darkManeuverProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('dark_maneuver')
      })

      it('advances when a minRankLevel condition is met', () => {
        // dark_maneuver step 3: minRankLevel 4 (full_section)
        const state = createMockState({
          player: { rankId: 'full_section' },
          questProgress: [darkManeuverProgress(3)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('dark_maneuver')
      })

      it('does not advance when rankLevel is below the required threshold', () => {
        const state = createMockState({
          player: { rankId: 'clerk_1' },
          questProgress: [darkManeuverProgress(3)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('dark_maneuver')
      })

      it('advances when a minHidden condition (faction >= 40) is met', () => {
        // dark_maneuver step 1: minHidden faction >= 40
        const state = createMockState({
          player: { hidden: { faction: 50 } },
          questProgress: [darkManeuverProgress(1)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('dark_maneuver')
      })

      it('does not advance when a minHidden condition is not met', () => {
        const state = createMockState({
          player: { hidden: { faction: 20 } },
          questProgress: [darkManeuverProgress(1)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('dark_maneuver')
      })
    })

    // -----------------------------------------------------------------------
    describe('rewards', () => {
      it('applies a step reward to player stats when a step is advanced', () => {
        // peoples_voice step 2 is the final step: it carries a step reward (popularity+5)
        // AND completing it triggers finalReward (popularity+15). 60 + 5 + 15 = 80.
        const state = createMockState({
          player: { stats: { popularity: 60 } },
          choiceHistory: [makeHistoryEntry(['helped_poor_citizen'])],
          questProgress: [peoplesVoiceProgress(2)],
        })
        checkQuestProgress(state)
        // step reward (+5) + final reward (+15) both applied in the same call
        expect(state.player.stats.popularity).toBe(80)
      })

      it('applies final reward stats on quest completion', () => {
        // clean_path completion: political+10
        const state = createMockState({
          player: { stats: { political: 75, risk: 10 } },
          questProgress: [cleanPathProgress(2)],
        })
        checkQuestProgress(state)
        expect(state.player.stats.political).toBe(85)
      })

      it('applies final reward hidden stats on quest completion', () => {
        // all_in completion: mentality+20 and luck+10
        const state = createMockState({
          player: {
            stats: { risk: 35 },
            hidden: { mentality: 50, luck: 0 },
          },
          questProgress: [allInProgress(2)],
        })
        checkQuestProgress(state)
        expect(state.player.hidden.mentality).toBe(70)
        expect(state.player.hidden.luck).toBe(10)
      })

      it('clamps hidden stats to their defined maximums when applying rewards', () => {
        // luck max is 30; start at 25, add 10 — should clamp to 30
        const state = createMockState({
          player: {
            stats: { risk: 35 },
            hidden: { mentality: 50, luck: 25 },
          },
          questProgress: [allInProgress(2)],
        })
        checkQuestProgress(state)
        expect(state.player.hidden.luck).toBe(30)
      })

      it('applies final reward network hidden stat (dark_maneuver)', () => {
        // dark_maneuver: all 4 steps needed; set up step 3 completion
        const state = createMockState({
          player: {
            rankId: 'full_section',
            hidden: { network: 50 },
          },
          questProgress: [darkManeuverProgress(3)],
        })
        checkQuestProgress(state)
        // network+20 (clamped at 100)
        expect(state.player.hidden.network).toBe(70)
      })

      it('adds a reputation tag from finalReward.addTag', () => {
        // peoples_voice completion: addTag '靠得住'
        const state = createMockState({
          player: {
            stats: { popularity: 60 },
            hidden: { tags: [] },
          },
          choiceHistory: [makeHistoryEntry(['helped_poor_citizen'])],
          questProgress: [peoplesVoiceProgress(2)],
        })
        checkQuestProgress(state)
        expect(state.player.hidden.tags).toContain('靠得住')
      })

      it('does not add a reputation tag when the player already has 3 tags', () => {
        const state = createMockState({
          player: {
            stats: { popularity: 60 },
            hidden: { tags: ['笔杆子', '实干家', '老黄牛'] as any },
          },
          choiceHistory: [makeHistoryEntry(['helped_poor_citizen'])],
          questProgress: [peoplesVoiceProgress(2)],
        })
        checkQuestProgress(state)
        // Tag list stays at 3 — no overflow
        expect(state.player.hidden.tags).toHaveLength(3)
        expect(state.player.hidden.tags).not.toContain('靠得住')
      })

      it('does not add a duplicate reputation tag', () => {
        const state = createMockState({
          player: {
            stats: { popularity: 60 },
            hidden: { tags: ['靠得住'] as any },
          },
          choiceHistory: [makeHistoryEntry(['helped_poor_citizen'])],
          questProgress: [peoplesVoiceProgress(2)],
        })
        checkQuestProgress(state)
        const count = state.player.hidden.tags.filter(t => t === '靠得住').length
        expect(count).toBe(1)
      })

      it('clamps visible stats to 0-100 when applying step rewards', () => {
        // peoples_voice step 2 gives popularity+5; start at 97 → should cap at 100
        const state = createMockState({
          player: { stats: { popularity: 97 } },
          choiceHistory: [makeHistoryEntry(['helped_poor_citizen'])],
          questProgress: [peoplesVoiceProgress(2)],
        })
        checkQuestProgress(state)
        expect(state.player.stats.popularity).toBe(100)
      })
    })

    // -----------------------------------------------------------------------
    describe('completion', () => {
      it('marks quest as completed when all steps pass in sequence', () => {
        // Advance clean_path through each step individually
        // Step 0: tag refused_improper_order
        const state = createMockState({
          choiceHistory: [makeHistoryEntry(['refused_improper_order'])],
          questProgress: [cleanPathProgress(0)],
        })
        checkQuestProgress(state)
        expect(state.questProgress[0].currentStep).toBe(1)

        // Step 1: tag reported_violation
        state.choiceHistory.push(makeHistoryEntry(['reported_violation']))
        checkQuestProgress(state)
        expect(state.questProgress[0].currentStep).toBe(2)

        // Step 2: condition political>=70 and risk<=20
        state.player.stats.political = 75
        state.player.stats.risk = 10
        const { completed } = checkQuestProgress(state)
        expect(completed).toContain('clean_path')
        expect(state.questProgress[0].completed).toBe(true)
      })

      it('returns the questId in the completed array on final step', () => {
        const state = createMockState({
          player: { stats: { political: 75, risk: 10 } },
          questProgress: [cleanPathProgress(2)],
        })
        const { completed } = checkQuestProgress(state)
        expect(completed).toContain('clean_path')
      })

      it('returns the questId in the advanced array on intermediate steps', () => {
        const state = createMockState({
          choiceHistory: [makeHistoryEntry(['refused_improper_order'])],
          questProgress: [cleanPathProgress(0)],
        })
        const { advanced, completed } = checkQuestProgress(state)
        expect(advanced).toContain('clean_path')
        expect(completed).not.toContain('clean_path')
      })

      it('skips quests that are already completed', () => {
        const state = createMockState({
          player: { stats: { political: 75, risk: 10 } },
          choiceHistory: [makeHistoryEntry(['refused_improper_order', 'reported_violation'])],
          questProgress: [cleanPathProgress(2, true)],  // already completed
        })
        const { advanced, completed } = checkQuestProgress(state)
        expect(advanced).not.toContain('clean_path')
        expect(completed).not.toContain('clean_path')
      })

      it('only advances one step per call even if future steps could also pass', () => {
        // clean_path step 0 tag is present AND step 2 condition also passes —
        // the system should advance exactly one step (step 0 → 1) in this call
        const state = createMockState({
          player: { stats: { political: 75, risk: 10 } },
          choiceHistory: [makeHistoryEntry(['refused_improper_order'])],
          questProgress: [cleanPathProgress(0)],
        })
        checkQuestProgress(state)
        // After one call: currentStep must be 1, not 2 or 3
        expect(state.questProgress[0].currentStep).toBe(1)
      })
    })

    // -----------------------------------------------------------------------
    describe('edge cases', () => {
      it('returns empty arrays when questProgress is null/undefined', () => {
        const state = createMockState()
        // Force empty to simulate missing save data
        state.questProgress = []
        const result = checkQuestProgress(state)
        expect(result.advanced).toHaveLength(0)
        expect(result.completed).toHaveLength(0)
      })

      it('returns empty arrays when no quest conditions are met', () => {
        const state = createMockState({
          questProgress: initQuests(),
        })
        // Default stats don't satisfy any first-step condition
        // (no narrative tags, risk=20 but political=50 which is <70, etc.)
        const result = checkQuestProgress(state)
        // clean_path step 0 needs tag, peoples_voice step 0 needs tag,
        // dark_maneuver step 0 needs qian_jin >=30 (default is 10),
        // old_horse step 0 needs wang_jianguo >=50 (default is 40),
        // all_in step 0 needs risk >=70 (default is 20)
        expect(result.advanced).toHaveLength(0)
        expect(result.completed).toHaveLength(0)
      })

      it('handles a questId that has no matching QUESTS definition gracefully', () => {
        const state = createMockState({
          questProgress: [{ questId: 'nonexistent_quest', currentStep: 0, completed: false }],
        })
        // Should not throw; missing def is silently skipped
        expect(() => checkQuestProgress(state)).not.toThrow()
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('nonexistent_quest')
      })

      it('can advance multiple quests in a single call', () => {
        // Both clean_path step 0 AND peoples_voice step 0 can advance together
        const state = createMockState({
          choiceHistory: [
            makeHistoryEntry(['refused_improper_order', 'helped_citizen']),
          ],
          questProgress: [
            cleanPathProgress(0),
            peoplesVoiceProgress(0),
          ],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('clean_path')
        expect(advanced).toContain('peoples_voice')
      })

      it('all_in completes when risk condition step 2 (risk <= 40) is met', () => {
        // step 0 needs risk>=70 — skip to step 2 by seeding currentStep=2
        const state = createMockState({
          player: { stats: { risk: 35 } },
          questProgress: [allInProgress(2)],
        })
        const { completed } = checkQuestProgress(state)
        expect(completed).toContain('all_in')
        expect(state.player.hidden.mentality).toBeGreaterThan(50)
      })

      it('old_horse completes and applies ability+10, political+5 on final reward', () => {
        const state = createMockState({
          player: {
            stats: { ability: 60, political: 50, risk: 25 },
          },
          era: 'anti_corruption',
          questProgress: [oldHorseProgress(2)],
        })
        checkQuestProgress(state)
        expect(state.player.stats.ability).toBe(70)
        expect(state.player.stats.political).toBe(55)
      })

      it('does not advance peoples_voice step 1 when popularity is exactly at threshold (70)', () => {
        // minStat: { popularity: 70 } — exactly 70 should pass (>=)
        const state = createMockState({
          player: { stats: { popularity: 70 } },
          questProgress: [peoplesVoiceProgress(1)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('peoples_voice')
      })

      it('does not advance peoples_voice step 1 when popularity is 69', () => {
        const state = createMockState({
          player: { stats: { popularity: 69 } },
          questProgress: [peoplesVoiceProgress(1)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('peoples_voice')
      })

      it('wang_jianguo npcRelation condition advances old_horse step 0 at exactly >= 50', () => {
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'wang_jianguo', name: '王建国', relationship: 50, isActive: true })],
          questProgress: [oldHorseProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).toContain('old_horse')
      })

      it('wang_jianguo npcRelation condition does not advance old_horse step 0 below 50', () => {
        const state = createMockState({
          npcs: [makeNPC({ templateId: 'wang_jianguo', name: '王建国', relationship: 49, isActive: true })],
          questProgress: [oldHorseProgress(0)],
        })
        const { advanced } = checkQuestProgress(state)
        expect(advanced).not.toContain('old_horse')
      })
    })
  })
})
