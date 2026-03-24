<script setup lang="ts">
import { ref, watch } from 'vue'
import type { GameState } from '../../types/game'
import type { AIConfig } from '../../types/ai'
import { getMentorAdvice, getMentorAdviceLocal } from '../../core/MentorSystem'
import type { MentorResponse } from '../../core/MentorSystem'

const props = defineProps<{
  state: GameState
  aiConfig?: AIConfig
}>()

const emit = defineEmits<{
  close: []
}>()

const loading = ref(false)
const response = ref<MentorResponse | null>(null)
const hasAsked = ref(false)

const moodEmoji: Record<string, string> = {
  '关心': '😊',
  '担忧': '😟',
  '欣慰': '😌',
  '感慨': '😔',
  '严肃': '😐',
}

async function askMentor() {
  if (loading.value) return

  loading.value = true
  hasAsked.value = true

  try {
    response.value = await getMentorAdvice(props.state, props.aiConfig)
  } catch {
    // Fallback to local
    response.value = {
      advice: getMentorAdviceLocal(props.state),
      mood: '关心',
    }
  } finally {
    loading.value = false
  }
}

// Reset when state changes significantly
watch(() => props.state.player.totalMonths, () => {
  hasAsked.value = false
  response.value = null
})
</script>

<template>
  <div class="mentor-chat">
    <div class="mentor-header">
      <div class="mentor-avatar">👴</div>
      <div class="mentor-info">
        <span class="mentor-name">老王</span>
        <span class="mentor-desc">机关二十年老同志</span>
      </div>
      <button class="mentor-close" @click="emit('close')">✕</button>
    </div>

    <div class="mentor-body">
      <!-- Greeting -->
      <div class="mentor-bubble mentor-greeting">
        <p>来了？坐，喝杯茶。</p>
        <p>有什么事想聊聊？</p>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="mentor-bubble mentor-thinking">
        <span class="thinking-dots">老王正在思考<span>...</span></span>
      </div>

      <!-- Response -->
      <div v-else-if="response" class="mentor-bubble mentor-advice">
        <div class="advice-mood">{{ moodEmoji[response.mood] || '😊' }} {{ response.mood }}</div>
        <p class="advice-text">{{ response.advice }}</p>
      </div>

      <!-- Ask button -->
      <div v-if="!hasAsked && !loading" class="mentor-action">
        <button class="ask-btn" @click="askMentor">
          请教老王
        </button>
      </div>
      <div v-else-if="response && !loading" class="mentor-action">
        <button class="ask-btn ask-again" @click="askMentor">
          再聊聊
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mentor-chat {
  background: var(--color-paper);
  border: 1px solid var(--color-border-mid);
  display: flex;
  flex-direction: column;
  max-height: 400px;
}

.mentor-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border-light);
  background: var(--color-paper-warm);
}

.mentor-avatar {
  font-size: 28px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-gold-pale);
  border-radius: 50%;
  border: 2px solid var(--color-gold);
}

.mentor-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.mentor-name {
  font-family: var(--font-ui);
  font-size: 14px;
  font-weight: bold;
  color: var(--color-ink);
}

.mentor-desc {
  font-family: var(--font-body);
  font-size: 12px;
  color: var(--color-ink-light);
}

.mentor-close {
  background: none;
  border: none;
  font-size: 16px;
  color: var(--color-ink-faint);
  cursor: pointer;
  padding: var(--space-1);
}

.mentor-close:hover { color: var(--color-ink); }

.mentor-body {
  padding: var(--space-4);
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.mentor-bubble {
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.8;
  color: var(--color-ink-secondary);
}

.mentor-greeting {
  background: var(--color-paper-warm);
  border-left: 3px solid var(--color-gold);
}

.mentor-greeting p { margin: 0; }

.mentor-thinking {
  background: var(--color-paper-warm);
  text-align: center;
  color: var(--color-ink-faint);
}

.thinking-dots span {
  animation: blink 1.2s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.mentor-advice {
  background: var(--color-paper-white);
  border: 1px solid var(--color-border-light);
}

.advice-mood {
  font-size: 12px;
  color: var(--color-ink-faint);
  margin-bottom: var(--space-2);
}

.advice-text {
  margin: 0;
  white-space: pre-line;
}

.mentor-action {
  display: flex;
  justify-content: center;
  padding-top: var(--space-2);
}

.ask-btn {
  padding: var(--space-2) var(--space-6);
  font-family: var(--font-ui);
  font-size: 14px;
  background: var(--color-gold);
  color: white;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.ask-btn:hover { background: var(--color-gold-light); }

.ask-again {
  background: var(--color-paper);
  color: var(--color-gold);
  border: 1px solid var(--color-gold);
}

.ask-again:hover {
  background: var(--color-gold-pale);
}
</style>
