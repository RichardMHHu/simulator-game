<script setup lang="ts">
import { computed } from 'vue'
import { STAT_CONFIG } from '../../types/game'
import type { StatChange } from '../../types/game'

const props = defineProps<{
  changes: StatChange[]
}>()

const validChanges = computed(() =>
  props.changes.filter(c => c.stat in STAT_CONFIG)
)

function isBad(change: StatChange): boolean {
  if (change.stat === 'risk') return change.delta > 0
  return change.delta < 0
}

function isGood(change: StatChange): boolean {
  if (change.stat === 'risk') return change.delta < 0
  return change.delta > 0
}

function getMagnitude(delta: number): 'small' | 'medium' | 'large' {
  const abs = Math.abs(delta)
  if (abs >= 15) return 'large'
  if (abs >= 8) return 'medium'
  return 'small'
}
</script>

<template>
  <div class="stat-delta-list" v-if="validChanges.length > 0">
    <div class="delta-header">属性变化</div>
    <div class="delta-items">
      <div
        v-for="(change, idx) in validChanges"
        :key="change.stat"
        class="stat-delta-row"
        :style="{ animationDelay: `${idx * 80}ms` }"
      >
        <div
          class="stat-delta-item"
          :class="[
            isGood(change) ? 'positive' : isBad(change) ? 'negative' : 'neutral',
            `magnitude-${getMagnitude(change.delta)}`
          ]"
        >
          <!-- Stat icon + name -->
          <div class="delta-left">
            <span class="delta-icon">{{ STAT_CONFIG[change.stat].icon }}</span>
            <span class="delta-name">{{ STAT_CONFIG[change.stat].label }}</span>
          </div>
          <!-- Value badge -->
          <div class="delta-right">
            <span class="delta-value">
              {{ change.delta > 0 ? '+' : '' }}{{ change.delta }}
            </span>
            <!-- Visual bar indicator -->
            <span
              class="delta-bar-pip"
              :class="isGood(change) ? 'pip-positive' : 'pip-negative'"
            />
          </div>
        </div>
        <div v-if="change.explanation" class="delta-explanation">
          {{ change.explanation }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stat-delta-list {
  margin: var(--space-4) 0;
  border: 1px solid var(--color-border-light);
  background: var(--color-paper-white);
  animation: deltaListIn 0.3s ease-out;
}

@keyframes deltaListIn {
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
}

.delta-header {
  font-family: var(--font-headline);
  font-size: 13px;
  letter-spacing: 3px;
  color: var(--color-ink-light);
  padding: var(--space-2) var(--space-3);
  background: var(--color-paper-warm);
  border-bottom: 1px solid var(--color-border-light);
}

.delta-items {
  display: flex;
  flex-direction: column;
}

.stat-delta-row {
  display: flex;
  flex-direction: column;
  animation: deltaRowIn 0.35s ease-out both;
}

@keyframes deltaRowIn {
  from { opacity: 0; transform: translateX(-12px); }
  to   { opacity: 1; transform: translateX(0); }
}

.stat-delta-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--color-border-light);
  transition: background 0.2s;
}
.stat-delta-item:last-of-type {
  border-bottom: none;
}

/* Left: icon + name */
.delta-left {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.delta-icon {
  font-size: 15px;
  line-height: 1;
}
.delta-name {
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--color-ink-secondary);
}

/* Right: value + pip */
.delta-right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.delta-value {
  font-family: var(--font-number);
  font-weight: 700;
  font-size: 18px;
  min-width: 40px;
  text-align: right;
  letter-spacing: 0;
}

/* Color states */
.stat-delta-item.positive {
  background: rgba(26, 107, 60, 0.05);
}
.stat-delta-item.positive .delta-value {
  color: #1A6B3C;
}
.stat-delta-item.negative {
  background: rgba(204, 0, 0, 0.05);
}
.stat-delta-item.negative .delta-value {
  color: #CC0000;
}
.stat-delta-item.neutral .delta-value {
  color: var(--color-ink-light);
}

/* Magnitude — larger changes get bigger value text */
.magnitude-medium .delta-value {
  font-size: 20px;
}
.magnitude-large .delta-value {
  font-size: 22px;
}
.magnitude-large {
  padding: var(--space-3) var(--space-3);
}

/* Left border accent */
.stat-delta-item.positive {
  border-left: 3px solid #1A6B3C;
}
.stat-delta-item.negative {
  border-left: 3px solid #CC0000;
}
.stat-delta-item.neutral {
  border-left: 3px solid var(--color-border-mid);
}

/* Pip indicator */
.delta-bar-pip {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}
.pip-positive { background: #1A6B3C; }
.pip-negative { background: #CC0000; }

/* Explanation text */
.delta-explanation {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-light);
  padding: var(--space-1) var(--space-3) var(--space-2) calc(var(--space-3) + 3px);
  line-height: 1.5;
  background: rgba(0, 0, 0, 0.02);
  border-bottom: 1px solid var(--color-border-light);
}
</style>
