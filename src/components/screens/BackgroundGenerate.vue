<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { generateBackground, selectMatchingUnits, EDUCATION_LABELS } from '../../data/backgrounds'
import type { GeneratedBackground, GovernmentUnit } from '../../data/backgrounds'
import OfficialSeal from '../common/OfficialSeal.vue'

const store = useGameStore()

const bg = ref<GeneratedBackground>(generateBackground(store.state.player.origin))
const units = ref<GovernmentUnit[]>(selectMatchingUnits(bg.value, store.state.player.origin))
const rerollCount = ref(0)
const maxRerolls = 3
const selecting = ref(false)
const selected = ref(false)
const selectedUnit = ref<GovernmentUnit | null>(null)

const educationLabel = computed(() => EDUCATION_LABELS[bg.value.education])
const isMilitary = computed(() => store.state.player.origin === 'military')

function reroll() {
  if (rerollCount.value >= maxRerolls) return
  rerollCount.value++
  bg.value = generateBackground(store.state.player.origin)
  units.value = selectMatchingUnits(bg.value, store.state.player.origin)
}

async function selectUnit(unit: GovernmentUnit) {
  selecting.value = true
  selectedUnit.value = unit

  await new Promise(r => setTimeout(r, 800))
  selected.value = true

  await new Promise(r => setTimeout(r, 1500))

  // 保存背景信息到游戏状态
  const s = store.state.player
  s.age = bg.value.age
  s.education = educationLabel.value
  s.university = bg.value.university.name
  s.major = bg.value.major.name
  s.examScore = bg.value.examScore
  s.department = unit.name

  store.setPhase('playing')
}
</script>

<template>
  <div class="bg-screen">
    <div class="bg-wrapper animate-slide-up">
      <!-- 审查通过遮罩 -->
      <div v-if="selecting && !selected" class="review-overlay">
        <div class="review-spinner" />
        <p class="review-text">组织部正在审批分配方案...</p>
      </div>
      <div v-if="selected" class="stamp-overlay">
        <OfficialSeal text="录用" :size="120" :animate="true" />
      </div>

      <!-- 红头 -->
      <div class="bg-red-header">
        <h2 class="bg-title">公务员录用审批表</h2>
      </div>

      <div class="bg-body" :class="{ 'form-blur': selecting }">
        <!-- 个人背景信息 -->
        <div class="info-section">
          <div class="info-section-title">个人基本情况</div>
          <table class="info-table">
            <tr>
              <td class="info-label">姓 名</td>
              <td class="info-value">{{ store.state.player.name }}</td>
              <td class="info-label">年 龄</td>
              <td class="info-value">{{ bg.age }}岁</td>
            </tr>
            <tr>
              <td class="info-label">学 历</td>
              <td class="info-value">{{ educationLabel }}</td>
              <td class="info-label">毕业院校</td>
              <td class="info-value">{{ bg.university.name }}</td>
            </tr>
            <tr>
              <td class="info-label">专 业</td>
              <td class="info-value" colspan="3">{{ bg.major.name }}</td>
            </tr>
            <tr v-if="!isMilitary">
              <td class="info-label">笔试成绩</td>
              <td class="info-value">{{ bg.examScore }}分</td>
              <td class="info-label">岗位排名</td>
              <td class="info-value">第{{ bg.examRank }}名</td>
            </tr>
            <tr v-else>
              <td class="info-label">入职方式</td>
              <td class="info-value" colspan="3">部队转业安置</td>
            </tr>
          </table>
        </div>

        <!-- 重新生成 -->
        <div class="reroll-area">
          <button
            class="btn btn-secondary btn-reroll"
            :disabled="rerollCount >= maxRerolls"
            @click="reroll"
          >
            重新抽签（剩余{{ maxRerolls - rerollCount }}次）
          </button>
          <span class="reroll-hint">注：人生没有太多重来的机会</span>
        </div>

        <!-- 单位选择 -->
        <div class="units-section">
          <div class="info-section-title">拟录用单位（二选一）</div>
          <div class="units-grid">
            <div
              v-for="(unit, idx) in units"
              :key="unit.name"
              class="unit-card"
              :class="{ 'unit-selected': selectedUnit?.name === unit.name }"
            >
              <div class="unit-level" :class="'level-' + unit.level">
                {{ unit.level === 'elite' ? '核心' : unit.level === 'good' ? '优质' : unit.level === 'normal' ? '一般' : '基层' }}
              </div>
              <h3 class="unit-name">{{ unit.name }}</h3>
              <p class="unit-desc">{{ unit.description }}</p>
              <div class="unit-match">
                对口专业：{{ unit.matchMajors.map(m => {
                  const labels: Record<string, string> = { law: '法学', economics: '经济', management: '管理', literature: '文学', engineering: '工学', agriculture: '农学', computer: '计算机' }
                  return labels[m] || m
                }).join('、') }}
              </div>
              <button
                class="btn btn-primary btn-select"
                @click="selectUnit(unit)"
                :disabled="selecting"
              >
                {{ String.fromCharCode(65 + idx) }}. 选择此单位
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-paper);
  padding: var(--space-6);
}
.bg-wrapper {
  background: var(--color-paper-white);
  border: 2px solid var(--color-ink);
  max-width: 720px;
  width: 100%;
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.12), 0 20px 40px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}
.bg-red-header {
  background: var(--color-primary);
  padding: 16px 24px;
  text-align: center;
}
.bg-title {
  font-family: var(--font-headline);
  font-size: 26px;
  color: var(--color-paper);
  letter-spacing: 8px;
  padding-left: 8px;
  font-weight: 900;
}
.bg-body {
  padding: 24px;
  transition: filter 0.3s;
}
.form-blur {
  filter: blur(2px);
  pointer-events: none;
}

