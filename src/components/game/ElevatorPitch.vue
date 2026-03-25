<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { MiniGameResult } from '../../types/events'

export interface ElevatorTopic {
  question: string
  options: string[]
  bestIndex: number
  worstIndex: number
}

const props = defineProps<{
  topics: ElevatorTopic[]
  timePerQuestion?: number  // seconds, default 8
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const currentIdx = ref(0)
const score = ref(0)
const timeLeft = ref(props.timePerQuestion ?? 8)
const answered = ref(false)
const finished = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const topic = computed(() => props.topics[currentIdx.value])

function startTimer() {
  timeLeft.value = props.timePerQuestion ?? 8
  timer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      clearInterval(timer!)
      // Time's up — worst outcome
      answered.value = true
      pendingTimeouts.push(setTimeout(nextTopic, 1000))
    }
  }, 1000)
}

function selectOption(idx: number) {
  if (answered.value || finished.value) return
  answered.value = true
  if (timer) clearInterval(timer)

  if (idx === topic.value.bestIndex) score.value += 2
  else if (idx !== topic.value.worstIndex) score.value += 1

  pendingTimeouts.push(setTimeout(nextTopic, 800))
}

function nextTopic() {
  answered.value = false
  if (currentIdx.value + 1 >= props.topics.length) {
    finished.value = true
    return
  }
  currentIdx.value++
  startTimer()
}

function finish() {
  const maxScore = props.topics.length * 2
  const pct = score.value / maxScore
  emit('complete', {
    score: score.value,
    effects: {
      stats: pct >= 0.8
        ? { impression: 5, political: 3 }
        : pct >= 0.4
          ? { impression: 2 }
          : { impression: -3 },
    },
    consequenceText: pct >= 0.8
      ? '电梯里的表现完美！领导对你印象深刻，回去就问了秘书"刚才那个年轻人叫什么"。'
      : pct >= 0.4
        ? '电梯里的交流中规中矩，不功不过。'
        : '电梯里的尴尬令人窒息，领导很快就忘了你。',
  })
}

const pendingTimeouts: ReturnType<typeof setTimeout>[] = []

onMounted(startTimer)
onUnmounted(() => {
  if (timer) clearInterval(timer)
  pendingTimeouts.forEach(clearTimeout)
})
</script>

<template>
  <div class="elevator-game">
    <div class="elevator-header">
      <span class="elevator-title">🛗 电梯轮盘</span>
      <span class="elevator-hint">电梯里遇到大领导！快速选择最佳回应！</span>
    </div>

    <template v-if="!finished">
      <div class="elevator-timer" :class="{ urgent: timeLeft <= 3 }">
        ⏱️ {{ timeLeft }}秒
      </div>

      <div class="elevator-question">
        {{ topic.question }}
      </div>

      <div class="elevator-options">
        <button
          v-for="(opt, idx) in topic.options"
          :key="idx"
          class="elev-btn"
          :disabled="answered"
          @click="selectOption(idx)"
        >
          {{ opt }}
        </button>
      </div>

      <div class="elevator-progress">{{ currentIdx + 1 }} / {{ topics.length }}</div>
    </template>

    <div v-else class="elevator-final">
      <div class="final-score">{{ score }} / {{ topics.length * 2 }}</div>
      <button class="btn btn-primary" @click="finish">确认</button>
    </div>
  </div>
</template>

<style scoped>
.elevator-game { padding: var(--space-4); }
.elevator-header { margin-bottom: var(--space-3); }
.elevator-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.elevator-hint { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }

.elevator-timer { text-align: center; font-family: var(--font-number); font-size: 20px; color: var(--color-ink); margin-bottom: var(--space-3); }
.elevator-timer.urgent { color: var(--color-danger); animation: pulse 0.5s infinite; }
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }

.elevator-question { font-family: var(--font-body); font-size: 15px; line-height: 1.8; color: var(--color-ink); padding: var(--space-3); background: var(--color-paper-warm); border-left: 3px solid var(--color-gold); margin-bottom: var(--space-3); }

.elevator-options { display: flex; flex-direction: column; gap: var(--space-2); }
.elev-btn { padding: var(--space-2) var(--space-3); font-family: var(--font-body); font-size: 14px; background: var(--color-paper); border: 2px solid var(--color-border-light); cursor: pointer; text-align: left; transition: all var(--transition-fast); }
.elev-btn:hover:not(:disabled) { border-color: var(--color-gold); }
.elev-btn:disabled { opacity: 0.5; cursor: default; }

.elevator-progress { text-align: right; font-family: var(--font-number); font-size: 12px; color: var(--color-ink-faint); margin-top: var(--space-2); }
.elevator-final { text-align: center; padding: var(--space-4); }
.final-score { font-family: var(--font-number); font-size: 32px; color: var(--color-primary); margin-bottom: var(--space-3); }
</style>
