<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { ENDINGS } from '../../data/endings'
import type { EndingType } from '../../types/game'
import OfficialSeal from '../common/OfficialSeal.vue'
import TypeWriter from '../common/TypeWriter.vue'
import { createPlaythroughRecord, saveToArchive } from '../../core/ArchiveSystem'
import { generateCareerSummary, generateShareText, saveToLeaderboard } from '../../core/ShareSystem'
import { getRankById } from '../../data/ranks'

const store = useGameStore()

const endingType = computed<EndingType>(() => {
  const endings = store.state.unlockedEndings
  return endings.length > 0 ? endings[endings.length - 1] : 'safe_landing'
})

const ending = computed(() => ENDINGS[endingType.value])

const isVictory = computed(() => store.state.phase === 'victory')

// 动画状态
const showTitle = ref(false)
const showBody = ref(false)
const showStats = ref(false)
const showActions = ref(false)

const timers: ReturnType<typeof setTimeout>[] = []
onMounted(() => {
  const delay = ending.value.visualStyle === 'dark' ? 800 : 400
  timers.push(setTimeout(() => { showTitle.value = true }, delay))
  timers.push(setTimeout(() => { showBody.value = true }, delay + 1000))
  timers.push(setTimeout(() => { showStats.value = true }, delay + 2500))
  timers.push(setTimeout(() => { showActions.value = true }, delay + 3500))
})
onUnmounted(() => timers.forEach(clearTimeout))

const shareMessage = ref('')

function backToMenu() {
  // Save to archive and leaderboard
  const record = createPlaythroughRecord(store.state)
  saveToArchive(record)

  const summary = generateCareerSummary(store.state)
  saveToLeaderboard({
    playerName: summary.playerName,
    route: summary.route,
    score: summary.score,
    totalMonths: summary.totalMonths,
    rank: getRankById(store.state.player.rankId).name,
    ending: endingType.value,
    timestamp: Date.now(),
  })

  store.incrementPlaythrough()
  store.setPhase('menu')
}

function startNewGame() {
  const record = createPlaythroughRecord(store.state)
  saveToArchive(record)

  const summary = generateCareerSummary(store.state)
  saveToLeaderboard({
    playerName: summary.playerName,
    route: summary.route,
    score: summary.score,
    totalMonths: summary.totalMonths,
    rank: getRankById(store.state.player.rankId).name,
    ending: endingType.value,
    timestamp: Date.now(),
  })

  store.incrementPlaythrough()
  store.newGame()
  store.setPhase('creating')
}

async function shareResult() {
  const summary = generateCareerSummary(store.state)
  const text = generateShareText(summary)
  try {
    await navigator.clipboard.writeText(text)
    shareMessage.value = '已复制到剪贴板！'
  } catch {
    shareMessage.value = '复制失败，请手动复制'
  }
  setTimeout(() => { shareMessage.value = '' }, 2000)
}
</script>

<template>
  <div class="gameover-screen" :class="'style-' + ending.visualStyle">
    <!-- dark风格: 噪点覆盖 -->
    <div v-if="ending.visualStyle === 'dark'" class="noise-overlay" />
    <!-- dark风格: 扫描线 -->
    <div v-if="ending.visualStyle === 'dark'" class="scanlines" />

    <!-- dream风格: 模糊光斑 -->
    <div v-if="ending.visualStyle === 'dream'" class="dream-particles">
      <div v-for="i in 8" :key="i" class="particle" :style="{ animationDelay: i * 0.6 + 's' }" />
    </div>

    <div class="gameover-card" :class="{ 'show': showTitle }">
      <!-- 标题 -->
      <div class="gameover-header" :class="{ 'animate-in': showTitle }">
        <div v-if="ending.visualStyle === 'dark'" class="redacted-bar" />
        <h1 class="gameover-title">
          <template v-if="ending.visualStyle === 'dark'">
            <span class="glitch" :data-text="ending.title">{{ ending.title }}</span>
          </template>
          <template v-else>
            {{ ending.title }}
          </template>
        </h1>
        <p class="gameover-subtitle">{{ ending.subtitle }}</p>
        <div v-if="ending.isHidden" class="hidden-badge">隐藏结局</div>
      </div>

      <!-- 结局描述 -->
      <div class="gameover-body" v-if="showBody">
        <TypeWriter :text="ending.description" :speed="30" />
      </div>

      <!-- 生涯统计 -->
      <div class="gameover-stats" :class="{ 'animate-in': showStats }" v-if="showStats">
        <div class="stat-line">
          <span class="stat-label">工龄</span>
          <span class="stat-value">{{ store.state.player.totalYears }}年</span>
        </div>
        <div class="stat-line">
          <span class="stat-label">最终职级</span>
          <span class="stat-value">{{ store.currentRank.name }}</span>
        </div>
        <div class="stat-line">
          <span class="stat-label">累计资产</span>
          <span class="stat-value">&yen;{{ store.state.player.totalAssets.toFixed(1) }}万</span>
        </div>
        <div class="stat-line">
          <span class="stat-label">年度考核</span>
          <span class="stat-value">
            优秀{{ store.state.yearlyRatings.filter(r => r === '\u4f18\u79c0').length }}次 /
            称职{{ store.state.yearlyRatings.filter(r => r === '\u79f0\u804c').length }}次
          </span>
        </div>
      </div>

      <!-- 印章 (非dark风格) -->
      <div class="seal-area" v-if="showStats && ending.visualStyle !== 'dark'">
        <OfficialSeal
          :text="isVictory ? '\u5b8c\u7ed3' : '\u7ed3\u675f'"
          :size="80"
          :animate="true"
          :delay="400"
        />
      </div>

      <!-- 操作按钮 -->
      <div class="gameover-actions" v-if="showActions">
        <button class="btn btn-share" @click="shareResult">
          {{ ending.visualStyle === 'dark' ? '██' : '分享成绩' }}
        </button>
        <button class="btn btn-restart" @click="startNewGame">
          {{ ending.visualStyle === 'dark' ? '████' : '重新开始' }}
        </button>
        <button class="btn btn-end" @click="backToMenu">
          {{ ending.visualStyle === 'dark' ? '████' : '返回主菜单' }}
        </button>
      </div>
      <div v-if="shareMessage" class="share-toast">{{ shareMessage }}</div>
    </div>
  </div>
