import { describe, it, expect } from 'vitest'
import {
  getMonthlyTheme,
  applyMonthlyThemeToEventWeights,
  getAllMonthlyThemes,
} from './MonthlyThemeSystem'
import { createMockState } from '../test-utils/createMockState'

// createMockState is available for future state-driven tests
void createMockState

// ==========================================
// getMonthlyTheme
// ==========================================

describe('MonthlyThemeSystem', () => {
  describe('getMonthlyTheme', () => {
    it('returns theme for month 1 (新年计划)', () => {
      const theme = getMonthlyTheme(1)
      expect(theme).not.toBeNull()
      expect(theme!.name).toBe('新年计划')
      expect(theme!.month).toBe(1)
    })

    it('returns theme for month 3 (两会季)', () => {
      const theme = getMonthlyTheme(3)
      expect(theme).not.toBeNull()
      expect(theme!.name).toBe('两会季')
      expect(theme!.month).toBe(3)
    })

    it('returns theme for month 4 (人事调动季)', () => {
      const theme = getMonthlyTheme(4)
      expect(theme).not.toBeNull()
      expect(theme!.name).toBe('人事调动季')
      expect(theme!.month).toBe(4)
    })

    it('returns theme for month 9 (巡视审计月)', () => {
      const theme = getMonthlyTheme(9)
      expect(theme).not.toBeNull()
      expect(theme!.name).toBe('巡视审计月')
      expect(theme!.month).toBe(9)
    })

    it('returns null for month 2', () => {
      expect(getMonthlyTheme(2)).toBeNull()
    })

    it('returns null for month 5', () => {
      expect(getMonthlyTheme(5)).toBeNull()
    })

    it('returns null for month 11', () => {
      expect(getMonthlyTheme(11)).toBeNull()
    })

    it('returns null for month 12', () => {
      expect(getMonthlyTheme(12)).toBeNull()
    })
  })

  // ==========================================
  // applyMonthlyThemeToEventWeights
  // ==========================================

  describe('applyMonthlyThemeToEventWeights', () => {
    it('returns baseWeight when theme is null', () => {
      expect(applyMonthlyThemeToEventWeights(null, 100, 'daily')).toBe(100)
      expect(applyMonthlyThemeToEventWeights(null, 50, 'fate')).toBe(50)
    })

    it('returns baseWeight when category has no modifier', () => {
      // Month 1 only modifies life_choice — daily has no modifier
      const theme = getMonthlyTheme(1)!
      expect(applyMonthlyThemeToEventWeights(theme, 100, 'daily')).toBe(100)
    })

    it('applies life_choice modifier for month 1 (×1.5)', () => {
      const theme = getMonthlyTheme(1)!
      expect(applyMonthlyThemeToEventWeights(theme, 100, 'life_choice')).toBe(150)
    })

    it('applies daily modifier for month 3 (×0.8)', () => {
      const theme = getMonthlyTheme(3)!
      expect(applyMonthlyThemeToEventWeights(theme, 100, 'daily')).toBe(80)
    })

    it('applies emotional modifier for month 3 (×0.5)', () => {
      const theme = getMonthlyTheme(3)!
      expect(applyMonthlyThemeToEventWeights(theme, 100, 'emotional')).toBe(50)
    })

    it('applies fate modifier for month 4 (×1.8)', () => {
      const theme = getMonthlyTheme(4)!
      expect(applyMonthlyThemeToEventWeights(theme, 100, 'fate')).toBe(180)
    })

    it('applies fate modifier for month 9 (×2.0)', () => {
      const theme = getMonthlyTheme(9)!
      expect(applyMonthlyThemeToEventWeights(theme, 100, 'fate')).toBe(200)
    })

    it('applies daily suppression modifier for month 9 (×0.7)', () => {
      const theme = getMonthlyTheme(9)!
      expect(applyMonthlyThemeToEventWeights(theme, 100, 'daily')).toBe(70)
    })

    it('rounds to 1 decimal place', () => {
      // 33 × 1.5 = 49.5 → rounds to 49.5 (already 1dp)
      // 7 × 0.8 = 5.6 → rounds to 5.6
      const theme1 = getMonthlyTheme(1)! // life_choice ×1.5
      expect(applyMonthlyThemeToEventWeights(theme1, 33, 'life_choice')).toBe(49.5)

      const theme3 = getMonthlyTheme(3)! // daily ×0.8
      expect(applyMonthlyThemeToEventWeights(theme3, 7, 'daily')).toBe(5.6)
    })
  })

  // ==========================================
  // getAllMonthlyThemes
  // ==========================================

  describe('getAllMonthlyThemes', () => {
    it('returns exactly 8 themes', () => {
      expect(getAllMonthlyThemes()).toHaveLength(8)
    })

    it('each theme has required fields (month, name, description)', () => {
      const themes = getAllMonthlyThemes()
      for (const theme of themes) {
        expect(typeof theme.month).toBe('number')
        expect(theme.month).toBeGreaterThanOrEqual(1)
        expect(theme.month).toBeLessThanOrEqual(12)
        expect(typeof theme.name).toBe('string')
        expect(theme.name.length).toBeGreaterThan(0)
        expect(typeof theme.description).toBe('string')
        expect(theme.description.length).toBeGreaterThan(0)
      }
    })

    it('themes cover months 1, 3, 4, 6, 7, 8, 9, 10', () => {
      const months = getAllMonthlyThemes().map(t => t.month).sort((a, b) => a - b)
      expect(months).toEqual([1, 3, 4, 6, 7, 8, 9, 10])
    })
  })
})
