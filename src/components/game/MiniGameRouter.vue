<script setup lang="ts">
import { computed } from 'vue'
import type { MiniGameConfig, MiniGameResult, SwipeCardData, FaceReadingData } from '../../types/events'
import SwipeDecision from './SwipeDecision.vue'
import FaceReading from './FaceReading.vue'
import MeetingBingo from './MeetingBingo.vue'
import ToastOrder from './ToastOrder.vue'
import type { ToastPerson } from './ToastOrder.vue'

const props = defineProps<{
  config: MiniGameConfig
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const gameType = computed(() => props.config.type)

const swipeCards = computed(() => {
  if (gameType.value !== 'swipe') return []
  return props.config.data as SwipeCardData[]
})

const faceData = computed(() => {
  if (gameType.value !== 'face_reading') return null
  return props.config.data as FaceReadingData
})

const bingoPhrases = computed(() => {
  if (gameType.value !== 'meeting_bingo') return []
  return (props.config.data as { phrases: string[] }).phrases
})

const toastPeople = computed(() => {
  if (gameType.value !== 'toast_order') return []
  return (props.config.data as { people: ToastPerson[] }).people
})

function onComplete(result: MiniGameResult) {
  emit('complete', result)
}
</script>

<template>
  <div class="minigame-container">
    <SwipeDecision
      v-if="gameType === 'swipe'"
      :cards="swipeCards"
      :difficulty="config.difficulty"
      @complete="onComplete"
    />
    <FaceReading
      v-else-if="gameType === 'face_reading' && faceData"
      :data="faceData"
      @complete="onComplete"
    />
    <MeetingBingo
      v-else-if="gameType === 'meeting_bingo'"
      :phrases="bingoPhrases"
      @complete="onComplete"
    />
    <ToastOrder
      v-else-if="gameType === 'toast_order'"
      :people="toastPeople"
      @complete="onComplete"
    />
    <div v-else class="minigame-unsupported">
      <p>该小游戏类型（{{ gameType }}）暂未实现。</p>
    </div>
  </div>
</template>

<style scoped>
.minigame-container {
  border: 2px solid var(--color-border-mid);
  background: var(--color-paper-white);
  box-shadow: var(--shadow-card);
}

.minigame-unsupported {
  padding: var(--space-6);
  text-align: center;
  font-family: var(--font-body);
  color: var(--color-ink-light);
}
</style>