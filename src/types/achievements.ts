// ==========================================
// 成就系统 — 类型定义
// ==========================================

export type AchievementCategory = 'career' | 'social' | 'secret' | 'challenge' | 'collection'

export interface AchievementDef {
  id: string
  name: string
  description: string
  icon: string
  category: AchievementCategory
  maxProgress: number           // 1=一次性, N=累计型
}

export interface AchievementProgress {
  progress: number
  unlocked: boolean
  unlockedAt?: number           // timestamp
}

export type AchievementState = Record<string, AchievementProgress>
