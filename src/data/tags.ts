import type { ReputationTag } from '../types/game'

export interface TagDefinition {
  tag: ReputationTag
  category: 'positive' | 'neutral' | 'negative'
  description: string
  effects: {
    impressionCap?: number        // 领导印象上限修正
    riskMultiplier?: number       // 风险增长系数
    promotionBonus?: number       // 晋升评分修正
    eventWeightMod?: Record<string, number>  // 特定事件权重修正
    borrowChance?: number         // 借调概率修正
    overtimeFreq?: number         // 加班事件频率修正
  }
}

export const TAG_DEFINITIONS: Record<ReputationTag, TagDefinition> = {
  // 正面标签
  '笔杆子': {
    tag: '笔杆子', category: 'positive',
    description: '写材料功底扎实，领导离不开你',
    effects: { borrowChance: 0.4, overtimeFreq: 0.3, promotionBonus: 3 },
  },
  '实干家': {
    tag: '实干家', category: 'positive',
    description: '踏实肯干，做事靠谱',
    effects: { promotionBonus: 5 },
  },
  '老黄牛': {
    tag: '老黄牛', category: 'positive',
    description: '任劳任怨，从不挑活',
    effects: { promotionBonus: 2 },
  },
  '会来事': {
    tag: '会来事', category: 'positive',
    description: '情商高，善于处理各种关系',
    effects: { promotionBonus: 4 },
  },
  '靠得住': {
    tag: '靠得住', category: 'positive',
    description: '值得信任，领导放心交办事情',
    effects: { promotionBonus: 8 },
  },
  '有魄力': {
    tag: '有魄力', category: 'positive',
    description: '敢于担当，关键时刻顶得上',
    effects: { promotionBonus: 6 },
  },
  '学习型干部': {
    tag: '学习型干部', category: 'positive',
    description: '爱学习善思考，理论水平高',
    effects: { promotionBonus: 3 },
  },
  '看得开': {
    tag: '看得开', category: 'positive',
    description: '心态平和，不计较得失',
    effects: { promotionBonus: 1 },
  },
  '百姓口碑': {
    tag: '百姓口碑', category: 'positive',
    description: '群众反映好，有为民服务的口碑',
    effects: { promotionBonus: 4 },
  },
  '敢担当': {
    tag: '敢担当', category: 'positive',
    description: '关键时刻敢于拍板，不推诿',
    effects: { promotionBonus: 7 },
  },
  '铁骨铮铮': {
    tag: '铁骨铮铮', category: 'positive',
    description: '原则性强，不轻易妥协',
    effects: { promotionBonus: 3, riskMultiplier: 1.2 },
  },
  '仁义': {
    tag: '仁义', category: 'positive',
    description: '为人厚道，乐于助人',
    effects: { promotionBonus: 2 },
  },
  '老成持重': {
    tag: '老成持重', category: 'positive',
    description: '处事稳健，经验丰富',
    effects: { promotionBonus: 4 },
  },

  // 中性标签
  '老实人': {
    tag: '老实人', category: 'neutral',
    description: '为人本分，不惹事也不出头',
    effects: { promotionBonus: -3, riskMultiplier: 0.7 },
  },
  '书呆子': {
    tag: '书呆子', category: 'neutral',
    description: '学问不错，但不太懂人情世故',
    effects: { promotionBonus: -2 },
  },
  '独行侠': {
    tag: '独行侠', category: 'neutral',
    description: '不合群，但办事有一套',
    effects: { promotionBonus: -1 },
  },
  '佛系': {
    tag: '佛系', category: 'neutral',
    description: '与世无争，看淡一切',
    effects: { promotionBonus: -5, riskMultiplier: 0.5 },
  },
  '技术流': {
    tag: '技术流', category: 'neutral',
    description: '专业能力强，但政治敏感度不够',
    effects: { promotionBonus: 0 },
  },
  '硬骨头': {
    tag: '硬骨头', category: 'neutral',
    description: '脾气倔，说话直，不好打交道',
    effects: { promotionBonus: -2, riskMultiplier: 0.9 },
  },
  '有手段': {
    tag: '有手段', category: 'neutral',
    description: '善于运作，有自己的一套方法',
    effects: { promotionBonus: 2 },
  },
  '君子之争': {
    tag: '君子之争', category: 'neutral',
    description: '竞争手段光明正大',
    effects: { promotionBonus: 1 },
  },
  '听指挥': {
    tag: '听指挥', category: 'neutral',
    description: '令行禁止，执行力强',
    effects: { promotionBonus: 3 },
  },
  '圈子里的人': {
    tag: '圈子里的人', category: 'neutral',
    description: '进入了某个关系圈，有靠山也有约束',
    effects: { promotionBonus: 2 },
  },
  '会站队': {
    tag: '会站队', category: 'neutral',
    description: '善于判断形势，知道跟谁走',
    effects: { promotionBonus: 3, riskMultiplier: 1.1 },
  },

  // 负面标签
  '滑头': {
    tag: '滑头', category: 'negative',
    description: '八面玲珑但不让人放心',
    effects: { impressionCap: -10, riskMultiplier: 0.5, promotionBonus: -5 },
  },
  '墙头草': {
    tag: '墙头草', category: 'negative',
    description: '两面派，谁都不信任你',
    effects: { promotionBonus: -10 },
  },
  '刺头': {
    tag: '刺头', category: 'negative',
    description: '不好管，领导头疼的对象',
    effects: { impressionCap: -15, promotionBonus: -8 },
  },
  '关系户': {
    tag: '关系户', category: 'negative',
    description: '靠关系进来的，同事看不起',
    effects: { promotionBonus: -3 },
  },
  '混日子': {
    tag: '混日子', category: 'negative',
    description: '上班摸鱼，下班准时，毫无进取心',
    effects: { promotionBonus: -15 },
  },
  '大嘴巴': {
    tag: '大嘴巴', category: 'negative',
    description: '守不住秘密，不能委以重任',
    effects: { impressionCap: -20, promotionBonus: -10 },
  },
  '不靠谱': {
    tag: '不靠谱', category: 'negative',
    description: '做事不牢靠，说到做不到',
    effects: { promotionBonus: -12 },
  },
}

/** 获取标签的晋升加分 */
export function getTagPromotionBonus(tags: ReputationTag[]): number {
  return tags.reduce((sum, tag) => sum + (TAG_DEFINITIONS[tag]?.effects.promotionBonus ?? 0), 0)
}
