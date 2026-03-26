<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { createAIProvider } from '../../services/ai/aiFactory'
import type { AIProviderType } from '../../types/ai'

const store = useGameStore()
const settings = useSettingsStore()

const apiProvider = ref<AIProviderType>('deepseek')
const apiKey = ref('')
const baseUrl = ref('')
const showKey = ref(false)
const testStatus = ref<'idle' | 'testing' | 'success' | 'failed'>('idle')
const timers: ReturnType<typeof setTimeout>[] = []

onUnmounted(() => { timers.forEach(clearTimeout) })
const saveMessage = ref('')

// Display settings
const fontSize = ref(localStorage.getItem('gov_sim_font_size') || 'medium')
const animSpeed = ref(localStorage.getItem('gov_sim_anim_speed') || 'normal')

function applyFontSize() {
  localStorage.setItem('gov_sim_font_size', fontSize.value)
  const sizes: Record<string, string> = { small: '14px', medium: '16px', large: '18px' }
  document.documentElement.style.setProperty('--base-font-size', sizes[fontSize.value] || '16px')
}
function applyAnimSpeed() {
  localStorage.setItem('gov_sim_anim_speed', animSpeed.value)
  const durations: Record<string, string> = { fast: '0.15s', normal: '0.3s', slow: '0.6s' }
  document.documentElement.style.setProperty('--anim-duration', durations[animSpeed.value] || '0.3s')
}
function confirmClearData() {
  if (confirm('确定要清除所有游戏数据吗？此操作不可撤销！存档、成就、结局档案将全部丢失。')) {
    localStorage.clear()
    location.reload()
  }
}

const placeholderMap = {
  deepseek: 'sk-...',
  spark: 'apikey:apisecret',
  doubao: 'sk-...',
  kimi: 'sk-...',
}
const keyPlaceholder = computed(() => placeholderMap[apiProvider.value])

onMounted(() => {
  apiProvider.value = settings.aiConfig.provider
  apiKey.value = settings.aiConfig.apiKey
  baseUrl.value = settings.aiConfig.baseUrl || ''
})

function goBack() {
  const prev = store.state.previousPhase
  store.state.previousPhase = null
  store.setPhase(prev && prev !== 'settings' ? prev : 'menu')
}

function saveConfig() {
  settings.updateConfig({
    provider: apiProvider.value,
    apiKey: apiKey.value.trim(),
    baseUrl: baseUrl.value.trim(),
  })
  saveMessage.value = '配置已保存'
  timers.push(setTimeout(() => { saveMessage.value = '' }, 2000))
}

async function testConnection() {
  if (!apiKey.value.trim()) {
    testStatus.value = 'failed'
    return
  }
  testStatus.value = 'testing'
  try {
    const provider = createAIProvider({
      provider: apiProvider.value,
      apiKey: apiKey.value.trim(),
      model: settings.aiConfig.model,
      baseUrl: baseUrl.value.trim(),
      enabled: true,
    })
    const ok = await provider.testConnection()
    testStatus.value = ok ? 'success' : 'failed'
  } catch {
    testStatus.value = 'failed'
  }
  timers.push(setTimeout(() => { testStatus.value = 'idle' }, 3000))
}
</script>

