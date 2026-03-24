<script setup lang="ts">
import { ref, computed } from 'vue'
import type { MiniGameResult } from '../../types/events'

const props = defineProps<{
  phrases: string[]
  gridSize?: number
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const size = computed(() => props.gridSize ?? 3)
const totalCells = computed(() => size.value * size.value)

// Shuffle and pick phrases for the grid
const gridPhrases = computed(() => {
  const shuffled = [...props.phrases].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, totalCells.value)
})

const marked = ref<Set<number>>(new Set())
const finished = ref(false)

function toggleCell(index: number) {
  if (finished.value) return
  if (marked.value.has(index)) {
    marked.value.delete(index)
  } else {
    marked.value.add(index)
  }
  // Trigger reactivity
  marked.value = new Set(marked.value)
  checkBingo()
}

function checkBingo() {
  const s = size.value
  const m = marked.value

  // Check rows
  for (let r = 0; r < s; r++) {
    let full = true
    for (let c = 0; c < s; c++) {
      if (!m.has(r * s + c)) { full = false; break }
    }
    if (full) { completeBingo(); return }
  }

  // Check columns
  for (let c = 0; c < s; c++) {
    let full = true
    for (let r = 0; r < s; r++) {
      if (!m.has(r * s + c)) { full = false; break }
    }
    if (full) { completeBingo(); return }
  }

  // Check diagonals
  let diag1 = true, diag2 = true
  for (let i = 0; i < s; i++) {
    if (!m.has(i * s + i)) diag1 = false
    if (!m.has(i * s + (s - 1 - i))) diag2 = false
  }
  if (diag1 || diag2) { completeBingo(); return }
}

function completeBingo() {
  finished.value = true
}

function endGame() {
  const score = marked.value.size
  const hasBingo = finished.value

  emit('complete', {
    score,
    effects: {
      stats: hasBingo
        ? { political: 3, ability: 2 }
        : { political: 1 },
      hidden: hasBingo
        ? { burnout: 5, mentality: -3 }
        : { burnout: 8, mentality: -5 },
    },
    consequenceText: hasBingo
      ? `BINGO！你成功标记了${score}个"会议关键词"。会终于结束了。`
      : `会议结束，你标记了${score}个词但没连成线。又是一次漫长的会。`,
  })
}

function skipGame() {
  emit('complete', {
    score: 0,
    effects: { stats: { political: 1 }, hidden: { burnout: 5 } },
    consequenceText: '你在会上走神了两个小时。散会的时候才发现笔记本上只写了日期。',
  })
}
</script>

<template>
  <div class="bingo-game">
    <div class="bingo-header">
      <span class="bingo-title">📋 会议BINGO</span>
      <span class="bingo-hint">听到领导说的关键词就点击标记，连成一线即BINGO！</span>
    </div>

    <div class="bingo-grid" :style="{ gridTemplateColumns: `repeat(${size}, 1fr)` }">
      <button
        v-for="(phrase, idx) in gridPhrases"
        :key="idx"
        class="bingo-cell"
        :class="{ marked: marked.has(idx) }"
        @click="toggleCell(idx)"
      >
        {{ phrase }}
      </button>
    </div>

    <div v-if="finished" class="bingo-result">
      <div class="bingo-banner">🎉 BINGO!</div>
      <button class="btn btn-primary" @click="endGame">领取结果</button>
    </div>
    <div v-else class="bingo-actions">
      <button class="btn btn-secondary" @click="endGame">会议结束（结算）</button>
      <button class="btn btn-secondary btn-skip" @click="skipGame">摸鱼到散会</button>
    </div>
  </div>
</template>

<style scoped>
.bingo-game { padding: var(--space-4); }

.bingo-header { margin-bottom: var(--space-4); }
.bingo-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.bingo-hint { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }

.bingo-grid {
  display: grid;
  gap: 4px;
  margin-bottom: var(--space-4);
}

.bingo-cell {
  padding: var(--space-2);
  font-family: var(--font-body);
  font-size: 12px;
  line-height: 1.4;
  background: var(--color-paper-white);
  border: 2px solid var(--color-border-light);
  cursor: pointer;
  text-align: center;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.bingo-cell:hover { border-color: var(--color-primary); }
.bingo-cell.marked {
  background: var(--color-primary-pale);
  border-color: var(--color-primary);
  color: var(--color-primary);
  font-weight: bold;
}

.bingo-result { text-align: center; }
.bingo-banner {
  font-family: var(--font-ui);
  font-size: 24px;
  color: var(--color-primary);
  margin-bottom: var(--space-3);
  animation: fadeIn 0.3s ease;
}

.bingo-actions { display: flex; gap: var(--space-3); }
.btn-skip { opacity: 0.6; }
.btn-skip:hover { opacity: 1; }

@keyframes fadeIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
</style>
