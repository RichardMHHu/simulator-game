// ==========================================
// v2.0-beta: Leader interaction events (领导互动事件)
// 6 scenarios where the leader directly interacts with the player
// ==========================================

import type { GameEvent } from '../../types/events'

export const LEADER_EVENTS: GameEvent[] = [
  // L1: 领导单独约谈
  {
    id: 'l_private_talk',
    title: '关于近期工作情况的谈话通知',
    category: 'life_choice',
    description: '领导秘书通知你下午三点去领导办公室谈话。走廊里你碰到刚从办公室出来的同事，他面色凝重地看了你一眼，什么都没说。',
    choices: [
      {
        id: 'l1_prepared',
        text: '提前准备工作汇报材料',
        label: 'A',
        effects: {
          stats: { impression: 5, ability: 3 },
          hidden: { mentality: 3 },
          statExplanations: {
            impression: '充分准备让领导刮目相看',
            ability: '整理材料本身也是能力提升',
          },
        },
        consequence: '你花了两个小时整理了详尽的工作汇报。领导翻看材料时说："不错，你做事比较扎实。"走出办公室，你长出一口气。',
      },
      {
        id: 'l1_casual',
        text: '轻松应对，领导问什么答什么',
        label: 'B',
        effects: {
          stats: { impression: -2 },
          hidden: { mentality: 5 },
        },
        consequence: '"最近忙什么呢？"领导随口问了几个问题，你答得中规中矩。领导没什么表情，说了句"继续努力"就让你走了。',
        isEasiestChoice: true,
      },
      {
        id: 'l1_probe',
        text: '试探领导找你的真实目的',
        label: 'C',
        effects: {
          stats: { political: 5, impression: 2 },
          hidden: { network: 3 },
          statExplanations: {
            political: '你敏锐地捕捉到了信号',
            impression: '适度的试探显示了政治成熟',
          },
        },
        consequence: '你巧妙地把话题引向了最近的人事变动。领导微微一笑："你这个年轻人，倒是挺敏锐。"原来他在考察你对大局的判断力。',
        narrativeTags: ['leader_favor'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 3,
    // Variants by leader type
    variants: [
      {
        condition: { leaderType: 'new_broom' },
        description: '新来的领导以雷厉风行著称。他让秘书通知你下午三点谈话，还特地强调"带上你最近负责的项目进展"。',
        choices: [
          {
            id: 'l1v_reform_data',
            text: '用数据说话，准备详尽的KPI报告',
            label: 'A',
            effects: {
              stats: { impression: 8, ability: 3 },
              hidden: { orgScore: 3 },
              statExplanations: { impression: '改革型领导最看重实绩数据' },
            },
            consequence: '你列出了十几组对比数据。领导看完说："这才是我要的——用数字说话，不要来虚的。"你被安排进了新项目组。',
            narrativeTags: ['reform_favor'],
          },
          {
            id: 'l1v_reform_idea',
            text: '准备一份改进方案一并提交',
            label: 'B',
            effects: {
              stats: { impression: 5, achievement: 3, risk: 3 },
              statExplanations: { risk: '方案如果不合领导心意就尴尬了' },
            },
            consequence: '领导翻了翻你的改进方案，沉吟半晌："有想法。但有些不太成熟——先放这儿，我看看。"',
          },
          {
            id: 'l1v_reform_safe',
            text: '老实汇报，不多说也不少说',
            label: 'C',
            effects: { stats: { impression: -3 } },
            consequence: '"你就没什么自己的想法吗？"领导有些失望。改革型领导需要的是执行力和创新力，不是循规蹈矩。',
            isEasiestChoice: true,
          },
        ],
      },
      {
        condition: { leaderType: 'pragmatic' },
        description: '老领导让你下午去一趟。他办公室里总是泡着一壶茶，说话慢条斯理，但每句话都有分量。',
        choices: [
          {
            id: 'l1v_cons_respect',
            text: '恭恭敬敬地汇报，多听少说',
            label: 'A',
            effects: {
              stats: { impression: 5, political: 3 },
              hidden: { mentality: 3 },
              statExplanations: { impression: '老派领导看重态度和规矩' },
            },
            consequence: '你坐在沙发上，茶喝了三杯，话说了十句。老领导满意地点点头："你这个年轻人，稳当。"有时候，沉默比雄辩更有力。',
          },
          {
            id: 'l1v_cons_learn',
            text: '向领导请教工作经验',
            label: 'B',
            effects: {
              stats: { impression: 3, political: 5 },
              hidden: { network: 5 },
            },
            consequence: '老领导谈兴大起，讲了当年的很多故事。临走他拍拍你的肩："以后有不懂的，可以来找我。"你获得了一个重要的靠山。',
            narrativeTags: ['conservative_mentor'],
          },
          {
            id: 'l1v_cons_rush',
            text: '快速汇报完就告辞',
            label: 'C',
            effects: { stats: { impression: -5 }, hidden: { mentality: 3 } },
            consequence: '你噼里啪啦说了一通就要走。老领导脸色沉了下来："年轻人，别那么急。"你意识到自己犯了老派领导最忌讳的错。',
            isEasiestChoice: true,
          },
        ],
      },
    ],
  },

  // L2: 领导让你写重要材料
  {
    id: 'l_write_material',
    title: '关于起草重要材料的工作安排',
    category: 'daily',
    description: '领导把你叫进去："下周有个重要会议，我需要一份发言稿。你来写。"这是你第一次被委以如此重要的材料。写好了是表现的机会，写砸了后果严重。',
    choices: [
      {
        id: 'l2_allnight',
        text: '通宵赶稿，追求完美',
        label: 'A',
        effects: {
          stats: { impression: 8, ability: 5, health: -5 },
          hidden: { burnout: 10, orgScore: 5 },
          statExplanations: {
            impression: '材料写得漂亮，领导非常满意',
            ability: '高压下的写作大幅提升能力',
            health: '连续通宵身体有些吃不消',
          },
        },
        consequence: '你改了七遍，凌晨四点终于定稿。领导看了连声说好，会上念得很顺。散会后有人问"这稿子谁写的"，领导提了你的名字。',
        narrativeTags: ['ghostwriter', 'material_expert'],
      },
      {
        id: 'l2_template',
        text: '参考以前的材料模板来写',
        label: 'B',
        effects: {
          stats: { ability: 2, impression: 2 },
        },
        consequence: '你找到了去年类似会议的材料，改了改数据和措辞交上去。领导看了说"中规中矩"，批了几处让你改。不算出彩，但也没出错。',
        isEasiestChoice: true,
      },
      {
        id: 'l2_help',
        text: '找笔杆子同事帮忙把关',
        label: 'C',
        effects: {
          stats: { teamwork: 3, impression: 3 },
          hidden: { network: 3 },
          statExplanations: {
            teamwork: '懂得借力说明你成熟了',
            impression: '最终效果不错',
          },
        },
        consequence: '你写完初稿后找了科里的"笔杆子"老张帮你润色。他改了几个关键段落，效果立刻不一样了。领导很满意，但你知道功劳有一半是老张的。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // L3: 领导的饭局
  {
    id: 'l_dinner_arrangement',
    title: '关于接待相关工作安排的通知',
    category: 'daily',
    description: '领导要宴请上级来的考察组，点名让你来安排。菜品、酒水、座位、话题——每一样都有讲究。安排好了是本事，安排砸了是大忌。',
    choices: [
      {
        id: 'l3_meticulous',
        text: '精心安排每个细节',
        label: 'A',
        effects: {
          stats: { impression: 5, achievement: 3, health: -2 },
          hidden: { network: 5 },
          statExplanations: {
            impression: '领导对你的安排非常满意',
            achievement: '饭局成功促进了合作',
            health: '来回张罗很累',
          },
        },
        consequence: '你提前踩了三家餐厅，确认了座次、菜单、停车位。席间气氛融洽，考察组长频频举杯。散场时领导拍了拍你的肩膀："办事靠谱。"',
      },
      {
        id: 'l3_delegate',
        text: '找熟悉接待的同事帮忙',
        label: 'B',
        effects: {
          stats: { teamwork: 3, impression: 1 },
          hidden: { mentality: 3 },
        },
        consequence: '你把接待方面不熟的部分交给了经验丰富的老刘。饭局办得不错，但领导知道不全是你的功劳。',
        isEasiestChoice: true,
      },
      {
        id: 'l3_simple',
        text: '简单安排，不铺张',
        label: 'C',
        effects: {
          stats: { political: 3, impression: -3 },
          hidden: { discipline: -3 },
          statExplanations: {
            political: '节俭接待符合规定',
            impression: '但领导觉得你不够重视',
          },
        },
        consequence: '你订了单位食堂的包间，菜很一般。考察组倒是没说什么，但你看到领导脸上闪过一丝不悦。在反腐时代，简朴没错；但该有的面子不能丢。',
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 2,
  },

  // L4: 领导的秘密任务
  {
    id: 'l_secret_task',
    title: '关于协助处理有关事项的口头通知',
    category: 'life_choice',
    description: '领导下班后单独找你："有件事需要你帮忙，但不要跟别人说。"他递给你一份名单，上面是几个企业的联系方式。"帮我约一下，就说是朋友聚聚。"你心里明白，这种"聚聚"可能不简单。',
    triggerCondition: { minStat: { impression: 50 } },
    choices: [
      {
        id: 'l4_obey',
        text: '照办，不多问',
        label: 'A',
        effects: {
          stats: { impression: 10, risk: 10 },
          hidden: { faction: 15, discipline: 8 },
          addStain: true,
          statExplanations: {
            impression: '领导认为你值得信任',
            risk: '参与灰色地带留下隐患',
          },
        },
        consequence: '你默默联系了名单上的人，安排了饭局。领导从此对你更加信任，有些事开始让你经手。但你知道，你已经上了一条船。',
        narrativeTags: ['leaders_man', 'gray_zone'],
      },
      {
        id: 'l4_clarify',
        text: '委婉地多问两句',
        label: 'B',
        effects: {
          stats: { impression: -3, political: 3 },
          hidden: { mentality: -5 },
          statExplanations: {
            impression: '领导觉得你不够听话',
            political: '但你展现了一定的底线意识',
          },
        },
        consequence: '"领导，这个……是公务接待吗？需不需要走流程？"领导沉默了几秒："算了，我让别人来吧。"你知道你可能错过了一个"机会"——但也可能避开了一个坑。',
      },
      {
        id: 'l4_refuse',
        text: '找借口推掉',
        label: 'C',
        effects: {
          stats: { impression: -8, political: 8 },
          hidden: { discipline: -5, orgScore: 3 },
          statExplanations: {
            impression: '领导从此对你冷淡了很多',
            political: '你保住了自己的底线',
          },
        },
        consequence: '"领导，我这两天家里有点事……"你找了个理由推掉了。领导没再说什么，但之后有一段时间，好的活不再轮到你了。',
        narrativeTags: ['refused_leader'],
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // L5: 领导在会上点名批评你
  {
    id: 'l_public_criticism',
    title: '关于近期工作会议的通知',
    category: 'fate',
    description: '全体大会上，领导突然点了你的名："某某同志，你负责的那件事进展怎么样了？"全场安静下来，几十双眼睛齐刷刷看向你。你心里一紧——那件事确实没做完。',
    triggerCondition: { maxStat: { achievement: 40 } },
    choices: [
      {
        id: 'l5_admit',
        text: '坦诚承认进度落后',
        label: 'A',
        effects: {
          stats: { impression: -3, political: 5, popularity: 3 },
          hidden: { mentality: -8 },
          statExplanations: {
            impression: '领导觉得你工作没做好',
            political: '但你的坦诚赢得了尊重',
            popularity: '同事觉得你是个实在人',
          },
        },
        consequence: '"报告领导，这个项目确实遇到了一些困难，目前还在推进中。"你如实说了。领导脸色不好看，但散会后有同事跟你说："你刚才那样挺好的，起码没推卸。"',
      },
      {
        id: 'l5_blame',
        text: '解释客观困难和外部原因',
        label: 'B',
        effects: {
          stats: { impression: -5, teamwork: -3 },
          hidden: { mentality: -3 },
          statExplanations: {
            impression: '领导更不高兴了',
            teamwork: '涉及到的部门对你有意见',
          },
        },
        consequence: '"这个事情涉及好几个部门，对方配合不太积极……"你话没说完，领导打断了："我不听理由，我要结果。"会场里的空气更冷了。',
        isEasiestChoice: true,
      },
      {
        id: 'l5_promise',
        text: '当场立下军令状',
        label: 'C',
        effects: {
          stats: { impression: 3, risk: 5, achievement: 3 },
          hidden: { burnout: 10 },
          statExplanations: {
            impression: '领导被你的态度打动',
            risk: '军令状意味着没有退路',
            achievement: '压力转化为动力',
          },
        },
        consequence: '"领导，给我一个月，保证完成！"你站起来说。领导看了你几秒："好，一个月。"散会后你长出一口气，然后意识到——一个月，真的够吗？',
        narrativeTags: ['pledged_result'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // L6: 领导生病住院
  {
    id: 'l_leader_hospitalized',
    title: '关于领导同志住院治疗的内部通知',
    category: 'emotional',
    description: '领导突然住院了，据说是心脏出了问题。单位里一下子群龙无首，各种猜测满天飞。有人说可能要换人，有人在打听要不要去探望。你也在想：去，还是不去？',
    choices: [
      {
        id: 'l6_visit',
        text: '第一时间去医院探望',
        label: 'A',
        effects: {
          stats: { impression: 8, popularity: -2 },
          hidden: { faction: 10, network: 3 },
          statExplanations: {
            impression: '领导很感动你第一个来',
            popularity: '有人说你在拍马屁',
          },
        },
        consequence: '你买了水果赶到医院。领导虽然虚弱，但看到你来了眼里有了光。病房里只有你一个下属。领导说："记住谁在你困难的时候来看你。"',
        narrativeTags: ['loyalty_shown'],
      },
      {
        id: 'l6_wait',
        text: '等几天，跟同事一起去',
        label: 'B',
        effects: {
          stats: { impression: 2, teamwork: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '你等到第三天，和几个同事一起去了。领导笑了笑说"谢谢你们来看我"。不功不过，但也不出挑。',
        isEasiestChoice: true,
      },
      {
        id: 'l6_distance',
        text: '保持距离，正常工作',
        label: 'C',
        effects: {
          stats: { impression: -5, political: 3 },
          hidden: { mentality: 5 },
          statExplanations: {
            impression: '领导回来后对你明显冷淡',
            political: '但你没有参与任何派系表态',
          },
        },
        consequence: '你没有去医院。领导回来后有人告诉他谁去了谁没去。你的名字不在名单上。在体制内，有些账是一辈子的。',
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
