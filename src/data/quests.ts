// ==========================================
// 暗线任务定义 — 5条暗线
// ==========================================

import type { QuestDef } from '../types/quests'

export const QUESTS: QuestDef[] = [
  {
    id: 'clean_path',
    name: '清官之路',
    steps: [
      {
        description: '拒绝领导不合规请求',
        requiredNarrativeTags: ['refused_improper_order'],
        hintText: '你坚持了自己的底线……',
      },
      {
        description: '举报违规行为',
        requiredNarrativeTags: ['reported_violation'],
        hintText: '有些事必须有人站出来。',
      },
      {
        description: '政治觉悟>70且风险<20',
        condition: { minStat: { political: 70 }, maxStat: { risk: 20 } },
        hintText: '你的清廉已有口碑。',
      },
    ],
    finalReward: {
      stats: { political: 10 },
      unlockAchievement: 'clean_official',
    },
  },
  {
    id: 'peoples_voice',
    name: '人民之声',
    steps: [
      {
        description: '帮助群众',
        requiredNarrativeTags: ['helped_citizen'],
        hintText: '群众的感激是最好的回报。',
      },
      {
        description: '群众基础>70',
        condition: { minStat: { popularity: 70 } },
        hintText: '百姓们提起你总是竖起大拇指。',
      },
      {
        description: '帮助困难群众（彩蛋相关）',
        requiredNarrativeTags: ['helped_poor_citizen'],
        rewards: { stats: { popularity: 5 } },
        hintText: '你从未忘记为人民服务的初心。',
      },
    ],
    finalReward: {
      stats: { popularity: 15 },
      addTag: '靠得住' as any,
    },
  },
  {
    id: 'dark_maneuver',
    name: '暗度陈仓',
    steps: [
      {
        description: '与schemer型NPC关系>30',
        condition: { npcRelation: { npcId: 'qian_jin', min: 30 } },
        hintText: '你和某位"高人"走得越来越近……',
      },
      {
        description: '派系倾向>40',
        condition: { minHidden: { faction: 40 } },
        hintText: '你在派系中的地位日渐巩固。',
      },
      {
        description: '领导换届后印象>50',
        condition: { minStat: { impression: 50 } },
        hintText: '新领导对你颇为赏识。',
      },
      {
        description: '成功晋升（rankLevel>=4）',
        condition: { minRankLevel: 4 },
        hintText: '步步为营终有回报。',
      },
    ],
    finalReward: {
      hidden: { network: 20 },
      addTag: '会来事' as any,
    },
  },
  {
    id: 'old_horse',
    name: '老马识途',
    steps: [
      {
        description: 'veteran型NPC关系>50',
        condition: { npcRelation: { npcId: 'wang_jianguo', min: 50 } },
        hintText: '老王的经验弥足珍贵。',
      },
      {
        description: '经历反腐高压期',
        condition: { era: 'anti_corruption' },
        hintText: '风暴来袭时，老马识途者安然无恙。',
      },
      {
        description: '风险<30',
        condition: { maxStat: { risk: 30 } },
        hintText: '你在风暴中全身而退。',
      },
    ],
    finalReward: {
      stats: { ability: 10, political: 5 },
    },
  },
  {
    id: 'all_in',
    name: '孤注一掷',
    steps: [
      {
        description: '风险>70',
        condition: { minStat: { risk: 70 } },
        hintText: '你正站在悬崖边上……',
      },
      {
        description: '做出高风险选择',
        requiredNarrativeTags: ['risky_choice'],
        hintText: '一步错满盘皆输，但你选择了赌一把。',
      },
      {
        description: '风险降回<40',
        condition: { maxStat: { risk: 40 } },
        hintText: '你竟然活了下来。',
      },
    ],
    finalReward: {
      hidden: { mentality: 20, luck: 10 },
    },
  },
]

export const QUEST_MAP: Record<string, QuestDef> = Object.fromEntries(
  QUESTS.map(q => [q.id, q])
)
