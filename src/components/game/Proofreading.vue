<script setup lang="ts">
import { ref, computed } from 'vue'
import type { MiniGameResult } from '../../types/events'

export interface ProofreadError {
  sentence: string           // Full sentence with error
  errorWord: string          // The wrong word/phrase
  correctWord: string        // What it should be
  explanation: string
}

const props = defineProps<{
  errors: ProofreadError[]
  timeLimit?: number
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const currentIdx = ref(0)
const found = ref(0)
const missed = ref(0)
const showResult = ref(false)
const lastResult = ref<{ correct: boolean; explanation: string } | null>(null)
const finished = ref(false)

const current = computed(() => props.errors[currentIdx.value])

// Split sentence into clickable words
const words = computed(() => {
  if (!current.value) return []
  return current.value.sentence.split(/(?<=[\u4e00-\u9fff])|(?=[\u4e00-\u9fff])|(\s+)/).filter(Boolean)
})

function clickWord(word: string) {
  if (showResult.value || finished.value) return

  const isError = current.value.errorWord.includes(word)
  showResult.value = true

  if (isError) {
    found.value++
    lastResult.value = { correct: true, explanation: `"${current.value.errorWord}" → "${current.value.correctWord}"：${current.value.explanation}` }
  } else {
    missed.value++
    lastResult.value = { correct: false, explanation: `错误在"${current.value.errorWord}"，应为"${current.value.correctWord}"：${current.value.explanation}` }
  }
}

function nextError() {
  showResult.value = false
  lastResult.value = null

  if (currentIdx.value + 1 >= props.errors.length) {
    finished.value = true
    return
  }
  currentIdx.value++
}

function finishGame() {
  const total = props.errors.length
  const score = found.value
  const perfect = score === total

  emit('complete', {
    score,
    effects: {
      stats: perfect
        ? { ability: 5, impression: 3 }
        : score >= total * 0.5
          ? { ability: 2 }
          : { ability: -1 },
    },
    consequenceText: perfect
      ? `火眼金睛！${total}处错误全部找出。领导说你以后可以当校对专员了。`
      : `找出了${score}/${total}处错误。${score < total * 0.5 ? '公文质量有待提升。' : '还不错，继续保持。'}`,
  })
}
</script>

<template>
  <div class="proofread-game">
    <div class="proofread-header">
      <span class="proofread-title">🔍 公文纠错</span>
      <span class="proofread-hint">找出句中的错误用词，点击它！</span>
    </div>

    <template v-if="!finished">
      <div class="proofread-progress">第 {{ currentIdx + 1 }} / {{ errors.length }} 句</div>

      <div class="proofread-sentence">
        <span
          v-for="(word, i) in words"
          :key="i"
          class="proofread-word"
          :class="{ clickable: !showResult }"
          @click="clickWord(word)"
        >{{ word }}</span>
      </div>

      <div v-if="showResult && lastResult" class="proofread-feedback" :class="{ correct: lastResult.correct }">
        <span class="feedback-icon">{{ lastResult.correct ? '✓' : '✗' }}</span>
        <span class="feedback-text">{{ lastResult.explanation }}</span>
        <button class="btn btn-primary btn-sm" @click="nextError">
          {{ currentIdx + 1 >= errors.length ? '查看结果' : '下一句' }}
        </button>
      </div>
    </template>

    <div v-else class="proofread-final">
      <div class="final-score">{{ found }} / {{ errors.length }}</div>
      <button class="btn btn-primary" @click="finishGame">确认</button>
    </div>
  </div>
</template>

<style scoped>
.proofread-game { padding: var(--space-4); }
.proofread-header { margin-bottom: var(--space-4); }
.proofread-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.proofread-hint { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }
.proofread-progress { font-family: var(--font-number); font-size: 12px; color: var(--color-ink-faint); text-align: right; margin-bottom: var(--space-2); }

.proofread-sentence {
  padding: var(--space-4);
  background: var(--color-paper-white);
  border: 1px solid var(--color-border-light);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 2;
  margin-bottom: var(--space-3);
}

.proofread-word.clickable { cursor: pointer; transition: background var(--transition-fast); }
.proofread-word.clickable:hover { background: var(--color-primary-pale); border-bottom: 2px solid var(--color-primary); }

.proofread-feedback { padding: var(--space-3); border: 1px solid var(--color-border-light); display: flex; align-items: flex-start; gap: var(--space-2); flex-wrap: wrap; }
.proofread-feedback.correct { background: #f0fff0; }
.proofread-feedback:not(.correct) { background: var(--color-primary-pale); }
.feedback-icon { font-size: 18px; }
.feedback-text { flex: 1; font-family: var(--font-body); font-size: 13px; color: var(--color-ink-secondary); }

.proofread-final { text-align: center; padding: var(--space-4); }
.final-score { font-family: var(--font-number); font-size: 32px; color: var(--color-primary); margin-bottom: var(--space-4); }
</style>
