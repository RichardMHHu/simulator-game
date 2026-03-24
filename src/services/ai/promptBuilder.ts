import type { AIGameContext } from '../../types/ai'
import type { GameState } from '../../types/game'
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

/**
 * Build system prompt for AI rumor generation.
 */
export function buildRumorSystemPrompt(): string {
  return `你是一个中国体制内职场模拟游戏的"小道消息"生成器。你需要根据玩家当前状态生成2-3条真假参半的办公室传闻。

要求：
1. 每条传闻都是体制内常见的办公室八卦风格
2. 传闻必须与当前游戏状态（时代、领导、NPC关系等）相关
3. 每条传闻有真假标记：true(基本属实)、false(纯属谣言)、half(半真半假)
4. 语气要像同事在茶水间悄悄跟你说的
5. 传闻不超过50字

你必须严格按以下JSON格式返回，不要有其他文字：
{
  "rumors": [
    { "text": "传闻内容", "truthLevel": "true|false|half", "relatedSystem": "leader|npc|era|promotion|faction" }
  ]
}`
}

/**
 * Build user prompt for AI rumor generation.
 */
export function buildRumorUserPrompt(state: GameState): string {
  const lines = [
    `当前时代：${state.era}，政策热词：${state.policyHotword}`,
    `领导：${state.leader.name}（${state.leader.type}型），任期${state.leader.tenure}/${state.leader.maxTenure}月`,
    `玩家：${state.player.name}，${state.player.department}，${state.player.rankId}`,
    `核心数值：印象${state.player.stats.impression} 群众${state.player.stats.popularity} 政绩${state.player.stats.achievement} 风险${state.player.stats.risk}`,
  ]

  const activeNpcs = state.npcs.filter(n => n.isActive).slice(0, 3)
  if (activeNpcs.length > 0) {
    lines.push(`活跃NPC：${activeNpcs.map(n => `${n.name}(好感${n.relationship})`).join('、')}`)
  }

  if (state.factions.a && state.factions.b) {
    lines.push(`派系：${state.factions.a.name} vs ${state.factions.b.name}（关系：${state.factions.relationship}）`)
  }

  lines.push(`请生成2-3条与当前状态相关的传闻。`)
  return lines.join('\n')
}

/**
 * Build system prompt for AI mentor (老王) dialogue.
 */
export function buildMentorSystemPrompt(): string {
  return `你是一个中国体制内职场模拟游戏中的NPC"老王"——一个在机关干了二十多年的老同志。你性格温和、经验丰富、说话带着老一辈公务员的特点。

角色特征：
1. 说话像真正的老干部：爱用"我跟你说""我当年""听老王一句劝"
2. 建议偏保守，但很实在
3. 会引用自己或别人的"教训"
4. 有时候会感慨几句人生
5. 语气亲切但不失分寸，像个靠谱的老前辈

你必须严格按以下JSON格式返回，不要有其他文字：
{
  "advice": "老王的建议（150-250字，可以分成1-2段）",
  "mood": "关心|担忧|欣慰|感慨|严肃"
}`
}

/**
 * Build user prompt for AI mentor dialogue.
 */
export function buildMentorUserPrompt(state: GameState): string {
  const s = state.player.stats
  const h = state.player.hidden
  const lines = [
    `玩家：${state.player.name}，${state.player.department}，职级${state.player.rankId}，在当前职级已${state.player.yearsInRank}年`,
    `时代：${state.era}`,
    `核心数值：健康${s.health} 政治${s.political} 印象${s.impression} 群众${s.popularity} 团结${s.teamwork} 能力${s.ability} 政绩${s.achievement} 风险${s.risk}`,
    `隐藏数值：疲劳${h.burnout} 人脉${h.network} 组织部评价${h.orgScore} 家庭${h.family} 心态${h.mentality} 纪委关注${h.discipline}`,
  ]

  // Highlight critical issues
  const criticals: string[] = []
  if (s.risk > 60) criticals.push('风险极高')
  if (s.health < 35) criticals.push('健康堪忧')
  if (h.burnout > 65) criticals.push('严重疲劳')
  if (h.family < 35) criticals.push('家庭关系紧张')
  if (h.discipline > 40) criticals.push('纪委关注中')
  if (s.impression < 30) criticals.push('领导印象差')
  if (criticals.length > 0) {
    lines.push(`⚠️ 当前危险信号：${criticals.join('、')}`)
  }

  const recentEvents = state.eventLog.slice(-3)
  if (recentEvents.length > 0) {
    lines.push('最近发生的事：')
    recentEvents.forEach(e => lines.push(`  - ${e.title}: ${e.choiceText}`))
  }

  lines.push('请以老王的口吻给出建议。')
  return lines.join('\n')
}

