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
      successText: '领导放下茶杯，靠在椅背上说："你这段时间干得不错，我看在眼里。"你知道，这句话有分量。',
      failureText: '你汇报到一半，领导抬起眼皮问："这个数据是怎么来的？"你一时语塞，手里的材料纸沙沙作响。',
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
      successText: '凌晨十二点，你把最后一段话敲完，通读一遍，满意地发送出去。第二天科长说："这篇材料写得有水平。"',
      failureText: '熬到凌晨两点，眼睛发酸，脑子越来越不转。交上去的稿子领导只说了一个字："改。"',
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
    unlockCondition: { minStat: { ability: 72 } },
    roll: {
      successRate: 0.7,
      relevantStat: 'ability',
      successEffects: {
        stats: { ability: 4, political: 3, popularity: -2 },
        hidden: { burnout: 2, mentality: 2 },
        statExplanations: {
          ability: '系统学习提升了业务水平',
          political: '政策文件学习加深了政治理解',
          popularity: '同事觉得你有点脱离群众',
        },
      },
      failureEffects: {
        stats: { ability: 1, popularity: -1 },
        hidden: { burnout: 3, mentality: -2 },
        statExplanations: {
          ability: '翻了几页书，没什么收获',
          popularity: '同事看你天天啃文件，觉得你在刷存在感',
        },
      },
      successText: '花了一整晚研究新出的政策文件，做了详细笔记。第二天在会上被领导点名表扬："小X对政策理解得比较透。"',
      failureText: '翻了几页书就犯困了，刷了两个小时手机。关灯时想：明天再学吧。',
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
    unlockCondition: { minStat: { popularity: 62 } },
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
    unlockCondition: { minHidden: { burnout: 30 } },
    roll: {
      successRate: 0.8,
      relevantStat: 'health',
      successEffects: {
        stats: { health: 5, impression: -2 },
        hidden: { burnout: -6, mentality: 3 },
        statExplanations: {
          health: '坚持锻炼，体质有所改善',
          impression: '同事看你提前离开办公室，有些议论',
        },
      },
      failureEffects: {
        stats: { health: 1, impression: -3 },
        hidden: { burnout: -2, mentality: -3 },
        statExplanations: {
          health: '出门就接到电话，锻炼没成',
          impression: '临时离开让领导觉得你不投入',
        },
      },
      successText: '晨跑三公里，出了一身汗。在小区门口碰到同事，他说："你精神不错嘛。"生活除了工作，确实还有别的。',
      failureText: '换好运动服正准备出门，手机震了——领导发了条"在吗"。你默默把跑鞋脱了。',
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
    unlockCondition: { maxHidden: { family: 60 } },
    roll: {
      successRate: 0.75,
      relevantStat: 'health',
      successEffects: {
        stats: { health: 2, achievement: -2 },
        hidden: { family: 8, mentality: 5, burnout: -4 },
        statExplanations: {
          health: '家庭温暖让身心放松',
          achievement: '少了加班时间，工作产出略有影响',
        },
      },
      failureEffects: {
        stats: { health: -1, achievement: -2, impression: -3 },
        hidden: { family: 3, burnout: 2, mentality: -3 },
        statExplanations: {
          health: '刚坐下就被电话叫回单位，比不回家还累',
          impression: '领导发现你提前走了',
          achievement: '走了也没陪好，做什么都不对',
        },
      },
      successText: '周末带家人去了公园，孩子骑在你肩膀上笑得很开心。回家路上，爱人说："你要是每周都这样就好了。"',
      failureText: '本来说好陪家人吃饭，结果刚坐下就接到电话要回单位。孩子拉着你的手说："爸爸/妈妈又要走了。"',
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

  // ===== v2.0: New progressive-unlock actions =====
  {
    id: 'lead_team',
    name: '带团队',
    icon: '👥',
    category: 'career',
    description: '主导一个小团队完成阶段性任务',
    staminaCost: 2,
    maxPerMonth: 1,
    cooldownMonths: 3,
    primaryStat: 'teamwork',
    unlockCondition: { minRankLevel: 3 },
    roll: {
      successRate: 0.55,
      relevantStat: 'teamwork',
      successEffects: {
        stats: { teamwork: 5, impression: 3, achievement: 4 },
        hidden: { burnout: 8 },
        statExplanations: {
          teamwork: '团队配合默契，凝聚力增强',
          impression: '领导看到了你的管理能力',
          achievement: '团队成果显著',
        },
      },
      failureEffects: {
        stats: { teamwork: -3, impression: -2 },
        hidden: { burnout: 10, mentality: -5 },
        statExplanations: {
          teamwork: '团队内部产生了矛盾',
          impression: '领导觉得你还不够成熟',
        },
      },
      successText: '团队在你的带领下高效完成了任务，大家都很服气。',
      failureText: '团队内部出现了分歧，任务完成得不太理想，你有些自我怀疑。',
    },
  },
  {
    id: 'write_report',
    name: '写调研报告',
    icon: '📊',
    category: 'career',
    description: '针对某个议题撰写深度调研报告',
    staminaCost: 2,
    maxPerMonth: 1,
    cooldownMonths: 2,
    primaryStat: 'ability',
    unlockCondition: { minStat: { ability: 78 } },
    roll: {
      successRate: 0.6,
      relevantStat: 'ability',
      successEffects: {
        stats: { ability: 3, achievement: 5, political: 2 },
        hidden: { burnout: 6 },
        statExplanations: {
          ability: '调研过程深化了专业认知',
          achievement: '报告得到上级批示',
          political: '报告体现了政策敏感性',
        },
      },
      failureEffects: {
        stats: { achievement: 1, health: -2 },
        hidden: { burnout: 8 },
        statExplanations: {
          achievement: '报告质量一般，没引起关注',
          health: '长时间伏案写作影响身体',
        },
      },
      successText: '调研报告数据详实、分析到位，被上级领导批示推广。',
      failureText: '报告写了很久但深度不够，提交后没什么反响。',
    },
  },
  {
    id: 'talk_to_leader',
    name: '找领导谈心',
    icon: '💬',
    category: 'social',
    description: '主动找领导沟通想法和困惑',
    staminaCost: 1,
    maxPerMonth: 1,
    cooldownMonths: 3,
    primaryStat: 'impression',
    unlockCondition: { minStat: { impression: 60 } },
    roll: {
      successRate: 0.5,
      relevantStat: 'political',
      successEffects: {
        stats: { impression: 5, political: 2 },
        hidden: { network: 3, mentality: 5 },
        statExplanations: {
          impression: '领导觉得你有想法有追求',
          political: '谈话中领导点拨了一些关键要点',
        },
      },
      failureEffects: {
        stats: { impression: -3, risk: 2 },
        statExplanations: {
          impression: '谈话不太愉快，说了不该说的话',
          risk: '无意中暴露了一些想法',
        },
      },
      successText: '领导推心置腹地聊了一会儿，给了你不少有用的建议。',
      failureText: '谈话中说了几句不太合适的话，领导脸色微变。',
    },
  },
  {
    id: 'organize_team_building',
    name: '组织团建',
    icon: '🎉',
    category: 'social',
    description: '组织科室团建活动增进感情',
    staminaCost: 1,
    maxPerMonth: 1,
    cooldownMonths: 4,
    primaryStat: 'teamwork',
    unlockCondition: { minStat: { teamwork: 65, popularity: 60 } },
    fixedEffects: {
      stats: { teamwork: 5, popularity: 3, health: -2 },
      hidden: { burnout: -5, mentality: 5, family: -3 },
      statExplanations: {
        teamwork: '团建活动增进了同事感情',
        popularity: '大家对你的组织能力很认可',
        health: '忙前忙后有些累',
      },
    },
  },
  {
    id: 'scheme',
    name: '暗中布局',
    icon: '🕵️',
    category: 'personal',
    description: '利用人脉暗中为自己铺路',
    staminaCost: 1,
    maxPerMonth: 1,
    cooldownMonths: 3,
    primaryStat: 'impression',
    unlockCondition: { minHidden: { network: 50 } },
    roll: {
      successRate: 0.4,
      relevantStat: 'popularity',
      successEffects: {
        stats: { impression: 3 },
        hidden: { network: 5, faction: 10, orgScore: 5 },
        statExplanations: {
          impression: '暗中运作起了效果，有人在领导面前帮你说话',
        },
      },
      failureEffects: {
        stats: { risk: 5, popularity: -3 },
        hidden: { discipline: 5 },
        statExplanations: {
          risk: '操作不够隐蔽，有人注意到了',
          popularity: '同事觉得你在搞小动作',
        },
      },
      successText: '你通过人脉暗中做了些安排，一些关键人物开始关注你了。',
      failureText: '消息走漏了一些，有人开始对你的做法产生警觉。',
    },
  },

  // ===== 项目推进（有项目时可用）=====
  {
    id: 'work_on_project',
    name: '推进专项任务',
    icon: '📊',
    category: 'career',
    description: '投入时间精力推进当前专项任务',
    staminaCost: 2,
    maxPerMonth: 3,
    primaryStat: 'ability',
    roll: {
      successRate: 0.65,
      relevantStat: 'ability',
      successEffects: {
        stats: { achievement: 4, ability: 2, teamwork: -1 },
        hidden: { burnout: 8 },
        statExplanations: {
          achievement: '关键节点按时完成，项目推进顺利',
          ability: '解决了几个技术难题，积累了经验',
          teamwork: '连续加班让你和同事互动少了',
        },
      },
      failureEffects: {
        stats: { achievement: 1, teamwork: -3 },
        hidden: { burnout: 10, mentality: -5 },
        statExplanations: {
          achievement: '折腾了半天，推进效果有限',
          teamwork: '各部门相互推诿，协调工作让人心烦',
        },
      },
      successText: '连续几天加班推进项目，终于完成了一个关键节点。看着任务清单上又划掉一项，虽然累但有成就感。',
      failureText: '协调了一下午，三个部门互相推诿，一点进展都没有。你开始理解为什么有些项目会"烂尾"。',
    },
  },

  // ===== New Game Plus exclusive actions =====
  {
    id: 'retrospective_insight',
    name: '复盘反思',
    icon: '🔮',
    category: 'personal',
    description: '凭借前世的经验，对当前局势进行深度复盘',
    staminaCost: 1,
    maxPerMonth: 1,
    primaryStat: 'political',
    requiresNewGamePlus: true,
    fixedEffects: {
      stats: { political: 5, ability: 3, impression: 2 },
      hidden: { mentality: 8, luck: 2 },
      statExplanations: {
        political: '你仿佛预见了未来的走向',
        ability: '复盘让你的业务判断更加准确',
      },
    },
  },
  {
    id: 'behind_the_scenes',
    name: '幕后运作',
    icon: '🎭',
    category: 'social',
    description: '利用前世积累的人脉记忆，精准地推动局势发展',
    staminaCost: 2,
    maxPerMonth: 1,
    cooldownMonths: 3,
    primaryStat: 'popularity',
    requiresNewGamePlus: true,
    roll: {
      successRate: 0.7,
      relevantStat: 'political',
      successEffects: {
        stats: { popularity: 6, teamwork: 4, political: 3 },
        hidden: { network: 8, faction: 5 },
        statExplanations: {
          popularity: '你巧妙地促成了几次关键会面',
          teamwork: '同事们觉得你总能在关键时刻帮上忙',
        },
      },
      failureEffects: {
        stats: { risk: 5, impression: -3 },
        hidden: { discipline: 5 },
        statExplanations: {
          risk: '你的幕后活动被人察觉了',
          impression: '领导觉得你城府太深',
        },
      },
      successText: '你不动声色地安排了几次「偶然」的碰面，几个关键人物的关系悄然改变。没人知道这背后是你的手笔。',
      failureText: '你的安排被一个细心的同事看穿了。虽然他没有声张，但你从他的眼神中读出了警惕。',
    },
  },
]
