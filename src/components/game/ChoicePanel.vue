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
    <div class="choice-header">请选择处理方式</div>
    <button
      v-for="(choice, idx) in choices"
      :key="choice.id"
      class="choice-btn"
      :disabled="disabled"
      :style="{ animationDelay: `${idx * 60}ms` }"
      @click="emit('choose', choice.id)"
    >
      <span class="choice-label">{{ choice.label }}</span>
      <span class="choice-text">{{ choice.text }}</span>
      <span class="choice-arrow">›</span>
    </button>
  </div>
</template>

<style scoped>
.choice-panel {
  display: flex;
  flex-direction: column;
  padding: var(--space-4) 0 var(--space-2);
}

.choice-header {
  font-family: var(--font-headline);
  font-size: 13px;
  letter-spacing: 3px;
  color: var(--color-ink-faint);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border-light);
  margin-bottom: var(--space-2);
}

.choice-btn {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  margin-bottom: var(--space-2);
  background: var(--color-paper-white);
  border: 1px solid var(--color-border-light);
  border-left: 3px solid transparent;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--color-ink);
  text-align: left;
  transition: all var(--transition-fast);
  animation: choiceSlideIn 0.3s ease-out both;
  min-height: 52px;
  position: relative;
}
@keyframes choiceSlideIn {
  from { opacity: 0; transform: translateX(-8px); }
  to   { opacity: 1; transform: translateX(0); }
}

.choice-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  border-left: 4px solid var(--color-primary);
  background: var(--color-primary-pale);
  box-shadow: 2px 2px 0 rgba(204, 0, 0, 0.1);
  transform: translateX(2px);
}
.choice-btn:active:not(:disabled) {
  transform: translateX(1px);
  box-shadow: 1px 1px 0 rgba(204, 0, 0, 0.1);
}
.choice-btn:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.choice-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.choice-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  background: var(--color-primary);
  color: var(--color-paper);
  font-family: var(--font-headline);
  font-size: 14px;
  font-weight: 700;
  flex-shrink: 0;
  transition: background var(--transition-fast);
}
.choice-btn:hover:not(:disabled) .choice-label {
  background: var(--color-primary-dark);
}
.choice-btn:disabled .choice-label {
  background: var(--color-border-mid);
}

.choice-text {
  flex: 1;
  line-height: 1.6;
}

.choice-arrow {
  font-size: 20px;
  color: var(--color-border-mid);
  opacity: 0;
  transition: opacity var(--transition-fast), transform var(--transition-fast);
  transform: translateX(-4px);
}
.choice-btn:hover:not(:disabled) .choice-arrow {
  opacity: 1;
  color: var(--color-primary);
  transform: translateX(0);
}
</style>
