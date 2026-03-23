// ==========================================
// 暗线任务 — 类型定义
// ==========================================

import type { Condition, ChoiceEffect } from './events'

export interface QuestStep {
  description: string               // 内部描述，不展示给玩家
  condition?: Condition             // 复用现有Condition类型
  requiredNarrativeTags?: string[]  // 需要choiceHistory中包含的tag
  rewards?: Partial<ChoiceEffect>   // 步骤奖励
  hintText?: string                 // 接近触发时的暗示
}

export interface QuestDef {
  id: string
  name: string                      // 完成后才揭示
  steps: QuestStep[]
  finalReward: Partial<ChoiceEffect> & {
    unlockAchievement?: string
  }
}

export interface QuestProgress {
  questId: string
  currentStep: number
  completed: boolean
}
