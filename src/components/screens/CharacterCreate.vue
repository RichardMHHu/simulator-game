<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import type { CharacterOrigin, Gender, Specialty, DifficultyLevel } from '../../types/game'
import { ORIGIN_CONFIG, SPECIALTY_CONFIG, DIFFICULTY_CONFIG } from '../../types/game'
import { getAvatarsByGender } from '../../data/avatars'
import type { AvatarOption } from '../../data/avatars'
import OfficialSeal from '../common/OfficialSeal.vue'

const store = useGameStore()

const name = ref('')
const gender = ref<Gender>('male')
const origin = ref<CharacterOrigin>('exam')
const specialty = ref<Specialty>('writing')
const difficulty = ref<DifficultyLevel>('normal')
const selectedAvatar = ref<string>('')
const submitting = ref(false)
const submitted = ref(false)

const origins = Object.entries(ORIGIN_CONFIG) as [CharacterOrigin, typeof ORIGIN_CONFIG[CharacterOrigin]][]
const specialties = Object.entries(SPECIALTY_CONFIG) as [Specialty, typeof SPECIALTY_CONFIG[Specialty]][]
const difficulties = Object.entries(DIFFICULTY_CONFIG) as [DifficultyLevel, typeof DIFFICULTY_CONFIG[DifficultyLevel]][]

const avatarOptions = computed<AvatarOption[]>(() => getAvatarsByGender(gender.value))

function onGenderChange() {
  const current = avatarOptions.value.find(a => a.id === selectedAvatar.value)
  if (!current) {
    selectedAvatar.value = ''
  }
}

function selectAvatarOption(id: string) {
  selectedAvatar.value = id
}

async function handleSubmit() {
  if (!name.value.trim() || !selectedAvatar.value) return
  submitting.value = true

  await new Promise(r => setTimeout(r, 1500))
  submitted.value = true

  await new Promise(r => setTimeout(r, 1200))
  store.createCharacter(name.value.trim(), gender.value, origin.value, specialty.value, selectedAvatar.value, difficulty.value)
}
</script>

