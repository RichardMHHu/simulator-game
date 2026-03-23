<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { loadAchievementState, getUnlockCount, getUnlockPercentage } from '../../core/AchievementSystem'
import { ACHIEVEMENTS, CATEGORY_LABELS } from '../../data/achievements'
import type { AchievementCategory, AchievementState } from '../../types/achievements'

const store = useGameStore()
const achState = ref<AchievementState>(loadAchievementState())
const activeCategory = ref<AchievementCategory>('career')

const categories: AchievementCategory[] = ['career', 'social', 'secret', 'challenge', 'collection']

const unlockCount = computed(() => getUnlockCount(achState.value))
const unlockPct = computed(() => getUnlockPercentage(achState.value))
const total = ACHIEVEMENTS.length

const filteredAchievements = computed(() =>
  ACHIEVEMENTS.filter(a => a.category === activeCategory.value)
)

function isUnlocked(id: string): boolean {
  return achState.value[id]?.unlocked === true
}

function getProgressValue(id: string): number {
  return achState.value[id]?.progress ?? 0
}

function formatDate(ts?: number): string {
  if (!ts) return ''
  const d = new Date(ts)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

function goBack() {
  store.setPhase('menu')
}
</script>

<template>
  <div class="achievement-screen">
    <div class="ach-card paper-card-formal">
      <div class="card-red-header" />
      <div class="card-body">
        <h2 class="card-title">成 就 图 鉴</h2>

        <!-- 总进度 -->
        <div class="progress-section">
          <div class="progress-label">
            已解锁 <strong>{{ unlockCount }}</strong> / {{ total }} ({{ unlockPct }}%)
          </div>
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: unlockPct + '%' }" />
          </div>
        </div>

        <!-- 分类tabs -->
        <div class="category-tabs">
          <button
            v-for="cat in categories"
            :key="cat"
            class="tab-btn"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ CATEGORY_LABELS[cat] }}
          </button>
        </div>

        <!-- 成就列表 -->
        <div class="ach-list">
          <div
            v-for="ach in filteredAchievements"
            :key="ach.id"
            class="ach-item"
            :class="{ unlocked: isUnlocked(ach.id) }"
          >
            <span class="ach-icon">{{ isUnlocked(ach.id) ? ach.icon : '🔒' }}</span>
            <div class="ach-info">
              <div class="ach-name">{{ ach.name }}</div>
              <div class="ach-desc" v-if="isUnlocked(ach.id) || ach.category !== 'secret'">
                {{ ach.description }}
              </div>
              <div class="ach-desc hidden-desc" v-else>???</div>
              <!-- 累计型进度 -->
              <div v-if="ach.maxProgress > 1 && !isUnlocked(ach.id)" class="ach-progress">
                <div class="mini-track">
                  <div class="mini-fill" :style="{ width: (getProgressValue(ach.id) / ach.maxProgress * 100) + '%' }" />
                </div>
                <span class="mini-label">{{ getProgressValue(ach.id) }}/{{ ach.maxProgress }}</span>
              </div>
            </div>
            <span v-if="isUnlocked(ach.id)" class="ach-date">
              {{ formatDate(achState[ach.id]?.unlockedAt) }}
            </span>
          </div>
        </div>

        <button class="btn btn-secondary btn-back" @click="goBack">返回主菜单</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.achievement-screen {
  min-height: 100vh;
  min-height: 100dvh;
  background: linear-gradient(180deg, #5D4037 0%, #3D2B1F 100%);
  padding: var(--space-4);
  display: flex;
  justify-content: center;
}

.ach-card {
  max-width: 640px;
  width: 100%;
  max-height: calc(100vh - 32px);
  overflow-y: auto;
}
.card-red-header {
  height: 8px;
  background: var(--color-primary);
}
.card-body {
  padding: var(--space-5);
}
.card-title {
  font-family: var(--font-headline);
  font-size: 24px;
  text-align: center;
  letter-spacing: 8px;
  color: var(--color-ink);
  margin-bottom: var(--space-4);
}

/* 进度 */
.progress-section {
  margin-bottom: var(--space-4);
}
.progress-label {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-secondary);
  margin-bottom: var(--space-1);
}
.progress-track {
  height: 8px;
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-gold), #B8860B);
  transition: width 0.4s;
}

/* tabs */
.category-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border-light);
  padding-bottom: var(--space-2);
}
.tab-btn {
  font-family: var(--font-body);
  font-size: 14px;
  padding: 4px 12px;
  background: transparent;
  border: 1px solid transparent;
  color: var(--color-ink-light);
  cursor: pointer;
  transition: all 0.15s;
}
.tab-btn:hover {
  color: var(--color-ink);
}
.tab-btn.active {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: rgba(204, 0, 0, 0.05);
}

/* 成就列表 */
.ach-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: var(--space-4);
}
.ach-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border-light);
  background: var(--color-paper-warm);
  opacity: 0.5;
  transition: all 0.2s;
}
.ach-item.unlocked {
  opacity: 1;
  border-color: var(--color-gold);
  background: rgba(184, 134, 11, 0.05);
}
.ach-icon {
  font-size: 20px;
  min-width: 28px;
  text-align: center;
  padding-top: 2px;
}
.ach-info {
  flex: 1;
  min-width: 0;
}
.ach-name {
  font-family: var(--font-headline);
  font-size: 15px;
  color: var(--color-ink);
  letter-spacing: 1px;
}
.ach-desc {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-secondary);
  margin-top: 1px;
}
.hidden-desc {
  color: var(--color-ink-faint);
  font-style: italic;
}
.ach-date {
  font-family: var(--font-number);
  font-size: 12px;
  color: var(--color-ink-faint);
  white-space: nowrap;
  padding-top: 3px;
}

/* 累计进度 */
.ach-progress {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: 4px;
}
.mini-track {
  flex: 1;
  height: 4px;
  background: var(--color-paper);
  border: 1px solid var(--color-border-light);
  max-width: 100px;
}
.mini-fill {
  height: 100%;
  background: var(--color-gold);
  transition: width 0.3s;
}
.mini-label {
  font-family: var(--font-number);
  font-size: 11px;
  color: var(--color-ink-faint);
}

.btn-back {
  width: 100%;
  margin-top: var(--space-2);
}
</style>
