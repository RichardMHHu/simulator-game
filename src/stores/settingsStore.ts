import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AIConfig } from '../types/ai'
import { DEFAULT_MODELS } from '../types/ai'

const SETTINGS_KEY = 'gov_sim_settings'

function createDefaultConfig(): AIConfig {
  return {
    provider: 'deepseek',
    apiKey: '',
    model: DEFAULT_MODELS.deepseek,
    baseUrl: '',
    enabled: false,
  }
}

export const useSettingsStore = defineStore('settings', () => {
  const aiConfig = ref<AIConfig>(loadFromStorage())

  function loadFromStorage(): AIConfig {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        return { ...createDefaultConfig(), ...parsed }
      }
    } catch { /* ignore */ }
    return createDefaultConfig()
  }

  function saveToStorage() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(aiConfig.value))
  }

  function updateConfig(config: Partial<AIConfig>) {
    Object.assign(aiConfig.value, config)
    if (config.provider) {
      aiConfig.value.model = DEFAULT_MODELS[config.provider]
    }
    aiConfig.value.enabled = !!aiConfig.value.apiKey
    saveToStorage()
  }

  function clearConfig() {
    aiConfig.value = createDefaultConfig()
    saveToStorage()
  }

  return {
    aiConfig,
    updateConfig,
    clearConfig,
  }
})
