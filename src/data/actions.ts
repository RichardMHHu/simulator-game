// ==========================================
// 自主行动数据 — 8个可选行动
// ==========================================

import type { VoluntaryAction } from '../types/actions'

export const ALL_ACTIONS: VoluntaryAction[] = [
  // ===== 事业类 =====
  {
    id: 'report_to_leader',
    name: '向上汇报',
    icon: '📋',
    category: 'career',
    description: '主动找领导汇报近期工作，争取留下好印象',
    staminaCost: 1,
    maxPerMonth: 2,
    primaryStat: 'impression',
    roll: {
      successRate: 0.6,
      relevantStat: 'ability',
      successEffects: {
        stats: { impression: 8, achievement: 3, teamwork: 2 },
        hidden: { burnout: 3 },
        statExplanations: {
          impression: '领导对你的主动汇报很满意',
          achievement: '汇报中展示了工作成果',
          teamwork: '主动沟通让同事觉得你有担当',
        },
      },
      failureEffects: {
        stats: { impression: -3, risk: 2, teamwork: -1 },
        hidden: { burnout: 5 },
        statExplanations: {
          impression: '汇报中被追问细节，表现不佳',
          risk: '暴露了一些工作疏漏',
          teamwork: '同事觉得你准备不充分连累了大家',
        },
      },
      successText: '领导对你的工作汇报很满意，频频点头表示肯定。',
      failureText: '汇报时被领导追问了几个细节，回答得不太好，场面有些尴尬。',
    },
  },
  {
    id: 'overtime_writing',
    name: '加班写材料',
    icon: '📝',
    category: 'career',
    description: '利用业余时间加班撰写汇报材料',
    staminaCost: 1,
    maxPerMonth: 3,
    primaryStat: 'achievement',
    roll: {
      successRate: 0.7,
      relevantStat: 'ability',
      successEffects: {
        stats: { achievement: 6, ability: 2, teamwork: -2 },
        hidden: { burnout: 8 },
        statExplanations: {
          achievement: '高质量材料为部门增色',
          ability: '独立完成报告锻炼了笔力',
          teamwork: '独自加班疏远了同事关系',
        },
      },
      failureEffects: {
        stats: { achievement: 2, health: -3, teamwork: -1 },
        hidden: { burnout: 10, family: -3 },
        statExplanations: {
          achievement: '材料勉强完成但质量一般',
          health: '熬夜加班身体吃不消',
          teamwork: '同事看你总独来独往有些疏远',
        },
      },
      successText: '材料写得很充实，得到了科室的认可，效率不错。',
      failureText: '熬了半夜但写出来的东西质量一般，身体也有些吃不消。',
    },
  },
  {
    id: 'study_training',
    name: '学习充电',
    icon: '📖',
    category: 'career',
    description: '研读政策文件或参加业务培训',
    staminaCost: 1,
    maxPerMonth: 2,
    primaryStat: 'ability',
    fixedEffects: {
      stats: { ability: 4, political: 3, popularity: -2 },
      hidden: { burnout: 2, mentality: 2 },
      statExplanations: {
        ability: '系统学习提升了业务水平',
        political: '政策文件学习加深了政治理解',
        popularity: '同事觉得你有点脱离群众',
      },
    },
  },

  // ===== 社交类 =====
  {
    id: 'visit_constituents',
    name: '群众走访',
    icon: '🏘️',
    category: 'social',
    description: '深入基层走访群众，了解民意',
    staminaCost: 1,
    maxPerMonth: 2,
    primaryStat: 'popularity',
    roll: {
      successRate: 0.65,
      relevantStat: 'popularity',
      successEffects: {
        stats: { popularity: 7, achievement: 3, teamwork: 2 },
        hidden: { mentality: 3 },
        statExplanations: {
          popularity: '群众反映热情，对你评价很高',
          achievement: '收集到有价值的基层反馈',
          teamwork: '带着同事一起走访增进了感情',
        },
      },
      failureEffects: {
        stats: { popularity: 1, health: -2, impression: -1 },
        hidden: { burnout: 5 },
        statExplanations: {
          popularity: '走访不太顺利但至少露了面',
          health: '基层奔波身体有些疲惫',
          impression: '领导觉得你应对群众不够得体',
        },
      },
      successText: '走访很顺利，群众反映的问题你都认真记录了，大家对你的态度很热情。',
      failureText: '走访中遇到了一些情绪激动的群众，场面不太好控制，但总算应付过去了。',
    },
  },
  {
    id: 'networking',
    name: '人脉经营',
    icon: '🤝',
    category: 'social',
    description: '参加聚会或拜访关键人物，拓展关系网',
    staminaCost: 1,
    maxPerMonth: 1,
    cooldownMonths: 2,
    primaryStat: 'impression',
    unlockCondition: {
      minStat: { ability: 0 },  // placeholder; real check is network>=20 done in ActionSystem
    },
    roll: {
      successRate: 0.5,
      relevantStat: 'popularity',
      successEffects: {
        stats: { impression: 4, teamwork: 3 },
        hidden: { network: 8, faction: 5 },
        statExplanations: {
          impression: '关键人物对你印象不错',
          teamwork: '饭局上和同事们拉近了关系',
        },
      },
      failureEffects: {
        stats: { risk: 3, teamwork: -2 },
        hidden: { network: 2, discipline: 3 },
        statExplanations: {
          risk: '被纪检的同事看到了，有些风险',
          teamwork: '有同事觉得你在搞小圈子',
        },
      },
      successText: '饭局上相谈甚欢，几位关键人物对你印象不错，关系又近了一步。',
      failureText: '场面话说了不少，但对方似乎并不太买账，还被纪检的同事看到了。',
    },
  },

  // ===== 个人类 =====
  {
    id: 'exercise',
    name: '锻炼身体',
    icon: '🏃',
    category: 'personal',
    description: '去操场跑步或健身房锻炼',
    staminaCost: 1,
    maxPerMonth: 3,
    primaryStat: 'health',
    fixedEffects: {
      stats: { health: 5, impression: -2 },
      hidden: { burnout: -6, mentality: 3 },
      statExplanations: {
        health: '坚持锻炼，体质有所改善',
        impression: '同事看你提前离开办公室，有些议论',
      },
    },
  },
  {
    id: 'family_time',
    name: '陪伴家人',
    icon: '🏠',
    category: 'personal',
    description: '回家陪家人吃饭、聊天、辅导孩子',
    staminaCost: 1,
    maxPerMonth: 2,
    primaryStat: 'health',
    fixedEffects: {
      stats: { health: 2, achievement: -2 },
      hidden: { family: 8, mentality: 5, burnout: -4 },
      statExplanations: {
        health: '家庭温暖让身心放松',
        achievement: '少了加班时间，工作产出略有影响',
      },
    },
  },
  {
    id: 'slack_off',
    name: '摸鱼划水',
    icon: '☕',
    category: 'personal',
    description: '偷闲刷手机、喝茶看报，放松心情',
    staminaCost: 1,
    maxPerMonth: 2,
    primaryStat: 'health',
    roll: {
      successRate: 0.75,
      successEffects: {
        stats: { achievement: -1 },
        hidden: { burnout: -10, mentality: 8 },
        statExplanations: {
          achievement: '摸鱼时间本可以用来工作',
        },
      },
      failureEffects: {
        stats: { impression: -5, teamwork: -2 },
        hidden: { burnout: -5, mentality: 3 },
        statExplanations: {
          impression: '刷手机被领导撞见，印象大打折扣',
          teamwork: '同事替你干活，心里有些怨言',
        },
      },
      successText: '摸了一会儿鱼，没人注意到，心情轻松了不少。',
      failureText: '刷手机的时候被领导撞见了，尴尬地放下手机假装在查资料。',
    },
  },
]
