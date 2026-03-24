<script setup lang="ts">
import { ref, computed } from 'vue'
import type { MiniGameResult } from '../../types/events'

export interface OpinionPost {
  content: string
  severity: 'low' | 'medium' | 'high'
  correctResponse: number  // index of correct response
  responses: string[]
}

const props = defineProps<{
  posts: OpinionPost[]
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const currentIdx = ref(0)
const score = ref(0)
const showResult = ref(false)
const lastCorrect = ref(false)
const finished = ref(false)

const post = computed(() => props.posts[currentIdx.value])

function selectResponse(idx: number) {
  if (showResult.value || finished.value) return
  showResult.value = true
  lastCorrect.value = idx === post.value.correctResponse
  if (lastCorrect.value) score.value++
}

function next() {
  showResult.value = false
  if (currentIdx.value + 1 >= props.posts.length) {
    finished.value = true
    return
  }
  currentIdx.value++
}

function finish() {
  const total = props.posts.length
  const s = score.value
  emit('complete', {
    score: s,
    effects: {
      stats: s === total
        ? { political: 5, impression: 5 }
        : s >= total * 0.5
          ? { political: 3 }
          : { impression: -3, risk: 3 },
    },
    consequenceText: s === total
      ? '舆情处理得当！所有帖子都得到了妥善回应，危机化解。'
      : s >= total * 0.5
        ? `处理了${s}/${total}条舆情，基本控住了局面。`
        : `舆情应对失误（${s}/${total}），事态有所扩大。`,
  })
}
</script>

<template>
  <div class="opinion-game">
    <div class="opinion-header">
      <span class="opinion-title">🔥 舆情灭火</span>
      <span class="opinion-hint">选择最合适的回应方式化解舆情</span>
    </div>

    <template v-if="!finished">
      <div class="opinion-post" :class="post.severity">
        <div class="post-severity">{{ post.severity === 'high' ? '🔴 高热' : post.severity === 'medium' ? '🟡 中热' : '🟢 低热' }}</div>
        <div class="post-content">"{{ post.content }}"</div>
      </div>

      <div v-if="!showResult" class="opinion-responses">
        <button v-for="(resp, idx) in post.responses" :key="idx" class="resp-btn" @click="selectResponse(idx)">
          {{ resp }}
        </button>
      </div>

      <div v-else class="opinion-feedback" :class="{ correct: lastCorrect }">
        {{ lastCorrect ? '✓ 回应得当！' : '✗ 回应不当，舆情可能升级' }}
        <button class="btn btn-primary btn-sm" @click="next">{{ currentIdx + 1 >= posts.length ? '查看结果' : '下一条' }}</button>
      </div>
    </template>

    <div v-else class="opinion-final">
      <div class="final-score">{{ score }} / {{ posts.length }}</div>
      <button class="btn btn-primary" @click="finish">确认</button>
    </div>
  </div>
</template>

<style scoped>
.opinion-game { padding: var(--space-4); }
.opinion-header { margin-bottom: var(--space-4); }
.opinion-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.opinion-hint { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }

.opinion-post { padding: var(--space-3); margin-bottom: var(--space-3); border-left: 4px solid; }
.opinion-post.low { border-color: var(--color-success); background: #f0fff0; }
.opinion-post.medium { border-color: var(--color-gold); background: var(--color-gold-pale); }
.opinion-post.high { border-color: var(--color-danger); background: var(--color-primary-pale); }
.post-severity { font-size: 12px; margin-bottom: var(--space-1); }
.post-content { font-family: var(--font-body); font-size: 14px; line-height: 1.6; }

.opinion-responses { display: flex; flex-direction: column; gap: var(--space-2); }
.resp-btn { padding: var(--space-2) var(--space-3); font-family: var(--font-body); font-size: 14px; background: var(--color-paper); border: 2px solid var(--color-border-light); cursor: pointer; text-align: left; transition: all var(--transition-fast); }
.resp-btn:hover { border-color: var(--color-primary); }

.opinion-feedback { padding: var(--space-3); text-align: center; font-family: var(--font-ui); font-size: 14px; margin-top: var(--space-2); }
.opinion-feedback.correct { background: #f0fff0; color: var(--color-success); }
.opinion-feedback:not(.correct) { background: var(--color-primary-pale); color: var(--color-danger); }
.opinion-final { text-align: center; padding: var(--space-4); }
.final-score { font-family: var(--font-number); font-size: 32px; color: var(--color-primary); margin-bottom: var(--space-3); }
</style>
