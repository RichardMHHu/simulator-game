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
  <div class="narrative-box">
    <div v-if="speaker" class="npc-speech">
      <div class="npc-name">
        {{ speaker }}
        <span v-if="speakerTitle" class="npc-title">{{ speakerTitle }}</span>
      </div>
      <TypeWriter
        v-if="autoType"
        :text="text"
        :speed="30"
        @complete="emit('complete')"
      />
      <p v-else>{{ text }}</p>
    </div>
    <div v-else class="narrator-text">
      <TypeWriter
        v-if="autoType"
        :text="text"
        :speed="25"
        @complete="emit('complete')"
      />
      <p v-else>{{ text }}</p>
    </div>
  </div>
</template>

<style scoped>
.narrative-box {
  padding: var(--space-4) 0;
}
.narrator-text {
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--color-ink);
  line-height: 1.85;
}
</style>
