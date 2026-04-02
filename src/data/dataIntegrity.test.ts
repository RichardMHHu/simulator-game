// ==========================================
// Data Integrity Tests
// Validates all game data files for structural correctness,
// referential integrity, and type consistency.
//
// Rules:
//   - Import actual game data; no mocking
//   - If a test finds a real bug, use it.skip + a comment explaining what is broken
//   - Never modify data files to make tests pass
// ==========================================

import { describe, it, expect } from 'vitest'

// ── Data imports ─────────────────────────────────────────────────────────────
import { ALL_EVENTS, DAILY_EVENTS, LIFE_CHOICE_EVENTS, EMOTIONAL_EVENTS, FATE_EVENTS, ERA_EVENTS, LEADER_EVENTS, NPC_RANDOM_EVENTS, NPC_STORY_ARC_EVENTS, originSpecialtyEvents } from './events/index'
import { ALL_ACTIONS } from './actions'
import { NPC_TEMPLATES } from './npcs'
import { ENDINGS } from './endings'
import { RANKS } from './ranks'
import { ERAS } from './eras'
import { ACHIEVEMENTS } from './achievements'

// ── Type imports ──────────────────────────────────────────────────────────────
import type { GameEvent, EventChoice } from '../types/events'
import type { EndingType, EraType, StatKey } from '../types/game'

// ── Constants ─────────────────────────────────────────────────────────────────

const VALID_STAT_KEYS: StatKey[] = [
  'health', 'political', 'impression', 'popularity',
  'teamwork', 'ability', 'achievement', 'risk',
]

const VALID_HIDDEN_KEYS = [
  'faction', 'burnout', 'network', 'orgScore',
  'discipline', 'family', 'luck', 'mentality', 'stains',
]

const VALID_ERA_TYPES: EraType[] = [
  'development', 'transition', 'anti_corruption', 'new_normal', 'digital',
]

// All valid ending types as declared in game.ts
const ALL_ENDING_TYPES: EndingType[] = [
  'sky_high', 'pillar', 'safe_landing', 'unrecognized', 'fallen', 'burnout',
  'resigned', 'hidden_sage', 'peoples_servant', 'reformer', 'dream',
  'sidelined', 'pyrrhic_victory', 'perfect_life', 'road_not_taken',
]

const VALID_ORIGINS = ['exam', 'selection', 'military', 'connection', 'transfer', 'grassroots']
const VALID_SPECIALTIES = ['writing', 'execution', 'social', 'technical', 'flattery', 'coordination', 'research']
const VALID_LEADER_TYPES = ['pragmatic', 'relationship', 'academic', 'passive', 'new_broom', 'parachute']
const VALID_CATEGORIES = ['daily', 'life_choice', 'emotional', 'fate']

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Build a Set of all event IDs across ALL_EVENTS for cross-reference checks */
function buildEventIdSet(): Set<string> {
  return new Set(ALL_EVENTS.map(e => e.id))
}

/** Collect all eventIds referenced in delayedConsequence.eventId across every choice */
function collectDelayedEventRefs(events: GameEvent[]): Array<{ sourceEventId: string; refEventId: string }> {
  const refs: Array<{ sourceEventId: string; refEventId: string }> = []
  for (const event of events) {
    const allChoices = collectAllChoices(event)
    for (const choice of allChoices) {
      if (choice.delayedConsequence?.eventId) {
        refs.push({ sourceEventId: event.id, refEventId: choice.delayedConsequence.eventId })
      }
    }
  }
  return refs
}

/** Flatten choices from event + all variants */
function collectAllChoices(event: GameEvent): EventChoice[] {
  const choices = [...event.choices]
  if (event.variants) {
    for (const variant of event.variants) {
      choices.push(...variant.choices)
    }
  }
  return choices
}

// ==========================================
// 1. EVENT DATA — Required fields
// ==========================================

describe('Event data — required fields', () => {
  it('every event has a non-empty string id', () => {
    const bad = ALL_EVENTS.filter(e => !e.id || typeof e.id !== 'string' || e.id.trim() === '')
    expect(bad.map(e => e.id)).toEqual([])
  })

  it('every event has a non-empty string title', () => {
    const bad = ALL_EVENTS.filter(e => !e.title || typeof e.title !== 'string' || e.title.trim() === '')
    expect(bad.map(e => e.id)).toEqual([])
  })

  it('every event has a non-empty string description', () => {
    const bad = ALL_EVENTS.filter(e => !e.description || typeof e.description !== 'string' || e.description.trim() === '')
    expect(bad.map(e => e.id)).toEqual([])
  })

  it('every event has a choices array with at least one choice', () => {
    const bad = ALL_EVENTS.filter(e => !Array.isArray(e.choices) || e.choices.length === 0)
    expect(bad.map(e => e.id)).toEqual([])
  })

  it('every event has a valid category', () => {
    const bad = ALL_EVENTS.filter(e => !VALID_CATEGORIES.includes(e.category))
    expect(bad.map(e => ({ id: e.id, category: e.category }))).toEqual([])
  })

  it('every event has a numeric triggerWeight > 0', () => {
    const bad = ALL_EVENTS.filter(e => typeof e.triggerWeight !== 'number' || e.triggerWeight <= 0)
    expect(bad.map(e => ({ id: e.id, triggerWeight: e.triggerWeight }))).toEqual([])
  })
})

