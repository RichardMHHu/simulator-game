<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { hasArchive } from '../../core/ArchiveSystem'
import { loadAchievementState, getUnlockCount } from '../../core/AchievementSystem'
import SaveLoadModal from '../common/SaveLoadModal.vue'

const store = useGameStore()
const showLoadModal = ref(false)

function startNew() {
  store.newGame()
}

/** Build a summary string of New Game Plus unlocks for display */
const ngPlusHint = computed(() => {
  const pt = store.state.playthrough
  const unlocks = store.newGamePlusUnlocks
  if (pt < 2) return null

  const features: string[] = []
  if (unlocks.secretEvents) features.push('秘密事件概率↑')
  if (unlocks.extraActions) features.push('额外行动')
  if (unlocks.hiddenStatsVisible) features.push('隐藏数值可见')
  return `第${pt}周目 · 已解锁：${features.join('、')}`
})

function openSettings() {
  store.setPhase('settings')
}

const hasSaves = computed(() => [0, 1, 2, 3].some(i => store.hasSave(i)))
const showArchive = computed(() => hasArchive())

const showAchievements = computed(() => getUnlockCount(loadAchievementState()) > 0)

function openArchive() {
  store.setPhase('archive')
}

function openAchievements() {
  store.setPhase('achievements')
}
</script>

<template>
  <div class="start-screen">
    <!-- 背景建筑剪影 (CSS实现) -->
    <div class="bg-silhouette" />

    <!-- 主卡片 -->
    <div class="start-card animate-slide-up">
      <!-- 红头 -->
      <div class="card-red-header" />

      <!-- 五角星装饰 -->
      <div class="star-row">★ ★ ★ ★ ★</div>

      <!-- 分割线 -->
      <div class="ornament-line" />

      <!-- 标题 -->
      <h1 class="title-main">公务员生涯</h1>
      <h2 class="title-sub">模 拟 系 统</h2>

      <!-- 分割线 -->
      <div class="ornament-line" />

      <!-- 密级标注 -->
      <div class="classified">（内部使用 请勿外传）</div>

      <!-- 按钮区 -->
      <div class="btn-group">
        <button class="btn btn-start-primary" @click="startNew">
          ▶ 开始新的征程
        </button>
        <button
          v-if="hasSaves"
          class="btn btn-start-secondary"
          @click="showLoadModal = true"
        >
          ▷ 读取存档
        </button>
        <button
          v-if="showArchive"
          class="btn btn-start-secondary"
          @click="openArchive"
        >
          ◇ 结局档案馆
        </button>
        <button
          v-if="showAchievements"
          class="btn btn-start-secondary"
          @click="openAchievements"
        >
          ☆ 成就图鉴
        </button>
        <button class="btn btn-start-secondary" @click="openSettings">
          ◎ 系统设置
        </button>
      </div>

      <!-- 多周目解锁提示 -->
      <div v-if="ngPlusHint" class="ngplus-hint">
        {{ ngPlusHint }}
      </div>

      <!-- 版本号 -->
      <div class="version">版本：2026.第一版</div>
    </div>

    <SaveLoadModal
      :show="showLoadModal"
      mode="load"
      @close="showLoadModal = false"
      @done="showLoadModal = false"
    />
  </div>
</template>

<style scoped>
.start-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #8B0000 0%, #CC0000 20%, #1A1A2E 55%, #0D0D1A 100%);
  position: relative;
  overflow: hidden;
}

/* 背景建筑剪影 */
.bg-silhouette {
  position: absolute;
  inset: 0;
  opacity: 0.06;
  background:
    /* 简化的建筑轮廓 */
    linear-gradient(0deg, #FFF 0%, transparent 40%),
    repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,255,255,0.3) 60px, rgba(255,255,255,0.3) 62px);
  pointer-events: none;
  animation: bg-drift 20s ease-in-out infinite alternate;
}

@keyframes bg-drift {
  0% { transform: translateX(-5px); }
  100% { transform: translateX(5px); }
}

/* 主卡片 */
.start-card {
  background: var(--color-paper);
  border: 3px solid var(--color-primary);
  width: 420px;
  max-width: 90vw;
  padding: 0 40px 40px;
  position: relative;
  box-shadow:
    0 0 0 1px var(--color-gold),
    0 20px 60px rgba(0, 0, 0, 0.6);
}

.card-red-header {
  height: 12px;
  background: var(--color-primary);
  margin: 0 -40px;
  margin-bottom: 32px;
}

.star-row {
  text-align: center;
  color: var(--color-primary);
  font-size: 19px;
  letter-spacing: 12px;
  margin-bottom: 20px;
  padding-left: 12px; /* offset letter-spacing */
}

.ornament-line {
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
  margin: 16px 20px;
}

.title-main {
  font-family: var(--font-headline);
  font-size: 38px;
  font-weight: 900;
  color: var(--color-primary);
  text-align: center;
  letter-spacing: 6px;
  line-height: 1.3;
}

.title-sub {
  font-family: var(--font-formal);
  font-size: 29px;
  font-weight: 400;
  color: var(--color-ink);
  text-align: center;
  letter-spacing: 12px;
  padding-left: 12px;
  margin-top: 4px;
}

.classified {
  text-align: center;
  margin: 20px auto;
  display: inline-block;
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
  padding: 2px 16px;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  display: block;
}

.btn-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 28px;
}

.btn-start-primary {
  background: var(--color-primary);
  color: var(--color-paper);
  font-family: var(--font-headline);
  font-size: 19px;
  letter-spacing: 4px;
  border: none;
  padding: 14px 0;
  width: 100%;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-start-primary:hover {
  background: var(--color-primary-dark);
  box-shadow: 0 4px 16px rgba(204, 0, 0, 0.5);
  transform: translateY(-1px);
}

.btn-start-secondary {
  background: transparent;
  color: var(--color-ink);
  border: 1px solid var(--color-border-strong);
  font-family: var(--font-body);
  font-size: 18px;
  letter-spacing: 2px;
  padding: 12px 0;
  width: 100%;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-start-secondary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.ngplus-hint {
  text-align: center;
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-gold);
  margin-top: 16px;
  padding: 6px 12px;
  border: 1px solid rgba(184, 134, 11, 0.3);
  background: rgba(184, 134, 11, 0.06);
  letter-spacing: 0.5px;
}

.version {
  text-align: center;
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-faint);
  margin-top: 20px;
}
</style>
