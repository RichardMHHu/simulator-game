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
        delayedConsequence: {
          monthsLater: 10,
          effects: { stats: { impression: 5, teamwork: -5 }, hidden: { faction: 10, network: -8 } },
          description: '旧领导的旧部在另一个单位还有影响力。有一次你求他们帮个小忙，对方客气却疏远："你现在在新领导那边混得好，用不着我们了。"那扇门，是你自己关上的。',
        },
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
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { impression: 5, teamwork: 5 }, hidden: { mentality: 5 } },
          description: '新领导在一次内部会上说："当时大家都忙着表态，只有少数几个人把事做好了。"他看了你一眼。你这才发现，低调等待，有时候本身就是一种态度。',
        },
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
        delayedConsequence: {
          monthsLater: 14,
          effects: { stats: { impression: 8, ability: -5 }, hidden: { network: 10, burnout: 8 } },
          description: '领导调走了，你发现自己和他的关系深深绑定——新领导更愿意选用自己带来的人。你在综合岗积累的那些关系，在换了人之后，有一半随着那个旧领导一起消失了。',
        },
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
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { ability: 8, achievement: 5 }, hidden: { orgScore: 8 } },
          description: '上级单位来做项目评估，点名要求由"业务最熟悉的同志"做汇报。科室里所有人把目光投向了你。那一刻你突然明白，当年选了业务岗，这条路比综合岗慢，但走得更踏实。',
        },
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
        delayedConsequence: {
          monthsLater: 15,
          effects: { stats: { political: 8 }, hidden: { orgScore: 10 } },
          description: '全单位做廉洁档案排查时，你的报告记录作为"主动申报、自觉接受回避"的典型案例，被组织部引用。爱人知道后，破天荒地没有抱怨，只说了一句："你这人啊。"',
        },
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
        delayedConsequence: {
          monthsLater: 16,
          effects: { stats: { risk: 12 }, hidden: { discipline: 10, mentality: -10 } },
          description: '领导被查了。纪委的谈话通知发到你这里："你当时作为直接经办人员，是否了解相关项目合同情况？"你坐在对面，那份你"没看见"的合同，此刻摊在桌上。你已经不能再说"没看见"了。',
        },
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
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { ability: 5 }, hidden: { orgScore: 10, family: -5 } },
          description: '挂职结束回到原单位，组织部找你谈话，说"有意向将你列入跨层级提拔考察名单"。与此同时，孩子悄悄问你："爸/妈，你下次还要去那么久吗？"两件事撞在一起，你不知道该先回答哪个问题。',
        },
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

  // B9: 出国培训名额
  {
    id: 'b_overseas_training',
    title: '关于推荐出国培训人选的通知',
    category: 'life_choice',
    description: '省里分配了一个赴新加坡学习城市治理的名额，为期三个月。领导暗示可以推荐你，但同时也暗示，"回来以后，有些事要帮忙做"。',
    triggerCondition: { minRankLevel: 2, minStat: { political: 50 } },
    choices: [
      {
        id: 'b9_accept',
        text: '欣然接受，先走再说',
        label: 'A',
        effects: {
          stats: { ability: 12, political: 5, impression: 5 },
          hidden: { network: 10, burnout: -15 },
          addHonor: '出国培训',
          statExplanations: {
            ability: '开阔了国际视野，学到先进经验',
            political: '出国培训是组织信任的体现',
            impression: '领导对你的配合很满意',
          },
        },
        consequence: '三个月的新加坡之行让你大开眼界。但飞机上你一直在想，领导说的"帮忙"到底是什么。',
        narrativeTags: ['overseas_training', 'owed_favor'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { risk: 8 }, hidden: { discipline: 5 } },
          description: '领导找你办一件灰色地带的事，"你出国那次，可是我推荐的"。',
        },
      },
      {
        id: 'b9_decline',
        text: '感谢好意，我还需要沉淀',
        label: 'B',
        effects: {
          stats: { impression: -8, political: -3 },
          hidden: { mentality: 5 },
          statExplanations: {
            impression: '领导觉得你不识抬举',
            political: '主动放弃组织给的机会，评价受损',
          },
        },
        consequence: '名额给了别人。领导对你的热情明显降温了。但至少，你不欠任何人。',
      },
      {
        id: 'b9_recommend',
        text: '推荐其他更合适的同事',
        label: 'C',
        effects: {
          stats: { teamwork: 5, popularity: 5, impression: -3 },
          hidden: { network: 5 },
          statExplanations: {
            teamwork: '同事感激你的推荐',
            popularity: '大家觉得你大度',
            impression: '领导觉得你不够有进取心',
          },
        },
        consequence: '你推荐了能力确实更强的老张。领导意味深长地看了你一眼，"行吧"。',
        narrativeTags: ['yielded_opportunity'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B10: 竞聘上岗
  {
    id: 'b_compete_position',
    title: '关于公开竞聘科室负责人的公告',
    category: 'life_choice',
    description: '一个副科长的位置空出来了，单位决定公开竞聘。你有资格报名，但你知道张明远也在准备。更微妙的是，钱进私下找你说："咱俩联手，把老张挤下去，位子归你。"',
    triggerCondition: { minRankLevel: 1, minStat: { ability: 50 } },
    requiresNPC: 'qian_jin',
    choices: [
      {
        id: 'b10_compete_fair',
        text: '靠实力公平竞争',
        label: 'A',
        roll: {
          successRate: 0.5,
          relevantStat: 'ability',
          successEffects: {
            stats: { impression: 10, achievement: 8, popularity: 5 },
            hidden: { orgScore: 10, mentality: 10 },
            addTag: '实干家',
          },
          failureEffects: {
            stats: { impression: -3 },
            hidden: { mentality: -8 },
          },
          successText: '你的述职报告征服了评委，以最高票当选。张明远第一个过来握手。',
          failureText: '评分你排第二。张明远赢了，但赢得光明正大，你也输得服气。',
        },
        consequence: '不管结果如何，你选择了最正的路。',
        narrativeTags: ['fair_competition'],
      },
      {
        id: 'b10_ally_qian',
        text: '接受钱进的"合作"',
        label: 'B',
        effects: {
          stats: { impression: 8, risk: 10, teamwork: -8 },
          hidden: { faction: 15, discipline: 5, network: 10 },
          statExplanations: {
            impression: '多方运作让领导听到了你的名字',
            risk: '小动作总有被发现的一天',
            teamwork: '张明远和你的关系彻底恶化了',
          },
        },
        consequence: '钱进帮你做了很多"工作"。你当选了，但代价是——你现在欠钱进一个人情。在体制内，这种人情最贵。',
        narrativeTags: ['dark_alliance', 'owed_qian_jin'],
        delayedConsequence: {
          monthsLater: 7,
          effects: { stats: { risk: 8 }, hidden: { faction: 10, discipline: 5 } },
          description: '钱进找你了。他需要你在一个项目评审里"帮个小忙"。他没有明说是什么，但话里话外的意思很清楚："上次竞聘，可是我帮你运作的。"那个位子的代价，原来还没付完。',
        },
      },
      {
        id: 'b10_withdraw',
        text: '主动退出，等下一次机会',
        label: 'C',
        effects: {
          stats: { teamwork: 5, popularity: 3, achievement: -5 },
          hidden: { mentality: -5 },
          statExplanations: {
            teamwork: '不争不抢，同事关系更融洽',
            popularity: '大家觉得你有格局',
            achievement: '但机会错过了就是错过了',
          },
        },
        consequence: '"不争是争"——你安慰自己。但看到别人坐上那个位子，心里还是有点空。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B11: 跨部门借调
  {
    id: 'b_transfer_secondment',
    title: '关于借调干部的函',
    category: 'life_choice',
    description: '市委办公室来函，点名借调你去帮忙筹备一个大型活动。这是接近核心的机会，但原单位的项目正到关键期，领导脸色很难看。',
    triggerCondition: { minRankLevel: 2, minStat: { ability: 55, impression: 45 } },
    choices: [
      {
        id: 'b11_go',
        text: '服从上级安排，去市委办',
        label: 'A',
        effects: {
          stats: { impression: -8, political: 8, achievement: -5 },
          hidden: { network: 20, orgScore: 10 },
          statExplanations: {
            impression: '原单位领导觉得你"胳膊肘往外拐"',
            political: '接触了更高层级的工作',
            achievement: '原单位项目因你离开受影响',
          },
        },
        consequence: '市委办的三个月，你见识了什么叫"大机关"。回来后，看问题的角度不一样了。但原领导三个月没给你好脸色。',
        narrativeTags: ['municipal_experience', 'expanded_network'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { impression: 5 }, hidden: { orgScore: 8 } },
          description: '市委办的朋友在关键时刻帮你说了句好话，你的晋升考察多了一个有力支撑。',
        },
      },
      {
        id: 'b11_stay',
        text: '向市委办说明情况，留下来',
        label: 'B',
        effects: {
          stats: { impression: 8, achievement: 5 },
          hidden: { orgScore: -5, network: -5 },
          statExplanations: {
            impression: '领导觉得你忠诚可靠',
            achievement: '项目顺利完成',
          },
        },
        consequence: '领导拍着你的肩："还是你靠谱。"但市委办那边，你的名字可能从此被划掉了。',
      },
      {
        id: 'b11_negotiate',
        text: '两头兼顾，白天去晚上回',
        label: 'C',
        effects: {
          stats: { health: -8, ability: 5 },
          hidden: { burnout: 20, mentality: -5 },
          statExplanations: {
            health: '每天奔波两地，身体严重透支',
            ability: '两边的工作都锻炼了能力',
          },
        },
        consequence: '你成了两头跑的陀螺。两边都交了差，但两边都觉得你不够投入。最受伤的是身体。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B12: 举报同事违规
  {
    id: 'b_report_colleague',
    title: '关于加强廉政监督的专题部署',
    category: 'life_choice',
    description: '你无意间发现赵鹏飞利用其舅舅的关系，把单位一笔业务交给了自家亲戚的公司，吃了不少回扣。证据就在你手里。赵鹏飞似乎还不知道你知道了。',
    triggerCondition: { era: 'anti_corruption' },
    requiresNPC: 'zhao_pengfei',
    choices: [
      {
        id: 'b12_report',
        text: '向纪委举报',
        label: 'A',
        effects: {
          stats: { political: 10, risk: 5, teamwork: -10 },
          hidden: { discipline: -10, orgScore: 10, mentality: 5 },
          addTag: '靠得住',
          statExplanations: {
            political: '举报违纪行为是政治立场的体现',
            risk: '得罪了赵鹏飞背后的关系网',
            teamwork: '同事们对你有了防备心',
          },
        },
        consequence: '纪委受理了举报。赵鹏飞被停职调查。但他的那些朋友，开始用不同的眼光看你了。',
        narrativeTags: ['reported_corruption', 'anti_corruption_hero'],
      },
      {
        id: 'b12_warn',
        text: '私下警告赵鹏飞收手',
        label: 'B',
        effects: {
          stats: { teamwork: 3, risk: 3 },
          hidden: { network: 5, mentality: -5 },
          statExplanations: {
            teamwork: '赵鹏飞感激你的"仗义"',
            risk: '你成了知情者，这本身就是风险',
          },
        },
        consequence: '"兄弟，我知道你好心。我会收敛的。"赵鹏飞拍着胸脯说。但你知道，他这种人，收敛不了多久。',
        narrativeTags: ['warned_colleague', 'complicit_knowledge'],
      },
      {
        id: 'b12_ignore',
        text: '装作什么都不知道',
        label: 'C',
        effects: {
          stats: { risk: 5 },
          hidden: { mentality: -10, discipline: 3 },
          addStain: true,
        },
        consequence: '你把那份材料锁进了抽屉最底层。夜里偶尔会想起来，翻个身，告诉自己"不关我的事"。',
        isEasiestChoice: true,
        narrativeTags: ['ignored_corruption', 'chose_silence'],
      },
      {
        id: 'b12_leverage',
        text: '留着把柄，关键时刻用',
        label: 'D',
        condition: { hasTag: '滑头' },
        effects: {
          stats: { risk: 8 },
          hidden: { network: 10, discipline: 5 },
          addStain: true,
          statExplanations: {
            risk: '手握把柄是双刃剑',
          },
        },
        consequence: '你把证据复印了一份藏好。赵鹏飞不知道，但总有一天这张牌会用上。问题是——到那一天，你还是你吗？',
        narrativeTags: ['kept_leverage', 'dark_strategy'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B13: 退休领导暗示接班
  {
    id: 'b_succession_hint',
    title: '关于领导班子换届工作的预通知',
    category: 'life_choice',
    description: '即将退休的分管领导私下找你谈话："我走之前，想把你推上去。但你得跟组织部的人吃顿饭，我来安排。"你知道这意味着什么——他在帮你铺路，但这条路的起点是一顿饭局。',
    triggerCondition: { minRankLevel: 3, minStat: { impression: 55 } },
    choices: [
      {
        id: 'b13_accept',
        text: '感谢栽培，赴约',
        label: 'A',
        effects: {
          stats: { impression: 10, risk: 8 },
          hidden: { orgScore: 15, network: 10, discipline: 5 },
          statExplanations: {
            impression: '老领导的推荐直接提升了你的能见度',
            risk: '饭局上的承诺迟早要兑现',
          },
        },
        consequence: '饭局上推杯换盏，你说了很多场面话。组织部的人对你印象不错。但回家的路上，你在想这些话里有几句是真的。',
        narrativeTags: ['patronage_network', 'political_dining'],
      },
      {
        id: 'b13_self_reliance',
        text: '感谢好意，我想靠自己',
        label: 'B',
        effects: {
          stats: { impression: -5, political: 5 },
          hidden: { orgScore: -5, mentality: 10 },
          statExplanations: {
            impression: '老领导有些失望',
            political: '坚持原则在组织眼中是加分项',
          },
        },
        consequence: '老领导叹了口气："你这孩子，太实在了。"走出办公室，你觉得脊梁挺得很直，但心里也有一丝不确定。',
      },
      {
        id: 'b13_delay',
        text: '先答应着，到时候看情况',
        label: 'C',
        effects: {
          stats: { impression: 3, risk: 3 },
          hidden: { mentality: -5 },
        },
        consequence: '"好的，听您安排。"你笑着说。但心里打算到时候找个理由推掉。左右逢源这件事，你越来越熟练了。',
        isEasiestChoice: true,
        narrativeTags: ['fence_sitting'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // B14: 婚姻危机
  {
    id: 'b_marriage_crisis',
    title: '关于加强干部家风建设的通知',
    category: 'life_choice',
    description: '爱人最近情绪很差，终于在一个深夜爆发了："你心里只有工作！孩子生病我一个人送医院，家长会从来没去过，你还记得我们的结婚纪念日吗？"你沉默了，因为你确实不记得。',
    triggerCondition: { minStat: { achievement: 40 }, maxStat: { health: 60 } },
    choices: [
      {
        id: 'b14_family_first',
        text: '请一周假，好好陪陪家人',
        label: 'A',
        effects: {
          stats: { health: 5, achievement: -8, impression: -5 },
          hidden: { family: 25, burnout: -15, mentality: 15 },
          statExplanations: {
            health: '休息让身体得到恢复',
            achievement: '请假期间工作交给别人了',
            impression: '领导觉得你不够拼',
          },
        },
        consequence: '一周的时间，你带孩子去了游乐园，陪爱人逛了街。孩子说"爸爸/妈妈今天好开心"的时候，你鼻子一酸。',
        narrativeTags: ['chose_family', 'work_life_balance'],
      },
      {
        id: 'b14_promise',
        text: '承诺会改，但这个月先忙完',
        label: 'B',
        effects: {
          stats: { achievement: 3 },
          hidden: { family: -5, mentality: -5 },
        },
        consequence: '"你每次都这么说。"爱人转身回了卧室，没有摔门。这比摔门更让你难受。',
        isEasiestChoice: true,
      },
      {
        id: 'b14_argue',
        text: '解释工作压力，希望对方理解',
        label: 'C',
        effects: {
          stats: { political: 2 },
          hidden: { family: -15, mentality: -10 },
          statExplanations: {
            political: '你用"为了这个家"合理化了一切',
          },
        },
        consequence: '"我不是为了这个家吗？"你说完就后悔了。爱人的眼泪比任何反驳都有力。冷战开始了。',
        narrativeTags: ['family_conflict'],
      },
      {
        id: 'b14_therapy',
        text: '提议一起去做心理咨询',
        label: 'D',
        condition: { minStat: { ability: 60 } },
        effects: {
          stats: { health: 3 },
          hidden: { family: 15, mentality: 10 },
          statExplanations: {
            health: '正视问题本身就是一种疗愈',
          },
        },
        consequence: '咨询师说："你们的问题不是不爱，是不会表达。"三次咨询后，家里的气氛好多了。同事问你怎么最近精神好了，你笑而不答。',
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