</template>


<style scoped>
/* === 基础布局 === */
.gameover-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-6);
  position: relative;
  overflow: hidden;
  transition: background 1s ease;
}

/* === glory 风格 (青云直上/改革者) === */
.style-glory {
  background: linear-gradient(180deg, #4A0000 0%, #8B0000 40%, #B8860B 100%);
}
.style-glory .gameover-title {
  color: var(--color-gold);
  text-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
}
.style-glory .gameover-subtitle {
  color: rgba(212, 175, 55, 0.8);
}

/* === warm 风格 (中流砥柱/平安着陆/归隐/隐藏-暖) === */
.style-warm {
  background: linear-gradient(180deg, #5D4037 0%, #8D6E63 40%, #D7CCC8 100%);
}
.style-warm .gameover-title {
  color: #F5F0E8;
}
.style-warm .gameover-subtitle {
  color: rgba(245, 240, 232, 0.8);
}

/* === cold 风格 (怀才不遇/力竭) === */
.style-cold {
  background: linear-gradient(180deg, #E8EAF0 0%, #CFD8DC 40%, #90A4AE 100%);
}
.style-cold .gameover-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
}
.style-cold .gameover-title {
  color: #546E7A;
}
.style-cold .gameover-subtitle {
  color: #78909C;
}
.style-cold .gameover-body {
  color: #607D8B;
}

/* === dark 风格 (落马) === */
.style-dark {
  background: #0A0A0A;
}
.style-dark .gameover-card {
  background: rgba(10, 10, 10, 0.95);
  border: 1px solid #333;
}
.style-dark .gameover-title {
  color: #CC0000;
}
.style-dark .gameover-subtitle {
  color: #666;
}
.style-dark .gameover-body {
  color: #888;
}
.style-dark .stat-label {
  color: #555 !important;
}
.style-dark .stat-value {
  color: #777 !important;
}

/* === dream 风格 (南柯一梦) === */
.style-dream {
  background: linear-gradient(180deg, #1A1A2E 0%, #16213E 40%, #0F3460 100%);
}
.style-dream .gameover-card {
  background: rgba(15, 52, 96, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.style-dream .gameover-title {
  color: #E0E0FF;
  text-shadow: 0 0 30px rgba(224, 224, 255, 0.3);
}
.style-dream .gameover-subtitle {
  color: rgba(224, 224, 255, 0.6);
}
.style-dream .gameover-body {
  color: rgba(224, 224, 255, 0.7);
}

/* === 卡片 === */
.gameover-card {
  max-width: 560px;
  width: 100%;
  padding: var(--space-8);
  background: var(--color-paper);
  opacity: 0;
  transform: scale(0.95);
  transition: all 0.8s ease-out;
  position: relative;
  z-index: 2;
}
.gameover-card.show {
  opacity: 1;
  transform: scale(1);
}

/* === 标题 === */
.gameover-header {
  text-align: center;
  margin-bottom: var(--space-6);
}
.gameover-title {
  font-family: var(--font-headline);
  font-size: 38px;
  letter-spacing: 6px;
  margin-bottom: var(--space-2);
}
.gameover-subtitle {
  font-family: var(--font-body);
  font-size: 17px;
  margin-bottom: var(--space-2);
}
.hidden-badge {
  display: inline-block;
  background: linear-gradient(135deg, #B8860B, #D4AF37);
  color: #fff;
  font-size: 13px;
  padding: 2px 12px;
  letter-spacing: 2px;
  margin-top: var(--space-2);
}

/* === 正文 === */
.gameover-body {
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 2;
  color: var(--color-ink-secondary);
  margin-bottom: var(--space-6);
  padding: 0 var(--space-2);
  animation: fade-in 0.8s ease-out;
}

/* === 统计 === */
.gameover-stats {
  border-top: 1px solid rgba(128, 128, 128, 0.2);
  padding-top: var(--space-4);
  margin-bottom: var(--space-4);
}
.stat-line {
  display: flex;
  justify-content: space-between;
  padding: var(--space-1) 0;
  font-size: 16px;
}
.stat-label {
  color: var(--color-ink-light);
  font-family: var(--font-body);
}
.stat-value {
  color: var(--color-ink-secondary);
  font-family: var(--font-number);
}

/* === 印章 === */
.seal-area {
  display: flex;
  justify-content: center;
  padding: var(--space-4) 0;
}

/* === 按钮 === */
.gameover-actions {
  display: flex;
  justify-content: center;
  gap: var(--space-3);
  padding-top: var(--space-4);
  animation: fade-in 0.6s ease-out;
  flex-wrap: wrap;
}
.gameover-actions .btn {
  background: transparent;
  border: 1px solid rgba(128, 128, 128, 0.4);
  color: inherit;
  padding: 10px 24px;
  font-family: var(--font-body);
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
}
.gameover-actions .btn:hover {
  border-color: rgba(128, 128, 128, 0.8);
  background: rgba(128, 128, 128, 0.1);
}
.btn-share {
  border-color: rgba(212, 175, 55, 0.5) !important;
  color: #D4AF37 !important;
}
.btn-share:hover {
  border-color: rgba(212, 175, 55, 0.8) !important;
  background: rgba(212, 175, 55, 0.1) !important;
}
.btn-restart {
  border-color: rgba(76, 175, 80, 0.5) !important;
}
.share-toast {
  text-align: center;
  padding: var(--space-2);
  font-size: 14px;
  color: #D4AF37;
  animation: fade-in 0.3s ease-out;
}

/* === dark 特效 === */
.noise-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 1;
}
.scanlines {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.1) 2px,
    rgba(0, 0, 0, 0.1) 4px
  );
  pointer-events: none;
  z-index: 1;
}
.redacted-bar {
  height: 4px;
  background: #CC0000;
  margin-bottom: var(--space-4);
  animation: flicker 2s infinite;
}
.glitch {
  position: relative;
  display: inline-block;
  animation: glitch-skew 4s infinite linear alternate-reverse;
}
.glitch::before,
.glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.glitch::before {
  color: #CC0000;
  animation: glitch-clip 3s infinite linear alternate-reverse;
  clip-path: inset(20% 0 60% 0);
  transform: translate(-2px);
}
.glitch::after {
  color: #0000CC;
  animation: glitch-clip 3s infinite linear alternate-reverse;
  clip-path: inset(60% 0 10% 0);
  transform: translate(2px);
}

/* === dream 特效 === */
.dream-particles {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  pointer-events: none;
  z-index: 1;
}
.particle {
  position: absolute;
  width: 6px;
  height: 6px;
  background: rgba(224, 224, 255, 0.3);
  border-radius: 50%;
  animation: float-up 8s infinite ease-in-out;
}
.particle:nth-child(1) { left: 10%; }
.particle:nth-child(2) { left: 25%; }
.particle:nth-child(3) { left: 40%; }
.particle:nth-child(4) { left: 55%; }
.particle:nth-child(5) { left: 70%; }
.particle:nth-child(6) { left: 85%; }
.particle:nth-child(7) { left: 15%; }
.particle:nth-child(8) { left: 60%; }

/* === 动画 === */
.animate-in {
  animation: fade-in 0.8s ease-out forwards;
}
@keyframes fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes flicker {
  0%, 90%, 100% { opacity: 1; }
  92% { opacity: 0.3; }
  94% { opacity: 0.8; }
  96% { opacity: 0.4; }
}
@keyframes glitch-skew {
  0% { transform: skew(0deg); }
  20% { transform: skew(-1deg); }
  40% { transform: skew(0.5deg); }
  60% { transform: skew(-0.3deg); }
  80% { transform: skew(0.8deg); }
  100% { transform: skew(0deg); }
}
@keyframes glitch-clip {
  0% { clip-path: inset(20% 0 60% 0); }
  25% { clip-path: inset(50% 0 20% 0); }
  50% { clip-path: inset(10% 0 70% 0); }
  75% { clip-path: inset(70% 0 5% 0); }
  100% { clip-path: inset(30% 0 40% 0); }
}
@keyframes float-up {
  0% { bottom: -10px; opacity: 0; }
  10% { opacity: 0.4; }
  90% { opacity: 0.2; }
  100% { bottom: 100vh; opacity: 0; }
}
</style>
