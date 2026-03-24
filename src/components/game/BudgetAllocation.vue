<script setup lang="ts">
import { ref, computed } from 'vue'
import type { MiniGameResult } from '../../types/events'

export interface BudgetItem {
  name: string
  description: string
  minAmount: number
  maxAmount: number
  idealAmount: number    // Best allocation for scoring
  priority: 'high' | 'medium' | 'low'
}

export interface BudgetData {
  scenario: string
  totalBudget: number
  items: BudgetItem[]
}

const props = defineProps<{
  data: BudgetData
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const allocations = ref<number[]>(props.data.items.map(item => item.minAmount))
const finished = ref(false)

const totalAllocated = computed(() => allocations.value.reduce((sum, v) => sum + v, 0))
const remaining = computed(() => props.data.totalBudget - totalAllocated.value)
const isValid = computed(() => remaining.value >= 0)

function adjustAllocation(idx: number, delta: number) {
  if (finished.value) return
  const item = props.data.items[idx]
  const newVal = allocations.value[idx] + delta
  if (newVal < item.minAmount || newVal > item.maxAmount) return
  if (remaining.value - delta < 0 && delta > 0) return
  allocations.value[idx] = newVal
}

function confirmBudget() {
  if (!isValid.value || finished.value) return
  finished.value = true
}

function finishGame() {
  let score = 0
  const total = props.data.items.length

  for (let i = 0; i < total; i++) {
    const item = props.data.items[i]
    const alloc = allocations.value[i]
    const diff = Math.abs(alloc - item.idealAmount)
    const range = item.maxAmount - item.minAmount
    const accuracy = 1 - (diff / (range || 1))
    if (accuracy >= 0.8) score++
  }

  const perfect = score === total

  emit('complete', {
    score,
    effects: {
      stats: perfect
        ? { ability: 5, achievement: 3, impression: 3 }
        : score >= total * 0.5
          ? { ability: 2, achievement: 2 }
          : { impression: -3 },
    },
    consequenceText: perfect
      ? '预算分配精准合理！领导说你有当财务科长的潜力。'
      : score >= total * 0.5
        ? `预算分配基本合理（${score}/${total}项最优），个别项目需要微调。`
        : `预算分配不够合理（${score}/${total}项最优），财务科退回来让你重做。`,
  })
}

const priorityLabel: Record<string, string> = { high: '重要', medium: '一般', low: '可调' }
const priorityColor: Record<string, string> = { high: 'var(--color-danger)', medium: 'var(--color-gold)', low: 'var(--color-ink-faint)' }
</script>

<template>
  <div class="budget-game">
    <div class="budget-header">
      <span class="budget-title">💰 预算分配</span>
      <span class="budget-scenario">{{ data.scenario }}</span>
    </div>

    <div class="budget-summary">
      <span>总预算：<strong>{{ data.totalBudget }}</strong> 万</span>
      <span>已分配：<strong>{{ totalAllocated }}</strong> 万</span>
      <span :class="{ over: remaining < 0 }">剩余：<strong>{{ remaining }}</strong> 万</span>
    </div>

    <div class="budget-items">
      <div v-for="(item, idx) in data.items" :key="idx" class="budget-item">
        <div class="item-info">
          <span class="item-name">{{ item.name }}</span>
          <span class="item-priority" :style="{ color: priorityColor[item.priority] }">{{ priorityLabel[item.priority] }}</span>
        </div>
        <div class="item-desc">{{ item.description }}</div>
        <div class="item-controls">
          <button class="adj-btn" :disabled="finished" @click="adjustAllocation(idx, -5)">-5</button>
          <button class="adj-btn" :disabled="finished" @click="adjustAllocation(idx, -1)">-1</button>
          <span class="item-amount">{{ allocations[idx] }} 万</span>
          <button class="adj-btn" :disabled="finished" @click="adjustAllocation(idx, 1)">+1</button>
          <button class="adj-btn" :disabled="finished" @click="adjustAllocation(idx, 5)">+5</button>
        </div>
        <div class="item-range">{{ item.minAmount }}-{{ item.maxAmount }}万</div>
      </div>
    </div>

    <div v-if="!finished" class="budget-confirm">
      <button class="btn btn-primary" :disabled="!isValid" @click="confirmBudget">提交预算方案</button>
    </div>

    <div v-if="finished" class="budget-result">
      <button class="btn btn-primary" @click="finishGame">查看结果</button>
    </div>
  </div>
</template>

<style scoped>
.budget-game { padding: var(--space-4); }
.budget-header { margin-bottom: var(--space-3); }
.budget-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.budget-scenario { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }

.budget-summary {
  display: flex; justify-content: space-between;
  padding: var(--space-2) var(--space-3);
  background: var(--color-paper-warm); border: 1px solid var(--color-border-light);
  font-family: var(--font-number); font-size: 13px;
  margin-bottom: var(--space-3);
}
.budget-summary .over { color: var(--color-danger); }

.budget-items { display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-4); }

.budget-item {
  padding: var(--space-3);
  background: var(--color-paper-white);
  border: 1px solid var(--color-border-light);
}
.item-info { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-1); }
.item-name { font-family: var(--font-ui); font-size: 14px; color: var(--color-ink); }
.item-priority { font-size: 12px; }
.item-desc { font-family: var(--font-body); font-size: 12px; color: var(--color-ink-light); margin-bottom: var(--space-2); }

.item-controls { display: flex; align-items: center; gap: var(--space-1); justify-content: center; }
.adj-btn {
  width: 32px; height: 28px;
  font-family: var(--font-number); font-size: 12px;
  background: var(--color-paper); border: 1px solid var(--color-border-mid);
  cursor: pointer; transition: all var(--transition-fast);
}
.adj-btn:hover:not(:disabled) { background: var(--color-gold-pale); border-color: var(--color-gold); }
.adj-btn:disabled { opacity: 0.3; cursor: default; }
.item-amount { font-family: var(--font-number); font-size: 16px; font-weight: bold; color: var(--color-ink); min-width: 60px; text-align: center; }
.item-range { font-family: var(--font-number); font-size: 11px; color: var(--color-ink-faint); text-align: center; margin-top: var(--space-1); }

.budget-confirm, .budget-result { text-align: center; }
</style>