/**
 * Build system prompt for AI NPC dialogue generation.
 */
export function buildNPCDialogueSystemPrompt(): string {
  return `你是一个中国体制内职场模拟游戏的NPC对话生成器。你需要根据NPC的性格和当前关系，生成一段自然的NPC主动找玩家说话的场景。

NPC性格类型：
- ambitious（野心家）：说话有目的性，经常暗示竞争和机会
- social_butterfly（交际花）：热情开朗，喜欢分享八卦和消息
- veteran（老油条）：说话慢条斯理，常用"当年我……"句式
- connected（关系户）：爱炫耀人脉，说话暗含优越感
- writer（笔杆子）：寡言少语，偶尔说出有深度的话
- schemer（城府深）：说话笑面虎风格，言外之意多
- principled（原则派）：直来直去，有时候让人不舒服
- zen（佛系）：淡然处之，偶尔有哲理性发言

要求：
1. 对话风格要贴合NPC性格
2. 根据关系好坏调整语气（好感度高=亲近，低=疏远/敌对）
3. 嵌入游戏当前时代背景和政策热词
4. 对话不超过150字

你必须严格按以下JSON格式返回：
{
  "scene": "场景描述(20字内)",
  "dialogue": "NPC的话(100-150字)",
  "mood": "friendly|neutral|hostile|conspiratorial"
}`
}

/**
 * Build user prompt for NPC dialogue.
 */
export function buildNPCDialogueUserPrompt(
  npcName: string,
  personality: string,
  relationship: number,
  state: GameState,
): string {
  const relLabel = relationship >= 60 ? '好友' : relationship >= 30 ? '友善' : relationship >= 0 ? '普通' : relationship >= -30 ? '冷淡' : '敌对'
  const lines = [
    `NPC：${npcName}，性格：${personality}，与玩家关系：${relLabel}（${relationship}）`,
    `玩家：${state.player.name}，${state.player.department}，${state.player.rankId}`,
    `时代：${state.era}，政策热词：${state.policyHotword}`,
  ]

  const recentEvents = state.eventLog.slice(-2)
  if (recentEvents.length > 0) {
    lines.push('最近的事：' + recentEvents.map(e => e.title).join('、'))
  }

  lines.push('请生成这个NPC主动找玩家说话的场景。')
  return lines.join('\n')
}

/**
 * Build system prompt for AI political intrigue event generation.
 */
export function buildPoliticalIntrigueSystemPrompt(): string {
  return `你是一个中国体制内职场模拟游戏的"政治阴谋"事件生成器。你需要生成一个涉及派系斗争、权力博弈的复杂事件。

要求：
1. 事件必须涉及至少两个派系或利益集团的博弈
2. 玩家被卷入其中，需要在多方之间做出选择
3. 每个选择都有明确的派系后果——站队A则得罪B
4. 用词含蓄，体现体制内"话里有话"的特点
5. 提供3个选择，每个选择效果不同

你必须严格按以下JSON格式返回：
{
  "scene": "场景描述(30字内)",
  "dialogue": "NPC对话描述(150-200字)",
  "speaker": "说话人",
  "speakerTitle": "职务",
  "documentTitle": "公文标题",
  "choices": [
    {
      "text": "选择描述(20字内)",
      "effects": { "impression": 5, "risk": -3 },
      "consequence": "选择后果(30-50字)"
    }
  ],
  "factionImpact": "哪个派系受益/受损的简要说明"
}`
}

/**
 * Build user prompt for political intrigue events.
 */
export function buildPoliticalIntrigueUserPrompt(state: GameState): string {
  const lines = [
    `玩家：${state.player.name}，${state.player.department}，职级${state.player.rankId}`,
    `时代：${state.era}，政策热词：${state.policyHotword}`,
    `领导：${state.leader.name}（${state.leader.type}型），任期${state.leader.tenure}月`,
    `派系：${state.factions.a.name} vs ${state.factions.b.name}（关系：${state.factions.relationship}）`,
    `玩家派系倾向：${state.player.hidden.faction}（正=A派，负=B派，0=中立）`,
    `当前数值：印象${state.player.stats.impression} 风险${state.player.stats.risk} 政治${state.player.stats.political}`,
  ]

  lines.push('请生成一个涉及派系博弈的复杂事件。')
  return lines.join('\n')
}
