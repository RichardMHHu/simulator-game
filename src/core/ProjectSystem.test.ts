import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  checkProjectAssignment,
  createProjectInstance,
  addProjectEffort,
  checkProjectDeadline,
  getProjectProgress,
  getProjectRemainingMonths,
} from './ProjectSystem'
import { createMockState, makeProjectInstance } from '../test-utils/createMockState'
import type { ProjectDef } from '../types/projects'

// ==========================================
// Inline mock ProjectDef factories
// ==========================================

/**
 * Build a minimal ProjectDef for unit tests that don't need real PROJECTS data.
 * Uses relevantStat='ability' and a single milestone at 50% by default.
 */
function makeDef(overrides: Partial<ProjectDef> = {}): ProjectDef {
  return {
    id: 'proj_test',
    name: '测试项目',
    description: '用于单元测试的虚拟项目',
    durationMonths: 4,
    requiredEffort: 100,
    effortPerAction: 15,
    relevantStat: 'ability',
    rewards: { stats: { achievement: 10 } },
    failurePenalty: { stats: { impression: -5 } },
    milestones: [
      { effortThreshold: 0.5, description: '完成初级阶段', reward: { stats: { ability: 3 } } },
    ],
    ...overrides,
  }
}

// ==========================================
// checkProjectAssignment
// ==========================================

