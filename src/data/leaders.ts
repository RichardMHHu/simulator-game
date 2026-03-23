import type { LeaderType } from '../types/game'

export interface LeaderTemplate {
  type: LeaderType
  label: string
  description: string
  catchphrase: string
  preference: string             // 偏好描述
  achievementMultiplier: number  // 政绩产出系数
  riskMultiplier: number         // 风险增长系数
  staminaCost: number            // 额外体力消耗/季度
  networkBonus: number           // 关系网增长系数
  promotionBonus: number         // 推荐提拔概率修正
  speechStyle: string            // AI对话风格描述
}

export const LEADER_TEMPLATES: Record<LeaderType, LeaderTemplate> = {
  pragmatic: {
    type: 'pragmatic',
    label: '实干型',
    description: '重视政绩产出，推动项目落地',
    catchphrase: '少说多做，拿数据说话',
    preference: '业务能力 > 政治觉悟 > 领导印象',
    achievementMultiplier: 1.3,
    riskMultiplier: 1.0,
    staminaCost: 1,
    networkBonus: 1.0,
    promotionBonus: 0.1,
    speechStyle: '说话简洁有力，直奔主题，不喜欢虚话套话',
  },
  relationship: {
    type: 'relationship',
    label: '关系型',
    description: '注重人际网络，讲究"圈子"',
    catchphrase: '这个人靠不靠得住？吃饭的时候聊聊',
    preference: '领导印象 > 群众基础 > 业务能力',
    achievementMultiplier: 0.7,
    riskMultiplier: 1.2,
    staminaCost: 0,
    networkBonus: 1.5,
    promotionBonus: 0.15,
    speechStyle: '说话圆滑，喜欢旁敲侧击，经常提到饭局和关系',
  },
  academic: {
    type: 'academic',
    label: '学术型',
    description: '在意调研报告、理论文章',
    catchphrase: '要从理论高度来把握，写个调研报告',
    preference: '政治觉悟 > 业务能力 > 政绩产出',
    achievementMultiplier: 0.9,
    riskMultiplier: 0.8,
    staminaCost: 0,
    networkBonus: 0.8,
    promotionBonus: 0.05,
    speechStyle: '说话引经据典，喜欢用理论框架分析问题，语速不快',
  },
  passive: {
    type: 'passive',
    label: '躺平型',
    description: '到点退休，不求有功但求无过',
    catchphrase: '稳一稳，这个事再研究研究，不急',
    preference: '不出事 > 一切',
    achievementMultiplier: 0.5,
    riskMultiplier: 0.5,
    staminaCost: 0,
    networkBonus: 0.6,
    promotionBonus: -0.2,
    speechStyle: '说话慢条斯理，经常用"再看看""不着急"，回避做决定',
  },
  new_broom: {
    type: 'new_broom',
    label: '新官上任型',
    description: '三把火，大刀阔斧',
    catchphrase: '打开局面，要有新气象',
    preference: '执行力 > 一切',
    achievementMultiplier: 1.5,
    riskMultiplier: 1.5,
    staminaCost: 1,
    networkBonus: 1.2,
    promotionBonus: 0.2,
    speechStyle: '说话激情洋溢，节奏快，经常用"立刻""马上""限期"',
  },
  parachute: {
    type: 'parachute',
    label: '空降型',
    description: '从上级单位空降，不了解本地',
    catchphrase: '你们这边以前怎么搞的？我在XX的时候...',
    preference: '前4季度依赖身边人推荐',
    achievementMultiplier: 1.0,
    riskMultiplier: 1.0,
    staminaCost: 0,
    networkBonus: 1.0,
    promotionBonus: 0.1,
    speechStyle: '说话时经常拿之前单位做对比，语气中有居高临下的感觉',
  },
}

/** 随机生成领导名字 */
const SURNAMES = ['赵', '王', '李', '张', '刘', '陈', '杨', '黄', '周', '吴', '徐', '孙', '马', '胡', '朱', '郭', '何', '林']
const GIVEN_NAMES = ['建国', '志强', '伟', '明', '国华', '文斌', '大鹏', '正平', '学军', '卫东', '玉兰', '秀英', '惠芳', '丽华']

export function generateLeaderName(): string {
  const s = SURNAMES[Math.floor(Math.random() * SURNAMES.length)]
  const g = GIVEN_NAMES[Math.floor(Math.random() * GIVEN_NAMES.length)]
  return s + g
}

/** 生成领导任期 */
export function generateTenure(): number {
  const base = 8 + Math.floor(Math.random() * 9) // 8~16
  const variance = Math.floor(Math.random() * 5) - 2 // -2~+2
  return Math.max(6, base + variance)
}
