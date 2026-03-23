<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { useEventStore } from '../../stores/eventStore'
import OfficialSeal from '../common/OfficialSeal.vue'

const store = useGameStore()
const eventStore = useEventStore()

const result = computed(() => store.state.lastReviewResult)
const time = computed(() => store.state.time)
const player = computed(() => store.state.player)
const rank = computed(() => store.currentRank)

// Staged reveal
const showHeader = ref(false)
const showDimensions = ref(false)
const showHighlights = ref(false)
const showRanking = ref(false)
const showRating = ref(false)
const showBonus = ref(false)
const showConfirm = ref(false)

const dimensionVisible = ref<boolean[]>([false, false, false, false, false])

const timers: ReturnType<typeof setTimeout>[] = []
onMounted(() => {
  timers.push(setTimeout(() => { showHeader.value = true }, 300))
  timers.push(setTimeout(() => { showDimensions.value = true }, 800))
  for (let i = 0; i < 5; i++) {
    timers.push(setTimeout(() => { dimensionVisible.value[i] = true }, 800 + i * 400))
  }
  timers.push(setTimeout(() => { showHighlights.value = true }, 2800))
  timers.push(setTimeout(() => { showRanking.value = true }, 3500))
  timers.push(setTimeout(() => { showRating.value = true }, 4200))
  timers.push(setTimeout(() => { showBonus.value = true }, 5000))
  timers.push(setTimeout(() => { showConfirm.value = true }, 5300))
})
onUnmounted(() => timers.forEach(clearTimeout))

const ratingColor = computed(() => {
  switch (result.value?.rating) {
    case '优秀': return 'var(--color-gold)'
    case '称职': return 'var(--color-success)'
    case '基本称职': return 'var(--color-warning)'
    case '不称职': return 'var(--color-danger)'
    default: return 'var(--color-ink)'
  }
})

function barWidth(score: number): string {
  return `${Math.max(2, score)}%`
}

function proceed() {
  eventStore.afterYearEnd()
}
</script>

