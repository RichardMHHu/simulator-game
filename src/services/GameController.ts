// ==========================================
// Game Controller — Orchestrates the game loop
// Extracted from eventStore to separate business logic from UI state
// ==========================================

import type { GameState } from '../types/game'
import type { ChainReaction, MonthlySettlement } from '../core/GameEngine'
import type { PromotionPKResult } from '../core/PromotionSystem'
import { ALL_ACTIONS } from '../data/actions'
import { PROJECTS } from '../data/projects'
import { processMonthlySettlement } from '../core/GameEngine'
import { getMonthlyTheme } from '../core/MonthlyThemeSystem'
import { generateLocalRumors } from '../core/RumorSystem'
import { checkActionUnlocks } from '../core/ActionSystem'
import { checkProjectAssignment, createProjectInstance, checkProjectDeadline } from '../core/ProjectSystem'
import { checkRelationshipMilestones, getSocialNetworkBonus } from '../core/RelationshipMilestoneSystem'
import { determineStoryRoute } from '../core/StoryRouteSystem'
import { generateDiaryEntry } from '../core/DiarySystem'
import { evolveNPCs } from '../core/NPCSystem'
import { checkEraTransition, updatePolicyHotword } from '../core/EraSystem'
import { reshuffleFactions } from '../core/FactionSystem'
import { checkPromotionEligibility, runPromotionPK, executePromotion, checkVictory, determineEnding } from '../core/PromotionSystem'
import { checkAchievements } from '../core/AchievementSystem'
import { checkQuestProgress } from '../core/QuestSystem'

// ========== Month Start ==========

export interface MonthStartResult {
  newUnlocks: string[]
  newProject: boolean
}

/** Initialize a new month: theme, rumors, action unlocks, project assignment */
export function initializeMonth(state: GameState): MonthStartResult {
  // Monthly theme
  const theme = getMonthlyTheme(state.time.month)
  state.currentMonthlyTheme = theme

  // Generate rumors
  if (!state.rumors) state.rumors = []
  const newRumors = generateLocalRumors(state)
  state.rumors = [...newRumors, ...state.rumors.slice(0, 6)]

  // Check action unlocks
  if (!state.unlockedActionIds) state.unlockedActionIds = ['report_to_leader', 'overtime_writing', 'slack_off']
  if (!state.actionUnlockNotifications) state.actionUnlockNotifications = []
  const newUnlocks = checkActionUnlocks(ALL_ACTIONS, state)
  if (newUnlocks.length > 0) {
    state.unlockedActionIds.push(...newUnlocks)
    state.actionUnlockNotifications.push(...newUnlocks)
  }

  // Project assignment
  if (state.currentProject === undefined) state.currentProject = null
  if (!state.completedProjects) state.completedProjects = []
  const hasActiveProject = state.currentProject && !state.currentProject.completed && !state.currentProject.failed
  let newProject = false
  if (!hasActiveProject) {
    const proj = checkProjectAssignment(state)
    if (proj) {
      state.currentProject = createProjectInstance(proj, state.player.totalMonths)
      newProject = true
    }
  }

  return { newUnlocks, newProject }
}

// ========== Month End ==========

export interface MonthEndResult {
  settlement: MonthlySettlement
  chainReactions: ChainReaction[]
  npcEvents: Array<{ npcId: string; event: string }>
  eraTransition: { changed: boolean; description: string }
  factionShuffle: { changed: boolean; description: string }
  gameOver: boolean
  gameOverEnding?: string
  isYearEnd: boolean
}

/** Process end-of-month: settlement, NPC evolution, era, factions, quests, diary, game over check */
export function processEndOfMonth(
  state: GameState,
  checkGameOver: () => string | null,
  yearEndReview: () => void,
): MonthEndResult {
  // 1. Monthly settlement
  const settlement = processMonthlySettlement(state)

  // 2. NPC evolution
  const npcEvents = evolveNPCs(state)

  // 3. Era check
  const eraTransition = checkEraTransition(state)

  // 4. Policy hotword update
  updatePolicyHotword(state)

  // 5. Faction reshuffle
  const factionShuffle = reshuffleFactions(state)

  // 6. Quests + achievements (monthly)
  checkQuestProgress(state)
  checkAchievements(state, 'month_end')

  // 6.2 Story route + diary
  state.currentRoute = determineStoryRoute(state)
  if (!state.diary) state.diary = []
  state.diary.push(generateDiaryEntry(state))
  if (state.diary.length > 24) state.diary = state.diary.slice(-24)

  // 6.3 Relationship milestones + social network
  checkRelationshipMilestones(state)
  const networkBonuses = getSocialNetworkBonus(state)
  for (const bonus of networkBonuses) {
    const stat = bonus.stat as keyof typeof state.player.stats
    if (stat in state.player.stats) {
      state.player.stats[stat] = Math.max(0, Math.min(100, state.player.stats[stat] + bonus.delta))
    }
  }

  // 6.5 Project deadline check
  if (state.currentProject && !state.currentProject.completed && !state.currentProject.failed) {
    const projectResult = checkProjectDeadline(state)
    if (projectResult) {
      const def = PROJECTS.find(p => p.id === state.currentProject!.projectId)
      if (def) {
        const effects = projectResult.completed ? def.rewards : def.failurePenalty
        if (effects.stats) {
          for (const [k, v] of Object.entries(effects.stats)) {
            if (typeof v === 'number') {
              const stat = k as keyof typeof state.player.stats
              state.player.stats[stat] = Math.max(0, Math.min(100, state.player.stats[stat] + v))
            }
          }
        }
      }
      if (!state.completedProjects) state.completedProjects = []
      state.completedProjects.push({ ...state.currentProject! })
    }
  }

  // 7. Game Over check
  const gameOverReason = checkGameOver()
  if (gameOverReason) {
    const ending = determineEnding(state)
    state.unlockedEndings.push(ending as any)
    checkAchievements(state, 'game_over')
    return {
      settlement, chainReactions: settlement.chainReactions,
      npcEvents, eraTransition, factionShuffle,
      gameOver: true, gameOverEnding: ending,
      isYearEnd: false,
    }
  }

  // 8. Year-end review (December)
  const isYearEnd = state.time.month === 12
  if (isYearEnd) {
    yearEndReview()
  }

  return {
    settlement, chainReactions: settlement.chainReactions,
    npcEvents, eraTransition, factionShuffle,
    gameOver: false, isYearEnd,
  }
}

// ========== After Year End ==========

export interface YearEndOutcome {
  promotionResult: PromotionPKResult | null
  promoted: boolean
  victory: boolean
  victoryEnding?: string
}

/** Process after year-end review: promotion check, victory check */
export function processAfterYearEnd(state: GameState): YearEndOutcome {
  const eligibility = checkPromotionEligibility(state)
  let promotionResult: PromotionPKResult | null = null
  let promoted = false

  if (eligibility.eligible) {
    promotionResult = runPromotionPK(state)
    if (promotionResult.promoted) {
      executePromotion(state)
      promoted = true
      return { promotionResult, promoted, victory: false }
    }
  }

  if (checkVictory(state)) {
    const ending = determineEnding(state)
    state.unlockedEndings.push(ending as any)
    checkAchievements(state, 'game_over')
    return { promotionResult, promoted, victory: true, victoryEnding: ending }
  }

  return { promotionResult, promoted, victory: false }
}
