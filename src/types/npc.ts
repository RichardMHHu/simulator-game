// ==========================================
// NPC同事系统类型定义
// ==========================================

import type { CharacterOrigin, ReputationTag } from './game'

/** NPC性格类型 */
export type NPCPersonality =
  | 'ambitious'       // 张明远 - 拼命三郎
  | 'social_butterfly' // 李婉清 - 百灵鸟
  | 'veteran'          // 王建国 - 老油条
  | 'connected'        // 赵鹏飞 - 关系硬
  | 'writer'           // 孙晓梅 - 材料圣手
  | 'schemer'          // 钱进 - 笑面虎
  | 'principled'       // 周慧敏 - 铁面无私
  | 'zen'              // 陈大志 - 佛系青年

/** NPC模板定义 */
export interface NPCTemplate {
  id: string
  name: string
  personality: NPCPersonality
  origin: CharacterOrigin
  description: string           // 一句话描述
  backgroundStory: string       // 背景故事 (50字)

  // 初始属性
  initialAbility: number        // 业务能力
  initialAmbition: number       // 野心 (影响竞争积极性)
  initialRelation: number       // 与玩家初始关系 -100~100

  // 发展倾向
  promotionSpeed: number        // 晋升速度系数 0.5~2.0
  riskTolerance: number         // 风险容忍度 0-100
  loyaltyThreshold: number      // 忠诚阈值 (关系高于此值=盟友)
  betrayalThreshold: number     // 背叛阈值 (关系低于此值=敌人)

  // 特殊能力
  specialAbility?: string       // 如 "情报收集", "材料代写", "关系引荐"
  tags: ReputationTag[]         // 初始口碑标签

  // 关键事件
  keyEventIds: string[]         // 该NPC相关的专属事件ID

  // 对话风格
  speechStyle: string           // 说话风格描述 (给AI用)
}

/** NPC发展轨迹节点 */
export interface NPCTrajectoryNode {
  atMonth: number               // 在第几个总月份
  action: 'promote' | 'leave' | 'transfer' | 'investigated' | 'retire' | 'sick'
  description: string
  condition?: {                 // 触发条件
    playerRelation?: { min?: number; max?: number }
    playerRankLevel?: { min?: number; max?: number }
  }
}
