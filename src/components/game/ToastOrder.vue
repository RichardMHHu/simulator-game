<script setup lang="ts">
import { ref, computed } from 'vue'
import type { MiniGameResult } from '../../types/events'

export interface ToastPerson {
  name: string
  rank: number    // Higher = more senior
  title: string
}

const props = defineProps<{
  people: ToastPerson[]
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

// Shuffle the people for the player to sort
const shuffled = ref(
  [...props.people].sort(() => Math.random() - 0.5)
)
const selectedOrder = ref<ToastPerson[]>([])
const finished = ref(false)
const result = ref<{ correct: boolean; score: number } | null>(null)

const remaining = computed(() =>
  shuffled.value.filter(p => !selectedOrder.value.includes(p))
)

function selectPerson(person: ToastPerson) {
  if (finished.value) return
  selectedOrder.value.push(person)

  if (selectedOrder.value.length === props.people.length) {
    checkResult()
  }
}

function undoLast() {
  if (finished.value || selectedOrder.value.length === 0) return
  selectedOrder.value.pop()
}

function checkResult() {
  finished.value = true
  const correctOrder = [...props.people].sort((a, b) => b.rank - a.rank)
  let score = 0
  for (let i = 0; i < selectedOrder.value.length; i++) {
    if (selectedOrder.value[i].name === correctOrder[i].name) score++
  }
  result.value = { correct: score === props.people.length, score }
}

function endGame() {
  const r = result.value!
  const total = props.people.length
  const perfect = r.score === total

  emit('complete', {
    score: r.score,
    effects: {
      stats: perfect
        ? { impression: 5, political: 3 }
        : r.score >= total * 0.5
          ? { impression: 2 }
          : { impression: -3, risk: 2 },
    },
    consequenceText: perfect
      ? '敬酒顺序完美无误！领导和客人都很满意，你的安排体现了深厚的"规矩意识"。'
      : r.score >= total * 0.5
        ? `敬酒顺序基本正确（${r.score}/${total}），有个别小失误但不太明显。`
        : `敬酒顺序搞错了好几个（${r.score}/${total}），有人脸色不太好看……`,
  })
}
</script>

<template>
  <div class="toast-game">
    <div class="toast-header">
      <span class="toast-title">🍷 敬酒排序</span>
      <span class="toast-hint">按照职级从高到低选择敬酒顺序。选错了后果很严重！</span>
    </div>

    <!-- Already selected order -->
    <div class="toast-order">
      <div class="order-label">敬酒顺序：</div>
      <div class="order-list">
        <div v-for="(person, idx) in selectedOrder" :key="person.name" class="order-item">
          <span class="order-num">{{ idx + 1 }}</span>
          <span class="order-name">{{ person.name }}</span>
          <span class="order-title">{{ person.title }}</span>
        </div>
        <div v-if="selectedOrder.length === 0" class="order-empty">点击下方人名开始排序</div>
      </div>
      <button
        v-if="selectedOrder.length > 0 && !finished"
        class="btn-undo"
        @click="undoLast"
      >
        撤销
      </button>
    </div>

    <!-- Remaining people to select -->
    <div v-if="!finished" class="toast-people">
      <button
        v-for="person in remaining"
        :key="person.name"
        class="person-btn"
        @click="selectPerson(person)"
      >
        <span class="person-name">{{ person.name }}</span>
        <span class="person-title">{{ person.title }}</span>
      </button>
    </div>

    <!-- Result -->
    <div v-if="finished && result" class="toast-result">
      <div class="result-text" :class="{ perfect: result.correct }">
        {{ result.correct ? '完美！顺序完全正确！' : `正确 ${result.score}/${people.length} 个` }}
      </div>
      <button class="btn btn-primary" @click="endGame">确认</button>
    </div>
  </div>
</template>

<style scoped>
.toast-game { padding: var(--space-4); }

.toast-header { margin-bottom: var(--space-4); }
.toast-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.toast-hint { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }

.toast-order {
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
  padding: var(--space-3);
  margin-bottom: var(--space-4);
  position: relative;
}

.order-label { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink-light); margin-bottom: var(--space-2); }
.order-list { display: flex; flex-direction: column; gap: var(--space-1); }

.order-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-2);
  background: var(--color-paper-white);
  border-left: 3px solid var(--color-gold);
}

.order-num {
  font-family: var(--font-number);
  font-size: 14px;
  font-weight: bold;
  color: var(--color-gold);
  min-width: 20px;
}

.order-name { font-family: var(--font-ui); font-size: 14px; color: var(--color-ink); }
.order-title { font-family: var(--font-body); font-size: 12px; color: var(--color-ink-faint); }
.order-empty { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-faint); padding: var(--space-2); }

.btn-undo {
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  font-family: var(--font-ui);
  font-size: 12px;
  padding: 2px 8px;
  background: none;
  border: 1px solid var(--color-border-mid);
  color: var(--color-ink-light);
  cursor: pointer;
}
.btn-undo:hover { border-color: var(--color-danger); color: var(--color-danger); }

.toast-people { display: flex; flex-wrap: wrap; gap: var(--space-2); }

.person-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-2) var(--space-3);
  background: var(--color-paper);
  border: 2px solid var(--color-border-light);
  cursor: pointer;
  transition: all var(--transition-fast);
  min-width: 80px;
}

.person-btn:hover { border-color: var(--color-gold); background: var(--color-gold-pale); }
.person-name { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink); }
.person-title { font-family: var(--font-body); font-size: 11px; color: var(--color-ink-faint); }

.toast-result { text-align: center; margin-top: var(--space-4); }
.result-text { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); margin-bottom: var(--space-3); }
.result-text.perfect { color: var(--color-success); }
</style>
