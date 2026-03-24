// ==========================================
// v2.0-release: Project System
// Manages multi-month special projects
// ==========================================

import type { GameState } from '../types/game'
import type { ProjectDef, ProjectInstance } from '../types/projects'
import { PROJECTS } from '../data/projects'
import { getRankById } from '../data/ranks'

/**
 * Check if a new project should be assigned to the player.
 * Called monthly. Only assigns if no active project exists.
 */
export function checkProjectAssignment(state: GameState): ProjectDef | null {
  if (!state.currentProject) {
    // Initialize field if missing (v2 migration)
    state.currentProject = null
  }

  // Don't assign if player already has an active project
  if (state.currentProject && !state.currentProject.completed && !state.currentProject.failed) {
    return null
  }

  // Don't assign too early (give player time to settle)
  if (state.player.totalMonths < 6) return null

  // Only assign every ~8-12 months
  const lastProject = state.completedProjects?.slice(-1)[0]
  if (lastProject) {
    const monthsSince = state.player.totalMonths - (lastProject.startMonth + (lastProject.deadline - lastProject.startMonth))
    if (monthsSince < 8) return null
  }

  // Find eligible projects
  const eligible = PROJECTS.filter(p => {
    if (p.era && p.era !== state.era) return false
    if (p.minRankLevel && getRankById(state.player.rankId).level < p.minRankLevel) return false
    // Don't repeat recently completed projects
    const completed = state.completedProjects?.map(cp => cp.projectId) ?? []
    if (completed.includes(p.id)) return false
    return true
  })

  if (eligible.length === 0) return null

  // Random selection with slight preference for era-matched projects
  const eraMatched = eligible.filter(p => p.era === state.era)
  const pool = eraMatched.length > 0 && Math.random() > 0.3 ? eraMatched : eligible
  return pool[Math.floor(Math.random() * pool.length)]
}

/**
 * Create a new project instance from a definition.
 */
export function createProjectInstance(def: ProjectDef, totalMonths: number): ProjectInstance {
  return {
    projectId: def.id,
    name: def.name,
    startMonth: totalMonths,
    deadline: totalMonths + def.durationMonths,
    effort: 0,
    requiredEffort: def.requiredEffort,
    milestonesReached: 0,
    completed: false,
    failed: false,
  }
}

/**
 * Apply effort to the current project. Returns milestone descriptions if any are newly reached.
 */
export function addProjectEffort(
  project: ProjectInstance,
  effort: number,
  state: GameState,
): { newMilestones: string[]; completed: boolean } {
  if (project.completed || project.failed) return { newMilestones: [], completed: false }

  const def = PROJECTS.find(p => p.id === project.projectId)
  if (!def) return { newMilestones: [], completed: false }

  // Stat-based efficiency bonus
  const statValue = state.player.stats[def.relevantStat] ?? 50
  const efficiency = 0.7 + (statValue / 100) * 0.6 // 0.7x to 1.3x
  project.effort += Math.round(effort * efficiency)

  // Check milestones
  const newMilestones: string[] = []
  for (let i = project.milestonesReached; i < def.milestones.length; i++) {
    const ms = def.milestones[i]
    if (project.effort >= def.requiredEffort * ms.effortThreshold) {
      project.milestonesReached = i + 1
      newMilestones.push(ms.description)
      // Apply milestone reward
      if (ms.reward?.stats) {
        for (const [k, v] of Object.entries(ms.reward.stats)) {
          if (typeof v === 'number') {
            const stat = k as keyof typeof state.player.stats
            state.player.stats[stat] = Math.max(0, Math.min(100, state.player.stats[stat] + v))
          }
        }
      }
    }
  }

  // Check completion
  if (project.effort >= def.requiredEffort) {
    project.completed = true
    return { newMilestones, completed: true }
  }

  return { newMilestones, completed: false }
}

/**
 * Check if project deadline has passed. Called at month end.
 */
export function checkProjectDeadline(state: GameState): {
  failed: boolean
  completed: boolean
  projectName: string
} | null {
  const project = state.currentProject
  if (!project || project.completed || project.failed) return null

  if (state.player.totalMonths >= project.deadline) {
    if (project.effort >= project.requiredEffort) {
      project.completed = true
      return { failed: false, completed: true, projectName: project.name }
    } else {
      project.failed = true
      return { failed: true, completed: false, projectName: project.name }
    }
  }
  return null
}

/**
 * Get project progress as percentage.
 */
export function getProjectProgress(project: ProjectInstance): number {
  return Math.min(100, Math.round((project.effort / project.requiredEffort) * 100))
}

/**
 * Get remaining months for active project.
 */
export function getProjectRemainingMonths(project: ProjectInstance, totalMonths: number): number {
  return Math.max(0, project.deadline - totalMonths)
}