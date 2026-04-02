import { describe, it, expect, vi, afterEach } from 'vitest'
import { generateProceduralEvent } from './ProceduralEventGenerator'
import { createMockState, makeNPC } from '../test-utils/createMockState'

// ==========================================
// Valid key sets (derived from type definitions)
// ==========================================

const VALID_STAT_KEYS = new Set([
  'health', 'political', 'impression', 'popularity',
  'teamwork', 'ability', 'achievement', 'risk',
])

const VALID_HIDDEN_KEYS = new Set([
  'faction', 'burnout', 'network', 'orgScore',
  'discipline', 'family', 'luck', 'mentality',
  // 'stains' and 'tags' are also HiddenStats fields but ProceduralEventGenerator
  // only uses numeric delta keys — these are the only ones used in the templates
])

const VALID_LABELS = new Set(['A', 'B', 'C', 'D'])

// ==========================================
// Helper: select a framework by index (0–9)
//
// pickRandom(FRAMEWORKS) does:
//   arr[Math.floor(Math.random() * arr.length)]  (arr.length === 10)
//
// To land on index N, we need: Math.floor(r * 10) === N
// So r must be in [N/10, (N+1)/10).
// We use N/10 + 0.005 which satisfies that for all N 0–9.
//
// BUT the framework functions themselves also call pickRandom (for word banks)
// and the final id generation calls Math.random() once more.
// We use mockReturnValueOnce for the FIRST call (framework selection), then
// restore to a real-like mid-range value for all subsequent calls so word banks
// resolve without index-out-of-bounds errors.
// ==========================================

function selectFramework(index: number) {
  // First call selects the framework; subsequent calls pick words from arrays
  // of varying lengths (6–8 elements). 0.5 is a safe mid-range value.
  const spy = vi.spyOn(Math, 'random')
  spy.mockReturnValueOnce(index / 10 + 0.005) // selects framework <index>
  spy.mockReturnValue(0.5)                     // all subsequent picks land in-bounds
  return spy
}

// ==========================================
// ProceduralEventGenerator
// ==========================================

