<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import type { FaceReadingData } from '../../types/events'
import type { MiniGameResult } from '../../types/events'

const props = defineProps<{
  data: FaceReadingData
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const currentExprIdx = ref(0)
const hasChosen = ref(false)
const choiceResult = ref<{ correct: boolean; text: string } | null>(null)
const totalScore = ref(0)
const totalEffects = ref<Record<string, number>>({})

const pendingTimers: ReturnType<typeof setTimeout>[] = []
onUnmounted(() => pendingTimers.forEach(clearTimeout))

const currentExpr = computed(() => props.data.expressions[currentExprIdx.value])
const isFinished = computed(() => currentExprIdx.value >= props.data.expressions.length)

// Generate face display from expression data
const faceStyle = computed(() => {
  if (!currentExpr.value) return {}
  const expr = currentExpr.value
  return {
    '--brow-angle': `${expr.browAngle}deg`,
    '--mouth-curve': `${expr.mouthCurve}`,
    '--eye-x': expr.eyeDirection === 'left' ? '-3px' : expr.eyeDirection === 'right' ? '3px' : '0',
    '--eye-y': expr.eyeDirection === 'down' ? '2px' : '0',
  }
})

function makeChoice(choiceIdx: number) {
  if (hasChosen.value || isFinished.value) return

  const choice = props.data.choices[choiceIdx]
  if (!choice) return

  hasChosen.value = true
  const isCorrect = choice.correctForAttitude === currentExpr.value.attitude
  const effects = isCorrect ? choice.effects : choice.wrongEffects

  if (isCorrect) totalScore.value++

  // Accumulate effects
  if (effects.stats) {
    for (const [k, v] of Object.entries(effects.stats)) {
      totalEffects.value[k] = (totalEffects.value[k] || 0) + (v as number)
    }
  }

  choiceResult.value = {
    correct: isCorrect,
    text: isCorrect ? '判断准确！' : '看走眼了……',
  }

  pendingTimers.push(setTimeout(() => {
    hasChosen.value = false
    choiceResult.value = null
    currentExprIdx.value++

    if (currentExprIdx.value >= props.data.expressions.length) {
      finishGame()
    }
  }, 1200))
}

function finishGame() {
  const total = props.data.expressions.length
  const score = totalScore.value
  let text = ''
  if (score === total) text = '察言观色的高手！每次都判断准确。'
  else if (score >= total * 0.6) text = `看对了${score}/${total}次，还算有眼力见。`
  else text = `只看对了${score}/${total}次，得多练练眼力了。`

  emit('complete', {
    score,
    effects: { stats: totalEffects.value as any },
    consequenceText: text,
  })
}

// Attitude labels for display
const attitudeLabel: Record<string, string> = {
  approve: '赞同',
  hesitate: '犹豫',
  disapprove: '不满',
  testing: '试探',
}
</script>

<template>
  <div class="face-game">
    <div class="face-header">
      <span class="face-title">👀 察言观色</span>
      <span class="face-scenario">{{ data.npcName }}：{{ data.scenario }}</span>
    </div>

    <div v-if="!isFinished && currentExpr" class="face-area">
      <!-- Simple face visualization -->
      <div class="face-display" :style="faceStyle as any">
        <div class="face-circle">
          <!-- Eyebrows -->
          <div class="brow brow-left"></div>
          <div class="brow brow-right"></div>
          <!-- Eyes -->
          <div class="eye eye-left"><div class="pupil"></div></div>
          <div class="eye eye-right"><div class="pupil"></div></div>
          <!-- Mouth -->
          <div class="mouth"></div>
        </div>
        <div class="face-label">{{ data.npcName }}的表情</div>
      </div>

      <!-- Result overlay -->
      <div v-if="choiceResult" class="face-result" :class="{ correct: choiceResult.correct }">
        {{ choiceResult.text }}
        <span class="result-attitude">（实际态度：{{ attitudeLabel[currentExpr.attitude] || currentExpr.attitude }}）</span>
      </div>

      <!-- Choices -->
      <div v-if="!hasChosen" class="face-choices">
        <button
          v-for="(choice, idx) in data.choices"
          :key="idx"
          class="face-choice-btn"
          @click="makeChoice(idx)"
        >
          {{ choice.text }}
        </button>
      </div>

      <div class="face-progress">
        第 {{ currentExprIdx + 1 }} / {{ data.expressions.length }} 轮
      </div>
    </div>
  </div>
</template>

<style scoped>
.face-game {
  padding: var(--space-4);
}

.face-header {
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border-light);
}

.face-title {
  font-family: var(--font-ui);
  font-size: 16px;
  color: var(--color-ink);
  display: block;
  margin-bottom: var(--space-1);
}

.face-scenario {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-secondary);
}

.face-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}

.face-display {
  text-align: center;
}

.face-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: var(--color-gold-pale);
  border: 3px solid var(--color-border-mid);
  margin: 0 auto var(--space-2);
  position: relative;
  overflow: hidden;
}

.brow {
  position: absolute;
  width: 22px;
  height: 3px;
  background: var(--color-ink);
  top: 35px;
  border-radius: 2px;
}

.brow-left {
  left: 25px;
  transform: rotate(var(--brow-angle));
}

.brow-right {
  right: 25px;
  transform: rotate(calc(-1 * var(--brow-angle)));
}

.eye {
  position: absolute;
  width: 16px;
  height: 16px;
  background: white;
  border: 2px solid var(--color-ink);
  border-radius: 50%;
  top: 45px;
}

.eye-left { left: 28px; }
.eye-right { right: 28px; }

.pupil {
  width: 6px;
  height: 6px;
  background: var(--color-ink);
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(
    calc(-50% + var(--eye-x)),
    calc(-50% + var(--eye-y))
  );
}

.mouth {
  position: absolute;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 12px;
  border: 2px solid var(--color-ink);
  border-top: none;
  border-radius: 0 0 15px 15px;
  /* Use mouth-curve: positive = smile, negative = frown */
  transform: translateX(-50%) scaleY(var(--mouth-curve));
}

.face-label {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-light);
}

.face-result {
  padding: var(--space-2) var(--space-4);
  font-family: var(--font-ui);
  font-size: 14px;
  text-align: center;
  background: var(--color-primary-pale);
  color: var(--color-danger);
  border: 1px solid var(--color-border-light);
}

.face-result.correct {
  background: #f0fff0;
  color: var(--color-success);
}

.result-attitude {
  font-size: 12px;
  color: var(--color-ink-light);
}

.face-choices {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 100%;
  max-width: 360px;
}

.face-choice-btn {
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-body);
  font-size: 14px;
  background: var(--color-paper);
  border: 2px solid var(--color-border-light);
  cursor: pointer;
  text-align: left;
  transition: all var(--transition-fast);
}

.face-choice-btn:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-pale);
}

.face-progress {
  font-family: var(--font-number);
  font-size: 13px;
  color: var(--color-ink-faint);
}
</style>
