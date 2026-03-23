import type { AIConfig, IAIProvider } from '../../types/ai'
import { OpenAICompatibleProvider } from './deepseekProvider'

/**
 * 创建AI服务提供者
 * 所有支持的provider (deepseek/spark/doubao/kimi) 都使用OpenAI兼容格式
 */
export function createAIProvider(config: AIConfig): IAIProvider {
  return new OpenAICompatibleProvider(config)
}
