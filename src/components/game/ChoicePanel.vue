<script setup lang="ts">
import type { EventChoice } from '../../types/events'

defineProps<{
  choices: EventChoice[]
  disabled?: boolean
}>()

const emit = defineEmits<{
  choose: [choiceId: string]
}>()
</script>

<template>
  <div class="choice-panel">
    <button
      v-for="choice in choices"
      :key="choice.id"
      class="choice-btn"
      :disabled="disabled"
      @click="emit('choose', choice.id)"
    >
      <span class="choice-label">{{ choice.label }}</span>
      <span class="choice-text">{{ choice.text }}</span>
    </button>
  </div>
</template>

<style scoped>
.choice-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4) 0;
}
.choice-btn {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: var(--color-paper);
  border: 1px solid var(--color-border-light);
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink);
  text-align: left;
  transition: all 0.2s;
}
.choice-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  border-left: 4px solid var(--color-primary);
  background: var(--color-paper-warm);
}
.choice-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.choice-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: var(--color-primary);
  color: var(--color-paper);
  font-family: var(--font-headline);
  font-size: 14px;
  font-weight: 700;
  flex-shrink: 0;
}
.choice-text {
  flex: 1;
  line-height: 1.5;
}
</style>