/* 信息区 */
.info-section {
  margin-bottom: 20px;
}
.info-section-title {
  font-family: var(--font-headline);
  font-size: 16px;
  color: var(--color-ink);
  letter-spacing: 2px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--color-ink);
  margin-bottom: 0;
}
.info-table {
  width: 100%;
  border-collapse: collapse;
  font-family: var(--font-body);
}
.info-table td {
  border: 1px solid var(--color-border-light);
  padding: 10px 14px;
  font-size: 16px;
}
.info-label {
  background: var(--color-paper-warm);
  color: var(--color-ink);
  font-weight: 400;
  letter-spacing: 3px;
  min-width: 90px;
  width: 110px;
}
.info-value {
  color: var(--color-ink);
}

/* 重新生成 */
.reroll-area {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding: 12px 0;
}
.btn-reroll {
  font-size: 14px;
  padding: 8px 20px;
}
.btn-reroll:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.reroll-hint {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-faint);
  font-style: italic;
}

/* 单位选择 */
.units-section {
  margin-top: 8px;
}
.units-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 16px;
}
.unit-card {
  border: 1px solid var(--color-border-mid);
  padding: 16px;
  background: var(--color-paper-white);
  transition: all 0.2s;
  position: relative;
}
.unit-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
.unit-card.unit-selected {
  border-color: var(--color-primary);
  background: var(--color-primary-pale);
}
.unit-level {
  display: inline-block;
  font-size: 11px;
  font-family: var(--font-headline);
  padding: 2px 8px;
  margin-bottom: 8px;
  letter-spacing: 1px;
}
.level-elite { color: var(--color-primary); border: 1px solid var(--color-primary); background: transparent; }
.level-good { color: var(--color-gold); border: 1px solid var(--color-gold); background: transparent; }
.level-normal { color: var(--color-ink-secondary); border: 1px solid var(--color-border-mid); background: transparent; }
.level-basic { color: var(--color-ink-light); border: 1px solid var(--color-border-light); background: transparent; }

.unit-name {
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-ink);
  margin-bottom: 6px;
  letter-spacing: 1px;
}
.unit-desc {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-secondary);
  line-height: 1.6;
  margin-bottom: 8px;
}
.unit-match {
  font-size: 12px;
  color: var(--color-ink-light);
  margin-bottom: 12px;
}
.btn-select {
  width: 100%;
  font-size: 15px;
  padding: 10px;
  letter-spacing: 2px;
}
.btn-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 遮罩 */
.review-overlay {
  position: absolute;
  inset: 0;
  background: rgba(245, 240, 232, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10;
}
.review-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-border-light);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
.review-text {
  font-family: var(--font-headline);
  font-size: 17px;
  color: var(--color-primary);
  margin-top: 16px;
  letter-spacing: 2px;
}
.stamp-overlay {
  position: absolute;
  inset: 0;
  background: rgba(245, 240, 232, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

@media (max-width: 600px) {
  .units-grid {
    grid-template-columns: 1fr;
  }
  .info-table td {
    font-size: 14px;
    padding: 8px 10px;
  }
}
</style>
