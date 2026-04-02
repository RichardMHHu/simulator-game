// ==========================================
// 体制内模拟器 — 核心游戏类型定义
// ==========================================

import type { ActionUsageState } from './actions'
import type { ChoiceHistoryEntry, EventCategory } from './events'
import type { QuestProgress } from './quests'
import type { YearEndReviewResult } from '../core/YearEndReviewSystem'
import type { ProjectInstance } from '../types/projects'

/** 八大可见数值 */
export interface PlayerStats {
  health: number       // 身体健康 0-100
  political: number    // 政治觉悟 0-100
  impression: number   // 领导印象 0-100
  popularity: number   // 群众基础 0-100
  teamwork: number     // 团结同事 0-100
  ability: number      // 业务能力 0-100
  achievement: number  // 政绩产出 0-100 (每年1月清零)
  risk: number         // 风险指数 0-100 (>=100 Game Over)
}

export type StatKey = keyof PlayerStats

/** 数值显示配置 */
export const STAT_CONFIG: Record<StatKey, { label: string; color: string; icon: string }> = {
  health:      { label: '身体健康', color: '#2E7D32', icon: '♥' },
  political:   { label: '政治觉悟', color: '#CC0000', icon: '★' },
  impression:  { label: '领导印象', color: '#1565C0', icon: '◆' },
  popularity:  { label: '群众基础', color: '#6A1B9A', icon: '☺' },
  teamwork:    { label: '团结同事', color: '#2196F3', icon: '☮' },
  ability:     { label: '业务能力', color: '#1A6B3C', icon: '✎' },
  achievement: { label: '政绩产出', color: '#B8860B', icon: '▲' },
  risk:        { label: '风险指数', color: '#E65100', icon: '⚠' },
}

/** 十大隐藏变量 */
export interface HiddenStats {
  faction: number           // 站队阵营 -100(A系)~+100(B系)
  tags: ReputationTag[]     // 口碑标签 (最多3个)
  burnout: number           // 疲劳累积 0-100
  network: number           // 关系网深度 0-100
  orgScore: number          // 组织部印象 0-100
  discipline: number        // 纪委关注度 0-100
  family: number            // 家庭幸福度 0-100
  luck: number              // 运气缓存 -30~+30
  mentality: number         // 心态值 0-100
  stains: number            // 历史污点计数 0~N (永久)
}

/** 口碑标签 */
export type ReputationTag =
  // 正面
  | '笔杆子' | '实干家' | '老黄牛' | '会来事' | '靠得住' | '有魄力' | '学习型干部'
  | '看得开' | '百姓口碑' | '敢担当' | '铁骨铮铮' | '仁义' | '老成持重'
  // 中性
  | '老实人' | '书呆子' | '独行侠' | '佛系' | '技术流'
  | '硬骨头' | '有手段' | '君子之争' | '听指挥' | '圈子里的人' | '会站队'
  // 负面
  | '滑头' | '墙头草' | '刺头' | '关系户' | '混日子' | '大嘴巴' | '不靠谱'

/** 角色出身 */
export type CharacterOrigin = 'exam' | 'selection' | 'military' | 'connection' | 'transfer' | 'grassroots'

