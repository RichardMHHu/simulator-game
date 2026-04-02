import type {
  GameState, PlayerStats, HiddenStats, NPCState, Month,
  CharacterOrigin, Specialty, EraType, LeaderType,
  FactionRelation, DifficultyLevel, GamePhase,
  MonthlyTheme, Rumor, DiaryEntry,
} from '../types/game'
import type { ActionUsageState } from '../types/actions'
import type { ChoiceHistoryEntry } from '../types/events'
import type { QuestProgress } from '../types/quests'
import type { ProjectInstance } from '../types/projects'

// Deep partial utility type
type DeepPartial<T> = T extends object ? { [P in keyof T]?: DeepPartial<T[P]> } : T

function deepMerge<T extends Record<string, any>>(base: T, overrides: DeepPartial<T>): T {
  const result = { ...base }
  for (const key of Object.keys(overrides) as (keyof T)[]) {
    const val = (overrides as any)[key]
    if (val !== undefined && typeof val === 'object' && val !== null && !Array.isArray(val)) {
      result[key] = deepMerge(result[key] as any, val as any)
    } else if (val !== undefined) {
      result[key] = val as any
    }
  }
  return result
}

export function createDefaultStats(): PlayerStats {
  return {
    health: 80, political: 50, impression: 50, popularity: 50,
    teamwork: 50, ability: 50, achievement: 50, risk: 20,
  }
}

export function createDefaultHidden(): HiddenStats {
  return {
    faction: 0, tags: [], burnout: 20, network: 30,
    orgScore: 50, discipline: 10, family: 60,
    luck: 0, mentality: 60, stains: 0,
  }
}

export function makeNPC(overrides: Partial<NPCState> = {}): NPCState {
  return {
    templateId: 'zhang_mingyuan',
    name: '张明远',
    relationship: 30,
    currentRankLevel: 1,
    isActive: true,
    specialFlags: [],
    ...overrides,
  }
}

export function makeProjectInstance(overrides: Partial<ProjectInstance> = {}): ProjectInstance {
  return {
    projectId: 'test_project',
    name: '测试项目',
    startMonth: 10,
    deadline: 16,
    effort: 0,
    requiredEffort: 100,
    milestonesReached: 0,
    completed: false,
    failed: false,
    ...overrides,
  }
}

export function createMockState(overrides?: DeepPartial<GameState>): GameState {
  const base: GameState = {
    player: {
      name: '测试员',
      gender: 'male',
      origin: 'exam' as CharacterOrigin,
      specialty: 'writing' as Specialty,
      avatarId: 'avatar_1',
      stats: createDefaultStats(),
      hidden: createDefaultHidden(),
      rankId: 'clerk_1',
      yearsInRank: 1,
      totalYears: 1,
      totalMonths: 12,
      salary: 96,
      totalAssets: 96,
      honors: [],
      age: 25,
      education: '本科',
      university: '测试大学',
      major: '公共管理',
      examScore: 135,
      department: '市发改委',
    },

    time: { year: 2024, month: 6 as Month, stamina: 10, dayInMonth: 1 },

    leader: {
      type: 'pragmatic' as LeaderType,
      name: '刘一鸣',
      tenure: 12,
      maxTenure: 36,
      faction: 10,
    },

    npcs: [
      makeNPC({ templateId: 'zhang_mingyuan', name: '张明远', relationship: 30, currentRankLevel: 1 }),
      makeNPC({ templateId: 'li_wanqing', name: '李婉清', relationship: 20, currentRankLevel: 1 }),
      makeNPC({ templateId: 'wang_jianguo', name: '王建国', relationship: 40, currentRankLevel: 3 }),
      makeNPC({ templateId: 'qian_jin', name: '钱进', relationship: 10, currentRankLevel: 2 }),
      makeNPC({ templateId: 'chen_dazhi', name: '陈大志', relationship: 15, currentRankLevel: 1 }),
      makeNPC({ templateId: 'sun_xiaomei', name: '孙晓梅', relationship: 25, currentRankLevel: 1 }),
    ],

    factions: {
      a: { name: '张系', power: 50 },
      b: { name: '李系', power: 50 },
      relationship: 'competitive' as FactionRelation,
    },

    era: 'development' as EraType,
    policyHotword: '招商引资',

    phase: 'playing' as GamePhase,
    previousPhase: null,
    delayedEffects: [],
    eventLog: [],
    yearlyRatings: [],
    statsHistory: [],
    completedEventMap: {},

    actionUsage: { lastUsedMonth: {}, usedThisMonth: {} } as ActionUsageState,
    choiceHistory: [] as ChoiceHistoryEntry[],
    lastReviewResult: null,

    playthrough: 1,
    unlockedEndings: [],

    questProgress: [] as QuestProgress[],
    npcInteractionCooldown: {},

    easterEggs: {
      consecutiveEasyChoices: 0,
      helpedCanteenLady: false,
      helpedAllCitizens: false,
      konamiActivated: false,
    },

    rumors: [] as Rumor[],
    currentMonthlyTheme: null as MonthlyTheme | null,

    unlockedActionIds: ['report_to_leader', 'overtime_writing', 'slack_off'],
    actionUnlockNotifications: [],

    currentProject: null,
    completedProjects: [],

    triggeredMilestones: [],

    currentRoute: 'undecided',
    diary: [] as DiaryEntry[],

    difficulty: 'normal' as DifficultyLevel,
  }

  if (!overrides) return base
  return deepMerge(base, overrides) as GameState
}
