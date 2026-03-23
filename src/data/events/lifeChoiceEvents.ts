// ==========================================
// B类事件：人生抉择（8个）
// ==========================================

import type { GameEvent } from '../../types/events'

export const LIFE_CHOICE_EVENTS: GameEvent[] = [
  // B1: 一朝天子一朝臣
  {
    id: 'b_new_emperor',
    title: '关于领导班子调整的通知',
    category: 'life_choice',
    description: '新局长上任了。据说他和前任有过节。前任提拔的人一个个被边缘化。你是前任手下的红人——或者说，你曾经被认为是。新领导第一次开会时，点名表扬了几个人，没有你。',
    choices: [
      {
        id: 'b1_approach',
        text: '主动靠拢新领导',
        label: 'A',
        effects: {
          stats: { impression: 10, risk: 5, teamwork: -3 },
          hidden: { faction: 20, network: -5 },
          addTag: '墙头草',
          statExplanations: {
            impression: '新领导对你的主动表态很满意',
            risk: '站队太快容易被人看穿',
            teamwork: '旧同僚觉得你是"墙头草"',
          },
        },
        consequence: '你主动请缨做新领导交办的急活。新领导对你印象不错，但旧同僚看你的眼神变了。',
      },
      {
        id: 'b1_low_profile',
        text: '低调做事，静观其变',
        label: 'B',
        effects: {
          stats: { impression: -5, teamwork: 2 },
          hidden: { mentality: -5, faction: 0 },
          statExplanations: {
            impression: '新领导觉得你不够积极',
            teamwork: '同事觉得你不搞小动作，比较靠谱',
          },
        },
        consequence: '你埋头做事不参与站队。三个月后，新领导还是不太理你，但也没为难你。',
        isEasiestChoice: true,
      },
      {
        id: 'b1_resist',
        text: '坚持自己的工作方式',
        label: 'C',
        effects: {
          stats: { impression: -15, political: 5, popularity: 5, teamwork: 3 },
          hidden: { mentality: 10, faction: -10 },
          statExplanations: {
            impression: '新领导对你的态度很不满',
            political: '坚持原则让你政治上更成熟',
            popularity: '群众觉得你有骨气',
            teamwork: '老同事暗暗敬佩你的坚持',
          },
        },
        consequence: '你不卑不亢，依然按老方法做事。有人说你"有骨气"，也有人说你"不识时务"。',
      },
      {
        id: 'b1_bridge',
        text: '找中间人牵线搭桥',
        label: 'D',
        effects: {
          stats: { impression: 5, risk: 3, teamwork: -1 },
          hidden: { network: 5, faction: 10 },
          statExplanations: {
            impression: '中间人帮你搭了桥，领导对你印象好转',
            risk: '拉关系走后门有一定风险',
            teamwork: '有同事觉得你在搞小圈子',
          },
        },
        consequence: '你请李婉清帮忙打听了新领导的喜好，又请老王引荐。关系慢慢建立起来了。',
        condition: {
          npcRelation: { npcId: 'li_wanqing', min: 20 },
        },
      },
    ],
    triggerWeight: 8,
    maxTriggerCount: 2,
    isUnique: false,
  },

  // B2: 提拔前夜
  {
    id: 'b_promotion_eve',
    title: '关于干部考察公示的说明',
    category: 'life_choice',
    description: '你的名字出现在拟提拔人选公示名单上。五天公示期，本来应该高高兴兴的。但今天下班时，同事悄悄告诉你：有人写了匿名举报信。',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'b2_ignore',
        text: '不理会，清者自清',
        label: 'A',
        effects: {
          stats: { political: 5 },
          hidden: { mentality: -10 },
        },
        consequence: '你表面镇定，但那五天度日如年。好在组织调查后认定举报不实。但你多了一个敌人。',
        roll: {
          successRate: 0.7,
          relevantStat: 'political',
          successEffects: { stats: { impression: 5 }, hidden: { orgScore: 5 } },
          failureEffects: { stats: { impression: -10, risk: 10 }, hidden: { discipline: 10 } },
          successText: '公示期平安度过，提拔正式生效。',
          failureText: '组织发现了一些历史问题，提拔被暂时搁置。',
        },
      },
      {
        id: 'b2_investigate',
        text: '私下调查举报人是谁',
        label: 'B',
        effects: {
          stats: { risk: 8 },
          hidden: { network: 5 },
        },
        consequence: '你通过关系摸到了线索。似乎是一个你得罪过的人。知道了又怎样？你能做什么呢？',
      },
      {
        id: 'b2_preempt',
        text: '主动找组织部说明情况',
        label: 'C',
        effects: {
          stats: { political: 8, impression: 3, teamwork: -2 },
          hidden: { orgScore: 8 },
          statExplanations: {
            political: '主动坦诚展现了政治成熟',
            impression: '组织部对你的态度很积极',
            teamwork: '有同事觉得你太爱出风头',
          },
        },
        consequence: '你坦诚地向组织说明了自己的情况，表示经得起任何审查。组织部对你的态度很积极。',
        narrativeTags: ['proactive_transparency'],
      },
      {
        id: 'b2_withdraw',
        text: '主动申请撤下自己的名字',
        label: 'D',
        effects: {
          stats: { popularity: 10, impression: -5 },
          hidden: { mentality: -15 },
        },
        consequence: '所有人都震惊了。有人说你高风亮节，也有人说你心里有鬼。但你躲开了这场风暴。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B3: 转岗十字路口
  {
    id: 'b_transfer',
    title: '关于内部岗位调整征求意见的通知',
    category: 'life_choice',
    description: '机构调整，你有机会选择新岗位。三个选择摆在面前：综合岗（核心权力但压力大）、业务岗（专业发展空间）、纪检岗（权力大但得罪人多）。',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'b3_general',
        text: '综合岗——离领导最近',
        label: 'A',
        effects: {
          stats: { impression: 10, ability: -3, teamwork: -2 },
          hidden: { network: 10, burnout: 10 },
          statExplanations: {
            impression: '综合岗离领导最近，曝光度高',
            ability: '杂务太多，专业能力有所荒废',
            teamwork: '同事觉得你"攀高枝"了',
          },
        },
        consequence: '你成了领导身边的人，消息灵通但工作量翻倍。',
      },
      {
        id: 'b3_business',
        text: '业务岗——深耕专业',
        label: 'B',
        effects: {
          stats: { ability: 10, impression: -5, achievement: 5, teamwork: 3 },
          statExplanations: {
            ability: '深耕业务，专业水平大幅提升',
            impression: '远离权力中心，领导印象减弱',
            achievement: '业务成果得到认可',
            teamwork: '同事觉得你踏实肯干，愿意合作',
          },
        },
        consequence: '你远离了权力中心，但业务能力突飞猛进。只是晋升路可能更长了。',
        isEasiestChoice: true,
      },
      {
        id: 'b3_discipline',
        text: '纪检岗——铁面无私',
        label: 'C',
        effects: {
          stats: { political: 10, popularity: -10, risk: -10, teamwork: -5 },
          hidden: { discipline: -20, orgScore: 10 },
          statExplanations: {
            political: '纪检岗位锻炼了政治觉悟',
            popularity: '群众对纪检干部敬而远之',
            risk: '纪检身份本身就是一种保护',
            teamwork: '同事见你绕着走，关系疏远了',
          },
        },
        consequence: '你走上了纪检岗位。同事们见你绕着走，但你手里的权力让所有人忌惮三分。',
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B4: 婚姻与仕途
  {
    id: 'b_marriage_career',
    title: '关于领导干部个人事项报告的提醒',
    category: 'life_choice',
    description: '你的爱人跳槽到了一家民营企业。问题是，这家企业和你所在单位有大量业务往来。按规定你需要报告，但报告后可能面临"利益回避"——要么你调岗，要么影响晋升。',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'b4_report',
        text: '如实报告，接受组织安排',
        label: 'A',
        effects: {
          stats: { political: 10, risk: -5, impression: -5 },
          hidden: { family: -10, discipline: -10 },
        },
        consequence: '你被调离了核心岗位。爱人埋怨你"太死板"，但你觉得心安理得。',
      },
      {
        id: 'b4_hide',
        text: '不报告，赌一把',
        label: 'B',
        effects: {
          stats: { risk: 15 },
          hidden: { discipline: 10, family: 5 },
          addStain: true,
        },
        consequence: '暂时平安无事。但你心里清楚，这是一颗定时炸弹。',
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { risk: 20 }, hidden: { discipline: 15 } },
          description: '巡视组交叉检查个人报告事项，有人被查出隐瞒……',
        },
      },
      {
        id: 'b4_persuade',
        text: '劝爱人换一家公司',
        label: 'C',
        effects: {
          hidden: { family: -15, mentality: -5 },
        },
        consequence: '你和爱人大吵了一架。最终她/他勉强答应了，但你们的关系出现了裂痕。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B5: 举报还是沉默
  {
    id: 'b_whistleblow',
    title: '关于廉政建设的内部通报',
    category: 'life_choice',
    description: '你无意中发现领导在一个项目中有利益输送的嫌疑——合同金额明显偏高，收款方是领导亲戚的公司。证据不算确凿，但你直觉这里面有问题。',
    choices: [
      {
        id: 'b5_report',
        text: '向上级纪委举报',
        label: 'A',
        effects: {
          stats: { impression: -30, political: 15, risk: 10, popularity: 10 },
          hidden: { discipline: -10, orgScore: 10, mentality: -10 },
        },
        consequence: '你递交了举报信。之后的日子很难熬——领导知道了是你，同事们也对你敬而远之。',
        narrativeTags: ['whistleblower', 'confronted_corruption'],
        roll: {
          successRate: 0.5,
          relevantStat: 'political',
          successEffects: {
            stats: { political: 10, risk: -10 },
            hidden: { orgScore: 15 },
            addTag: '靠得住',
            addHonor: '举报有功',
          },
          failureEffects: {
            stats: { impression: -20, risk: 15 },
            hidden: { discipline: 10 },
          },
          successText: '调查证实了你的举报，领导被免职。你成了"有原则"的代名词。',
          failureText: '调查无果，领导安然无恙。你被彻底边缘化了。',
        },
      },
      {
        id: 'b5_anonymous',
        text: '匿名举报',
        label: 'B',
        effects: {
          stats: { risk: 5, political: 5 },
          hidden: { mentality: -5 },
        },
        consequence: '你投了匿名信。但是在这个单位，真的有匿名吗？',
        delayedConsequence: {
          monthsLater: 9,
          effects: { stats: { impression: -10 } },
          description: '领导似乎猜到了匿名信的来源，对你的态度明显冷淡了。',
        },
      },
      {
        id: 'b5_silent',
        text: '装作没看见',
        label: 'C',
        effects: {
          stats: { risk: 5 },
          hidden: { mentality: -10 },
          addStain: true,
        },
        consequence: '你选择了沉默。半夜醒来时会想起那份合同。但日子还要过，不是吗？',
        narrativeTags: ['ignored_corruption', 'chose_silence'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B6: 挂职锻炼
  {
    id: 'b_poverty_posting',
    title: '关于选派干部挂职锻炼的通知',
    category: 'life_choice',
    description: '组织征求意见：有一个去贫困县挂职两年的机会。条件艰苦，但回来后晋升优先。你的爱人刚怀孕/孩子刚上小学。',
    choices: [
      {
        id: 'b6_go',
        text: '报名去挂职',
        label: 'A',
        effects: {
          stats: { ability: 10, achievement: 15, popularity: 10, health: -5, teamwork: -3 },
          hidden: { orgScore: 15, family: -20, burnout: 15, mentality: 10 },
          addTag: '实干家',
          addHonor: '挂职锻炼',
          statExplanations: {
            ability: '基层锻炼大幅提升了综合能力',
            achievement: '挂职成果丰硕，组织认可',
            popularity: '深入基层赢得群众好评',
            health: '条件艰苦，身体有些透支',
            teamwork: '离开原单位两年，和同事疏远了',
          },
        },
        consequence: '两年的基层生活彻底改变了你。你学会了和农民打交道，也看到了另一个中国。但家里为此付出了很多。',
        narrativeTags: ['accepted_hardship', 'grassroots_experience'],
      },
      {
        id: 'b6_decline',
        text: '以家庭原因婉拒',
        label: 'B',
        effects: {
          stats: { political: -5, teamwork: 2 },
          hidden: { family: 10, orgScore: -8 },
          statExplanations: {
            political: '拒绝组织安排影响了政治评价',
            teamwork: '留在原单位，同事关系得以维护',
          },
        },
        consequence: '领导表示理解，但你能感觉到组织部那边的态度变了。下一次有好机会时，名单上没你。',
        isEasiestChoice: true,
      },
      {
        id: 'b6_negotiate',
        text: '申请缩短到一年',
        label: 'C',
        effects: {
          stats: { ability: 5, achievement: 8, impression: -2 },
          hidden: { orgScore: 8, family: -10 },
          statExplanations: {
            ability: '一年基层经历提升了能力',
            achievement: '虽然时间短但成果实在',
            impression: '领导觉得你不够坚定',
          },
        },
        consequence: '组织同意了一年的方案。时间短了些，但经历也是实打实的。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    triggerCondition: { minRankLevel: 2 },
  },

  // B7: 群体性事件
  {
    id: 'b_mass_incident',
    title: '关于妥善处置群体性事件的紧急请示',
    category: 'life_choice',
    description: '数百名群众聚集在政府大楼门口，抗议征地补偿不公。场面越来越混乱，有人开始扔东西。领导电话打不通，在场级别最高的就是你。',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'b7_face',
        text: '走出去，面对群众',
        label: 'A',
        effects: {
          stats: { popularity: 15, achievement: 10, health: -3 },
          hidden: { orgScore: 10, mentality: 10 },
          addTag: '有魄力',
        },
        consequence: '你拿着喇叭走出去，承诺三天内给答复。群众慢慢散了。那一刻你的腿在抖，但你没让人看出来。',
        roll: {
          successRate: 0.6,
          relevantStat: 'popularity',
          successEffects: {
            stats: { achievement: 15, popularity: 10 },
            hidden: { orgScore: 15 },
            addHonor: '应急处突先进个人',
          },
          failureEffects: {
            stats: { risk: 10, health: -5 },
            hidden: { discipline: 5 },
          },
          successText: '事件圆满解决，你成了典型，被上级通报表扬。',
          failureText: '事件虽然平息了，但后续处置中出了岔子，你被问责。',
        },
      },
      {
        id: 'b7_wait',
        text: '等领导回电话再说',
        label: 'B',
        effects: {
          stats: { impression: -5, popularity: -10 },
          hidden: { mentality: -5 },
        },
        consequence: '你在办公室里等了一个小时，领导电话终于打通了。但群众已经冲进了大厅，场面更加混乱。',
      },
      {
        id: 'b7_police',
        text: '直接报警请求支援',
        label: 'C',
        effects: {
          stats: { risk: 5, popularity: -15 },
          hidden: { discipline: 5 },
        },
        consequence: '警察来了，人散了。但事后被批评"处置方式简单粗暴"。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B8: 退二线的诱惑
  {
    id: 'b_early_retirement',
    title: '关于领导干部"改非"政策的说明',
    category: 'life_choice',
    description: '新政策出台：你这个级别的干部可以选择"改非"——转为非领导职务，工资不降但基本不用干活了。同龄的老陈已经提交了申请。你还想再拼一把吗？',
    triggerCondition: { minRankLevel: 4 },
    choices: [
      {
        id: 'b8_retire',
        text: '接受改非，安享晚年',
        label: 'A',
        effects: {
          stats: { health: 10, political: -10, impression: -10, achievement: -20 },
          hidden: { family: 20, burnout: -30, mentality: -20 },
        },
        consequence: '你放下了一切。每天按时下班，周末陪家人。同事说你"想开了"，你笑笑不说话。',
      },
      {
        id: 'b8_fight',
        text: '继续干，冲一冲',
        label: 'B',
        effects: {
          stats: { achievement: 5 },
          hidden: { burnout: 10, mentality: 15, family: -5 },
        },
        consequence: '你选择继续。前路未知，但你还不想认输。',
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