<template>
  <div class="create-screen">
    <div class="form-wrapper animate-slide-up">
      <!-- 红头 -->
      <div class="form-red-header">
        <h2 class="form-title">干 部 履 历 表</h2>
      </div>

      <!-- 审查遮罩 -->
      <div v-if="submitting && !submitted" class="review-overlay">
        <div class="review-spinner" />
        <p class="review-text">正在审查个人档案…</p>
      </div>

      <!-- 通过印章 -->
      <div v-if="submitted" class="stamp-overlay">
        <OfficialSeal text="通过" :size="120" :animate="true" />
      </div>

      <!-- 表单内容 -->
      <div class="form-body" :class="{ 'form-blur': submitting }">
        <!-- 姓名 + 照片 -->
        <div class="form-row-photo">
          <div class="form-fields-left">
            <div class="form-row">
              <label class="form-label">姓 名</label>
              <div class="form-value">
                <input
                  v-model="name"
                  class="form-input"
                  placeholder="请填写真实姓名"
                  maxlength="6"
                />
              </div>
            </div>
            <div class="form-row">
              <label class="form-label">性 别</label>
              <div class="form-value form-radios">
                <label class="radio-option">
                  <input type="radio" v-model="gender" value="male" class="form-radio" @change="onGenderChange" />
                  <span>男</span>
                </label>
                <label class="radio-option">
                  <input type="radio" v-model="gender" value="female" class="form-radio" @change="onGenderChange" />
                  <span>女</span>
                </label>
              </div>
            </div>
          </div>
          <!-- 已选头像预览 -->
          <div class="photo-box" :class="{ 'photo-selected': selectedAvatar }">
            <template v-if="selectedAvatar">
              <img class="photo-preview" :src="avatarOptions.find(a => a.id === selectedAvatar)?.image ?? ''" :alt="avatarOptions.find(a => a.id === selectedAvatar)?.label ?? ''" />
            </template>
            <template v-else>
              <span>近期免冠</span>
              <span>一寸照片</span>
              <span class="photo-hint">（请在下方选择）</span>
            </template>
          </div>
        </div>

        <!-- 头像选择 -->
        <div class="form-row avatar-row">
          <label class="form-label">选择形象</label>
          <div class="form-value">
            <div class="avatar-grid">
              <div
                v-for="av in avatarOptions"
                :key="av.id"
                class="avatar-option"
                :class="{ selected: selectedAvatar === av.id }"
                @click="selectAvatarOption(av.id)"
              >
                <img class="avatar-thumb" :src="av.image" :alt="av.label" />
                <span class="avatar-label">{{ av.label }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 出身 -->
        <div class="form-row">
          <label class="form-label">入职途径</label>
          <div class="form-value">
            <div class="origin-grid">
              <label
                v-for="[key, config] in origins"
                :key="key"
                class="origin-option"
                :class="{ selected: origin === key }"
              >
                <input type="radio" v-model="origin" :value="key" class="sr-only" />
                <span class="origin-name">{{ config.label }}</span>
                <span class="origin-desc">{{ config.description }}</span>
              </label>
            </div>
          </div>
        </div>

        <!-- 特长 -->
        <div class="form-row">
          <label class="form-label">个人特长</label>
          <div class="form-value form-radios specialty-radios">
            <label
              v-for="[key, config] in specialties"
              :key="key"
              class="radio-option"
            >
              <input type="radio" v-model="specialty" :value="key" class="form-radio" />
              <span>{{ config.label }}</span>
            </label>
          </div>
        </div>

        <!-- 难度选择 -->
        <div class="form-row">
          <label class="form-label">难 度</label>
          <div class="form-value">
            <div class="difficulty-grid">
              <label
                v-for="[key, config] in difficulties"
                :key="key"
                class="difficulty-option"
                :class="[`difficulty-${key}`, { selected: difficulty === key, locked: key === 'hard' && !store.newGamePlusUnlocks.hardModeAvailable }]"
                @click="key === 'hard' && !store.newGamePlusUnlocks.hardModeAvailable ? null : undefined"
              >
                <input type="radio" v-model="difficulty" :value="key" class="sr-only"
                  :disabled="key === 'hard' && !store.newGamePlusUnlocks.hardModeAvailable" />
                <span class="difficulty-flavor">{{ config.flavor }}</span>
                <span class="difficulty-name">{{ config.label }}</span>
                <span class="difficulty-desc">{{ key === 'hard' && !store.newGamePlusUnlocks.hardModeAvailable ? '通关一次后解锁' : config.description }}</span>
              </label>
            </div>
          </div>
        </div>

        <!-- 注意事项 -->
        <div class="form-notice">
          注：上述信息将作为人事档案永久留存，请如实填写。
        </div>

        <!-- 提交按钮 -->
        <div class="form-actions">
          <button class="btn btn-secondary" @click="store.setPhase('menu')">
            上一步
          </button>
          <button
            class="btn btn-start-primary"
            :disabled="!name.trim() || !selectedAvatar || submitting"
            @click="handleSubmit"
          >
            提交组织审查 ▶
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.create-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-paper);
  padding: var(--space-6);
}

.form-wrapper {
  background: var(--color-paper-white);
  border: 2px solid var(--color-ink);
  max-width: 720px;
  width: 100%;
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.12), 0 20px 40px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.form-red-header {
  background: var(--color-primary);
  padding: 16px 24px;
  text-align: center;
}
.form-title {
  font-family: var(--font-headline);
  font-size: 34px;
  color: var(--color-paper);
  letter-spacing: 12px;
  padding-left: 12px;
  font-weight: 900;
}

.form-body {
  padding: 24px;
  transition: filter 0.3s;
}
.form-blur {
  filter: blur(2px);
  pointer-events: none;
}

/* 姓名+照片行 */
.form-row-photo {
  display: flex;
  gap: 24px;
  margin-bottom: 16px;
}
.form-fields-left {
  flex: 1;
}

.photo-box {
  width: 100px;
  height: 130px;
  border: 1px dashed var(--color-border-strong);
  background: var(--color-paper-warm);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-light);
  text-align: center;
  gap: 2px;
  flex-shrink: 0;
  overflow: hidden;
}
.photo-box.photo-selected {
  border-style: solid;
  border-color: var(--color-primary);
}
.photo-preview {
  width: 90px;
  height: 120px;
}
.photo-preview :deep(svg) {
  width: 100%;
  height: 100%;
}
.photo-hint {
  font-size: 12px;
  color: var(--color-ink-faint);
  margin-top: 4px;
}

