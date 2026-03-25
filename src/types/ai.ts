// ==========================================
// AI服务接口类型定义
// ==========================================

import type { PlayerStats, LeaderType, EraType } from './game'
import type { AIDialogueResponse, EventCategory } from './events'
import type { NarrativeMemory } from '../services/ai/narrativeMemory'

/** AI服务提供商 */
export type AIProviderType = 'deepseek' | 'spark' | 'doubao' | 'kimi'

/** AI配置 */
export interface AIConfig {
  provider: AIProviderType
  apiKey: string
  model: string
  baseUrl?: string              // 自定义API地址
  enabled: boolean
}

/** AI服务默认模型 */
export const DEFAULT_MODELS: Record<AIProviderType, string> = {
  deepseek: 'deepseek-chat',
  spark: 'generalv3.5',
  doubao: 'doubao-pro-32k',
  kimi: 'moonshot-v1-8k',
}

/** AI生成上下文 */
export interface AIGameContext {
  // 玩家状态
  playerName: string
  rankName: string
  department: string
  stats: PlayerStats
  // 仅传部分隐藏变量给AI (不传具体数值,只传状态描述)
  stateDescription: string      // 如 "目前疲劳较重，家庭关系紧张"

  // 环境
  year: number
  month: number
  era: EraType
  leaderType: LeaderType
  leaderName: string
  policyHotword: string

  // 历史
  recentEvents: string[]        // 最近3个事件的标题
  recentChoices?: Array<{ event: string; choice: string; tags?: string[] }>
  eventCategory: EventCategory  // 本次希望生成什么类型的事件

  // 叙事记忆
  narrativeMemory?: NarrativeMemory
}

/** AI Provider 统一接口 */
export interface IAIProvider {
  name: string
  generateDialogue(context: AIGameContext): Promise<AIDialogueResponse>
  testConnection(): Promise<boolean>
  getMentorAdvice(state: import('./game').GameState): Promise<{ advice: string; mood: string }>
  generateRumors(state: import('./game').GameState): Promise<import('./game').Rumor[]>
}