<template>
  <div class="settings-screen">
    <div class="settings-card paper-card-formal animate-slide-up">
      <div class="settings-header">
        <h2>系统管理员配置端</h2>
      </div>

      <div class="settings-meta">
        <span>内部参考编号：SYS-CONFIG-2026</span>
        <span>机密等级：★★★☆☆</span>
      </div>

      <div class="settings-body">
        <div class="setting-group">
          <label class="setting-label">AI决策引擎</label>
          <div class="setting-radios">
            <label class="radio-option">
              <input type="radio" v-model="apiProvider" value="deepseek" class="form-radio" />
              <span>DeepSeek（深度求索）</span>
            </label>
            <label class="radio-option">
              <input type="radio" v-model="apiProvider" value="spark" class="form-radio" />
              <span>星火（讯飞）</span>
            </label>
            <label class="radio-option">
              <input type="radio" v-model="apiProvider" value="doubao" class="form-radio" />
              <span>豆包（字节跳动）</span>
            </label>
            <label class="radio-option">
              <input type="radio" v-model="apiProvider" value="kimi" class="form-radio" />
              <span>Kimi（月之暗面）</span>
            </label>
          </div>
        </div>

        <div class="setting-group">
          <label class="setting-label">接入密钥（保密）</label>
          <div class="key-input-wrapper">
            <input
              v-model="apiKey"
              :type="showKey ? 'text' : 'password'"
              class="form-input"
              :placeholder="keyPlaceholder"
            />
            <button class="btn-eye" @click="showKey = !showKey">
              {{ showKey ? '🙈' : '👁' }}
            </button>
          </div>
          <p class="key-security-note">API Key 仅保存在浏览器本地，不会上传到任何服务器。请勿在公共设备上保存密钥。</p>
        </div>

        <div class="setting-group">
          <label class="setting-label">自定义接口地址（选填）</label>
          <input
            v-model="baseUrl"
            type="text"
            class="form-input"
            placeholder="https://api.example.com/v1"
          />
        </div>

        <p class="setting-note">
          注：如不配置AI密钥，游戏将使用本地预设事件库，不影响核心游戏体验。
        </p>

        <div v-if="saveMessage" class="save-feedback success">{{ saveMessage }}</div>
      </div>

      <div class="settings-footer">
        <div class="footer-primary">
          <button class="btn btn-secondary" @click="goBack">返回</button>
          <div class="footer-actions">
            <button
              class="btn btn-secondary"
              :disabled="!apiKey.trim() || testStatus === 'testing'"
              @click="testConnection"
            >
              {{ testStatus === 'testing' ? '测试中…' : '测试连接' }}
            </button>
            <span v-if="testStatus === 'success'" class="test-result test-ok">连接成功</span>
            <span v-if="testStatus === 'failed'" class="test-result test-fail">连接失败</span>
            <button class="btn btn-primary" @click="saveConfig">保存配置</button>
          </div>
        </div>

        <hr class="settings-divider" />

        <div class="setting-group">
          <label class="setting-label">显示设置</label>
          <div class="setting-row">
            <span>文字大小</span>
            <select v-model="fontSize" class="form-select" @change="applyFontSize">
              <option value="small">小</option>
              <option value="medium">中（默认）</option>
              <option value="large">大</option>
            </select>
          </div>
          <div class="setting-row">
            <span>动画速度</span>
            <select v-model="animSpeed" class="form-select" @change="applyAnimSpeed">
              <option value="fast">快</option>
              <option value="normal">正常（默认）</option>
              <option value="slow">慢</option>
            </select>
          </div>
        </div>

        <div class="setting-group">
          <label class="setting-label">数据管理</label>
          <button class="btn btn-danger btn-sm" @click="confirmClearData">清除所有游戏数据</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-paper);
  padding: var(--space-6);
}
.settings-card {
  max-width: 560px;
  width: 100%;
}
.settings-header {
  background: var(--color-ink);
  padding: var(--space-4) var(--space-6);
}
.settings-header h2 {
  font-family: var(--font-headline);
  font-size: 24px;
  color: var(--color-paper);
  letter-spacing: 3px;
}
.settings-meta {
  padding: var(--space-3) var(--space-6);
  display: flex;
  justify-content: space-between;
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink-light);
  border-bottom: 1px solid var(--color-border-light);
}
.settings-body {
  padding: var(--space-6);
}
.setting-group {
  margin-bottom: var(--space-6);
}
.setting-label {
  display: block;
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-ink);
  letter-spacing: 1px;
  margin-bottom: var(--space-3);
}
.setting-radios {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.radio-option {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 19px;
  gap: 6px;
}
.key-input-wrapper {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.key-input-wrapper .form-input {
  flex: 1;
}
.settings-divider {
  border: none;
  border-top: 1px dashed var(--color-border-mid);
  margin: var(--space-4) 0;
}
.setting-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-1) 0;
  font-size: 15px;
}
.form-select {
  padding: 4px 8px;
  border: 1px solid var(--color-border-mid);
  background: var(--color-paper);
  font-family: var(--font-body);
  font-size: 14px;
}
.btn-danger {
  background: #C62828;
  color: white;
  border: none;
  padding: 6px 16px;
  cursor: pointer;
  font-size: 14px;
}
.btn-danger:hover { background: #B71C1C; }
.key-security-note {
  font-size: 12px;
  color: var(--color-ink-light);
  margin-top: var(--space-1);
}
.btn-eye {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 24px;
  padding: 4px;
}
.setting-note {
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink-light);
  padding: var(--space-3);
  background: var(--color-paper-warm);
  border-left: 3px solid var(--color-gold);
}
.settings-footer {
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--color-border-light);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.footer-primary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
}
.footer-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}
.test-result {
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 700;
}
.test-ok { color: #2E7D32; }
.test-fail { color: #CC0000; }
.save-feedback {
  margin-top: var(--space-3);
  padding: var(--space-2) var(--space-3);
  font-family: var(--font-headline);
  font-size: 15px;
  text-align: center;
  letter-spacing: 1px;
}
.save-feedback.success {
  color: #2E7D32;
  background: rgba(46, 125, 50, 0.08);
  border: 1px solid rgba(46, 125, 50, 0.2);
}
</style>