export const ORIGIN_CONFIG: Record<CharacterOrigin, {
  label: string
  description: string
  stats: PlayerStats
  hidden: Partial<HiddenStats>
}> = {
  exam: {
    label: '国考上岸',
    description: '普通大学毕业，千军万马过独木桥，凭实力上岸',
    stats: { health: 80, political: 50, impression: 45, popularity: 55, teamwork: 55, ability: 65, achievement: 0, risk: 5 },
    hidden: { network: 20, family: 70, mentality: 60 },
  },
  selection: {
    label: '选调生',
    description: '985名校毕业，组织重点培养对象',
    stats: { health: 80, political: 60, impression: 60, popularity: 40, teamwork: 45, ability: 55, achievement: 0, risk: 5 },
    hidden: { network: 35, orgScore: 65, family: 65, mentality: 70 },
  },
  military: {
    label: '部队转业',
    description: '军队干部转业安置到地方',
    stats: { health: 95, political: 55, impression: 45, popularity: 55, teamwork: 60, ability: 50, achievement: 0, risk: 5 },
    hidden: { network: 30, family: 60, mentality: 65 },
  },
  connection: {
    label: '关系户',
    description: '家里有人在体制内，走了些关系',
    stats: { health: 80, political: 45, impression: 65, popularity: 35, teamwork: 40, ability: 50, achievement: 0, risk: 15 },
    hidden: { network: 50, family: 75, mentality: 55 },
  },
  transfer: {
    label: '借调干部',
    description: '从外单位借调过来，两边都认识人',
    stats: { health: 80, political: 50, impression: 50, popularity: 50, teamwork: 55, ability: 55, achievement: 0, risk: 8 },
    hidden: { network: 40, family: 60, mentality: 55 },
  },
  grassroots: {
    label: '基层出身',
    description: '从村镇基层一步步干上来，扎根群众',
    stats: { health: 85, political: 55, impression: 40, popularity: 65, teamwork: 60, ability: 55, achievement: 0, risk: 5 },
    hidden: { network: 25, family: 70, mentality: 60 },
  },
}

/** 性别 */
export type Gender = 'male' | 'female'

/** 特长 */
export type Specialty = 'writing' | 'execution' | 'social' | 'technical' | 'flattery' | 'coordination' | 'research'

export const SPECIALTY_CONFIG: Record<Specialty, { label: string; bonus: Partial<PlayerStats> }> = {
  writing:   { label: '写材料', bonus: { ability: 5, political: 3 } },
  execution: { label: '办事', bonus: { ability: 5, achievement: 3 } },
  social:    { label: '社交', bonus: { popularity: 5, impression: 3 } },
  technical: { label: '技术', bonus: { ability: 8 } },
  flattery:      { label: '拍马屁', bonus: { impression: 8, popularity: -3 } },
  coordination:  { label: '统筹协调', bonus: { teamwork: 5, impression: 3 } },
  research:      { label: '调研分析', bonus: { ability: 5, political: 3 } },
}

/** 职级定义 */
export interface RankLevel {
  id: string
  name: string           // 如 "一级科员"
  shortName: string      // 如 "科员"
  level: number          // 数字级别 (1=最低)
  salaryBase: number     // 年薪基数(万)
  minYearsInRank: number // 最少在该级别待的年数
  promotionReqs: Partial<PlayerStats> & { orgScore?: number; network?: number }
}

/** 月份 */
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

/** 游戏阶段 */
export type GamePhase =
  | 'menu'
  | 'settings'
  | 'creating'
  | 'background'        // 背景生成
  | 'playing'
  | 'event'             // 正在处理事件
  | 'action_select'     // 行动选择（事件/自主行动）
  | 'month_end'
  | 'year_end'
  | 'promotion'
  | 'game_over'
  | 'victory'
  | 'archive'
  | 'achievements'

/** 延迟效果 */
export interface DelayedEffect {
  id: string
  triggerMonth: number        // 在第几个总月份触发
  description: string
  effects: Partial<PlayerStats>
  hiddenEffects?: Partial<HiddenStats>
  eventId?: string            // 触发特定事件
}

/** 数值变化记录 */
export interface StatChange {
  stat: StatKey
  delta: number
  reason: string
  explanation?: string
}

/** 年度考核等级 */
export type AnnualRating = '优秀' | '称职' | '基本称职' | '不称职'

/** Game Over 原因 */
export type GameOverReason =
  | 'health_zero'       // 身体健康=0
  | 'political_zero'    // 政治觉悟=0
  | 'impression_zero'   // 领导印象=0
  | 'popularity_zero'   // 群众基础=0
  | 'risk_max'          // 风险指数>=100
  | 'fired'             // 连续2年不称职
  | 'investigated'      // 纪委关注度过高+风险高

