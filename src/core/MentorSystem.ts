// ==========================================
// v2.0: AI Mentor System (老王的智慧)
// Conservative advisor NPC powered by local logic + optional AI
// ==========================================

import type { GameState } from '../types/game'
import type { AIConfig } from '../types/ai'
import { OpenAICompatibleProvider } from '../services/ai/deepseekProvider'

export interface MentorResponse {
  advice: string
  mood: '关心' | '担忧' | '欣慰' | '感慨' | '严肃'
}

/**
 * Get mentor advice with AI enhancement. Falls back to local on failure.
 */
export async function getMentorAdvice(state: GameState, aiConfig?: AIConfig): Promise<MentorResponse> {
  if (aiConfig?.enabled && aiConfig.apiKey) {
    try {
      const provider = new OpenAICompatibleProvider(aiConfig)
      const result = await provider.getMentorAdvice(state)
      return { advice: result.advice, mood: result.mood as MentorResponse['mood'] }
    } catch (e) {
      console.warn('[MentorSystem] AI generation failed, falling back to local:', e)
    }
  }
  return { advice: getMentorAdviceLocal(state), mood: inferMood(state) }
}

/**
 * Infer mentor mood from game state for local mode.
 */
function inferMood(state: GameState): MentorResponse['mood'] {
  const s = state.player.stats
  const h = state.player.hidden
  if (s.risk > 60 || h.discipline > 40) return '担忧'
  if (s.health < 35 || h.burnout > 65) return '关心'
  if (s.impression > 65 && s.achievement > 60) return '欣慰'
  if (state.player.yearsInRank >= 4) return '感慨'
  return '关心'
}

/**
 * Generate conservative advice from Wang Jianguo based on current state.
 * Local fallback — no AI needed. Advice is intentionally conservative.
 */
export function getMentorAdviceLocal(state: GameState): string {
  const s = state.player.stats
  const h = state.player.hidden
  const advices: string[] = []

  // Critical warnings first
  if (s.risk > 60) {
    advices.push('年轻人啊，你这风险指数太高了。我跟你说，当年老赵就是不听劝，非要冒进，结果呢？唉……最近一定要低调，少掺和那些有的没的。')
  }
  if (s.health < 35) {
    advices.push('身体是革命的本钱，你看你这脸色，不行啊。我当年也是拼命三郎，结果四十岁就落下一身毛病。听老王一句劝，该歇歇了。')
  }
  if (h.burnout > 65) {
    advices.push('你这状态不对劲，我看着都累。别硬撑，该请假请假。单位离了谁都转，但你的身体垮了可没人替你扛。')
  }
  if (h.family < 35) {
    advices.push('最近回家多吗？家里人怎么说？我跟你讲，干了二十年我最后悔的就是没多陪陪家人。工作永远干不完，但孩子长大就一次。')
  }

  // Stat-based suggestions
  if (s.impression < 30) {
    advices.push('领导对你印象不太好啊，你得想想办法。最简单的，多汇报，让领导知道你在干活。别闷头干，干了没人知道等于白干。')
  }
  if (s.popularity < 30) {
    advices.push('群众基础太差了。你平时跟同事走动走动，别老一个人待着。食堂吃饭的时候多跟人聊聊，关系都是这么处出来的。')
  }
  if (s.political < 35) {
    advices.push('政治学习要跟上啊。现在上面查得严，开会发言得有水平。多看看文件，多记几个关键词，别到时候被点名答不上来。')
  }
  if (h.discipline > 40) {
    advices.push('你最近是不是做了什么出格的事？纪委那边好像有动静……我劝你啊，最近规规矩矩的，别给人留把柄。')
  }

  // General situation assessment
  if (advices.length === 0) {
    const era = state.era
    if (era === 'anti_corruption') {
      advices.push('现在这个形势，两个字——谨慎。别贪功，别冒进，稳稳当当把本职工作做好。等这阵风过去了再说。')
    } else if (era === 'digital') {
      advices.push('现在搞什么数字化，我老王是看不太懂。不过你年轻，这是你们的机会。但记住，技术是工具，关系才是根本。')
    } else {
      advices.push('总体来说你现在状态还行。稳中求进吧，不要冒险。把手头的活干好，等机会来了自然就是你的。急不来的。')
    }
  }

  // Pick 1-2 pieces of advice
  const selected = advices.slice(0, Math.min(2, advices.length))
  return selected.join('\n\n')
}

/**
 * Build context string for AI mentor prompt.
 * Used when AI is enabled to generate more nuanced advice.
 */
export function formatMentorContext(state: GameState): string {
  const s = state.player.stats
  const h = state.player.hidden
  const parts: string[] = [
    `玩家：${state.player.name}，${state.player.department}`,
    `职级：${state.player.rankId}，在当前职级已${state.player.yearsInRank}年`,
    `时代：${state.era}，政策热词：${state.policyHotword}`,
    `领导：${state.leader.name}（${state.leader.type}型），任期${state.leader.tenure}月`,
    '',
    `核心数值：健康${s.health} 政治${s.political} 印象${s.impression} 群众${s.popularity}`,
    `        团结${s.teamwork} 能力${s.ability} 政绩${s.achievement} 风险${s.risk}`,
    `隐藏数值：疲劳${h.burnout} 人脉${h.network} 组织部${h.orgScore} 家庭${h.family} 心态${h.mentality}`,
  ]

  // Recent events
  const recentEvents = state.eventLog.slice(-3)
  if (recentEvents.length > 0) {
    parts.push('', '最近发生的事：')
    recentEvents.forEach(e => parts.push(`  - ${e.title}: ${e.choiceText}`))
  }

  return parts.join('\n')
}
