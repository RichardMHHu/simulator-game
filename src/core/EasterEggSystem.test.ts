import { describe, it, expect } from 'vitest'
import {
  checkAllEasterEggs,
  trackEasyChoice,
  trackCanteenLadyHelp,
  activateKonamiCode,
  getTriggeredEasterEggs,
} from './EasterEggSystem'
import { createMockState, makeNPC } from '../test-utils/createMockState'

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('EasterEggSystem', () => {

  // -------------------------------------------------------------------------
  // checkAllEasterEggs
  // -------------------------------------------------------------------------

  describe('checkAllEasterEggs', () => {

    it('always returns exactly 10 easter eggs', () => {
      const state = createMockState()
      const eggs = checkAllEasterEggs(state)
      expect(eggs).toHaveLength(10)
    })

    it('each egg has id, name, triggered, and description fields', () => {
      const eggs = checkAllEasterEggs(createMockState())
      for (const egg of eggs) {
        expect(egg).toHaveProperty('id')
        expect(egg).toHaveProperty('name')
        expect(egg).toHaveProperty('triggered')
        expect(egg).toHaveProperty('description')
        expect(typeof egg.triggered).toBe('boolean')
      }
    })

    // --- perfect_bureaucrat ---

    it('perfect_bureaucrat triggers when political>90, impression>90, popularity<30, ability<40', () => {
      const state = createMockState({
        player: {
          stats: {
            political: 91,
            impression: 91,
            popularity: 29,
            ability: 39,
          },
        },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'perfect_bureaucrat')!
      expect(egg.triggered).toBe(true)
    })

    it('perfect_bureaucrat does not trigger when ability >= 40', () => {
      const state = createMockState({
        player: {
          stats: {
            political: 91,
            impression: 91,
            popularity: 29,
            ability: 40,
          },
        },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'perfect_bureaucrat')!
      expect(egg.triggered).toBe(false)
    })

    it('perfect_bureaucrat does not trigger when political <= 90', () => {
      const state = createMockState({
        player: {
          stats: {
            political: 90,
            impression: 91,
            popularity: 29,
            ability: 39,
          },
        },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'perfect_bureaucrat')!
      expect(egg.triggered).toBe(false)
    })

    it('perfect_bureaucrat does not trigger when popularity >= 30', () => {
      const state = createMockState({
        player: {
          stats: {
            political: 91,
            impression: 91,
            popularity: 30,
            ability: 39,
          },
        },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'perfect_bureaucrat')!
      expect(egg.triggered).toBe(false)
    })

    // --- lying_flat_master ---

    it('lying_flat_master triggers at exactly 24 consecutive easy choices', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 24 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'lying_flat_master')!
      expect(egg.triggered).toBe(true)
    })

    it('lying_flat_master does not trigger at 23 consecutive easy choices', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 23 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'lying_flat_master')!
      expect(egg.triggered).toBe(false)
    })

    it('lying_flat_master triggers when count exceeds 24', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 30 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'lying_flat_master')!
      expect(egg.triggered).toBe(true)
    })

    // --- house_of_cards ---
    // NOTE: checkHouseOfCardsEasterEgg (NPCSystem) checks relationship < -50 && isActive

    it('house_of_cards triggers when 3 or more active NPCs have relationship < -50', () => {
      const state = createMockState({
        npcs: [
          makeNPC({ relationship: -51, isActive: true }),
          makeNPC({ relationship: -60, isActive: true }),
          makeNPC({ relationship: -55, isActive: true }),
          makeNPC({ relationship: 30,  isActive: true }),
        ],
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'house_of_cards')!
      expect(egg.triggered).toBe(true)
    })

    it('house_of_cards does not trigger with only 2 hostile NPCs', () => {
      const state = createMockState({
        npcs: [
          makeNPC({ relationship: -51, isActive: true }),
          makeNPC({ relationship: -60, isActive: true }),
          makeNPC({ relationship: 30,  isActive: true }),
        ],
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'house_of_cards')!
      expect(egg.triggered).toBe(false)
    })

    it('house_of_cards does not count inactive hostile NPCs', () => {
      const state = createMockState({
        npcs: [
          makeNPC({ relationship: -51, isActive: false }),
          makeNPC({ relationship: -60, isActive: false }),
          makeNPC({ relationship: -55, isActive: false }),
        ],
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'house_of_cards')!
      expect(egg.triggered).toBe(false)
    })

    // --- fourth_wall ---

    it('fourth_wall triggers on 2nd playthrough with retirement event completed', () => {
      const state = createMockState({
        playthrough: 2,
        completedEventMap: { c_retirement_countdown: 1 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'fourth_wall')!
      expect(egg.triggered).toBe(true)
    })

    it('fourth_wall does not trigger on 1st playthrough', () => {
      const state = createMockState({
        playthrough: 1,
        completedEventMap: { c_retirement_countdown: 1 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'fourth_wall')!
      expect(egg.triggered).toBe(false)
    })

    it('fourth_wall does not trigger on 2nd playthrough without the event', () => {
      const state = createMockState({
        playthrough: 2,
        completedEventMap: {},
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'fourth_wall')!
      expect(egg.triggered).toBe(false)
    })

    // --- butterfly_effect ---

    it('butterfly_effect triggers when canteen lady was helped and totalMonths >= 180', () => {
      const state = createMockState({
        easterEggs: { helpedCanteenLady: true },
        player: { totalMonths: 180 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'butterfly_effect')!
      expect(egg.triggered).toBe(true)
    })

    it('butterfly_effect does not trigger before 180 months even if canteen lady was helped', () => {
      const state = createMockState({
        easterEggs: { helpedCanteenLady: true },
        player: { totalMonths: 179 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'butterfly_effect')!
      expect(egg.triggered).toBe(false)
    })

    it('butterfly_effect does not trigger at 180 months if canteen lady was not helped', () => {
      const state = createMockState({
        easterEggs: { helpedCanteenLady: false },
        player: { totalMonths: 180 },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'butterfly_effect')!
      expect(egg.triggered).toBe(false)
    })

    // --- true_achievement ---

    it('true_achievement triggers with low achievement + high popularity', () => {
      const state = createMockState({
        player: {
          stats: {
            achievement: 29,
            popularity: 91,
          },
        },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'true_achievement')!
      expect(egg.triggered).toBe(true)
    })

    it('true_achievement does not trigger when achievement >= 30', () => {
      const state = createMockState({
        player: {
          stats: {
            achievement: 30,
            popularity: 91,
          },
        },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'true_achievement')!
      expect(egg.triggered).toBe(false)
    })

    it('true_achievement does not trigger when popularity <= 90', () => {
      const state = createMockState({
        player: {
          stats: {
            achievement: 29,
            popularity: 90,
          },
        },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'true_achievement')!
      expect(egg.triggered).toBe(false)
    })

    // --- reincarnation ---

    it('reincarnation triggers on 2nd playthrough (playthrough >= 2)', () => {
      const state = createMockState({ playthrough: 2 })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'reincarnation')!
      expect(egg.triggered).toBe(true)
    })

    it('reincarnation does not trigger on 1st playthrough', () => {
      const state = createMockState({ playthrough: 1 })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'reincarnation')!
      expect(egg.triggered).toBe(false)
    })

    // --- konami_code ---

    it('konami_code triggers when konamiActivated is true', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: true },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'konami_code')!
      expect(egg.triggered).toBe(true)
    })

    it('konami_code does not trigger when konamiActivated is false', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: false },
      })

      const egg = checkAllEasterEggs(state).find(e => e.id === 'konami_code')!
      expect(egg.triggered).toBe(false)
    })

    // --- exam_dream ---

    it('exam_dream triggers when examDreamTriggered is true', () => {
      const state = createMockState()
      state.easterEggs['examDreamTriggered'] = true

      const egg = checkAllEasterEggs(state).find(e => e.id === 'exam_dream')!
      expect(egg.triggered).toBe(true)
    })

    it('exam_dream does not trigger when examDreamTriggered is not set', () => {
      const state = createMockState()

      const egg = checkAllEasterEggs(state).find(e => e.id === 'exam_dream')!
      expect(egg.triggered).toBe(false)
    })
  })

  // -------------------------------------------------------------------------
  // trackEasyChoice
  // -------------------------------------------------------------------------

  describe('trackEasyChoice', () => {
    it('increments consecutiveEasyChoices on an easy choice', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 5 },
      })

      trackEasyChoice(state, true)

      expect(state.easterEggs.consecutiveEasyChoices).toBe(6)
    })

    it('resets consecutiveEasyChoices to 0 on a non-easy choice', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 10 },
      })

      trackEasyChoice(state, false)

      expect(state.easterEggs.consecutiveEasyChoices).toBe(0)
    })

    it('tracks multiple consecutive easy choices correctly', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 0 },
      })

      trackEasyChoice(state, true)
      trackEasyChoice(state, true)
      trackEasyChoice(state, true)

      expect(state.easterEggs.consecutiveEasyChoices).toBe(3)
    })

    it('resets count after a non-easy choice interrupts a streak', () => {
      const state = createMockState({
        easterEggs: { consecutiveEasyChoices: 0 },
      })

      trackEasyChoice(state, true)
      trackEasyChoice(state, true)
      trackEasyChoice(state, false)  // breaks the streak
      trackEasyChoice(state, true)

      expect(state.easterEggs.consecutiveEasyChoices).toBe(1)
    })
  })

  // -------------------------------------------------------------------------
  // trackCanteenLadyHelp
  // -------------------------------------------------------------------------

  describe('trackCanteenLadyHelp', () => {
    it('sets helpedCanteenLady to true when totalMonths === 9', () => {
      const state = createMockState({ player: { totalMonths: 9 } })
      state.easterEggs.helpedCanteenLady = false

      trackCanteenLadyHelp(state)

      expect(state.easterEggs.helpedCanteenLady).toBe(true)
    })

    it('does not set helpedCanteenLady when totalMonths !== 9', () => {
      const state = createMockState({ player: { totalMonths: 10 } })
      state.easterEggs.helpedCanteenLady = false

      trackCanteenLadyHelp(state)

      expect(state.easterEggs.helpedCanteenLady).toBe(false)
    })

    it('does not set helpedCanteenLady when totalMonths is 8', () => {
      const state = createMockState({ player: { totalMonths: 8 } })
      state.easterEggs.helpedCanteenLady = false

      trackCanteenLadyHelp(state)

      expect(state.easterEggs.helpedCanteenLady).toBe(false)
    })
  })

  // -------------------------------------------------------------------------
  // activateKonamiCode
  // -------------------------------------------------------------------------

  describe('activateKonamiCode', () => {
    it('returns true and sets konamiActivated on first call', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: false },
        time: { stamina: 5 },
      })

      const result = activateKonamiCode(state)

      expect(result).toBe(true)
      expect(state.easterEggs.konamiActivated).toBe(true)
    })

    it('adds 1 to stamina on activation', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: false },
        time: { stamina: 5 },
      })

      activateKonamiCode(state)

      expect(state.time.stamina).toBe(6)
    })

    it('returns false on second call (already activated)', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: false },
        time: { stamina: 5 },
      })

      activateKonamiCode(state)         // first call — activates
      const result = activateKonamiCode(state)  // second call

      expect(result).toBe(false)
    })

    it('does not change stamina on second call', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: false },
        time: { stamina: 5 },
      })

      activateKonamiCode(state)         // first call: stamina -> 6
      activateKonamiCode(state)         // second call: no-op

      expect(state.time.stamina).toBe(6)
    })

    it('caps stamina at 10', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: false },
        time: { stamina: 10 },
      })

      activateKonamiCode(state)

      expect(state.time.stamina).toBe(10)
    })

    it('caps stamina at 10 when stamina is 9', () => {
      const state = createMockState({
        easterEggs: { konamiActivated: false },
        time: { stamina: 9 },
      })

      activateKonamiCode(state)

      // Math.min(10, 9+1) = 10
      expect(state.time.stamina).toBe(10)
    })
  })

  // -------------------------------------------------------------------------
  // getTriggeredEasterEggs
  // -------------------------------------------------------------------------

  describe('getTriggeredEasterEggs', () => {
    it('returns only the easter eggs that are triggered', () => {
      // Only konami_code and reincarnation should be triggered
      const state = createMockState({
        playthrough: 2,
        easterEggs: { konamiActivated: true },
      })

      const triggered = getTriggeredEasterEggs(state)

      expect(triggered.every(e => e.triggered)).toBe(true)
      expect(triggered.some(e => e.id === 'konami_code')).toBe(true)
      expect(triggered.some(e => e.id === 'reincarnation')).toBe(true)
    })

    it('returns empty array when no easter eggs are triggered', () => {
      // Default state: playthrough=1, no special flags set
      const state = createMockState({
        playthrough: 1,
        easterEggs: {
          consecutiveEasyChoices: 0,
          helpedCanteenLady: false,
          konamiActivated: false,
        },
        // stains defaults to 0, but achievement/political/etc are not extreme
        player: {
          stats: {
            political: 50,
            impression: 50,
            popularity: 50,
            ability: 50,
            achievement: 50,
            risk: 20,
          },
        },
      })

      const triggered = getTriggeredEasterEggs(state)

      // The only egg that could fire from defaults is 'stains===0' — but
      // that is a ShareSystem highlight, not an EasterEgg. The default
      // state has stains:0 but no easter egg checks stains. Verify empty.
      expect(triggered).toHaveLength(0)
    })

    it('returns all triggered eggs (not a subset beyond the filter)', () => {
      const state = createMockState({
        playthrough: 3,            // reincarnation
        easterEggs: {
          konamiActivated: true,   // konami_code
          consecutiveEasyChoices: 24,  // lying_flat_master
        },
      })

      const triggered = getTriggeredEasterEggs(state)
      const ids = triggered.map(e => e.id)

      expect(ids).toContain('reincarnation')
      expect(ids).toContain('konami_code')
      expect(ids).toContain('lying_flat_master')
    })
  })
})
