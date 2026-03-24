import type { AIConfig, AIGameContext, IAIProvider } from '../../types/ai'
import type { AIDialogueResponse } from '../../types/events'
import type { StatKey, GameState, Rumor } from '../../types/game'
import { STAT_CONFIG } from '../../types/game'
import { buildSystemPrompt, buildUserPrompt, buildRumorSystemPrompt, buildRumorUserPrompt, buildMentorSystemPrompt, buildMentorUserPrompt, buildNPCDialogueSystemPrompt, buildNPCDialogueUserPrompt, buildPoliticalIntrigueSystemPrompt, buildPoliticalIntrigueUserPrompt } from './promptBuilder'

const DEFAULT_URLS: Record<string, string> = {
  deepseek: 'https://api.deepseek.com/v1',
  spark: 'https://spark-api-open.xf-yun.com/v1',
  doubao: 'https://ark.cn-beijing.volces.com/api/v3',
  kimi: 'https://api.moonshot.cn/v1',
}

export class OpenAICompatibleProvider implements IAIProvider {
  name: string
  private config: AIConfig
  private baseUrl: string

  constructor(config: AIConfig) {
    this.name = config.provider
    this.config = config
    this.baseUrl = config.baseUrl?.trim() || DEFAULT_URLS[config.provider] || DEFAULT_URLS.deepseek
  }

  async generateDialogue(context: AIGameContext): Promise<AIDialogueResponse> {
    const content = await this.chatCompletion(
      buildSystemPrompt(),
      buildUserPrompt(context, context.narrativeMemory),
      1024,
    )
    return this.parseResponse(content)
  }

  async testConnection(): Promise<boolean> {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [{ role: 'user', content: '请回复"连接成功"' }],
          max_tokens: 20,
        }),
        signal: controller.signal,
      })
      return response.ok
    } catch {
      return false
    } finally {
      clearTimeout(timeout)
    }
  }

  async generateRumors(state: GameState): Promise<Rumor[]> {
    const content = await this.chatCompletion(
      buildRumorSystemPrompt(),
      buildRumorUserPrompt(state),
      512,
    )

    let jsonStr = content.trim()
    const codeBlockMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (codeBlockMatch) jsonStr = codeBlockMatch[1].trim()

    const parsed = JSON.parse(jsonStr)
    if (!parsed.rumors || !Array.isArray(parsed.rumors)) {
      throw new Error('Invalid AI rumor response')
    }

    return parsed.rumors.slice(0, 3).map((r: any, i: number) => ({
      id: `ai_rumor_${state.player.totalMonths}_${i}`,
      text: String(r.text || '').slice(0, 80),
      truthLevel: ['true', 'false', 'half'].includes(r.truthLevel) ? r.truthLevel : 'half',
      verified: false,
      month: state.player.totalMonths,
      relatedSystem: r.relatedSystem || 'unknown',
    }))
  }

  async getMentorAdvice(state: GameState): Promise<{ advice: string; mood: string }> {
    const content = await this.chatCompletion(
      buildMentorSystemPrompt(),
      buildMentorUserPrompt(state),
      512,
    )

    let jsonStr = content.trim()
    const codeBlockMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (codeBlockMatch) jsonStr = codeBlockMatch[1].trim()

    const parsed = JSON.parse(jsonStr)
    return {
      advice: String(parsed.advice || '稳中求进吧，年轻人。').slice(0, 400),
      mood: ['关心', '担忧', '欣慰', '感慨', '严肃'].includes(parsed.mood) ? parsed.mood : '关心',
    }
  }

  async generateNPCDialogue(
    npcName: string, personality: string, relationship: number, state: GameState,
  ): Promise<{ scene: string; dialogue: string; mood: string }> {
    const content = await this.chatCompletion(
      buildNPCDialogueSystemPrompt(),
      buildNPCDialogueUserPrompt(npcName, personality, relationship, state),
      512,
    )
    let jsonStr = content.trim()
    const codeBlockMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (codeBlockMatch) jsonStr = codeBlockMatch[1].trim()
    const parsed = JSON.parse(jsonStr)
    return {
      scene: String(parsed.scene || '').slice(0, 30),
      dialogue: String(parsed.dialogue || '').slice(0, 200),
      mood: parsed.mood || 'neutral',
    }
  }

  async generatePoliticalIntrigue(state: GameState): Promise<AIDialogueResponse> {
    const content = await this.chatCompletion(
      buildPoliticalIntrigueSystemPrompt(),
      buildPoliticalIntrigueUserPrompt(state),
      1024,
    )
    return this.parseResponse(content)
  }

  /**
   * Shared chat completion call used by all AI methods.
   */
  private async chatCompletion(systemPrompt: string, userPrompt: string, maxTokens: number): Promise<string> {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.85,
          max_tokens: maxTokens,
        }),
        signal: controller.signal,
      })

      if (!response.ok) {
        const errBody = await response.text().catch(() => '')
        throw new Error(`API error ${response.status}: ${errBody.slice(0, 200)}`)
      }

      const data = await response.json()
      const content = data.choices?.[0]?.message?.content
      if (!content) throw new Error('Empty response from AI')
      return content
    } finally {
      clearTimeout(timeout)
    }
  }

  private parseResponse(raw: string): AIDialogueResponse {
    // 尝试从markdown代码块中提取JSON
    let jsonStr = raw.trim()
    const codeBlockMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (codeBlockMatch) {
      jsonStr = codeBlockMatch[1].trim()
    }

    const parsed = JSON.parse(jsonStr)

    // 验证必需字段
    if (!parsed.scene || !parsed.dialogue || !parsed.choices || !Array.isArray(parsed.choices)) {
      throw new Error('Invalid AI response structure')
    }

    // 过滤非法stat key并限制数值范围
    for (const choice of parsed.choices) {
      if (choice.effects) {
        const validEffects: Partial<Record<StatKey, number>> = {}
        for (const [key, val] of Object.entries(choice.effects)) {
          if (key in STAT_CONFIG && typeof val === 'number') {
            validEffects[key as StatKey] = Math.max(-15, Math.min(15, val))
          }
        }
        choice.effects = validEffects
      }
    }

    return {
      scene: String(parsed.scene).slice(0, 50),
      dialogue: String(parsed.dialogue).slice(0, 300),
      speaker: String(parsed.speaker || '同事'),
      speakerTitle: String(parsed.speakerTitle || ''),
      documentTitle: String(parsed.documentTitle || '关于日常工作事项的请示'),
      choices: parsed.choices.slice(0, 4).map((c: any) => ({
        text: String(c.text || '').slice(0, 30),
        effects: c.effects || {},
        consequence: String(c.consequence || '').slice(0, 100),
      })),
    }
  }
}
