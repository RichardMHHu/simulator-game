<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  text: string
  speed?: number
  variance?: number
  showCursor?: boolean
  autoStart?: boolean
}>(), {
  speed: 35,
  variance: 15,
  showCursor: true,
  autoStart: true,
})

const emit = defineEmits<{
  complete: []
}>()

const displayText = ref('')
const isTyping = ref(false)
let abortController: AbortController | null = null

function sleep(ms: number): Promise<void> {
  return new Promise(r => setTimeout(r, ms))
}

async function typeText() {
  // 如果正在打字，先中止旧的
  if (abortController) abortController.abort()

  isTyping.value = true
  displayText.value = ''
  abortController = new AbortController()
  const signal = abortController.signal

  const text = props.text
  let accumulated = ''

  for (const char of text) {
    if (signal.aborted) return

    accumulated += char
    displayText.value = accumulated

    const punctChars = '\uff0c\u3002\uff01\uff1f\uff1b\uff1a\u3001\u2026\u2014\u201c\u201d\u2018\u2019'
    const isPunct = punctChars.includes(char)
    const delay = isPunct
      ? props.speed * 4
      : props.speed + (Math.random() - 0.5) * props.variance

    await sleep(Math.max(10, delay))
  }

  if (!signal.aborted) {
    isTyping.value = false
    emit('complete')
  }
}

function skipToEnd() {
  if (abortController) {
    abortController.abort()
    abortController = null
  }
  displayText.value = props.text
  isTyping.value = false
  emit('complete')
}

watch(() => props.text, () => {
  if (props.autoStart) typeText()
}, { immediate: props.autoStart })

onUnmounted(() => {
  if (abortController) abortController.abort()
})

defineExpose({ typeText, skipToEnd })
</script>

<template>
  <span class="typewriter" @click="skipToEnd">
    <span>{{ displayText }}</span>
    <span v-if="showCursor && isTyping" class="typing-cursor" />
  </span>
</template>

<style scoped>
.typewriter {
  cursor: pointer;
}
</style>