/* 头像选择区 */
.avatar-row .form-value {
  display: block;
  padding: 12px 16px;
}
.avatar-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}
.avatar-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 6px;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: all 0.15s;
}
.avatar-option:hover {
  border-color: var(--color-border-mid);
  background: var(--color-paper-warm);
}
.avatar-option.selected {
  border-color: var(--color-primary);
  background: var(--color-primary-pale);
}
.avatar-thumb {
  width: 52px;
  height: 65px;
}
.avatar-thumb :deep(svg) {
  width: 100%;
  height: 100%;
}
.avatar-label {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-light);
  margin-top: 2px;
  text-align: center;
  white-space: nowrap;
}

/* 表格行 */
.form-row {
  display: flex;
  border-bottom: 1px solid var(--color-border-light);
  min-height: 48px;
  align-items: stretch;
  margin-bottom: 0;
}
.form-label {
  background: var(--color-paper-warm);
  font-family: var(--font-body);
  font-size: 19px;
  color: var(--color-ink);
  padding: 10px 16px;
  min-width: 100px;
  border-right: 1px solid var(--color-border-light);
  display: flex;
  align-items: center;
  letter-spacing: 4px;
  flex-shrink: 0;
}
.form-value {
  flex: 1;
  padding: 8px 16px;
  display: flex;
  align-items: center;
}

.form-radios {
  gap: 24px;
  flex-wrap: wrap;
}
.specialty-radios {
  gap: 16px;
}

.radio-option {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 19px;
  gap: 4px;
}

/* 出身选择 */
.origin-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 100%;
  padding: 8px 0;
}
.origin-option {
  border: 1px solid var(--color-border-mid);
  padding: 10px 12px;
  cursor: pointer;
  transition: all var(--transition-fast);
  background: var(--color-paper-white);
}
.origin-option:hover {
  border-color: var(--color-primary);
}
.origin-option.selected {
  border-color: var(--color-primary);
  background: var(--color-primary-pale);
  border-left: 3px solid var(--color-primary);
}
.origin-name {
  display: block;
  font-family: var(--font-headline);
  font-size: 19px;
  color: var(--color-ink);
  margin-bottom: 2px;
}
.origin-desc {
  display: block;
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--color-ink-light);
  line-height: 1.4;
}

/* 难度选择 */
.difficulty-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  width: 100%;
  padding: 8px 0;
}
.difficulty-option {
  border: 1px solid var(--color-border-mid);
  padding: 10px 12px;
  cursor: pointer;
  transition: all var(--transition-fast);
  background: var(--color-paper-white);
  text-align: center;
}
.difficulty-option:hover {
  border-color: var(--color-border-strong);
}
.difficulty-option.selected {
  border-left: 3px solid;
}
.difficulty-easy.selected {
  border-color: #2E7D32;
  background: rgba(46, 125, 50, 0.06);
}
.difficulty-normal.selected {
  border-color: var(--color-primary);
  background: var(--color-primary-pale);
}
.difficulty-hard.selected {
  border-color: #B8340A;
  background: rgba(184, 52, 10, 0.06);
}
.difficulty-option.locked {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
}
.difficulty-flavor {
  display: block;
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-faint);
  margin-bottom: 2px;
}
.difficulty-name {
  display: block;
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-ink);
  margin-bottom: 4px;
}
.difficulty-desc {
  display: block;
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-light);
  line-height: 1.4;
}

/* 注意事项 */
.form-notice {
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink-light);
  padding: 16px 0 8px;
  border-top: 1px solid var(--color-border-light);
  margin-top: 16px;
}

/* 按钮 */
.form-actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
}
.btn-start-primary {
  background: var(--color-primary);
  color: var(--color-paper);
  font-family: var(--font-headline);
  font-size: 19px;
  letter-spacing: 2px;
  padding: 12px 32px;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-start-primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
}
.btn-start-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 审查遮罩 */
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
  font-size: 19px;
  color: var(--color-primary);
  margin-top: 16px;
  letter-spacing: 2px;
}

/* 印章遮罩 */
.stamp-overlay {
  position: absolute;
  inset: 0;
  background: rgba(245, 240, 232, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

/* sr-only */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

@media (max-width: 600px) {
  .form-row-photo {
    flex-direction: column-reverse;
    align-items: center;
  }
  .origin-grid {
    grid-template-columns: 1fr;
  }
  .avatar-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .form-label {
    min-width: 80px;
    font-size: 16px;
    letter-spacing: 2px;
  }
}
</style>