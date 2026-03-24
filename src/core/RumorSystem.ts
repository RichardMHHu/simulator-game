// ==========================================
// v2.0: Rumor System (小道消息)
// Generates true/false/half-true rumors based on game state
// AI-enhanced mode uses DeepSeek for personalized rumors
// ==========================================

import type { GameState, Rumor } from '../types/game'
import type { AIConfig } from '../types/ai'
import { OpenAICompatibleProvider } from '../services/ai/deepseekProvider'

interface RumorTemplate {
  text: (state: GameState) => string
  truthCheck: (state: GameState) => 'true' | 'false' | 'half'
  relatedSystem: string
}

const RUMOR_TEMPLATES: RumorTemplate[] = [
  // Leader-related
  {
    text: (s) => `听说${s.leader.name}快要调走了，上面已经在物色新人选了。`,
    truthCheck: (s) => s.leader.tenure > s.leader.maxTenure * 0.7 ? 'true' : 'false',
    relatedSystem: 'leader',
  },
  {
    text: () => '据说上面对咱们单位领导班子不太满意，可能要大换血。',
    truthCheck: (s) => s.leader.tenure > s.leader.maxTenure * 0.85 ? 'true' : s.leader.tenure > s.leader.maxTenure * 0.5 ? 'half' : 'false',
    relatedSystem: 'leader',
  },
  {
    text: (s) => `有人说${s.leader.name}最近在考察年轻干部，可能要提拔人。`,
    truthCheck: (s) => s.player.yearsInRank >= 2 ? 'half' : 'false',
    relatedSystem: 'promotion',
  },
  // NPC-related
  {
    text: (s) => {
      const activeNpc = s.npcs.find(n => n.isActive)
      return activeNpc ? `听说${activeNpc.name}最近跟领导走得很近，可能要提拔了。` : '听说有同事要被提拔了。'
    },
    truthCheck: (s) => {
      const npc = s.npcs.find(n => n.isActive && n.currentRankLevel < 7)
      return npc && Math.random() > 0.5 ? 'half' : 'false'
    },
    relatedSystem: 'npc',
  },
  {
    text: (s) => {
      const npc = s.npcs.find(n => n.isActive && n.relationship < 0)
      return npc ? `有人说${npc.name}在背后说你坏话，你要小心点。` : '有人在背后议论你，具体说了什么不清楚。'
    },
    truthCheck: (s) => {
      const npc = s.npcs.find(n => n.isActive && n.relationship < -20)
      return npc ? 'true' : 'false'
    },
    relatedSystem: 'npc',
  },
  // Era/Policy-related
  {
    text: () => '听说纪委要来巡视了，最近大家都在收拾办公室。',
    truthCheck: (s) => s.era === 'anti_corruption' || s.time.month === 9 ? 'true' : 'false',
    relatedSystem: 'era',
  },
  {
    text: () => '据说上面要搞数字化改革，以后很多事都要上系统了。',
    truthCheck: (s) => s.era === 'digital' || s.player.totalMonths > 200 ? 'true' : 'half',
    relatedSystem: 'era',
  },
  {
    text: () => '有人说下个月要搞民主评议，大家互相打分。',
    truthCheck: (s) => s.time.month >= 10 ? 'true' : 'false',
    relatedSystem: 'review',
  },
  // Faction-related
  {
    text: (s) => `据说${s.factions.a.name}和${s.factions.b.name}的关系越来越紧张了。`,
    truthCheck: (s) => s.factions.relationship === 'hostile' ? 'true' : s.factions.relationship === 'competitive' ? 'half' : 'false',
    relatedSystem: 'faction',
  },
  {
    text: () => '听说最近有个重大项目要上马，谁负责谁就能出政绩。',
    truthCheck: (s) => s.time.month <= 3 || s.time.month === 10 ? 'half' : 'false',
    relatedSystem: 'project',
  },
  // Player-related
  {
    text: () => '有人说组织部对你印象不错，可能会重点培养。',
    truthCheck: (s) => s.player.hidden.orgScore > 65 ? 'true' : s.player.hidden.orgScore > 50 ? 'half' : 'false',
    relatedSystem: 'promotion',
  },
  {
    text: () => '据说你上次的工作报告被上级领导看到了，评价不错。',
    truthCheck: (s) => s.player.stats.achievement > 60 ? 'true' : 'false',
    relatedSystem: 'achievement',
  },
  {
    text: () => '听说单位要精简编制，可能有人要被调走。',
    truthCheck: (s) => s.era === 'transition' ? 'true' : 'false',
    relatedSystem: 'era',
  },
  {
    text: () => '有人说今年考核指标提高了，优秀名额更少了。',
    truthCheck: (s) => s.time.month >= 9 ? 'half' : 'false',
    relatedSystem: 'review',
  },
  {
    text: (s) => `据说${s.player.department}要来新人了，是个有背景的。`,
    truthCheck: () => Math.random() > 0.6 ? 'half' : 'false',
    relatedSystem: 'npc',
  },
]

/**
 * Generate 2-3 local rumors based on current game state.
 * Distribution: ~60% true, ~30% false, ~10% half-true
 */
export function generateLocalRumors(state: GameState): Rumor[] {
  const count = 2 + (Math.random() > 0.5 ? 1 : 0)
  const shuffled = [...RUMOR_TEMPLATES].sort(() => Math.random() - 0.5)
  const selected = shuffled.slice(0, count)

  return selected.map((template, i) => ({
    id: `rumor_${state.player.totalMonths}_${i}`,
    text: template.text(state),
    truthLevel: template.truthCheck(state),
    verified: false,
    month: state.player.totalMonths,
    relatedSystem: template.relatedSystem,
  }))
}

/**
 * Generate rumors with AI enhancement. Falls back to local on failure.
 */
export async function generateRumors(state: GameState, aiConfig?: AIConfig): Promise<Rumor[]> {
  if (aiConfig?.enabled && aiConfig.apiKey) {
    try {
      const provider = new OpenAICompatibleProvider(aiConfig)
      return await provider.generateRumors(state)
    } catch (e) {
      console.warn('[RumorSystem] AI generation failed, falling back to local:', e)
    }
  }
  return generateLocalRumors(state)
}

/**
 * Verify a rumor — checks its truth level and returns result text.
 */
export function verifyRumor(rumorId: string, state: GameState): { verified: boolean; result: string } {
  const rumor = state.rumors.find(r => r.id === rumorId)
  if (!rumor) return { verified: false, result: '找不到这条消息。' }

  rumor.verified = true

  switch (rumor.truthLevel) {
    case 'true':
      return { verified: true, result: '经过多方打听，这个消息基本属实。' }
    case 'false':
      return { verified: true, result: '查证后发现，这只是捕风捉影的谣言。' }
    case 'half':
      return { verified: true, result: '这个消息半真半假，核心信息有出入。' }
  }
}
