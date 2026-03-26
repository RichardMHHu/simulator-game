<script setup lang="ts">
import TypeWriter from '../common/TypeWriter.vue'

const props = defineProps<{
  speaker?: string
  speakerTitle?: string
  text: string
  autoType?: boolean
}>()

const emit = defineEmits<{
  complete: []
}>()
</script>

<template>
  <div class="narrative-box animate-fade-in">
    <!-- NPC dialogue block -->
    <div v-if="speaker" class="npc-speech">
      <div class="npc-header">
        <span class="npc-name">{{ speaker }}</span>
        <span v-if="speakerTitle" class="npc-title">{{ speakerTitle }}</span>
      </div>
      <div class="npc-body">
        <TypeWriter
          v-if="autoType"
          :text="text"
          :speed="30"
          @complete="emit('complete')"
        />
        <p v-else>{{ text }}</p>
      </div>
    </div>

    <!-- Narrator (official document style) -->
    <div v-else class="narrator-block">
      <div class="narrator-marker">事项</div>
      <div class="narrator-text">
        <TypeWriter
          v-if="autoType"
          :text="text"
          :speed="25"
          @complete="emit('complete')"
        />
        <p v-else>{{ text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.narrative-box {
  padding: var(--space-3) 0 var(--space-4);
}

/* NPC speech — like an internal memo */
.npc-speech {
  background: #FFFEF0;
  border: 1px solid var(--color-border-light);
  border-left: 4px solid var(--color-primary);
  margin-bottom: var(--space-3);
}
.npc-header {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: rgba(204, 0, 0, 0.04);
  border-bottom: 1px solid var(--color-border-light);
}
.npc-name {
  font-family: var(--font-headline);
  font-size: 17px;
  font-weight: 700;
  color: var(--color-primary);
}
.npc-title {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-light);
}
.npc-body {
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-body);
  font-size: 19px;
  color: var(--color-ink);
  line-height: 1.85;
}

/* Narrator block — official document text */
.narrator-block {
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
}
.narrator-marker {
  font-family: var(--font-headline);
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--color-ink-faint);
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
  padding: 3px 8px;
  white-space: nowrap;
  margin-top: 4px;
  flex-shrink: 0;
}
.narrator-text {
  flex: 1;
  font-family: var(--font-body);
  font-size: 19px;
  color: var(--color-ink);
  line-height: 1.9;
}
</style>