/** 结局类型 */
export type EndingType =
  | 'sky_high'          // 青云直上 (副厅+)
  | 'pillar'            // 中流砥柱 (正处/副处)
  | 'safe_landing'      // 平安着陆 (正科)
  | 'unrecognized'      // 怀才不遇 (科员/副科高能力)
  | 'fallen'            // 落马
  | 'burnout'           // 过劳
  | 'resigned'          // 归隐
  // 隐藏结局
  | 'hidden_sage'       // 大隐隐于朝
  | 'peoples_servant'   // 人民公仆
  | 'reformer'          // 体制改革者
  | 'dream'             // 南柯一梦
  // 新增结局
  | 'sidelined'         // 调离边缘 (被边缘化的灰色人生)
  | 'pyrrhic_victory'   // 功成身退 (仕途顺利但家庭崩溃)
  | 'perfect_life'      // 人生赢家 (三赢隐藏完美结局)
  | 'road_not_taken'    // 另一种可能 (25年科员反思结局)

// ==========================================
// v2.2: Difficulty level
// ==========================================

/** Difficulty level selected at character creation */
export type DifficultyLevel = 'easy' | 'normal' | 'hard'

export const DIFFICULTY_CONFIG: Record<DifficultyLevel, {
  label: string
  flavor: string
  description: string
  decayRate: number
  promotionBonus: number
  riskRate: number
}> = {
  easy: {
    label: '春风得意',
    flavor: '简单模式',
    description: '属性衰减较慢，晋升门槛降低，风险系数减半。适合初次体验。',
    decayRate: 0.6,
    promotionBonus: 1.3,
    riskRate: 0.7,
  },
  normal: {
    label: '按部就班',
    flavor: '普通模式',
    description: '标准难度，数值平衡，考验综合博弈能力。',
    decayRate: 1.0,
    promotionBonus: 1.0,
    riskRate: 1.0,
  },
  hard: {
    label: '逆水行舟',
    flavor: '困难模式',
    description: '属性衰减加剧，晋升难度提高，风险倍增。不进则退。',
    decayRate: 1.4,
    promotionBonus: 0.7,
    riskRate: 1.3,
  },
}

// ==========================================
// v2.3: New Game Plus unlocks
// ==========================================

/** Unlocked features in subsequent playthroughs */
export interface NewGamePlusUnlocks {
  secretEvents: boolean        // 2nd playthrough: boost rare/fate event weights ×1.5
  extraActions: boolean        // 2nd playthrough: unlock 2 extra voluntary actions
  hiddenStatsVisible: boolean  // 3rd playthrough: show hidden stats panel
  hardModeAvailable: boolean   // completed at least once (playthrough >= 2)
}

// ==========================================
// v2.0: New types
// ==========================================

/** 小道消息 */
export interface Rumor {
  id: string
  text: string
  truthLevel: 'true' | 'false' | 'half'
  verified: boolean
  month: number
  relatedSystem?: string
}

/** 月度主题 */
export interface MonthlyTheme {
  month: Month
  name: string
  description: string
  eventWeightModifiers?: Partial<Record<EventCategory, number>>
  statModifiers?: Partial<Record<StatKey, number>>
  specialActions?: string[]
}

/** 存档数据 */
export interface SaveData {
  version: string
  timestamp: number
  slotName: string
  gameState: GameState
}

/** 日记条目 */
export interface DiaryEntry {
  month: number
  year: number
  totalMonths: number
  content: string
  mood: 'positive' | 'neutral' | 'negative' | 'reflective'
}

/** 核心游戏状态 */
export interface GameState {
  // 玩家信息
  player: {
    name: string
    gender: Gender
    origin: CharacterOrigin
    specialty: Specialty
    avatarId: string
    stats: PlayerStats
    hidden: HiddenStats
    rankId: string
    yearsInRank: number
    totalYears: number
    totalMonths: number      // 总月份计数 (用于时代系统)
    salary: number
    totalAssets: number
    honors: string[]
    // 背景信息
    age: number
    education: string
    university: string
    major: string
    examScore: number
    department: string       // 所在单位
  }

  // 时间
  time: {
    year: number             // 当前年份
    month: Month
    stamina: number          // 当前体力 0-10
    dayInMonth: number       // 月内天数 (用于显示)
  }