describe('ProceduralEventGenerator', () => {
  describe('generateProceduralEvent', () => {

    afterEach(() => {
      vi.restoreAllMocks()
    })

    // ------------------------------------------
    // Event structure
    // ------------------------------------------

    describe('event structure', () => {
      it('returns a valid GameEvent object', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event).toBeDefined()
        expect(typeof event).toBe('object')
        expect(event).toHaveProperty('id')
        expect(event).toHaveProperty('title')
        expect(event).toHaveProperty('category')
        expect(event).toHaveProperty('description')
        expect(event).toHaveProperty('triggerWeight')
        expect(event).toHaveProperty('choices')
        expect(Array.isArray(event.choices)).toBe(true)
      })

      it('has id starting with proc_', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        expect(event.id).toMatch(/^proc_/)
      })

      it('has category = daily', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        expect(event.category).toBe('daily')
      })

      it('has triggerWeight = 1', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        expect(event.triggerWeight).toBe(1)
      })

      it('has non-empty title', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        expect(typeof event.title).toBe('string')
        expect(event.title.length).toBeGreaterThan(0)
      })

      it('has non-empty description', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        expect(typeof event.description).toBe('string')
        expect(event.description.length).toBeGreaterThan(0)
      })

      it('has between 3 and 4 choices', () => {
        // All frameworks produce 3 choices; framework 5 (meeting) produces 4.
        // Running several calls should always land in [3, 4].
        const state = createMockState()
        for (let i = 0; i < 20; i++) {
          vi.restoreAllMocks()
          const event = generateProceduralEvent(state)
          expect(event.choices.length).toBeGreaterThanOrEqual(3)
          expect(event.choices.length).toBeLessThanOrEqual(4)
        }
      })
    })

    // ------------------------------------------
    // Choice structure
    // ------------------------------------------

    describe('choice structure', () => {
      it('each choice has id starting with proc_choice_', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        for (const choice of event.choices) {
          expect(choice.id).toMatch(/^proc_choice_/)
        }
      })

      it('each choice has a valid label (A / B / C / D)', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        for (const choice of event.choices) {
          expect(VALID_LABELS.has(choice.label)).toBe(true)
        }
      })

      it('labels are assigned in order A, B, C, (D)', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        const expectedLabels = ['A', 'B', 'C', 'D'].slice(0, event.choices.length)
        const actualLabels = event.choices.map(c => c.label)
        expect(actualLabels).toEqual(expectedLabels)
      })

      it('each choice has non-empty text', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        for (const choice of event.choices) {
          expect(typeof choice.text).toBe('string')
          expect(choice.text.length).toBeGreaterThan(0)
        }
      })

      it('each choice has non-empty consequence', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        for (const choice of event.choices) {
          expect(typeof choice.consequence).toBe('string')
          expect(choice.consequence.length).toBeGreaterThan(0)
        }
      })

      it('each choice has an effects object', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        for (const choice of event.choices) {
          expect(choice.effects).toBeDefined()
          expect(typeof choice.effects).toBe('object')
        }
      })

      it('choice ids include their positional index', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        for (let i = 0; i < event.choices.length; i++) {
          expect(event.choices[i].id).toContain(`_${i}`)
        }
      })
    })

    // ------------------------------------------
    // Stat key validity
    // ------------------------------------------

    describe('stat validity', () => {
      it('all stat keys in effects.stats are valid PlayerStats keys', () => {
        const state = createMockState()
        // Run enough iterations to exercise multiple frameworks
        for (let run = 0; run < 15; run++) {
          vi.restoreAllMocks()
          const event = generateProceduralEvent(state)
          for (const choice of event.choices) {
            if (choice.effects?.stats) {
              for (const key of Object.keys(choice.effects.stats)) {
                expect(VALID_STAT_KEYS.has(key)).toBe(true)
              }
            }
          }
        }
      })

      it('all hidden keys in effects.hidden are valid HiddenStats keys', () => {
        const state = createMockState()
        for (let run = 0; run < 15; run++) {
          vi.restoreAllMocks()
          const event = generateProceduralEvent(state)
          for (const choice of event.choices) {
            if (choice.effects?.hidden) {
              for (const key of Object.keys(choice.effects.hidden)) {
                expect(VALID_HIDDEN_KEYS.has(key)).toBe(true)
              }
            }
          }
        }
      })

      it('stat values in effects.stats are reasonable integers in -10 to +10 range', () => {
        const state = createMockState()
        for (let run = 0; run < 15; run++) {
          vi.restoreAllMocks()
          const event = generateProceduralEvent(state)
          for (const choice of event.choices) {
            if (choice.effects?.stats) {
              for (const value of Object.values(choice.effects.stats)) {
                expect(Number.isInteger(value)).toBe(true)
                expect(value).toBeGreaterThanOrEqual(-10)
                expect(value).toBeLessThanOrEqual(10)
              }
            }
          }
        }
      })

      it('hidden stat values are also reasonable integers in -15 to +15 range', () => {
        // Hidden stats (burnout, network, family, etc.) can vary more than visible stats.
        // The generator uses values like burnout: 8/10, family: 8, network: 5.
        // We use ±15 as a generous but bounded range.
        const state = createMockState()
        for (let run = 0; run < 15; run++) {
          vi.restoreAllMocks()
          const event = generateProceduralEvent(state)
          for (const choice of event.choices) {
            if (choice.effects?.hidden) {
              for (const value of Object.values(choice.effects.hidden)) {
                expect(Number.isInteger(value as number)).toBe(true)
                expect(value as number).toBeGreaterThanOrEqual(-15)
                expect(value as number).toBeLessThanOrEqual(15)
              }
            }
          }
        }
      })
    })

    // ------------------------------------------
    // NPC integration
    // ------------------------------------------

    describe('NPC integration', () => {
      it('uses an active NPC name in description when NPCs are present', () => {
        // Framework 0: NPC help request — always embeds getNpcName() in description
        selectFramework(0)
        const state = createMockState({
          npcs: [makeNPC({ name: '测试同事甲', isActive: true })],
        })
        const event = generateProceduralEvent(state)
        expect(event.description).toContain('测试同事甲')
      })

      it('uses fallback "同事" in description when no active NPCs exist', () => {
        // Framework 0 falls back to '同事' when active NPC list is empty
        selectFramework(0)
        const state = createMockState({
          npcs: [makeNPC({ name: '隐藏的人', isActive: false })],
        })
        const event = generateProceduralEvent(state)
        expect(event.description).toContain('同事')
      })

      it('uses leader name in description for framework 1 (urgent task)', () => {
        selectFramework(1)
        const state = createMockState()
        // createMockState sets leader.name = '刘一鸣'
        const event = generateProceduralEvent(state)
        expect(event.description).toContain('刘一鸣')
      })

      it('uses player department in description for framework 9 (external visitor)', () => {
        selectFramework(9)
        const state = createMockState()
        // createMockState sets player.department = '市发改委'
        const event = generateProceduralEvent(state)
        expect(event.description).toContain('市发改委')
      })
    })

    // ------------------------------------------
    // Uniqueness
    // ------------------------------------------

    describe('uniqueness', () => {
      it('generates different event IDs on consecutive calls', () => {
        const state = createMockState()
        // We cannot rely on Date.now() differing in the same tick, so we
        // check the random suffix component instead. Two rapid calls should
        // differ at least in the random suffix (4-char base-36 slice).
        const ids = new Set<string>()
        for (let i = 0; i < 10; i++) {
          ids.add(generateProceduralEvent(state).id)
        }
        // With 10 calls and a random suffix, we expect at least 2 distinct IDs
        // (virtually certain — probability of collision is ~10^-5).
        expect(ids.size).toBeGreaterThan(1)
      })

      it('generates varied events when Math.random varies across calls', () => {
        const state = createMockState()
        const titles = new Set<string>()
        // Over 50 real-random calls, we expect to see multiple different framework titles
        for (let i = 0; i < 50; i++) {
          titles.add(generateProceduralEvent(state).title)
        }
        expect(titles.size).toBeGreaterThan(3)
      })

      it('choice IDs are unique within a single event', () => {
        const state = createMockState()
        const event = generateProceduralEvent(state)
        const choiceIds = event.choices.map(c => c.id)
        const uniqueIds = new Set(choiceIds)
        expect(uniqueIds.size).toBe(choiceIds.length)
      })
    })

    // ------------------------------------------
    // All 10 frameworks — structural validation
    // ------------------------------------------

    describe('all 10 frameworks', () => {
      // Framework 0: NPC help request (3 choices)
      it('framework 0: NPC help request — generates valid event with 3 choices', () => {
        selectFramework(0)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.triggerWeight).toBe(1)
        expect(event.title.length).toBeGreaterThan(0)
        expect(event.description.length).toBeGreaterThan(0)
        expect(event.choices).toHaveLength(3)
        expect(event.choices[0].label).toBe('A')
        expect(event.choices[1].label).toBe('B')
        expect(event.choices[2].label).toBe('C')
      })

      // Framework 1: Leader assigns urgent task (3 choices)
      it('framework 1: leader urgent task — generates valid event with 3 choices', () => {
        selectFramework(1)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        expect(event.description).toContain(state.leader.name)
      })

      // Framework 2: Random incident (3 choices)
      it('framework 2: random incident — generates valid event with 3 choices', () => {
        selectFramework(2)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        expect(event.title).toBe('关于处理突发情况的报告')
      })

      // Framework 3: Notification/news (3 choices)
      it('framework 3: notification — generates valid event with 3 choices', () => {
        selectFramework(3)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        // title contains a source + notification type combination
        expect(event.title.length).toBeGreaterThan(0)
      })

      // Framework 4: Casual NPC encounter (3 choices)
      it('framework 4: casual NPC encounter — generates valid event with 3 choices', () => {
        selectFramework(4)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        expect(event.title).toBe('关于同事交流的记录')
      })

      // Framework 5: Meeting (4 choices — the only framework with 4)
      it('framework 5: meeting — generates valid event with 4 choices', () => {
        selectFramework(5)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(4)
        expect(event.title).toBe('关于科室工作会议的纪要')
        expect(event.choices[3].label).toBe('D')
      })

      // Framework 6: Personal dilemma (3 choices)
      it('framework 6: personal dilemma — generates valid event with 3 choices', () => {
        selectFramework(6)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        expect(event.title).toBe('关于工作与生活平衡的思考')
      })

      // Framework 7: Training opportunity (3 choices)
      it('framework 7: training opportunity — generates valid event with 3 choices', () => {
        selectFramework(7)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        expect(event.title).toBe('关于参加业务培训的通知')
      })

      // Framework 8: Peer competition (3 choices)
      it('framework 8: peer competition — generates valid event with 3 choices', () => {
        selectFramework(8)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        expect(event.title).toBe('关于工作评比的情况通报')
      })

      // Framework 9: External visitor (3 choices)
      it('framework 9: external visitor — generates valid event with 3 choices', () => {
        selectFramework(9)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        expect(event.id).toMatch(/^proc_/)
        expect(event.category).toBe('daily')
        expect(event.choices).toHaveLength(3)
        expect(event.title).toBe('关于接待来访事项的安排')
        expect(event.description).toContain(state.player.department)
      })
    })

    // ------------------------------------------
    // Framework-specific effect correctness
    // ------------------------------------------

    describe('framework-specific effects', () => {
      it('framework 5 (meeting): choice D "提出不同看法" has positive ability and negative impression', () => {
        selectFramework(5)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        // Choice D is the contrarian option: ability+4, impression-2, popularity+3
        const choiceD = event.choices[3]
        expect(choiceD.effects?.stats?.ability).toBe(4)
        expect(choiceD.effects?.stats?.impression).toBe(-2)
        expect(choiceD.effects?.stats?.popularity).toBe(3)
      })

      it('framework 6 (dilemma): choice A "回家" has positive family hidden stat', () => {
        selectFramework(6)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        // Choice A: go home → family+8, burnout-10
        const choiceA = event.choices[0]
        expect(choiceA.effects?.hidden?.family).toBeGreaterThan(0)
        expect(choiceA.effects?.hidden?.burnout).toBeLessThan(0)
      })

      it('framework 6 (dilemma): choice B "再干一会儿" has negative family hidden stat', () => {
        selectFramework(6)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        // Choice B: keep working → family-5, burnout+8
        const choiceB = event.choices[1]
        expect(choiceB.effects?.hidden?.family).toBeLessThan(0)
        expect(choiceB.effects?.hidden?.burnout).toBeGreaterThan(0)
      })

      it('framework 0 (NPC help): choice A "二话不说帮忙" raises teamwork and costs burnout', () => {
        selectFramework(0)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        const choiceA = event.choices[0]
        expect(choiceA.effects?.stats?.teamwork).toBeGreaterThan(0)
        expect(choiceA.effects?.hidden?.burnout).toBeGreaterThan(0)
      })

      it('framework 7 (training): choice A "报名参加" raises ability stat', () => {
        selectFramework(7)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        const choiceA = event.choices[0]
        expect(choiceA.effects?.stats?.ability).toBeGreaterThan(0)
      })

      it('framework 9 (visitor): choice A "精心准备" raises impression and costs health', () => {
        selectFramework(9)
        const state = createMockState()
        const event = generateProceduralEvent(state)

        const choiceA = event.choices[0]
        expect(choiceA.effects?.stats?.impression).toBeGreaterThan(0)
        expect(choiceA.effects?.stats?.health).toBeLessThan(0)
      })
    })

    // ------------------------------------------
    // Edge cases
    // ------------------------------------------

    describe('edge cases', () => {
      it('works correctly when NPC list is empty', () => {
        const state = createMockState({ npcs: [] })
        // Should not throw; getNpcName falls back to '同事'
        expect(() => generateProceduralEvent(state)).not.toThrow()
      })

      it('works correctly when all NPCs are inactive', () => {
        const state = createMockState({
          npcs: [
            makeNPC({ name: '不活跃A', isActive: false }),
            makeNPC({ name: '不活跃B', isActive: false }),
          ],
        })
        expect(() => generateProceduralEvent(state)).not.toThrow()
        const event = generateProceduralEvent(state)
        expect(event.choices.length).toBeGreaterThanOrEqual(3)
      })

      it('works with a minimal state (default mock)', () => {
        const state = createMockState()
        expect(() => generateProceduralEvent(state)).not.toThrow()
      })

      it('generates structurally valid events across all 10 frameworks in a loop', () => {
        const state = createMockState()
        for (let fw = 0; fw < 10; fw++) {
          vi.restoreAllMocks()
          selectFramework(fw)
          const event = generateProceduralEvent(state)

          // Core structural invariants must hold for every framework
          expect(event.id).toMatch(/^proc_/)
          expect(event.category).toBe('daily')
          expect(event.triggerWeight).toBe(1)
          expect(event.title.length).toBeGreaterThan(0)
          expect(event.description.length).toBeGreaterThan(0)
          expect(event.choices.length).toBeGreaterThanOrEqual(3)
          expect(event.choices.length).toBeLessThanOrEqual(4)

          for (const choice of event.choices) {
            expect(choice.id).toMatch(/^proc_choice_/)
            expect(VALID_LABELS.has(choice.label)).toBe(true)
            expect(choice.text.length).toBeGreaterThan(0)
            expect(choice.consequence.length).toBeGreaterThan(0)
            expect(choice.effects).toBeDefined()

            if (choice.effects?.stats) {
              for (const key of Object.keys(choice.effects.stats)) {
                expect(VALID_STAT_KEYS.has(key)).toBe(true)
              }
            }
            if (choice.effects?.hidden) {
              for (const key of Object.keys(choice.effects.hidden)) {
                expect(VALID_HIDDEN_KEYS.has(key)).toBe(true)
              }
            }
          }
        }
      })
    })
  })
})
