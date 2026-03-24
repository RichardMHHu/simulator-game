<script setup lang="ts">
import { computed } from 'vue'
import type { MiniGameConfig, MiniGameResult, SwipeCardData, FaceReadingData } from '../../types/events'
import SwipeDecision from './SwipeDecision.vue'
import FaceReading from './FaceReading.vue'
import MeetingBingo from './MeetingBingo.vue'
import ToastOrder from './ToastOrder.vue'
import type { ToastPerson } from './ToastOrder.vue'
import DocumentWriting from './DocumentWriting.vue'
import type { DocWritingData } from './DocumentWriting.vue'
import Proofreading from './Proofreading.vue'
import type { ProofreadError } from './Proofreading.vue'
import SeatingArrangement from './SeatingArrangement.vue'
import type { SeatingData } from './SeatingArrangement.vue'
import BudgetAllocation from './BudgetAllocation.vue'
import type { BudgetData } from './BudgetAllocation.vue'
import PublicOpinion from './PublicOpinion.vue'
import type { OpinionPost } from './PublicOpinion.vue'
import ElevatorPitch from './ElevatorPitch.vue'
import type { ElevatorTopic } from './ElevatorPitch.vue'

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

const docWritingData = computed(() => {
  if (gameType.value !== 'fill_blank') return null
  return props.config.data as DocWritingData
})

const proofreadErrors = computed(() => {
  if (gameType.value !== 'proofread') return []
  return (props.config.data as { errors: ProofreadError[] }).errors
})

const seatingData = computed(() => {
  if (gameType.value !== 'seating') return null
  return props.config.data as SeatingData
})

const budgetData = computed(() => {
  if (gameType.value !== 'budget') return null
  return props.config.data as BudgetData
})

const opinionPosts = computed(() => {
  if (gameType.value !== 'public_opinion') return []
  return (props.config.data as { posts: OpinionPost[] }).posts
})

const elevatorTopics = computed(() => {
  if (gameType.value !== 'corridor') return []
  return (props.config.data as { topics: ElevatorTopic[] }).topics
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
    <DocumentWriting
      v-else-if="gameType === 'fill_blank' && docWritingData"
      :data="docWritingData"
      @complete="onComplete"
    />
    <Proofreading
      v-else-if="gameType === 'proofread'"
      :errors="proofreadErrors"
      @complete="onComplete"
    />
    <SeatingArrangement
      v-else-if="gameType === 'seating' && seatingData"
      :data="seatingData"
      @complete="onComplete"
    />
    <BudgetAllocation
      v-else-if="gameType === 'budget' && budgetData"
      :data="budgetData"
      @complete="onComplete"
    />
    <PublicOpinion
      v-else-if="gameType === 'public_opinion'"
      :posts="opinionPosts"
      @complete="onComplete"
    />
    <ElevatorPitch
      v-else-if="gameType === 'corridor'"
      :topics="elevatorTopics"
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