  // 领导
  leader: {
    type: LeaderType
    name: string
    tenure: number           // 已任职月数
    maxTenure: number        // 最大任期(月)
    faction: number          // 领导的阵营倾向
  }

  // NPC同事
  npcs: NPCState[]

  // 派系
  factions: {
    a: { name: string; power: number }
    b: { name: string; power: number }
    relationship: FactionRelation
  }

  // 时代
  era: EraType
  policyHotword: string      // 当前政策热词

  // 游戏进程
  phase: GamePhase
  previousPhase: GamePhase | null
  delayedEffects: DelayedEffect[]
  eventLog: EventLogEntry[]
  yearlyRatings: AnnualRating[]
  statsHistory: { month: number; stats: PlayerStats }[]
  completedEventMap: Record<string, number>

  // 自主行动
  actionUsage: ActionUsageState

  // 事件溯源
  choiceHistory: ChoiceHistoryEntry[]

  // 年终考核
  lastReviewResult: YearEndReviewResult | null

  // 多周目
  playthrough: number        // 第几周目 (1=首次)
  unlockedEndings: EndingType[]

  // 暗线任务
  questProgress: QuestProgress[]

  // NPC互动冷却: `${npcId}_${type}` → lastUsedMonth
  npcInteractionCooldown: Record<string, number>

  // 彩蛋追踪
  easterEggs: {
    consecutiveEasyChoices: number   // 连续选最轻松选项
    helpedCanteenLady: boolean       // 帮食堂阿姨搬菜
    helpedAllCitizens: boolean       // 帮过所有群众
    konamiActivated: boolean         // Konami code
    [key: string]: boolean | number | string  // dynamic flags (seen_era_*, quest_tag_*, max_risk, _survivor_low_stats, etc.)
  }

  // v2.0: Rumors
  rumors: Rumor[]

  // v2.0: Monthly theme
  currentMonthlyTheme: MonthlyTheme | null

  // v2.0: Progressive action unlocking
  unlockedActionIds: string[]
  actionUnlockNotifications: string[]

  // v2.0-release: Project system
  currentProject: ProjectInstance | null
  completedProjects: ProjectInstance[]

  // v2.0-release: Relationship milestones
  triggeredMilestones: string[]

  // v2.1: Story route + diary
  currentRoute: string
  diary: DiaryEntry[]

  // v2.2: Difficulty level
  difficulty: DifficultyLevel
}

/** 事件日志条目 */
export interface EventLogEntry {
  month: number
  year: number
  title: string
  choiceText: string
  changes: StatChange[]
}

/** 领导类型 */
export type LeaderType = 'pragmatic' | 'relationship' | 'academic' | 'passive' | 'new_broom' | 'parachute'

/** 派系关系 */
export type FactionRelation = 'cooperative' | 'competitive' | 'hostile' | 'covert'

/** 时代类型 */
export type EraType = 'development' | 'transition' | 'anti_corruption' | 'new_normal' | 'digital'

/** NPC状态 */
export interface NPCState {
  templateId: string
  name: string
  relationship: number       // 与玩家关系 -100~100
  currentRankLevel: number
  isActive: boolean          // 是否还在单位
  specialFlags: string[]     // 特殊标记
}

/** 数值钳制到范围 */
export function clampStat(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, value))
}

/** Clamp a hidden stat value using the correct range for each key */
export function clampHidden(key: string, value: number): number {
  if (key === 'luck') return clampStat(value, -30, 30)
  if (key === 'faction') return clampStat(value, -100, 100)
  return clampStat(value, 0, 100)
}

/** 创建初始隐藏变量 */
export function createDefaultHidden(origin: CharacterOrigin): HiddenStats {
  const base: HiddenStats = {
    faction: 0,
    tags: [],
    burnout: 0,
    network: 25,
    orgScore: 50,
    discipline: 0,
    family: 70,
    luck: 0,
    mentality: 60,
    stains: 0,
  }
  const overrides = ORIGIN_CONFIG[origin].hidden
  return { ...base, ...overrides }
}