<template>
  <div class="yearend-screen">
    <div class="yearend-card paper-card-formal">

      <!-- Header -->
      <div class="yearend-header" :class="{ visible: showHeader }">
        <div class="doc-category">中华人民共和国</div>
        <h2 class="doc-title">{{ time.year }}年度公务员考核登记表</h2>
        <div class="doc-meta-row">
          <span>姓名：{{ player.name }}</span>
          <span>职级：{{ rank.name }}</span>
          <span>单位：{{ player.department || '某单位' }}</span>
        </div>
      </div>

      <!-- Five dimensions -->
      <div class="section-block" :class="{ visible: showDimensions }">
        <div class="section-label">考核维度评分</div>
        <div class="dimensions-list">
          <template v-if="result">
            <div
              v-for="(dim, idx) in result.dimensions"
              :key="dim.key"
              class="dim-row"
              :class="{ visible: dimensionVisible[idx] }"
            >
              <span class="dim-key">{{ dim.key }}</span>
              <span class="dim-label-text">{{ dim.label.split('（')[1]?.replace('）', '') || '' }}</span>
              <div class="dim-bar-track">
                <div
                  class="dim-bar-fill"
                  :style="{ width: dimensionVisible[idx] ? barWidth(dim.score) : '0%' }"
                  :class="{ 'bar-high': dim.score >= 70, 'bar-mid': dim.score >= 50 && dim.score < 70, 'bar-low': dim.score < 50 }"
                />
                <div
                  class="dim-bar-peer"
                  :style="{ left: `${dim.peerAverage}%` }"
                  title="同事均分"
                />
              </div>
              <span class="dim-score">{{ dim.score }}</span>
              <span class="dim-peer">均{{ dim.peerAverage }}</span>
            </div>
          </template>
        </div>
        <div v-if="result" class="total-score-row">
          <span class="total-label">综合得分</span>
          <span class="total-value">{{ result.totalScore }}<span class="total-unit">分</span></span>
        </div>
      </div>

      <!-- Highlights & Warnings -->
      <div v-if="result" class="section-block" :class="{ visible: showHighlights }">
        <div class="section-label">年度大事记</div>
        <ul class="event-list">
          <li
            v-for="(item, i) in result.highlights"
            :key="'h' + i"
            class="event-item event-positive"
          >
            <span class="event-dot positive-dot">&#9654;</span>{{ item }}
          </li>
          <li
            v-for="(warn, i) in result.warnings"
            :key="'w' + i"
            class="event-item event-warning"
          >
            <span class="event-dot warning-dot">&#9888;</span>{{ warn }}
          </li>
        </ul>
      </div>

      <!-- Ranking -->
      <div v-if="result" class="section-block" :class="{ visible: showRanking }">
        <div class="section-label">同级排名</div>
        <div class="ranking-display">
          <span class="ranking-text">
            综合排名：第 <strong>{{ result.peerRanking }}</strong> 名 / 共 {{ result.peerCount }} 人
          </span>
        </div>
        <div class="ranking-bar-track">
          <div
            class="ranking-bar-player"
            :style="{ left: `${Math.max(2, Math.min(95, ((result.peerRanking - 1) / Math.max(1, result.peerCount - 1)) * 100))}%` }"
          >
            <span class="ranking-marker">&#9660;</span>
            <span class="ranking-name">{{ player.name }}</span>
          </div>
        </div>
      </div>

      <!-- Final rating -->
      <div v-if="result" class="section-block rating-section" :class="{ visible: showRating }">
        <div class="section-label">考核结论</div>
        <div class="rating-final-row">
          <div class="rating-badge" :style="{ borderColor: ratingColor, color: ratingColor }">
            {{ result.rating }}
          </div>
          <div class="seal-zone">
            <OfficialSeal
              :text="result.rating"
              :size="100"
              :animate="true"
              :delay="100"
            />
          </div>
        </div>
        <div class="rating-explanation">{{ result.ratingExplanation }}</div>
      </div>

      <!-- Bonus -->
      <div v-if="result" class="section-block bonus-section" :class="{ visible: showBonus }">
        <div class="bonus-row">
          <span class="bonus-label">年终奖金</span>
          <span class="bonus-amount">{{ result.bonus.toFixed(1) }}<span class="bonus-unit">万元</span></span>
        </div>
        <div class="salary-note">另发年度薪资 {{ player.salary.toFixed(1) }} 万元</div>
      </div>

      <!-- Confirm -->
      <div class="yearend-footer" :class="{ visible: showConfirm }">
        <button class="btn btn-primary" @click="proceed">确认归档</button>
      </div>

    </div>
  </div>
</template>

<style scoped>
.yearend-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background: var(--color-paper);
  padding: var(--space-6) var(--space-4);
  overflow-y: auto;
}

.yearend-card {
  max-width: 560px;
  width: 100%;
  margin: 0 auto;
}

/* Header */
.yearend-header {
  background: var(--color-ink);
  padding: var(--space-4) var(--space-6);
  opacity: 0;
  transform: translateY(-8px);
  transition: opacity 0.5s ease-out, transform 0.5s ease-out;
}
.yearend-header.visible {
  opacity: 1;
  transform: translateY(0);
}
.doc-category {
  font-family: var(--font-body);
  font-size: 12px;
  color: rgba(245, 240, 232, 0.6);
  text-align: center;
  letter-spacing: 4px;
  margin-bottom: var(--space-1);
}
.doc-title {
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-paper);
  letter-spacing: 2px;
  text-align: center;
  margin: 0 0 var(--space-3);
}
.doc-meta-row {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-body);
  font-size: 13px;
  color: rgba(245, 240, 232, 0.75);
}

/* Sections */
.section-block {
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--color-border-light);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.45s ease-out, transform 0.45s ease-out;
}
.section-block.visible {
  opacity: 1;
  transform: translateY(0);
}
.section-label {
  font-family: var(--font-ui);
  font-size: 11px;
  color: var(--color-ink-faint);
  letter-spacing: 2px;
  margin-bottom: var(--space-3);
}

