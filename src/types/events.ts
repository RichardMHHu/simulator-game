// ==========================================
// 事件系统类型定义
// ==========================================

import type { PlayerStats, StatKey, HiddenStats, LeaderType, EraType, ReputationTag, Month, CharacterOrigin, Specialty } from './game'

/** 事件类别 */
export type EventCategory = 'daily' | 'life_choice' | 'emotional' | 'fate'

/** 事件选项的数值效果 */
export interface ChoiceEffect {
  stats?: Partial<Record<StatKey, number>>
  hidden?: Partial<Omit<HiddenStats, 'tags'>>
  addTag?: ReputationTag
  removeTag?: ReputationTag
  addStain?: boolean
  addHonor?: string
  statExplanations?: Partial<Record<StatKey, string>>
}

/** 条件判定：选项是否可见 / 事件是否触发 */
export interface Condition {
  minStat?: Partial<PlayerStats>
  maxStat?: Partial<PlayerStats>
  minHidden?: Partial<HiddenStats>
  maxHidden?: Partial<HiddenStats>
  hasTag?: ReputationTag
  notHasTag?: ReputationTag
  minRankLevel?: number
  maxRankLevel?: number
  era?: EraType
  leaderType?: LeaderType
  minPlaythrough?: number       // 最低周目数
  npcRelation?: { npcId: string; min?: number; max?: number }
  // 叙事标签条件 (事件溯源)
  hasNarrativeTag?: string
  notHasNarrativeTag?: string
  hasRecentNarrativeTag?: { tag: string; withinMonths: number }
  // 出身 & 特长条件
  origin?: CharacterOrigin | CharacterOrigin[]
  specialty?: Specialty | Specialty[]
  // 季节性月份条件 (1-12)
  month?: number
}

/** 选项结果判定 (用于有随机性的选项) */
export interface OutcomeRoll {
  successRate: number           // 基础成功率 0-1
  relevantStat?: StatKey        // 影响成功率的属性
  successEffects: ChoiceEffect
  failureEffects: ChoiceEffect
  successText: string
  failureText: string
}

/** 事件选项 */
export interface EventChoice {
  id: string
  text: string                  // 选项文字 (20字内)
  label: string                 // ABCD标签

  // 效果 — 二选一: 确定性效果 or 随机判定
  effects?: ChoiceEffect        // 确定性效果
  roll?: OutcomeRoll            // 随机判定

  consequence: string           // 结果描述 (50字内)
  delayedConsequence?: {        // 延迟效果
    monthsLater: number
    effects: ChoiceEffect
    description: string
    eventId?: string            // 触发后续事件
  }

  // 可见条件
  condition?: Condition

  // 彩蛋标记
  easterEggFlag?: string        // 设置某个彩蛋追踪标记
  isEasiestChoice?: boolean     // 是否为"最轻松"的选项 (用于躺平大师彩蛋)

  // 叙事标签 (用于事件溯源)
  narrativeTags?: string[]
}

/** v2.0-beta: 事件变体 — 同一事件根据条件展现不同内容 */
export interface EventVariant {
  condition: Condition          // 变体生效条件
  title?: string                // 覆盖标题（不设=用父事件）
  description?: string          // 覆盖描述
  speaker?: string
  speakerTitle?: string
  choices: EventChoice[]        // 变体专属选项
  minigame?: MiniGameConfig     // 变体专属小游戏
}

/** 游戏事件定义 */
export interface GameEvent {
  id: string
  title: string                 // 公文标题风格
  category: EventCategory
  description: string           // 场景描述 (100-200字)
  speaker?: string              // NPC名称 (如 "科长老王")
  speakerTitle?: string         // NPC头衔

  choices: EventChoice[]

  // 触发条件
  triggerCondition?: Condition
  triggerWeight: number         // 基础触发权重 (1-10)
  maxTriggerCount?: number      // 最多触发几次 (不设=无限)

  // 标签
  isUnique?: boolean            // 是否唯一触发
  requiresNPC?: string          // 需要特定NPC在场
  seasonalMonth?: Month         // 特定月份才触发

  // v2.0: Mini-game integration
  minigame?: MiniGameConfig

  // v2.0-beta: Event variants
  variants?: EventVariant[]
}

/** AI生成的事件响应 */
export interface AIDialogueResponse {
  scene: string                 // 场景描述 (30字内)
  dialogue: string              // NPC对话 (100-200字)
  speaker: string               // 说话人
  speakerTitle: string          // 头衔
  documentTitle: string         // 公文标题
  choices: Array<{
    text: string
    effects: Partial<Record<StatKey, number>>
    consequence: string
  }>
}

/** 选择历史条目 (事件溯源) */
export interface ChoiceHistoryEntry {
  eventId: string
  choiceId: string
  eventTitle: string
  choiceText: string
  month: number       // totalMonths
  year: number
  category: EventCategory
  narrativeTags?: string[]
}

// ==========================================
// v2.0: Mini-game types
// ==========================================

export type MiniGameType = 'swipe' | 'face_reading' | 'meeting_bingo' | 'toast_order' | 'proofread' | 'fill_blank' | 'seating' | 'budget' | 'public_opinion' | 'speech' | 'circulation' | 'corridor'

export interface MiniGameConfig {
  type: MiniGameType
  data: unknown
  timeLimit?: number
  difficulty?: 'easy' | 'normal' | 'hard'
}

export interface MiniGameResult {
  score: number
  effects: ChoiceEffect
  consequenceText: string
  bonusTags?: import('./game').ReputationTag[]
  achievementId?: string
}

export interface SwipeCardData {
  text: string
  leftLabel: string
  rightLabel: string
  leftEffects: ChoiceEffect
  rightEffects: ChoiceEffect
  leftPreview: string
  rightPreview: string
}

export interface FaceReadingData {
  npcName: string
  scenario: string
  expressions: Array<{
    browAngle: number
    mouthCurve: number
    eyeDirection: 'left' | 'center' | 'right' | 'down'
    attitude: 'approve' | 'hesitate' | 'disapprove' | 'testing'
  }>
  choices: Array<{
    text: string
    correctForAttitude: string
    effects: ChoiceEffect
    wrongEffects: ChoiceEffect
  }>
}

/** 事件系统状态 */
export interface EventSystemState {
  currentEvent: GameEvent | null
  pendingChoiceResult: {
    choiceId: string
    changes: Array<{ stat: StatKey; delta: number }>
    consequenceText: string
    isSuccess?: boolean         // 随机判定结果
  } | null
  recentEventIds: string[]      // 最近触发过的事件ID (防重复)
}