import type { AIGameContext } from '../../types/ai'
import type { NarrativeMemory } from './narrativeMemory'

export function buildSystemPrompt(): string {
  return `你是一个中国体制内职场模拟游戏的事件生成器。你需要根据玩家当前状态生成一个游戏事件。

要求：
1. 事件必须真实反映中国体制内的工作场景
2. 事件必须与玩家所在部门的职能和业务紧密相关
3. 对话风格要贴近真实公务员日常
4. 提供2-4个选择，每个选择有不同的数值影响
5. 选择应有真实两难感，没有明显最优解
6. 数值变化范围：-15到+15之间
7. 参考玩家过去的选择历史生成相关联的事件，不要与已做选择矛盾
8. 参考"叙事记忆"部分，延续已建立的故事线
9. 引用玩家之前的具体决策和NPC关系变化
10. 让事件感觉像是之前选择的自然延续

你必须严格按以下JSON格式返回，不要有其他文字：
{
  "scene": "场景描述(30字内)",
  "dialogue": "NPC对话(100-200字)",
  "speaker": "说话人姓名",
  "speakerTitle": "说话人职务",
  "documentTitle": "公文标题(如：关于XXX的请示)",
  "choices": [
    {
      "text": "选择描述(20字内)",
      "effects": { "impression": 5, "health": -3 },
      "consequence": "选择后果描述(30-50字)"
    }
  ]
}`
}

export function buildUserPrompt(context: AIGameContext, memory?: NarrativeMemory): string {
  const lines = [
    `当前玩家：${context.playerName}，职级：${context.rankName}，所在部门：${context.department}`,
    `重要：请围绕${context.department}的实际业务场景生成事件`,
    `时间：${context.year}年${context.month}月`,
    `时代背景：${context.era}，政策热词：${context.policyHotword}`,
    `领导：${context.leaderName}（${context.leaderType}型）`,
    `状态：健康${context.stats.health} 政治${context.stats.political} 印象${context.stats.impression} 群众${context.stats.popularity} 团结${context.stats.teamwork} 能力${context.stats.ability} 政绩${context.stats.achievement} 风险${context.stats.risk}`,
    `个人状况：${context.stateDescription}`,
    `希望生成的事件类型：${context.eventCategory}`,
  ]
  if (context.recentEvents.length > 0) {
    lines.push(`最近事件：${context.recentEvents.join('、')}（请避免重复类似主题）`)
  }
  if (context.recentChoices && context.recentChoices.length > 0) {
    const choiceLines = context.recentChoices.map(c => {
      const tagStr = c.tags?.length ? `[${c.tags.join(',')}]` : ''
      return `${c.event}→${c.choice}${tagStr}`
    })
    lines.push(`玩家近期选择：${choiceLines.join('；')}（请基于这些选择生成关联事件）`)
  }
  if (memory) {
    lines.push('')
    lines.push('---叙事记忆---')
    lines.push(`玩家画像：${memory.playerArchetype}`)
    if (memory.keyThemes.length > 0) {
      lines.push(`核心主题：${memory.keyThemes.join('、')}`)
    }
    if (memory.npcSummary) {
      lines.push(`NPC关系：${memory.npcSummary}`)
    }
    if (memory.majorDecisions.length > 0) {
      lines.push(`重大决策：${memory.majorDecisions.join('；')}`)
    }
    if (memory.activeQuestHints.length > 0) {
      lines.push(`当前暗线：${memory.activeQuestHints.join('；')}`)
    }
  }
  return lines.join('\n')
}