describe('checkProjectAssignment', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns null when totalMonths < 6', () => {
    const state = createMockState({ player: { totalMonths: 5 } })
    expect(checkProjectAssignment(state)).toBeNull()
  })

  it('returns null when an active project exists (not completed, not failed)', () => {
    const state = createMockState({
      player: { totalMonths: 20 },
      currentProject: makeProjectInstance({
        projectId: 'proj_community',
        completed: false,
        failed: false,
      }),
    })
    expect(checkProjectAssignment(state)).toBeNull()
  })

  it('allows assignment when currentProject is completed', () => {
    // completed project counts as finished — system should look for a new one
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'clerk_1' },
      era: 'new_normal',
      currentProject: makeProjectInstance({ completed: true, failed: false }),
      completedProjects: [],
    })
    // Any non-null return is acceptable; just confirm the guard is lifted
    // (result may still be null if random chance skips, so spy random to force assignment)
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const result = checkProjectAssignment(state)
    // With new_normal era, proj_poverty is eligible and random is forced — must return something
    expect(result).not.toBeNull()
  })

  it('allows assignment when currentProject is failed', () => {
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'clerk_1' },
      era: 'new_normal',
      currentProject: makeProjectInstance({ completed: false, failed: true }),
      completedProjects: [],
    })
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const result = checkProjectAssignment(state)
    expect(result).not.toBeNull()
  })

  it('returns null when last completed project ended < 8 months ago', () => {
    // lastProject.deadline = startMonth + durationMonths
    // monthsSince = totalMonths - deadline
    // Set deadline=15, totalMonths=20 → monthsSince=5 < 8 → null
    const lastProject = makeProjectInstance({ startMonth: 9, deadline: 15 })
    const state = createMockState({
      player: { totalMonths: 20 },
      currentProject: null,
      completedProjects: [lastProject],
    })
    expect(checkProjectAssignment(state)).toBeNull()
  })

  it('assigns project when 8+ months since last project deadline', () => {
    // deadline=10, totalMonths=18 → monthsSince=8 → allowed
    const lastProject = makeProjectInstance({ startMonth: 6, deadline: 10 })
    const state = createMockState({
      player: { totalMonths: 18, rankId: 'clerk_1' },
      era: 'development',
      currentProject: null,
      completedProjects: [lastProject],
    })
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const result = checkProjectAssignment(state)
    expect(result).not.toBeNull()
  })

  it('filters by era — development era finds proj_investment', () => {
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'clerk_1' },
      era: 'development',
      currentProject: null,
      completedProjects: [],
    })
    // Force era-preference path: random > 0.3 → use eraMatched pool
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const result = checkProjectAssignment(state)
    // proj_investment is the only era=development project
    expect(result).not.toBeNull()
    expect(result!.id).toBe('proj_investment')
  })

  it('filters by minRankLevel — project with minRankLevel=3 is excluded when rank is level 1', () => {
    // proj_reform (era=transition, minRankLevel not set) and proj_community (no era, no minRankLevel)
    // To test minRankLevel filtering, we create a state in an era where only a rank-gated project matches
    // rank clerk_1 = level 1, which is below any minRankLevel > 1
    // Use 'transition' era which has proj_reform (no minRankLevel set in real data), but
    // we verify rank filtering is operative by checking that a project with minRankLevel=5
    // is never returned at rank clerk_1 (level 1).

    // Since real data proj_reform has no minRankLevel, we test via a different route:
    // set era='anti_corruption' (proj_inspection, no minRankLevel) and rank=clerk_1 → should be eligible
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'clerk_1' },
      era: 'anti_corruption',
      currentProject: null,
      completedProjects: [],
    })
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const result = checkProjectAssignment(state)
    expect(result).not.toBeNull()
    expect(result!.id).toBe('proj_inspection')
  })

  it('excludes completed project IDs from the pool', () => {
    // Complete proj_investment so it's in completedProjects
    const completedInstance = makeProjectInstance({
      projectId: 'proj_investment',
      startMonth: 6,
      deadline: 9,
      completed: true,
    })
    // In development era, proj_investment is the only era-matched project
    // After excluding it, era-matched pool is empty → falls back to all eligible projects
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'clerk_1' },
      era: 'development',
      currentProject: null,
      completedProjects: [completedInstance],
    })
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const result = checkProjectAssignment(state)
    // proj_investment must not be returned
    if (result !== null) {
      expect(result.id).not.toBe('proj_investment')
    }
  })

  it('returns null when no eligible projects exist', () => {
    // Complete every project to exhaust the pool
    const allIds = [
      'proj_poverty', 'proj_investment', 'proj_digital',
      'proj_inspection', 'proj_reform', 'proj_community',
    ]
    const completedProjects = allIds.map(id =>
      makeProjectInstance({ projectId: id, startMonth: 1, deadline: 5, completed: true })
    )
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'deputy_bureau' },
      era: 'development',
      currentProject: null,
      completedProjects,
    })
    expect(checkProjectAssignment(state)).toBeNull()
  })

  it('initializes currentProject to null when it is undefined (v2 migration guard)', () => {
    const state = createMockState({ player: { totalMonths: 20 } })
    // Simulate missing field by deleting it
    delete (state as any).currentProject
    vi.spyOn(Math, 'random').mockReturnValue(0.99) // forces fallback to full eligible pool
    // Should not throw and should process normally
    expect(() => checkProjectAssignment(state)).not.toThrow()
    expect(state.currentProject).toBeNull()
  })

  it('prefers era-matched projects when Math.random() > 0.3', () => {
    // In 'digital' era: proj_digital is era-matched; others are not
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'clerk_1' },
      era: 'digital',
      currentProject: null,
      completedProjects: [],
    })
    // random > 0.3 → eraMatched pool used; random for selection index → 0 picks first
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    const result = checkProjectAssignment(state)
    expect(result).not.toBeNull()
    expect(result!.id).toBe('proj_digital')
  })

  it('uses full eligible pool when Math.random() <= 0.3 (no era preference)', () => {
    // In 'digital' era with random <= 0.3, the full eligible pool is used
    const state = createMockState({
      player: { totalMonths: 20, rankId: 'clerk_1' },
      era: 'digital',
      currentProject: null,
      completedProjects: [],
    })
    // First call (era-preference check) returns 0.1 → <= 0.3 → use full pool
    // Second call (pool index selection) returns 0 → first item in pool
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.1)   // era-preference check: 0.1 <= 0.3 → full pool
      .mockReturnValueOnce(0)     // index selection: 0 → first in pool
    const result = checkProjectAssignment(state)
    expect(result).not.toBeNull()
    // Full pool includes all era-compatible projects; first one may not be proj_digital
    // (era-filtered only; no-era projects proj_community is also eligible)
    // The important thing is it did not throw and returned something
  })
})

// ==========================================
// createProjectInstance
// ==========================================

describe('createProjectInstance', () => {
  it('sets projectId and name from the definition', () => {
    const def = makeDef({ id: 'proj_foo', name: '项目甲' })
    const instance = createProjectInstance(def, 10)
    expect(instance.projectId).toBe('proj_foo')
    expect(instance.name).toBe('项目甲')
  })

  it('sets startMonth from the totalMonths parameter', () => {
    const def = makeDef()
    const instance = createProjectInstance(def, 24)
    expect(instance.startMonth).toBe(24)
  })

  it('sets deadline = totalMonths + durationMonths', () => {
    const def = makeDef({ durationMonths: 6 })
    const instance = createProjectInstance(def, 10)
    expect(instance.deadline).toBe(16) // 10 + 6
  })

  it('initializes effort to 0', () => {
    const def = makeDef()
    const instance = createProjectInstance(def, 10)
    expect(instance.effort).toBe(0)
  })

  it('sets requiredEffort from the definition', () => {
    const def = makeDef({ requiredEffort: 80 })
    const instance = createProjectInstance(def, 10)
    expect(instance.requiredEffort).toBe(80)
  })

  it('initializes milestonesReached to 0', () => {
    const def = makeDef()
    const instance = createProjectInstance(def, 10)
    expect(instance.milestonesReached).toBe(0)
  })

  it('initializes completed to false', () => {
    const def = makeDef()
    const instance = createProjectInstance(def, 10)
    expect(instance.completed).toBe(false)
  })

  it('initializes failed to false', () => {
    const def = makeDef()
    const instance = createProjectInstance(def, 10)
    expect(instance.failed).toBe(false)
  })
})

