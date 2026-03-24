// ==========================================
// v2.0-release: Project/Special Task System
// Multi-month projects that require sustained effort
// ==========================================

import type { EraType, StatKey } from './game'
import type { ChoiceEffect } from './events'

/** Project template definition */
export interface ProjectDef {
  id: string
  name: string                     // Display name
  description: string              // What this project is about
  era?: EraType                    // Only available in specific era
  minRankLevel?: number            // Minimum rank to receive this project
  durationMonths: number           // How many months to complete
  requiredEffort: number           // Total effort points needed
  effortPerAction: number          // Effort gained per "work on project" action
  relevantStat: StatKey            // Which stat affects efficiency
  rewards: ChoiceEffect            // Reward on completion
  failurePenalty: ChoiceEffect     // Penalty if deadline missed
  milestones: ProjectMilestone[]   // Interim checkpoints
}

/** Milestone within a project */
export interface ProjectMilestone {
  effortThreshold: number          // % of requiredEffort (0-1)
  description: string              // "完成调研阶段"
  reward?: Partial<ChoiceEffect>   // Small interim reward
}

/** Active project instance in game state */
export interface ProjectInstance {
  projectId: string
  name: string
  startMonth: number               // totalMonths when assigned
  deadline: number                 // totalMonths when due
  effort: number                   // Current accumulated effort
  requiredEffort: number
  milestonesReached: number        // How many milestones completed
  completed: boolean
  failed: boolean
}
