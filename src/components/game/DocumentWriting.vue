<script setup lang="ts">
import { ref, computed } from 'vue'
import type { MiniGameResult } from '../../types/events'

export interface DocWritingBlank {
  context: string        // Text before the blank
  options: string[]      // 4 choices
  correctIndex: number   // Which is correct (0-based)
  explanation: string    // Why this is correct
}

export interface DocWritingData {
  title: string          // Document title
  scenario: string       // What you're writing
  blanks: DocWritingBlank[]
}

const props = defineProps<{
  data: DocWritingData
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

const currentBlank = ref(0)
const answers = ref<number[]>([])
const showExplanation = ref(false)
const lastCorrect = ref(false)
const finished = ref(false)

const blank = computed(() => props.data.blanks[currentBlank.value])
const progress = computed(() => `${currentBlank.value + 1} / ${props.data.blanks.length}`)
const score = computed(() => answers.value.filter((a, i) => a === props.data.blanks[i].correctIndex).length)

function selectOption(optionIdx: number) {
  if (showExplanation.value || finished.value) return

  answers.value.push(optionIdx)
  lastCorrect.value = optionIdx === blank.value.correctIndex
  showExplanation.value = true
}

function nextBlank() {
  showExplanation.value = false

  if (currentBlank.value + 1 >= props.data.blanks.length) {
    finished.value = true
    return
  }
  currentBlank.value++
}

function finishGame() {
  const total = props.data.blanks.length
  const s = score.value
  const perfect = s === total

  emit('complete', {
    score: s,
    effects: {
      stats: perfect
        ? { ability: 5, impression: 3 }
        : s >= total * 0.6
          ? { ability: 3 }
          : { ability: 1, impression: -2 },
      hidden: perfect
        ? { orgScore: 3 }
        : {},
    },
    consequenceText: perfect
      ? `公文写得滴水不漏！领导看了连连点头："以后重要材料都交给你。"`
      : s >= total * 0.6
        ? `公文基本合格（${s}/${total}处正确），领导批了几处让你改改。`
        : `公文漏洞百出（${s}/${total}处正确），领导把材料扔回来："重写！"`,
  })
}
</script>

<template>
  <div class="docwrite-game">
    <div class="docwrite-header">
      <span class="docwrite-title">📝 公文写作</span>
      <span class="docwrite-scenario">{{ data.scenario }}</span>
    </div>

    <!-- Document frame -->
    <div class="doc-frame">
      <div class="doc-frame-title">{{ data.title }}</div>
      <div class="doc-frame-rule"></div>

      <template v-if="!finished">
        <!-- Current blank context -->
        <p class="doc-context">{{ blank.context }}<span class="doc-blank">______</span></p>

        <div class="doc-progress">{{ progress }}</div>

        <!-- Options -->
        <div v-if="!showExplanation" class="doc-options">
          <button
            v-for="(opt, idx) in blank.options"
            :key="idx"
            class="doc-option"
            @click="selectOption(idx)"
          >
            {{ opt }}
          </button>
        </div>

        <!-- Explanation -->
        <div v-else class="doc-explanation" :class="{ correct: lastCorrect, wrong: !lastCorrect }">
          <div class="explanation-verdict">
            {{ lastCorrect ? '✓ 正确！' : '✗ 不对' }}
          </div>
          <div class="explanation-answer">
            正确用语：<strong>{{ blank.options[blank.correctIndex] }}</strong>
          </div>
          <div class="explanation-text">{{ blank.explanation }}</div>
          <button class="btn btn-primary btn-sm" @click="nextBlank">
            {{ currentBlank + 1 >= data.blanks.length ? '查看结果' : '下一空' }}
          </button>
        </div>
      </template>

      <!-- Final result -->
      <template v-else>
        <div class="doc-final">
          <div class="final-score">{{ score }} / {{ data.blanks.length }}</div>
          <div class="final-text">
            {{ score === data.blanks.length ? '满分！你是天生的笔杆子。' :
               score >= data.blanks.length * 0.6 ? '还不错，但还有提升空间。' :
               '需要多学习公文规范了。' }}
          </div>
          <button class="btn btn-primary" @click="finishGame">确认</button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.docwrite-game { padding: var(--space-4); }

.docwrite-header { margin-bottom: var(--space-4); }
.docwrite-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.docwrite-scenario { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }

.doc-frame {
  background: var(--color-paper-white);
  border: 2px solid var(--color-border-mid);
  padding: var(--space-4) var(--space-5);
}

.doc-frame-title {
  font-family: var(--font-formal);
  font-size: 18px;
  color: var(--color-ink);
  text-align: center;
  margin-bottom: var(--space-2);
}

.doc-frame-rule {
  height: 2px;
  background: var(--color-rule-red);
  margin-bottom: var(--space-4);
}

.doc-context {
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 2;
  color: var(--color-ink);
  margin-bottom: var(--space-3);
}

.doc-blank {
  color: var(--color-primary);
  border-bottom: 2px dashed var(--color-primary);
  padding: 0 var(--space-2);
  font-weight: bold;
}

.doc-progress {
  font-family: var(--font-number);
  font-size: 12px;
  color: var(--color-ink-faint);
  text-align: right;
  margin-bottom: var(--space-3);
}

.doc-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);
}

.doc-option {
  padding: var(--space-2) var(--space-3);
  font-family: var(--font-body);
  font-size: 14px;
  background: var(--color-paper);
  border: 2px solid var(--color-border-light);
  cursor: pointer;
  text-align: center;
  transition: all var(--transition-fast);
}

.doc-option:hover { border-color: var(--color-primary); background: var(--color-primary-pale); }

.doc-explanation {
  padding: var(--space-3);
  border: 1px solid var(--color-border-light);
  margin-top: var(--space-2);
}

.doc-explanation.correct { background: #f0fff0; border-color: var(--color-success); }
.doc-explanation.wrong { background: var(--color-primary-pale); border-color: var(--color-danger); }

.explanation-verdict { font-family: var(--font-ui); font-size: 16px; margin-bottom: var(--space-2); }
.correct .explanation-verdict { color: var(--color-success); }
.wrong .explanation-verdict { color: var(--color-danger); }

.explanation-answer { font-family: var(--font-body); font-size: 14px; color: var(--color-ink-secondary); margin-bottom: var(--space-1); }
.explanation-text { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); margin-bottom: var(--space-3); }

.doc-final { text-align: center; padding: var(--space-4); }
.final-score { font-family: var(--font-number); font-size: 32px; color: var(--color-primary); margin-bottom: var(--space-2); }
.final-text { font-family: var(--font-body); font-size: 14px; color: var(--color-ink-secondary); margin-bottom: var(--space-4); }
</style>
