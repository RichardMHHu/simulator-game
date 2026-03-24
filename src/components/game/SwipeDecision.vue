<script setup lang="ts">
import { ref, computed } from 'vue'
import type { SwipeCardData } from '../../types/events'
import type { MiniGameResult } from '../../types/events'

const props = defineProps<{
  cards: SwipeCardData[]
  difficulty?: 'easy' | 'normal' | 'hard'
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const currentIndex = ref(0)
const swipeDirection = ref<'left' | 'right' | null>(null)
const dragX = ref(0)
const isDragging = ref(false)
const results = ref<Array<{ card: SwipeCardData; direction: 'left' | 'right' }>>([])

const currentCard = computed(() => props.cards[currentIndex.value])
const progress = computed(() => `${currentIndex.value + 1} / ${props.cards.length}`)
const isFinished = computed(() => currentIndex.value >= props.cards.length)

// Preview text based on drag direction
const previewText = computed(() => {
  if (!isDragging.value || Math.abs(dragX.value) < 30) return ''
  return dragX.value < 0
    ? currentCard.value?.leftPreview
    : currentCard.value?.rightPreview
})

const previewDirection = computed(() => {
  if (Math.abs(dragX.value) < 30) return ''
  return dragX.value < 0 ? 'left' : 'right'
})

function onPointerDown(e: PointerEvent) {
  isDragging.value = true
  dragX.value = 0
  ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value) return
  dragX.value += e.movementX
}

function onPointerUp() {
  if (!isDragging.value) return
  isDragging.value = false

  if (Math.abs(dragX.value) > 80) {
    const direction = dragX.value < 0 ? 'left' : 'right'
    selectDirection(direction)
  }
  dragX.value = 0
}

function selectDirection(direction: 'left' | 'right') {
  if (isFinished.value || !currentCard.value) return

  swipeDirection.value = direction
  results.value.push({ card: currentCard.value, direction })

  setTimeout(() => {
    swipeDirection.value = null
    currentIndex.value++

    if (currentIndex.value >= props.cards.length) {
      finishGame()
    }
  }, 300)
}

function finishGame() {
  // Aggregate all effects
  const totalEffects: Record<string, number> = {}
  const totalHidden: Record<string, number> = {}

  for (const { card, direction } of results.value) {
    const effects = direction === 'left' ? card.leftEffects : card.rightEffects
    if (effects.stats) {
      for (const [k, v] of Object.entries(effects.stats)) {
        totalEffects[k] = (totalEffects[k] || 0) + (v as number)
      }
    }
    if (effects.hidden) {
      for (const [k, v] of Object.entries(effects.hidden)) {
        totalHidden[k] = (totalHidden[k] || 0) + (v as number)
      }
    }
  }

  emit('complete', {
    score: results.value.length,
    effects: {
      stats: totalEffects as any,
      hidden: totalHidden as any,
    },
    consequenceText: `处理了${results.value.length}件事务，各有得失。`,
  })
}
</script>

<template>
  <div class="swipe-game">
    <div class="swipe-header">
      <span class="swipe-title">📋 批阅公文</span>
      <span class="swipe-progress">{{ progress }}</span>
    </div>

    <div v-if="!isFinished && currentCard" class="swipe-area">
      <!-- Card -->
      <div
        class="swipe-card"
        :class="{
          'swiping-left': swipeDirection === 'left',
          'swiping-right': swipeDirection === 'right',
        }"
        :style="{ transform: isDragging ? `translateX(${dragX}px) rotate(${dragX * 0.05}deg)` : '' }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
      >
        <p class="card-text">{{ currentCard.text }}</p>

        <!-- Direction hints -->
        <div class="card-hints">
          <span class="hint hint-left" :class="{ active: previewDirection === 'left' }">
            ← {{ currentCard.leftLabel }}
          </span>
          <span class="hint hint-right" :class="{ active: previewDirection === 'right' }">
            {{ currentCard.rightLabel }} →
          </span>
        </div>

        <!-- Preview text -->
        <div v-if="previewText" class="card-preview" :class="previewDirection">
          {{ previewText }}
        </div>
      </div>

      <!-- Quick buttons -->
      <div class="swipe-buttons">
        <button class="swipe-btn btn-left" @click="selectDirection('left')">
          {{ currentCard.leftLabel }}
        </button>
        <button class="swipe-btn btn-right" @click="selectDirection('right')">
          {{ currentCard.rightLabel }}
        </button>
      </div>
    </div>

    <div v-else class="swipe-done">
      <p>全部处理完毕。</p>
    </div>
  </div>
</template>

<style scoped>
.swipe-game {
  padding: var(--space-4);
}

.swipe-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border-light);
}

.swipe-title {
  font-family: var(--font-ui);
  font-size: 16px;
  color: var(--color-ink);
}

.swipe-progress {
  font-family: var(--font-number);
  color: var(--color-ink-light);
  font-size: 14px;
}

.swipe-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}

.swipe-card {
  width: 100%;
  max-width: 360px;
  background: var(--color-paper-white);
  border: 2px solid var(--color-border-mid);
  padding: var(--space-6);
  cursor: grab;
  user-select: none;
  touch-action: none;
  transition: transform 0.3s ease;
  box-shadow: var(--shadow-card);
}

.swipe-card:active { cursor: grabbing; }
.swipe-card.swiping-left { transform: translateX(-200px) rotate(-15deg); opacity: 0; transition: all 0.3s ease; }
.swipe-card.swiping-right { transform: translateX(200px) rotate(15deg); opacity: 0; transition: all 0.3s ease; }

.card-text {
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.8;
  color: var(--color-ink);
  text-align: center;
  margin-bottom: var(--space-4);
}

.card-hints {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--color-ink-faint);
}

.hint.active.hint-left { color: var(--color-danger); font-weight: bold; }
.hint.active.hint-right { color: var(--color-success); font-weight: bold; }

.card-preview {
  margin-top: var(--space-3);
  padding: var(--space-2) var(--space-3);
  font-size: 13px;
  font-family: var(--font-body);
  text-align: center;
  border-radius: var(--radius-sm);
}

.card-preview.left { background: var(--color-primary-pale); color: var(--color-danger); }
.card-preview.right { background: #f0fff0; color: var(--color-success); }

.swipe-buttons {
  display: flex;
  gap: var(--space-4);
  width: 100%;
  max-width: 360px;
}

.swipe-btn {
  flex: 1;
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-ui);
  font-size: 14px;
  border: 2px solid var(--color-border-mid);
  background: var(--color-paper);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-left:hover { border-color: var(--color-danger); color: var(--color-danger); }
.btn-right:hover { border-color: var(--color-success); color: var(--color-success); }

.swipe-done {
  text-align: center;
  font-family: var(--font-body);
  color: var(--color-ink-light);
  padding: var(--space-6);
}
</style>