/* Dimensions */
.dimensions-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.dim-row {
  display: grid;
  grid-template-columns: 20px 56px 1fr 36px 40px;
  align-items: center;
  gap: var(--space-2);
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.4s ease-out, transform 0.4s ease-out;
}
.dim-row.visible {
  opacity: 1;
  transform: translateX(0);
}
.dim-key {
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-ink);
  font-weight: 700;
}
.dim-label-text {
  font-family: var(--font-body);
  font-size: 12px;
  color: var(--color-ink-secondary);
}
.dim-bar-track {
  position: relative;
  height: 10px;
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
}
.dim-bar-fill {
  height: 100%;
  transition: width 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.bar-high { background: var(--color-success); }
.bar-mid  { background: var(--color-gold); }
.bar-low  { background: var(--color-warning); }
.dim-bar-peer {
  position: absolute;
  top: -2px;
  bottom: -2px;
  width: 2px;
  background: var(--color-primary);
  opacity: 0.5;
}
.dim-score {
  font-family: var(--font-number);
  font-size: 15px;
  font-weight: 700;
  color: var(--color-ink);
  text-align: right;
}
.dim-peer {
  font-family: var(--font-number);
  font-size: 11px;
  color: var(--color-ink-faint);
  text-align: right;
}

.total-score-row {
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: var(--space-3);
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px dashed var(--color-border-light);
}
.total-label {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-secondary);
}
.total-value {
  font-family: var(--font-number);
  font-size: 28px;
  font-weight: 700;
  color: var(--color-ink);
}
.total-unit {
  font-size: 14px;
  font-family: var(--font-body);
  margin-left: 2px;
}

/* Highlights */
.event-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.event-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.5;
}
.event-positive { color: var(--color-ink-secondary); }
.event-warning  { color: var(--color-warning); }
.event-dot { font-size: 10px; margin-top: 3px; flex-shrink: 0; }
.positive-dot { color: var(--color-success); }
.warning-dot  { color: var(--color-warning); }

/* Ranking */
.ranking-display {
  margin-bottom: var(--space-3);
}
.ranking-text {
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--color-ink-secondary);
}
.ranking-text strong {
  font-family: var(--font-number);
  font-size: 22px;
  color: var(--color-ink);
}
.ranking-bar-track {
  position: relative;
  height: 8px;
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
  margin-top: var(--space-2);
}
.ranking-bar-player {
  position: absolute;
  transform: translateX(-50%);
  top: -16px;
  text-align: center;
}
.ranking-marker {
  display: block;
  font-size: 10px;
  color: var(--color-primary);
  line-height: 1;
}
.ranking-name {
  font-family: var(--font-body);
  font-size: 10px;
  color: var(--color-primary);
  white-space: nowrap;
}

/* Rating */
.rating-section {
  border-bottom: none;
}
.rating-final-row {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  margin-bottom: var(--space-3);
}
.rating-badge {
  font-family: var(--font-headline);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 6px;
  border: 3px solid;
  padding: var(--space-2) var(--space-6);
  flex-shrink: 0;
}
.seal-zone {
  flex: 1;
  display: flex;
  justify-content: center;
}
.rating-explanation {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-light);
  line-height: 1.6;
  padding: var(--space-2) 0;
}

/* Bonus */
.bonus-section {
  background: var(--color-paper-warm);
  border-bottom: none;
}
.bonus-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.bonus-label {
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--color-ink-secondary);
}
.bonus-amount {
  font-family: var(--font-number);
  font-size: 32px;
  font-weight: 700;
  color: var(--color-gold);
}
.bonus-unit {
  font-size: 14px;
  font-family: var(--font-body);
  margin-left: 2px;
}
.salary-note {
  font-family: var(--font-body);
  font-size: 12px;
  color: var(--color-ink-faint);
  margin-top: var(--space-1);
}

/* Footer */
.yearend-footer {
  padding: var(--space-4) var(--space-6);
  display: flex;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s ease-out;
}
.yearend-footer.visible {
  opacity: 1;
}
</style>
