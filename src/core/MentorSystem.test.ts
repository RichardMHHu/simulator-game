import { describe, it, expect } from 'vitest'
import { getMentorAdviceLocal, formatMentorContext } from './MentorSystem'
import { createMockState } from '../test-utils/createMockState'

// ==========================================
// getMentorAdviceLocal
// ==========================================

describe('MentorSystem', () => {
  describe('getMentorAdviceLocal', () => {
    // --- Critical warnings ---

    it('warns about high risk (risk > 60)', () => {
      const state = createMockState({ player: { stats: { risk: 65 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('风险')
    })

    it('warns about low health (health < 35)', () => {
      const state = createMockState({ player: { stats: { health: 30 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('身体')
    })

    it('warns about burnout (burnout > 65)', () => {
      const state = createMockState({ player: { hidden: { burnout: 70 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('状态')
    })

    it('warns about family (family < 35)', () => {
      const state = createMockState({ player: { hidden: { family: 25 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('家')
    })

    // --- Stat-based suggestions ---

    it('suggests improving impression (impression < 30)', () => {
      const state = createMockState({ player: { stats: { impression: 25 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('印象')
    })

    it('suggests improving popularity (popularity < 30)', () => {
      const state = createMockState({ player: { stats: { popularity: 20 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('群众')
    })

    it('suggests improving political (political < 35)', () => {
      const state = createMockState({ player: { stats: { political: 30 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('政治')
    })

    it('warns about discipline (discipline > 40)', () => {
      const state = createMockState({ player: { hidden: { discipline: 50 } } })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('纪')
    })

    // --- Era-based fallback (all stats normal, no critical issues) ---

    it('gives anti_corruption era advice when no critical warnings', () => {
      const state = createMockState({ era: 'anti_corruption' })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('谨慎')
    })

    it('gives digital era advice when no critical warnings', () => {
      const state = createMockState({ era: 'digital' })
      const advice = getMentorAdviceLocal(state)
      expect(advice).toContain('数字')
    })

    it('gives generic advice when no issues and normal era', () => {
      // Default mock state has healthy stats and 'development' era
      const state = createMockState({ era: 'development' })
      const advice = getMentorAdviceLocal(state)
      expect(advice.length).toBeGreaterThan(0)
      expect(advice).toContain('稳')
    })

    // --- Output shape ---

    it('returns at most 2 advice paragraphs', () => {
      // Trigger as many warnings as possible
      const state = createMockState({
        player: {
          stats: { risk: 70, health: 20, impression: 20, popularity: 20, political: 25 },
          hidden: { burnout: 80, family: 20, discipline: 55 },
        },
      })
      const advice = getMentorAdviceLocal(state)
      const paragraphs = advice.split('\n\n').filter(p => p.trim().length > 0)
      expect(paragraphs.length).toBeLessThanOrEqual(2)
    })

    it('prioritizes critical warnings over stat suggestions', () => {
      // risk > 60 (critical) combined with impression < 30 (stat)
      // The first paragraph must be the risk warning, not the impression suggestion
      const state = createMockState({
        player: {
          stats: { risk: 65, impression: 20 },
        },
      })
      const advice = getMentorAdviceLocal(state)
      const paragraphs = advice.split('\n\n').filter(p => p.trim().length > 0)
      // First paragraph is the risk warning
      expect(paragraphs[0]).toContain('风险')
    })
  })

  // ==========================================
  // formatMentorContext
  // ==========================================

  describe('formatMentorContext', () => {
    it('includes player name and department', () => {
      const state = createMockState({
        player: { name: '王大明', department: '市人事局' },
      })
      const ctx = formatMentorContext(state)
      expect(ctx).toContain('王大明')
      expect(ctx).toContain('市人事局')
    })

    it('includes rank and years in rank', () => {
      const state = createMockState({
        player: { rankId: 'section_chief', yearsInRank: 3 },
      })
      const ctx = formatMentorContext(state)
      expect(ctx).toContain('section_chief')
      expect(ctx).toContain('3')
    })

    it('includes era and policy hotword', () => {
      const state = createMockState({
        era: 'anti_corruption',
        policyHotword: '八项规定',
      })
      const ctx = formatMentorContext(state)
      expect(ctx).toContain('anti_corruption')
      expect(ctx).toContain('八项规定')
    })

    it('includes core stats', () => {
      const state = createMockState({
        player: {
          stats: { health: 77, political: 42, impression: 55, popularity: 63 },
        },
      })
      const ctx = formatMentorContext(state)
      expect(ctx).toContain('77')
      expect(ctx).toContain('42')
      expect(ctx).toContain('55')
      expect(ctx).toContain('63')
    })

    it('includes hidden stats', () => {
      const state = createMockState({
        player: {
          hidden: { burnout: 33, network: 47, orgScore: 52, family: 68, mentality: 71 },
        },
      })
      const ctx = formatMentorContext(state)
      expect(ctx).toContain('33')
      expect(ctx).toContain('47')
      expect(ctx).toContain('52')
      expect(ctx).toContain('68')
      expect(ctx).toContain('71')
    })

    it('includes recent events when eventLog is non-empty', () => {
      const state = createMockState({
        eventLog: [
          { title: '年终述职', choiceText: '如实汇报' },
          { title: '同事矛盾', choiceText: '和稀泥处理' },
        ] as any,
      })
      const ctx = formatMentorContext(state)
      expect(ctx).toContain('年终述职')
      expect(ctx).toContain('如实汇报')
      expect(ctx).toContain('同事矛盾')
    })

    it('omits recent events section when eventLog is empty', () => {
      const state = createMockState({ eventLog: [] })
      const ctx = formatMentorContext(state)
      expect(ctx).not.toContain('最近发生的事')
    })
  })
})
