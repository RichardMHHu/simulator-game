<script setup lang="ts">
import { computed } from 'vue'
import type { Rumor } from '../../types/game'

const props = defineProps<{
  rumors: Rumor[]
}>()

const emit = defineEmits<{
  verify: [rumorId: string]
}>()

const sortedRumors = computed(() =>
  [...props.rumors].sort((a, b) => b.month - a.month).slice(0, 6)
)

function truthIcon(level: Rumor['truthLevel'], verified: boolean) {
  if (!verified) return '❓'
  switch (level) {
    case 'true': return '✅'
    case 'false': return '❌'
    case 'half': return '⚠️'
  }
}

function truthLabel(level: Rumor['truthLevel']) {
  switch (level) {
    case 'true': return '属实'
    case 'false': return '谣言'
    case 'half': return '半真半假'
  }
}
</script>

<template>
  <div class="rumor-panel">
    <div class="rumor-header">
      <span class="rumor-icon">🗣️</span>
      <span class="rumor-title">小道消息</span>
    </div>

    <div v-if="sortedRumors.length === 0" class="rumor-empty">
      最近没什么风声。
    </div>

    <div v-else class="rumor-list">
      <div
        v-for="rumor in sortedRumors"
        :key="rumor.id"
        class="rumor-item"
        :class="{ verified: rumor.verified }"
      >
        <div class="rumor-text">{{ rumor.text }}</div>
        <div class="rumor-footer">
          <span v-if="rumor.verified" class="rumor-truth">
            {{ truthIcon(rumor.truthLevel, true) }} {{ truthLabel(rumor.truthLevel) }}
          </span>
          <button
            v-else
            class="rumor-verify-btn"
            @click="emit('verify', rumor.id)"
          >
            打听一下
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rumor-panel {
  background: var(--color-paper);
  border: 1px solid var(--color-border-light);
  padding: var(--space-3);
}

.rumor-header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-2);
  border-bottom: 1px dashed var(--color-border-light);
}

.rumor-icon { font-size: 16px; }

.rumor-title {
  font-family: var(--font-ui);
  font-size: 14px;
  color: var(--color-ink);
  font-weight: bold;
}

.rumor-empty {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-faint);
  text-align: center;
  padding: var(--space-3);
}

.rumor-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.rumor-item {
  padding: var(--space-2) var(--space-3);
  background: var(--color-paper-white);
  border-left: 3px solid var(--color-gold);
  font-size: 13px;
}

.rumor-item.verified {
  border-left-color: var(--color-ink-faint);
  opacity: 0.8;
}

.rumor-text {
  font-family: var(--font-body);
  color: var(--color-ink-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-1);
}

.rumor-footer {
  display: flex;
  justify-content: flex-end;
}

.rumor-truth {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-light);
}

.rumor-verify-btn {
  font-family: var(--font-ui);
  font-size: 12px;
  padding: 2px 8px;
  background: none;
  border: 1px solid var(--color-gold);
  color: var(--color-gold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.rumor-verify-btn:hover {
  background: var(--color-gold-pale);
}
</style>