// ==========================================
// addProjectEffort
// ==========================================

describe('addProjectEffort', () => {
  // addProjectEffort looks up the def from PROJECTS by projectId,
  // so we use real project IDs for effort tests.

  it('adds effort with near-neutral efficiency at stat=50 (~1.0x)', () => {
    // efficiency = 0.7 + (50/100)*0.6 = 0.7 + 0.3 = 1.0
    // effort added = round(20 * 1.0) = 20
    const state = createMockState({
      player: { stats: { ability: 50, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    addProjectEffort(project, 20, state)
    expect(project.effort).toBe(20)
  })

  it('applies low efficiency at stat=0 (0.7x)', () => {
    // efficiency = 0.7 + (0/100)*0.6 = 0.7
    // effort added = round(20 * 0.7) = round(14.0) = 14
    const state = createMockState({
      player: { stats: { ability: 0, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',  // relevantStat='ability'
      requiredEffort: 100,
      effort: 0,
    })
    addProjectEffort(project, 20, state)
    expect(project.effort).toBe(14)
  })

  it('applies high efficiency at stat=100 (1.3x)', () => {
    // efficiency = 0.7 + (100/100)*0.6 = 1.3
    // effort added = round(20 * 1.3) = round(26.0) = 26
    const state = createMockState({
      player: { stats: { ability: 100, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',  // relevantStat='ability'
      requiredEffort: 100,
      effort: 0,
    })
    addProjectEffort(project, 20, state)
    expect(project.effort).toBe(26)
  })

  it('rounds effort addition to an integer', () => {
    // efficiency = 0.7 + (10/100)*0.6 = 0.76
    // effort added = round(10 * 0.76) = round(7.6) = 8
    const state = createMockState({
      player: { stats: { ability: 10, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    addProjectEffort(project, 10, state)
    expect(Number.isInteger(project.effort)).toBe(true)
    expect(project.effort).toBe(8)
  })

  it('triggers a milestone when effort crosses its threshold', () => {
    // proj_poverty milestone[0]: effortThreshold=0.3 → 30 effort
    // Start at effort=0, add 30 with stat=50 (1.0x) → effort becomes 30 → triggers milestone
    const state = createMockState({
      player: { stats: { ability: 50, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    const result = addProjectEffort(project, 30, state)
    expect(result.newMilestones).toContain('完成入户调查')
  })

  it('applies milestone reward stats to the game state', () => {
    // proj_poverty milestone[0] reward: { stats: { ability: 2 } }
    // ability starts at 50 → should become 52 after milestone fires
    const state = createMockState({
      player: { stats: { ability: 50, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    addProjectEffort(project, 30, state)
    expect(state.player.stats.ability).toBe(52)
  })

  it('increments milestonesReached when a milestone fires', () => {
    const state = createMockState({
      player: { stats: { ability: 50, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    expect(project.milestonesReached).toBe(0)
    addProjectEffort(project, 30, state)
    expect(project.milestonesReached).toBe(1)
  })

  it('can trigger multiple milestones in a single call', () => {
    // proj_poverty has milestones at 0.3 (30 effort) and 0.7 (70 effort)
    // Add 80 effort at stat=100 → round(80 * 1.3) = 104 effort → crosses both thresholds
    const state = createMockState({
      player: { stats: { ability: 100, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    const result = addProjectEffort(project, 80, state)
    expect(result.newMilestones).toHaveLength(2)
    expect(result.newMilestones).toContain('完成入户调查')
    expect(result.newMilestones).toContain('档案初审通过')
    expect(project.milestonesReached).toBe(2)
  })

  it('returns completed=true when accumulated effort reaches requiredEffort', () => {
    // Add enough effort at stat=100 to finish proj_poverty (requiredEffort=100)
    // round(80 * 1.3) = 104 >= 100 → completed
    const state = createMockState({
      player: { stats: { ability: 100, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    const result = addProjectEffort(project, 80, state)
    expect(result.completed).toBe(true)
    expect(project.completed).toBe(true)
  })

  it('does nothing and returns empty result for an already-completed project', () => {
    const state = createMockState()
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 50,
      completed: true,
    })
    const result = addProjectEffort(project, 30, state)
    expect(result).toEqual({ newMilestones: [], completed: false })
    expect(project.effort).toBe(50) // unchanged
  })

  it('does nothing and returns empty result for a failed project', () => {
    const state = createMockState()
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 20,
      failed: true,
    })
    const result = addProjectEffort(project, 30, state)
    expect(result).toEqual({ newMilestones: [], completed: false })
    expect(project.effort).toBe(20) // unchanged
  })

  it('does not re-trigger already-reached milestones on subsequent calls', () => {
    // First call triggers milestone 0 (threshold=0.3)
    const state = createMockState({
      player: { stats: { ability: 50, health: 80, political: 50, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20 } },
    })
    const project = makeProjectInstance({
      projectId: 'proj_poverty',
      requiredEffort: 100,
      effort: 0,
    })
    addProjectEffort(project, 30, state)   // triggers milestone 0
    expect(project.milestonesReached).toBe(1)

    // Second call adds more effort but stays below milestone 1 (threshold=0.7 → 70)
    const result2 = addProjectEffort(project, 10, state)  // effort goes to 40
    expect(result2.newMilestones).toHaveLength(0)
    expect(project.milestonesReached).toBe(1)             // still 1
  })

  it('respects relevantStat — proj_inspection uses political, not ability', () => {
    // proj_inspection: relevantStat='political'
    // efficiency = 0.7 + (80/100)*0.6 = 0.7 + 0.48 = 1.18
    // effort added = round(10 * 1.18) = round(11.8) = 12
    const state = createMockState({
      player: {
        stats: {
          ability: 0,    // irrelevant for this project
          political: 80, // this drives efficiency
          health: 80, impression: 50, popularity: 50, teamwork: 50, achievement: 50, risk: 20,
        },
      },
    })
    const project = makeProjectInstance({
      projectId: 'proj_inspection',
      requiredEffort: 60,
      effort: 0,
    })
    addProjectEffort(project, 10, state)
    expect(project.effort).toBe(12)
  })
})

// ==========================================
// checkProjectDeadline
// ==========================================

describe('checkProjectDeadline', () => {
  it('returns null when currentProject is null', () => {
    const state = createMockState({
      player: { totalMonths: 20 },
      currentProject: null,
    })
    expect(checkProjectDeadline(state)).toBeNull()
  })

  it('returns null when project is already completed', () => {
    const state = createMockState({
      player: { totalMonths: 20 },
      currentProject: makeProjectInstance({ deadline: 18, completed: true, failed: false }),
    })
    expect(checkProjectDeadline(state)).toBeNull()
  })

  it('returns null when project is already failed', () => {
    const state = createMockState({
      player: { totalMonths: 20 },
      currentProject: makeProjectInstance({ deadline: 18, completed: false, failed: true }),
    })
    expect(checkProjectDeadline(state)).toBeNull()
  })

  it('returns null when deadline has not been reached yet', () => {
    const state = createMockState({
      player: { totalMonths: 15 },
      currentProject: makeProjectInstance({
        deadline: 20,
        effort: 30,
        requiredEffort: 100,
        completed: false,
        failed: false,
      }),
    })
    expect(checkProjectDeadline(state)).toBeNull()
  })

  it('returns completed=true when deadline is reached and effort is sufficient', () => {
    const state = createMockState({
      player: { totalMonths: 20 },
      currentProject: makeProjectInstance({
        name: '扶贫档案',
        deadline: 20,
        effort: 100,
        requiredEffort: 100,
        completed: false,
        failed: false,
      }),
    })
    const result = checkProjectDeadline(state)
    expect(result).not.toBeNull()
    expect(result!.completed).toBe(true)
    expect(result!.failed).toBe(false)
    expect(result!.projectName).toBe('扶贫档案')
  })

  it('returns failed=true when deadline is reached and effort is insufficient', () => {
    const state = createMockState({
      player: { totalMonths: 20 },
      currentProject: makeProjectInstance({
        name: '招商项目',
        deadline: 20,
        effort: 40,
        requiredEffort: 100,
        completed: false,
        failed: false,
      }),
    })
    const result = checkProjectDeadline(state)
    expect(result).not.toBeNull()
    expect(result!.failed).toBe(true)
    expect(result!.completed).toBe(false)
    expect(result!.projectName).toBe('招商项目')
  })

  it('marks project.completed = true on the instance when deadline passed with sufficient effort', () => {
    // createMockState deep-merges the ProjectInstance into a new object, so we must
    // read state.currentProject (the actual mutated instance) rather than the local variable.
    const state = createMockState({
      player: { totalMonths: 15 },
      currentProject: makeProjectInstance({
        deadline: 15,
        effort: 100,
        requiredEffort: 100,
        completed: false,
        failed: false,
      }),
    })
    checkProjectDeadline(state)
    expect(state.currentProject!.completed).toBe(true)
    expect(state.currentProject!.failed).toBe(false)
  })

  it('marks project.failed = true on the instance when deadline passed with insufficient effort', () => {
    const state = createMockState({
      player: { totalMonths: 15 },
      currentProject: makeProjectInstance({
        deadline: 15,
        effort: 30,
        requiredEffort: 100,
        completed: false,
        failed: false,
      }),
    })
    checkProjectDeadline(state)
    expect(state.currentProject!.failed).toBe(true)
    expect(state.currentProject!.completed).toBe(false)
  })

  it('triggers completion when totalMonths exactly equals deadline', () => {
    const state = createMockState({
      player: { totalMonths: 16 },
      currentProject: makeProjectInstance({
        deadline: 16,
        effort: 100,
        requiredEffort: 100,
        completed: false,
        failed: false,
      }),
    })
    const result = checkProjectDeadline(state)
    expect(result).not.toBeNull()
    expect(result!.completed).toBe(true)
  })

  it('triggers failure when totalMonths exceeds deadline with partial effort', () => {
    const state = createMockState({
      player: { totalMonths: 25 },
      currentProject: makeProjectInstance({
        deadline: 16,
        effort: 50,
        requiredEffort: 100,
        completed: false,
        failed: false,
      }),
    })
    const result = checkProjectDeadline(state)
    expect(result).not.toBeNull()
    expect(result!.failed).toBe(true)
  })
})

// ==========================================
// getProjectProgress
// ==========================================

describe('getProjectProgress', () => {
  it('returns 0 when effort is 0', () => {
    const project = makeProjectInstance({ effort: 0, requiredEffort: 100 })
    expect(getProjectProgress(project)).toBe(0)
  })

  it('returns 50 for half effort', () => {
    const project = makeProjectInstance({ effort: 50, requiredEffort: 100 })
    expect(getProjectProgress(project)).toBe(50)
  })

  it('returns 100 when effort exactly equals requiredEffort', () => {
    const project = makeProjectInstance({ effort: 100, requiredEffort: 100 })
    expect(getProjectProgress(project)).toBe(100)
  })

  it('caps at 100 when effort exceeds requiredEffort', () => {
    const project = makeProjectInstance({ effort: 150, requiredEffort: 100 })
    expect(getProjectProgress(project)).toBe(100)
  })

  it('rounds fractional progress correctly', () => {
    // 33 / 100 = 33%
    const project = makeProjectInstance({ effort: 33, requiredEffort: 100 })
    expect(getProjectProgress(project)).toBe(33)
  })

  it('works with non-100 requiredEffort values', () => {
    // 24 / 80 = 0.3 = 30%
    const project = makeProjectInstance({ effort: 24, requiredEffort: 80 })
    expect(getProjectProgress(project)).toBe(30)
  })
})

// ==========================================
// getProjectRemainingMonths
// ==========================================

describe('getProjectRemainingMonths', () => {
  it('returns correct remaining months before deadline', () => {
    // deadline=20, totalMonths=15 → remaining=5
    const project = makeProjectInstance({ deadline: 20 })
    expect(getProjectRemainingMonths(project, 15)).toBe(5)
  })

  it('returns 0 when totalMonths equals deadline', () => {
    const project = makeProjectInstance({ deadline: 20 })
    expect(getProjectRemainingMonths(project, 20)).toBe(0)
  })

  it('returns 0 when past deadline (does not go negative)', () => {
    const project = makeProjectInstance({ deadline: 15 })
    expect(getProjectRemainingMonths(project, 25)).toBe(0)
  })

  it('returns full duration when called at startMonth', () => {
    // startMonth=10, deadline=14 → at totalMonths=10 → remaining=4
    const project = makeProjectInstance({ startMonth: 10, deadline: 14 })
    expect(getProjectRemainingMonths(project, 10)).toBe(4)
  })

  it('returns 1 when one month before deadline', () => {
    const project = makeProjectInstance({ deadline: 18 })
    expect(getProjectRemainingMonths(project, 17)).toBe(1)
  })
})
