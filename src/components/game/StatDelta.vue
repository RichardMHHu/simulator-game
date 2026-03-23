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
</script>

<template>
  <div class="stat-delta-list">
    <div
      v-for="change in validChanges"
      :key="change.stat"
      class="stat-delta-row"
    >
      <div
        class="stat-delta-item"
        :class="{ positive: change.delta > 0 && change.stat !== 'risk', negative: change.delta < 0 || (change.delta > 0 && change.stat === 'risk') }"
      >
        <span class="delta-icon">{{ STAT_CONFIG[change.stat].icon }}</span>
        <span class="delta-name">{{ STAT_CONFIG[change.stat].label }}</span>
        <span class="delta-value animate-delta-float">
          {{ change.delta > 0 ? '+' : '' }}{{ change.delta }}
        </span>
      </div>
      <div v-if="change.explanation" class="delta-explanation">{{ change.explanation }}</div>
    </div>
  </div>
</template>

<style scoped>
.stat-delta-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3) 0;
}
.stat-delta-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.stat-delta-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px var(--space-2);
  font-family: var(--font-number);
  font-size: 16px;
  border-radius: 2px;
}
.stat-delta-item.positive {
  background: rgba(46, 125, 50, 0.1);
  color: #2E7D32;
}
.stat-delta-item.negative {
  background: rgba(204, 0, 0, 0.1);
  color: #CC0000;
}
.delta-icon {
  font-size: 13px;
}
.delta-name {
  font-family: var(--font-body);
  font-size: 14px;
}
.delta-value {
  font-weight: 700;
}
.delta-explanation {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-light);
  padding-left: var(--space-4);
  line-height: 1.4;
}
</style>