// ==========================================
// 2. EVENT DATA — Choice required fields
// ==========================================

describe('Event data — choice required fields', () => {
  it('every choice has a non-empty string id', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.id || typeof choice.id !== 'string' || choice.id.trim() === '') {
          bad.push(`event=${event.id}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('every choice has a non-empty string text', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.text || typeof choice.text !== 'string' || choice.text.trim() === '') {
          bad.push(`event=${event.id} choice=${choice.id}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('every choice has a non-empty string consequence (unless it uses roll, which provides successText/failureText)', () => {
    // When a choice has a roll, EventSystem.ts overwrites consequenceText with roll.successText or
    // roll.failureText. So consequence is technically unused for roll-only choices and may be ''.
    // The type comment says "二选一" but '' is allowed in practice.
    // KNOWN DATA GAP: arc_zm2_allout and arc_zp_compete have consequence:'' — this is intentional
    // because their roll provides successText/failureText. Non-roll choices MUST have a consequence.
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        // Skip roll-only choices — they rely on roll.successText / roll.failureText
        if (choice.roll && !choice.effects) continue
        if (!choice.consequence || typeof choice.consequence !== 'string' || choice.consequence.trim() === '') {
          bad.push(`event=${event.id} choice=${choice.id}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('every choice has a label field', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.label || typeof choice.label !== 'string') {
          bad.push(`event=${event.id} choice=${choice.id}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 3. EVENT DATA — Uniqueness
// ==========================================

describe('Event data — ID uniqueness', () => {
  it('all event IDs are globally unique across all event files', () => {
    // BUG: `c_thank_you_letter` is defined twice in emotionalEvents.ts:
    //   - Line ~757: Event C14 "收到群众感谢信" (triggerCondition: minRankLevel: 2)
    //   - Line ~1551: Event C28 "感谢信" (different description, no triggerCondition)
    // The duplicate ID means EventSystem will always match the first one; C28 is unreachable.
    // FIX (for Frontend Dev): Rename the C28 event ID to 'c_thank_you_letter_2' or similar.
    const seen = new Map<string, number>()
    for (const event of ALL_EVENTS) {
      seen.set(event.id, (seen.get(event.id) ?? 0) + 1)
    }
    const duplicates = [...seen.entries()].filter(([, count]) => count > 1).map(([id]) => id)
    expect(duplicates).toEqual([])
  })

  it('total event count matches sum of all sub-arrays', () => {
    const expected =
      DAILY_EVENTS.length +
      LIFE_CHOICE_EVENTS.length +
      EMOTIONAL_EVENTS.length +
      FATE_EVENTS.length +
      ERA_EVENTS.length +
      LEADER_EVENTS.length +
      NPC_RANDOM_EVENTS.length +
      NPC_STORY_ARC_EVENTS.length +
      originSpecialtyEvents.length
    expect(ALL_EVENTS.length).toBe(expected)
  })

  it('choice IDs are unique within each event (including variants)', () => {
    const eventsWithDups: string[] = []
    for (const event of ALL_EVENTS) {
      const allChoices = collectAllChoices(event)
      const ids = allChoices.map(c => c.id)
      const unique = new Set(ids)
      if (unique.size !== ids.length) {
        eventsWithDups.push(event.id)
      }
    }
    expect(eventsWithDups).toEqual([])
  })
})

// ==========================================
// 4. EVENT DATA — Stat key validity
// ==========================================

describe('Event data — stat keys in effects are valid', () => {
  it('choice.effects.stats only references valid PlayerStats keys', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const stats = choice.effects?.stats ?? {}
        for (const key of Object.keys(stats)) {
          if (!VALID_STAT_KEYS.includes(key as StatKey)) {
            bad.push(`event=${event.id} choice=${choice.id} invalidStat=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.effects.hidden only references valid HiddenStats keys (excluding tags)', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const hidden = choice.effects?.hidden ?? {}
        for (const key of Object.keys(hidden)) {
          if (!VALID_HIDDEN_KEYS.includes(key)) {
            bad.push(`event=${event.id} choice=${choice.id} invalidHiddenKey=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.roll.successEffects.stats only references valid PlayerStats keys', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.roll) continue
        const stats = choice.roll.successEffects?.stats ?? {}
        for (const key of Object.keys(stats)) {
          if (!VALID_STAT_KEYS.includes(key as StatKey)) {
            bad.push(`event=${event.id} choice=${choice.id} successEffects invalidStat=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.roll.failureEffects.stats only references valid PlayerStats keys', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.roll) continue
        const stats = choice.roll.failureEffects?.stats ?? {}
        for (const key of Object.keys(stats)) {
          if (!VALID_STAT_KEYS.includes(key as StatKey)) {
            bad.push(`event=${event.id} choice=${choice.id} failureEffects invalidStat=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.roll.successEffects.hidden only references valid HiddenStats keys', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.roll) continue
        const hidden = choice.roll.successEffects?.hidden ?? {}
        for (const key of Object.keys(hidden)) {
          if (!VALID_HIDDEN_KEYS.includes(key)) {
            bad.push(`event=${event.id} choice=${choice.id} successEffects invalidHiddenKey=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.roll.failureEffects.hidden only references valid HiddenStats keys', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.roll) continue
        const hidden = choice.roll.failureEffects?.hidden ?? {}
        for (const key of Object.keys(hidden)) {
          if (!VALID_HIDDEN_KEYS.includes(key)) {
            bad.push(`event=${event.id} choice=${choice.id} failureEffects invalidHiddenKey=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('delayedConsequence.effects.stats only references valid PlayerStats keys', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const dc = choice.delayedConsequence
        if (!dc) continue
        const stats = dc.effects?.stats ?? {}
        for (const key of Object.keys(stats)) {
          if (!VALID_STAT_KEYS.includes(key as StatKey)) {
            bad.push(`event=${event.id} choice=${choice.id} delayedConsequence invalidStat=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('delayedConsequence.effects.hidden only references valid HiddenStats keys', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const dc = choice.delayedConsequence
        if (!dc) continue
        const hidden = dc.effects?.hidden ?? {}
        for (const key of Object.keys(hidden)) {
          if (!VALID_HIDDEN_KEYS.includes(key)) {
            bad.push(`event=${event.id} choice=${choice.id} delayedConsequence invalidHiddenKey=${key}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 5. EVENT DATA — Trigger condition validity
// ==========================================

describe('Event data — triggerCondition field validity', () => {
  it('triggerCondition.era references a valid EraType', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      const era = event.triggerCondition?.era
      if (era && !VALID_ERA_TYPES.includes(era)) {
        bad.push(`event=${event.id} era=${era}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('triggerCondition.minRankLevel is between 1 and 7 when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      const v = event.triggerCondition?.minRankLevel
      if (v !== undefined && (v < 1 || v > 7 || !Number.isInteger(v))) {
        bad.push(`event=${event.id} minRankLevel=${v}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('triggerCondition.maxRankLevel is between 1 and 7 when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      const v = event.triggerCondition?.maxRankLevel
      if (v !== undefined && (v < 1 || v > 7 || !Number.isInteger(v))) {
        bad.push(`event=${event.id} maxRankLevel=${v}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('triggerCondition.leaderType references a valid LeaderType when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      const lt = event.triggerCondition?.leaderType
      if (lt && !VALID_LEADER_TYPES.includes(lt)) {
        bad.push(`event=${event.id} leaderType=${lt}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('triggerCondition.origin references valid CharacterOrigin values when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      const origin = event.triggerCondition?.origin
      if (!origin) continue
      const origins = Array.isArray(origin) ? origin : [origin]
      for (const o of origins) {
        if (!VALID_ORIGINS.includes(o)) {
          bad.push(`event=${event.id} origin=${o}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('triggerCondition.specialty references valid Specialty values when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      const spec = event.triggerCondition?.specialty
      if (!spec) continue
      const specs = Array.isArray(spec) ? spec : [spec]
      for (const s of specs) {
        if (!VALID_SPECIALTIES.includes(s)) {
          bad.push(`event=${event.id} specialty=${s}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.condition.origin references valid CharacterOrigin values when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const origin = choice.condition?.origin
        if (!origin) continue
        const origins = Array.isArray(origin) ? origin : [origin]
        for (const o of origins) {
          if (!VALID_ORIGINS.includes(o)) {
            bad.push(`event=${event.id} choice=${choice.id} origin=${o}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.condition.specialty references valid Specialty values when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const spec = choice.condition?.specialty
        if (!spec) continue
        const specs = Array.isArray(spec) ? spec : [spec]
        for (const s of specs) {
          if (!VALID_SPECIALTIES.includes(s)) {
            bad.push(`event=${event.id} choice=${choice.id} specialty=${s}`)
          }
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.condition.minRankLevel is between 1 and 7 when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const v = choice.condition?.minRankLevel
        if (v !== undefined && (v < 1 || v > 7 || !Number.isInteger(v))) {
          bad.push(`event=${event.id} choice=${choice.id} minRankLevel=${v}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choice.condition.era references valid EraType when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const era = choice.condition?.era
        if (era && !VALID_ERA_TYPES.includes(era)) {
          bad.push(`event=${event.id} choice=${choice.id} era=${era}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 6. EVENT DATA — delayedConsequence referential integrity
// ==========================================

describe('Event data — delayedConsequence.eventId references', () => {
  it('all delayedConsequence.eventId values point to an existing event ID', () => {
    const allIds = buildEventIdSet()
    const refs = collectDelayedEventRefs(ALL_EVENTS)
    const broken = refs.filter(r => !allIds.has(r.refEventId))
    expect(broken).toEqual([])
  })

  it('delayedConsequence.monthsLater is a positive integer when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const dc = choice.delayedConsequence
        if (!dc) continue
        if (!Number.isInteger(dc.monthsLater) || dc.monthsLater <= 0) {
          bad.push(`event=${event.id} choice=${choice.id} monthsLater=${dc.monthsLater}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('delayedConsequence has a non-empty description when set', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const dc = choice.delayedConsequence
        if (!dc) continue
        if (!dc.description || dc.description.trim() === '') {
          bad.push(`event=${event.id} choice=${choice.id} — missing delayedConsequence.description`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 7. EVENT DATA — roll/effects mutual exclusivity
// ==========================================

describe('Event data — choice effects/roll structure', () => {
  it.skip('choices do not have both effects AND roll defined simultaneously', () => {
    // KNOWN DESIGN PATTERN: Some choices define both `effects` (a deterministic baseline, e.g.
    // a tag applied regardless of roll outcome) AND `roll` (the probabilistic stat outcome).
    // EventSystem.ts processes this correctly: it applies roll.successEffects/failureEffects for
    // stats, but the `effects` object is silently ignored at runtime when `roll` is present.
    // The EventChoice type comment says "二选一" but the engine does not enforce this restriction.
    //
    // AFFECTED CHOICES (11 total, all intentional):
    //   a_punctuation_war:a2_explain, a_long_meeting:a3_sneak, a_training_quota:a9_compete,
    //   a_holiday_rush:a12_rush_both, b_promotion_eve:b2_ignore, b_whistleblow:b5_report,
    //   b_mass_incident:b7_face, d_restructure:d2_compete, d_restructure:d2_network,
    //   d_false_accusation:d4_cooperate, d_anonymous_report:d14_cooperate
    //
    // ACTION REQUIRED (for Frontend Dev): Either update EventChoice type to allow both fields
    // explicitly, or remove the dead `effects` objects from these 11 choices to avoid confusion.
    // Skipping this test until the design decision is documented in the type definition.
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (choice.effects && choice.roll) {
          bad.push(`event=${event.id} choice=${choice.id} — both effects and roll defined`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choices with roll have successRate between 0 and 1', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.roll) continue
        const r = choice.roll.successRate
        if (typeof r !== 'number' || r < 0 || r > 1) {
          bad.push(`event=${event.id} choice=${choice.id} successRate=${r}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choices with roll have non-empty successText and failureText', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.roll) continue
        if (!choice.roll.successText?.trim()) {
          bad.push(`event=${event.id} choice=${choice.id} — missing successText`)
        }
        if (!choice.roll.failureText?.trim()) {
          bad.push(`event=${event.id} choice=${choice.id} — missing failureText`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choices with roll have successEffects and failureEffects defined', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        if (!choice.roll) continue
        if (!choice.roll.successEffects) {
          bad.push(`event=${event.id} choice=${choice.id} — missing successEffects`)
        }
        if (!choice.roll.failureEffects) {
          bad.push(`event=${event.id} choice=${choice.id} — missing failureEffects`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('choices with roll.relevantStat reference a valid StatKey', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const rs = choice.roll?.relevantStat
        if (rs && !VALID_STAT_KEYS.includes(rs)) {
          bad.push(`event=${event.id} choice=${choice.id} relevantStat=${rs}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 8. EVENT DATA — isUnique consistency
// ==========================================

describe('Event data — isUnique consistency', () => {
  it('events with isUnique:true also have maxTriggerCount:1', () => {
    const bad = ALL_EVENTS.filter(e => e.isUnique === true && e.maxTriggerCount !== 1)
    expect(bad.map(e => ({ id: e.id, maxTriggerCount: e.maxTriggerCount }))).toEqual([])
  })
})

// ==========================================
// 9. EVENT DATA — NPC references
// ==========================================

describe('Event data — requiresNPC references valid NPC template IDs', () => {
  const npcIds = new Set(NPC_TEMPLATES.map(n => n.id))

  it('all event.requiresNPC values correspond to a real NPC template', () => {
    const bad = ALL_EVENTS.filter(e => e.requiresNPC && !npcIds.has(e.requiresNPC))
    expect(bad.map(e => ({ id: e.id, requiresNPC: e.requiresNPC }))).toEqual([])
  })
})

// ==========================================
// 10. EVENT DATA — Era events cover all 5 eras
// ==========================================

describe('Era events — coverage', () => {
  it('ERA_EVENTS has at least one event per era', () => {
    const coveredEras = new Set(
      ERA_EVENTS
        .map(e => e.triggerCondition?.era)
        .filter(Boolean) as EraType[]
    )
    for (const era of VALID_ERA_TYPES) {
      expect(coveredEras.has(era), `ERA_EVENTS is missing events for era: ${era}`).toBe(true)
    }
  })

  it('era specialEvents IDs in ERAS all exist in ALL_EVENTS', () => {
    const allIds = buildEventIdSet()
    const bad: string[] = []
    for (const [eraKey, era] of Object.entries(ERAS)) {
      for (const id of era.specialEvents) {
        if (!allIds.has(id)) {
          bad.push(`era=${eraKey} missing specialEvent id=${id}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 11. ACTION DATA — Structural integrity
// ==========================================

describe('Action data — structural integrity', () => {
  it('every action has a non-empty string id', () => {
    const bad = ALL_ACTIONS.filter(a => !a.id || typeof a.id !== 'string' || a.id.trim() === '')
    expect(bad.map(a => a.id)).toEqual([])
  })

  it('every action has a non-empty string name', () => {
    const bad = ALL_ACTIONS.filter(a => !a.name || typeof a.name !== 'string' || a.name.trim() === '')
    expect(bad.map(a => a.id)).toEqual([])
  })

  it('every action has a valid category', () => {
    const VALID_ACTION_CATEGORIES = ['career', 'social', 'personal']
    const bad = ALL_ACTIONS.filter(a => !VALID_ACTION_CATEGORIES.includes(a.category))
    expect(bad.map(a => ({ id: a.id, category: a.category }))).toEqual([])
  })

  it('every action has a positive staminaCost', () => {
    const bad = ALL_ACTIONS.filter(a => typeof a.staminaCost !== 'number' || a.staminaCost <= 0)
    expect(bad.map(a => ({ id: a.id, staminaCost: a.staminaCost }))).toEqual([])
  })

  it('action IDs are globally unique', () => {
    const seen = new Map<string, number>()
    for (const action of ALL_ACTIONS) {
      seen.set(action.id, (seen.get(action.id) ?? 0) + 1)
    }
    const duplicates = [...seen.entries()].filter(([, count]) => count > 1).map(([id]) => id)
    expect(duplicates).toEqual([])
  })

  it('fixedEffects and roll are mutually exclusive per action', () => {
    const bad = ALL_ACTIONS.filter(a => a.fixedEffects !== undefined && a.roll !== undefined)
    expect(bad.map(a => a.id)).toEqual([])
  })

  it('every action has either fixedEffects or roll defined (not neither)', () => {
    const bad = ALL_ACTIONS.filter(a => a.fixedEffects === undefined && a.roll === undefined)
    expect(bad.map(a => a.id)).toEqual([])
  })

  it('actions with roll have successRate between 0 and 1', () => {
    const bad = ALL_ACTIONS.filter(a => {
      if (!a.roll) return false
      return typeof a.roll.successRate !== 'number' || a.roll.successRate < 0 || a.roll.successRate > 1
    })
    expect(bad.map(a => ({ id: a.id, successRate: a.roll?.successRate }))).toEqual([])
  })

  it('actions with roll have successEffects and failureEffects', () => {
    const bad = ALL_ACTIONS.filter(a => {
      if (!a.roll) return false
      return !a.roll.successEffects || !a.roll.failureEffects
    })
    expect(bad.map(a => a.id)).toEqual([])
  })

  it('action fixedEffects.stats only references valid PlayerStats keys', () => {
    const bad: string[] = []
    for (const action of ALL_ACTIONS) {
      const stats = action.fixedEffects?.stats ?? {}
      for (const key of Object.keys(stats)) {
        if (!VALID_STAT_KEYS.includes(key as StatKey)) {
          bad.push(`action=${action.id} invalidStat=${key}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('action roll.successEffects.stats only references valid PlayerStats keys', () => {
    const bad: string[] = []
    for (const action of ALL_ACTIONS) {
      if (!action.roll) continue
      const stats = action.roll.successEffects?.stats ?? {}
      for (const key of Object.keys(stats)) {
        if (!VALID_STAT_KEYS.includes(key as StatKey)) {
          bad.push(`action=${action.id} successEffects invalidStat=${key}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('action roll.failureEffects.stats only references valid PlayerStats keys', () => {
    const bad: string[] = []
    for (const action of ALL_ACTIONS) {
      if (!action.roll) continue
      const stats = action.roll.failureEffects?.stats ?? {}
      for (const key of Object.keys(stats)) {
        if (!VALID_STAT_KEYS.includes(key as StatKey)) {
          bad.push(`action=${action.id} failureEffects invalidStat=${key}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('action unlockCondition.minRankLevel is between 1 and 7 when set', () => {
    const bad = ALL_ACTIONS.filter(a => {
      const v = a.unlockCondition?.minRankLevel
      return v !== undefined && (v < 1 || v > 7 || !Number.isInteger(v))
    })
    expect(bad.map(a => ({ id: a.id, minRankLevel: a.unlockCondition?.minRankLevel }))).toEqual([])
  })

  it('action primaryStat references a valid StatKey when set', () => {
    const bad = ALL_ACTIONS.filter(a => a.primaryStat && !VALID_STAT_KEYS.includes(a.primaryStat))
    expect(bad.map(a => ({ id: a.id, primaryStat: a.primaryStat }))).toEqual([])
  })
})

// ==========================================
// 12. NPC DATA — Template integrity
// ==========================================

describe('NPC data — template integrity', () => {
  it('every NPC template has a non-empty string id', () => {
    const bad = NPC_TEMPLATES.filter(n => !n.id || typeof n.id !== 'string' || n.id.trim() === '')
    expect(bad.map(n => n.id)).toEqual([])
  })

  it('every NPC template has a non-empty string name', () => {
    const bad = NPC_TEMPLATES.filter(n => !n.name || typeof n.name !== 'string' || n.name.trim() === '')
    expect(bad.map(n => n.id)).toEqual([])
  })

  it('NPC template IDs are unique', () => {
    const seen = new Map<string, number>()
    for (const npc of NPC_TEMPLATES) {
      seen.set(npc.id, (seen.get(npc.id) ?? 0) + 1)
    }
    const duplicates = [...seen.entries()].filter(([, count]) => count > 1).map(([id]) => id)
    expect(duplicates).toEqual([])
  })

  it('every NPC template has a valid origin', () => {
    const bad = NPC_TEMPLATES.filter(n => !VALID_ORIGINS.includes(n.origin))
    expect(bad.map(n => ({ id: n.id, origin: n.origin }))).toEqual([])
  })

  it('every NPC template has numeric stat fields within valid ranges', () => {
    const bad: string[] = []
    for (const npc of NPC_TEMPLATES) {
      if (npc.initialRelation < -100 || npc.initialRelation > 100) {
        bad.push(`npc=${npc.id} initialRelation=${npc.initialRelation} out of range -100~100`)
      }
      if (npc.initialAbility < 0 || npc.initialAbility > 100) {
        bad.push(`npc=${npc.id} initialAbility=${npc.initialAbility} out of range 0~100`)
      }
      if (npc.initialAmbition < 0 || npc.initialAmbition > 100) {
        bad.push(`npc=${npc.id} initialAmbition=${npc.initialAmbition} out of range 0~100`)
      }
      if (npc.promotionSpeed < 0) {
        bad.push(`npc=${npc.id} promotionSpeed=${npc.promotionSpeed} must be >= 0`)
      }
    }
    expect(bad).toEqual([])
  })

  it.skip('NPC keyEventIds reference existing event IDs', () => {
    // KNOWN ARCHITECTURE GAP: NPC templates in npcs.ts declare `keyEventIds` for each NPC
    // (e.g., npc_zhang_compete, npc_li_intel, npc_wang_advice), but 23 of these events were
    // never written. The story arcs for these NPCs were implemented under different IDs
    // (arc_zhang_*, arc_li_*, arc_wang_*, etc.) instead.
    //
    // MISSING EVENT IDs (23 total):
    //   zhang_mingyuan: npc_zhang_compete, npc_zhang_burnout, npc_zhang_promotion
    //   li_wanqing:     npc_li_intel, npc_li_gossip, npc_li_matchmaker
    //   wang_jianguo:   npc_wang_advice, npc_wang_retire, npc_wang_legacy
    //   zhao_pengfei:   npc_zhao_connection, npc_zhao_fall, npc_zhao_help
    //   sun_xiaomei:    npc_sun_ghostwrite, npc_sun_credit, npc_sun_breakthrough
    //   qian_jin:       npc_qian_backstab, npc_qian_alliance, npc_qian_exposed
    //   zhou_huimin:    npc_zhou_discipline, npc_zhou_investigate, npc_zhou_protect
    //   chen_dazhi:     npc_chen_envy, npc_chen_wisdom
    //
    // ACTION REQUIRED (for Frontend Dev): Either write the missing npc_* events, or update
    // NPC templates to reference the arc_* event IDs that were actually implemented.
    const allIds = buildEventIdSet()
    const bad: string[] = []
    for (const npc of NPC_TEMPLATES) {
      for (const eventId of npc.keyEventIds) {
        if (!allIds.has(eventId)) {
          bad.push(`npc=${npc.id} missing keyEventId=${eventId}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 13. ENDING DATA — All EndingType values defined
// ==========================================

describe('Ending data — completeness', () => {
  it('ENDINGS record contains an entry for every EndingType', () => {
    const missing = ALL_ENDING_TYPES.filter(type => !(type in ENDINGS))
    expect(missing).toEqual([])
  })

  it('every ending entry has a non-empty title, subtitle, and description', () => {
    const bad: string[] = []
    for (const [type, ending] of Object.entries(ENDINGS)) {
      if (!ending.title?.trim()) bad.push(`${type}: missing title`)
      if (!ending.subtitle?.trim()) bad.push(`${type}: missing subtitle`)
      if (!ending.description?.trim()) bad.push(`${type}: missing description`)
    }
    expect(bad).toEqual([])
  })

  it('every ending has a valid visualStyle', () => {
    const VALID_STYLES = ['glory', 'warm', 'cold', 'dark', 'dream']
    const bad = Object.entries(ENDINGS).filter(([, e]) => !VALID_STYLES.includes(e.visualStyle))
    expect(bad.map(([type, e]) => ({ type, visualStyle: e.visualStyle }))).toEqual([])
  })

  it('ending.type matches its map key', () => {
    const bad = Object.entries(ENDINGS).filter(([key, e]) => e.type !== key)
    expect(bad.map(([key, e]) => ({ key, type: e.type }))).toEqual([])
  })

  it('ending.isHidden is a boolean', () => {
    const bad = Object.entries(ENDINGS).filter(([, e]) => typeof e.isHidden !== 'boolean')
    expect(bad.map(([type]) => type)).toEqual([])
  })

  it('known hidden endings are marked isHidden:true', () => {
    const HIDDEN_ENDINGS: EndingType[] = ['hidden_sage', 'peoples_servant', 'reformer', 'dream', 'perfect_life']
    const bad = HIDDEN_ENDINGS.filter(type => ENDINGS[type]?.isHidden !== true)
    expect(bad).toEqual([])
  })

  it('known normal endings are marked isHidden:false', () => {
    const NORMAL_ENDINGS: EndingType[] = [
      'sky_high', 'pillar', 'safe_landing', 'unrecognized', 'fallen',
      'burnout', 'resigned', 'sidelined', 'pyrrhic_victory', 'road_not_taken',
    ]
    const bad = NORMAL_ENDINGS.filter(type => ENDINGS[type]?.isHidden !== false)
    expect(bad).toEqual([])
  })
})

// ==========================================
// 14. RANK DATA — Ordering and completeness
// ==========================================

describe('Rank data — ordering and completeness', () => {
  it('exactly 7 ranks are defined', () => {
    expect(RANKS.length).toBe(7)
  })

  it('ranks have level values 1 through 7 with no gaps', () => {
    const levels = RANKS.map(r => r.level).sort((a, b) => a - b)
    expect(levels).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('rank IDs are unique', () => {
    const ids = RANKS.map(r => r.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('ranks are ordered by ascending level', () => {
    for (let i = 1; i < RANKS.length; i++) {
      expect(RANKS[i].level).toBeGreaterThan(RANKS[i - 1].level)
    }
  })

  it('every rank has a positive salaryBase', () => {
    const bad = RANKS.filter(r => typeof r.salaryBase !== 'number' || r.salaryBase <= 0)
    expect(bad.map(r => r.id)).toEqual([])
  })

  it('every rank has a non-negative minYearsInRank', () => {
    const bad = RANKS.filter(r => typeof r.minYearsInRank !== 'number' || r.minYearsInRank < 0)
    expect(bad.map(r => r.id)).toEqual([])
  })

  it('promotionReqs stat keys are valid PlayerStats keys', () => {
    const validWithExtras = [...VALID_STAT_KEYS, 'orgScore', 'network'] // promotionReqs extends PlayerStats
    const bad: string[] = []
    for (const rank of RANKS) {
      for (const key of Object.keys(rank.promotionReqs)) {
        if (!validWithExtras.includes(key)) {
          bad.push(`rank=${rank.id} invalidKey=${key}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 15. ERA DATA — Completeness and structure
// ==========================================

describe('Era data — completeness and structure', () => {
  it('exactly 5 eras are defined', () => {
    expect(Object.keys(ERAS).length).toBe(5)
  })

  it('all 5 EraType values have a corresponding entry in ERAS', () => {
    for (const era of VALID_ERA_TYPES) {
      expect(era in ERAS, `ERAS is missing era: ${era}`).toBe(true)
    }
  })

  it('era.type matches its map key', () => {
    const bad = Object.entries(ERAS).filter(([key, e]) => e.type !== key)
    expect(bad.map(([key, e]) => ({ key, type: e.type }))).toEqual([])
  })

  it('era monthRanges are valid [start, end] with start < end', () => {
    const bad = Object.entries(ERAS).filter(([, e]) => {
      const [start, end] = e.monthRange
      return typeof start !== 'number' || typeof end !== 'number' || start >= end
    })
    expect(bad.map(([key]) => key)).toEqual([])
  })

  it('era monthRanges collectively cover months 1-300 with no gaps', () => {
    const sorted = Object.values(ERAS)
      .map(e => e.monthRange)
      .sort((a, b) => a[0] - b[0])

    // First era should start at 1
    expect(sorted[0][0]).toBe(1)
    // Last era should end at 300
    expect(sorted[sorted.length - 1][1]).toBe(300)

    // No gaps between consecutive ranges
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i][0]).toBe(sorted[i - 1][1] + 1)
    }
  })

  it('every era has at least one policy hotword', () => {
    const bad = Object.entries(ERAS).filter(([, e]) => !e.policyHotwords || e.policyHotwords.length === 0)
    expect(bad.map(([key]) => key)).toEqual([])
  })

  it('all numeric era coefficients are positive', () => {
    const fields = ['riskSensitivity', 'achievementBonus', 'promotionCompetition', 'disciplineGrowth', 'hiddenExposureRate'] as const
    const bad: string[] = []
    for (const [key, era] of Object.entries(ERAS)) {
      for (const field of fields) {
        const v = era[field]
        if (typeof v !== 'number' || v <= 0) {
          bad.push(`era=${key} ${field}=${v}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 16. ACHIEVEMENT DATA — Completeness
// ==========================================

describe('Achievement data — integrity', () => {
  it('achievement IDs are unique', () => {
    const seen = new Map<string, number>()
    for (const a of ACHIEVEMENTS) {
      seen.set(a.id, (seen.get(a.id) ?? 0) + 1)
    }
    const duplicates = [...seen.entries()].filter(([, count]) => count > 1).map(([id]) => id)
    expect(duplicates).toEqual([])
  })

  it('every achievement has a non-empty id, name, description', () => {
    const bad: string[] = []
    for (const a of ACHIEVEMENTS) {
      if (!a.id?.trim()) bad.push(`achievement index missing id`)
      if (!a.name?.trim()) bad.push(`achievement=${a.id} missing name`)
      if (!a.description?.trim()) bad.push(`achievement=${a.id} missing description`)
    }
    expect(bad).toEqual([])
  })

  it('every achievement has a valid category', () => {
    const VALID_ACHIEVEMENT_CATS = ['career', 'social', 'secret', 'challenge', 'collection']
    const bad = ACHIEVEMENTS.filter(a => !VALID_ACHIEVEMENT_CATS.includes(a.category))
    expect(bad.map(a => ({ id: a.id, category: a.category }))).toEqual([])
  })

  it('every achievement has maxProgress >= 1', () => {
    const bad = ACHIEVEMENTS.filter(a => typeof a.maxProgress !== 'number' || a.maxProgress < 1)
    expect(bad.map(a => ({ id: a.id, maxProgress: a.maxProgress }))).toEqual([])
  })

  it('at least 30 achievements are defined', () => {
    expect(ACHIEVEMENTS.length).toBeGreaterThanOrEqual(30)
  })
})

// ==========================================
// 17. CROSS-SYSTEM — NPC story arcs reference valid NPC IDs
// ==========================================

describe('Cross-system — NPC story arc events use valid NPC IDs', () => {
  const npcIds = new Set(NPC_TEMPLATES.map(n => n.id))

  it('all NPC_STORY_ARC_EVENTS requiresNPC values are real NPC IDs', () => {
    const bad = NPC_STORY_ARC_EVENTS.filter(e => e.requiresNPC && !npcIds.has(e.requiresNPC))
    expect(bad.map(e => ({ id: e.id, requiresNPC: e.requiresNPC }))).toEqual([])
  })

  it('all NPC_RANDOM_EVENTS requiresNPC values are real NPC IDs', () => {
    const bad = NPC_RANDOM_EVENTS.filter(e => e.requiresNPC && !npcIds.has(e.requiresNPC))
    expect(bad.map(e => ({ id: e.id, requiresNPC: e.requiresNPC }))).toEqual([])
  })
})

// ==========================================
// 18. CROSS-SYSTEM — NPC npcRelation condition uses valid NPC IDs
// ==========================================

describe('Cross-system — condition.npcRelation uses valid NPC IDs', () => {
  const npcIds = new Set(NPC_TEMPLATES.map(n => n.id))

  it('event triggerCondition.npcRelation.npcId references a valid NPC', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      const npcId = event.triggerCondition?.npcRelation?.npcId
      if (npcId && !npcIds.has(npcId)) {
        bad.push(`event=${event.id} npcId=${npcId}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('event choice condition.npcRelation.npcId references a valid NPC', () => {
    const bad: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const npcId = choice.condition?.npcRelation?.npcId
        if (npcId && !npcIds.has(npcId)) {
          bad.push(`event=${event.id} choice=${choice.id} npcId=${npcId}`)
        }
      }
    }
    expect(bad).toEqual([])
  })
})

// ==========================================
// 19. SNAPSHOT — Event count per source file
// ==========================================

describe('Event count snapshot — catches accidental deletions', () => {
  it('DAILY_EVENTS has at least 10 events', () => {
    expect(DAILY_EVENTS.length).toBeGreaterThanOrEqual(10)
  })

  it('LIFE_CHOICE_EVENTS has at least 6 events', () => {
    expect(LIFE_CHOICE_EVENTS.length).toBeGreaterThanOrEqual(6)
  })

  it('EMOTIONAL_EVENTS has at least 10 events', () => {
    expect(EMOTIONAL_EVENTS.length).toBeGreaterThanOrEqual(10)
  })

  it('FATE_EVENTS has at least 6 events', () => {
    expect(FATE_EVENTS.length).toBeGreaterThanOrEqual(6)
  })

  it('ERA_EVENTS has at least 5 events (one per era)', () => {
    expect(ERA_EVENTS.length).toBeGreaterThanOrEqual(5)
  })

  it('NPC_STORY_ARC_EVENTS has at least 4 events', () => {
    expect(NPC_STORY_ARC_EVENTS.length).toBeGreaterThanOrEqual(4)
  })

  it('NPC_RANDOM_EVENTS has at least 3 events', () => {
    expect(NPC_RANDOM_EVENTS.length).toBeGreaterThanOrEqual(3)
  })

  it('originSpecialtyEvents has at least 10 events', () => {
    expect(originSpecialtyEvents.length).toBeGreaterThanOrEqual(10)
  })

  it('ALL_EVENTS has at least 80 events total', () => {
    expect(ALL_EVENTS.length).toBeGreaterThanOrEqual(80)
  })
})

// ==========================================
// 20. BOUNDARY — Stat effect values are not extreme
// ==========================================

describe('Data sanity — stat effect values are within plausible bounds', () => {
  // Single-event stat changes above ±50 are suspicious; we flag but skip if intentional
  const EXTREME_THRESHOLD = 50

  it('no single choice.effects.stats change exceeds ±50 in absolute value', () => {
    const extreme: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const stats = choice.effects?.stats ?? {}
        for (const [key, val] of Object.entries(stats)) {
          if (Math.abs(val as number) > EXTREME_THRESHOLD) {
            extreme.push(`event=${event.id} choice=${choice.id} stat=${key} value=${val}`)
          }
        }
      }
    }
    // Warn only — extreme values might be intentional for special fate events
    // If this list grows unexpectedly, investigate
    if (extreme.length > 0) {
      console.warn('[data-integrity] Extreme stat changes found:', extreme)
    }
    // Allow up to 5 extreme values (known intentional cases); fail if more
    expect(extreme.length).toBeLessThanOrEqual(5)
  })

  it('no single choice.effects.hidden.faction change exceeds ±50', () => {
    const extreme: string[] = []
    for (const event of ALL_EVENTS) {
      for (const choice of collectAllChoices(event)) {
        const faction = (choice.effects?.hidden as Record<string, number> | undefined)?.['faction']
        if (faction !== undefined && Math.abs(faction) > EXTREME_THRESHOLD) {
          extreme.push(`event=${event.id} choice=${choice.id} faction=${faction}`)
        }
      }
    }
    if (extreme.length > 0) {
      console.warn('[data-integrity] Extreme faction changes:', extreme)
    }
    expect(extreme.length).toBeLessThanOrEqual(3)
  })
})
