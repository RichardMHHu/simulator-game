import type { AIConfig, IAIProvider } from '../../types/ai'
import { OpenAICompatibleProvider } from './deepseekProvider'

let _cachedProvider: IAIProvider | null = null
let _cachedConfigKey = ''

function configKey(config: AIConfig): string {
  return `${config.provider}:${config.apiKey}:${config.baseUrl || ''}`
}

/**
 * 创建AI服务提供者（带缓存）
 * 所有支持的provider (deepseek/spark/doubao/kimi) 都使用OpenAI兼容格式
 */
export function createAIProvider(config: AIConfig): IAIProvider {
  const key = configKey(config)
  if (_cachedProvider && _cachedConfigKey === key) return _cachedProvider
  _cachedProvider = new OpenAICompatibleProvider(config)
  _cachedConfigKey = key
  return _cachedProvider
}
