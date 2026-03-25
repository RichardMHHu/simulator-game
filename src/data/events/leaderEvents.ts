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

  // ==========================================
  // HIGH-RANK EXCLUSIVE EVENTS: Level 5-7
  // 副处长 (Level 5): 7 events
  // 处长 (Level 6): 7 events
  // 副厅长 (Level 7): 6 events
  // ==========================================

  // ---- 副处长 (Level 5) ----

  // S1: 人事任命
  {
    id: 'senior_personnel_decision',
    title: '关于处室内部职位推荐工作的通知',
    category: 'life_choice',
    description: '上面给了你一个名额，让你推荐一名科员参加系统内业务骨干培训，完成后极有可能晋升为科长。三个候选人都来找过你：老李是你一手带出来的，工作扎实，但年纪偏大；小周能力强，是厅长秘书的亲戚；赵姐任劳任怨多年，背后有老处长撑腰。推谁，都是得罪人。',
    triggerCondition: { minRankLevel: 5, maxRankLevel: 5 },
    choices: [
      {
        id: 'sp1_recommend_old_li',
        text: '推荐老李，论功行赏',
        label: 'A',
        effects: {
          stats: { popularity: 8, political: -5, impression: 3 },
          hidden: { network: 5, faction: -5 },
          statExplanations: {
            popularity: '基层同事看到你讲感情、重情义',
            political: '得罪了厅长秘书那条线',
          },
        },
        consequence: '老李拿到名额，当晚给你发了条消息："处长，我不会忘记你的。"但小周第二天见到你，笑容淡了许多。在体制内，每一个人情都有它的成本。',
        narrativeTags: ['loyal_to_subordinate'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { popularity: 5 },
            hidden: { network: 8 },
          },
          description: '老李晋升后，带着整个科室的心向着你，关键时刻替你挡了一次风险。',
        },
      },
      {
        id: 'sp1_recommend_zhou',
        text: '推荐小周，向上借力',
        label: 'B',
        effects: {
          stats: { political: 10, popularity: -8, impression: 5 },
          hidden: { faction: 10, network: 8 },
          statExplanations: {
            political: '通过厅长秘书这条线搭上了更高层的关系',
            popularity: '下属们看出你更看重背景而非实绩',
          },
        },
        consequence: '厅长秘书特地打电话来道谢。你心里清楚，这一次推荐，是在向上投资。老李当天提前下班，你假装没看见。',
        narrativeTags: ['power_play', 'upward_alliance'],
        delayedConsequence: {
          monthsLater: 12,
          effects: {
            stats: { political: 8, impression: 6 },
            hidden: { faction: 8 },
          },
          description: '小周晋升后在厅里为你美言数次，你的晋升通道悄悄打开了一条缝。',
        },
      },
      {
        id: 'sp1_recommend_zhao',
        text: '推荐赵姐，尊重老处长的面子',
        label: 'C',
        effects: {
          stats: { political: 5, impression: 5 },
          hidden: { faction: 5, mentality: -5 },
          statExplanations: {
            political: '与老处长的关系得到维系',
            impression: '上级看到你懂规矩、识大体',
          },
        },
        consequence: '老处长打了个电话来说"辛苦了"。赵姐感激涕零。但你夜里躺着想，这个名额本该是老李的——那份亏欠，压在心上。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S2: 跨部门博弈
  {
    id: 'senior_cross_dept',
    title: '关于跨部门协同推进重点工作的情况说明',
    category: 'daily',
    description: '你主导的新项目需要综合处配合提供数据支撑，但综合处处长老冯跟你一直有些竞争关系。他不明着拒绝，就是一拖再拖，材料迟迟不给。你的项目进度因此卡壳，而上面已经催了两次了。',
    triggerCondition: { minRankLevel: 5, maxRankLevel: 5 },
    choices: [
      {
        id: 'sc1_escalate',
        text: '直接向分管副厅长反映',
        label: 'A',
        effects: {
          stats: { achievement: 10, political: -8, teamwork: -5 },
          hidden: { faction: -5, orgScore: 5 },
          statExplanations: {
            achievement: '项目得以推进，上级满意',
            political: '越级反映让你在同级之间留下不好名声',
          },
        },
        consequence: '副厅长当天就批示要求综合处配合。老冯当着你的面交了材料，脸上挂着你看不懂的笑。项目推进了，但从此处室走廊遇见他，你们之间多了一道无形的墙。',
        narrativeTags: ['escalated_conflict'],
      },
      {
        id: 'sc1_negotiate',
        text: '私下约老冯吃顿饭谈清楚',
        label: 'B',
        effects: {
          stats: { teamwork: 8, political: 5, achievement: 5 },
          hidden: { network: 8, mentality: -3 },
          statExplanations: {
            teamwork: '化解了部门间的冲突',
            political: '展示了横向协调能力',
          },
        },
        consequence: '两杯酒下去，老冯说了实话——他们处也有个项目要你配合。你们交换了条件。材料第二天就来了。体制里，有些壁垒是用饭局砸开的。',
        isEasiestChoice: true,
      },
      {
        id: 'sc1_workaround',
        text: '绕开综合处，另辟蹊径找数据',
        label: 'C',
        effects: {
          stats: { ability: 8, achievement: 8, teamwork: -3 },
          hidden: { orgScore: 8, network: 3 },
          statExplanations: {
            ability: '硬生生找到了替代数据来源，彰显了工作能力',
            achievement: '项目如期完成，上级对你的能力印象深刻',
          },
        },
        consequence: '你从统计局的公开数据库和基层上报材料里拼凑出了完整的数据。报告提交后，副厅长专门在会上夸了你"有办法"。老冯的脸色说明他听到了这句话。',
        narrativeTags: ['problem_solver'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S3: 媒体曝光危机
  {
    id: 'senior_media_crisis',
    title: '关于妥善处理网络舆情事件的紧急通知',
    category: 'fate',
    description: '周五下午五点半，你刚要下班，手机突然响了。一个自媒体账号发了篇文章，点名批评你分管的某项行政许可工作"暗箱操作、吃拿卡要"，配上了几张截图。文章已经有两万转发。局长让你半小时内拿出处置方案。',
    triggerCondition: { minRankLevel: 5, maxRankLevel: 5 },
    choices: [
      {
        id: 'sm1_transparent',
        text: '迅速核查，主动公开回应',
        label: 'A',
        effects: {
          stats: { achievement: 12, impression: 10, political: 5 },
          hidden: { orgScore: 10, mentality: -8 },
          statExplanations: {
            achievement: '舆情处置得当，赢得公众信任',
            impression: '局长称赞你的处置成熟老到',
          },
        },
        consequence: '你连夜核查，确认截图属实——是下面一个办事人员的问题。你当晚在官方平台公开致歉并通报处理结果。第二天新闻变成了"政府积极回应"。代价是你整夜没睡，但这一仗你打赢了。',
        narrativeTags: ['crisis_handled', 'transparent_official'],
        delayedConsequence: {
          monthsLater: 3,
          effects: {
            stats: { impression: 8, achievement: 5 },
          },
          description: '这次危机公关被上级当作正面案例在全局通报，你的名字被更多人记住。',
        },
      },
      {
        id: 'sm1_suppress',
        text: '先压住舆论，再内部消化',
        label: 'B',
        effects: {
          stats: { impression: -5, political: -8, risk: 15 },
          hidden: { discipline: 10, mentality: -5 },
          statExplanations: {
            risk: '压舆论的行为本身容易成为更大的新闻',
            political: '上级认为你处置失当、遮遮掩掩',
          },
        },
        consequence: '你联系了平台要求删帖，但消息已经扩散。第二天又有媒体跟进报道，标题变成了"疑遭删帖，官员拒回应"。局里专门开会点名批评了你的处置方式。',
        narrativeTags: ['crisis_mishandled'],
      },
      {
        id: 'sm1_pushdown',
        text: '把责任推给具体经办人员',
        label: 'C',
        effects: {
          stats: { political: -5, teamwork: -10, impression: -3 },
          hidden: { faction: -8, mentality: -3 },
          addStain: true,
          statExplanations: {
            teamwork: '下属对你彻底寒心，失去向心力',
            political: '上级认为你不担当，遇事甩锅',
          },
        },
        consequence: '你在处置声明里将经办人员的名字拿出来顶雷。对方的亲属发帖喊冤，事件二次发酵。局里来了督察组，你的分管工作被重点审查。下属们的眼神变了。',
        isEasiestChoice: true,
        narrativeTags: ['threw_subordinate_under_bus'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S4: 预算争夺
  {
    id: 'senior_budget_fight',
    title: '关于年度部门预算编制工作的安排',
    category: 'daily',
    description: '财务处通知各处室提交明年预算申请，总盘子就那么大，多个处室都在抢。你处室有个重要项目急需资金，但另外两个强势处室的处长已经找局长打过招呼了。财务处长老徐是老好人，谁都不得罪，他让你们自己先"协商"。',
    triggerCondition: { minRankLevel: 5, maxRankLevel: 5 },
    choices: [
      {
        id: 'sb1_lobby',
        text: '先去分管局长办公室走一遍',
        label: 'A',
        effects: {
          stats: { achievement: 10, political: 8, impression: 5 },
          hidden: { faction: 8, network: 5 },
          statExplanations: {
            achievement: '项目拿到了足额资金',
            political: '在局长面前刷了一次存在感',
          },
        },
        consequence: '你带着详细的项目可研报告去找了局长。局长看了几眼，说了句"这个项目确实重要"。财务会上你的申请几乎没有被压缩。事后老徐私下说："你这个办法，其他人没想到。"',
        narrativeTags: ['budget_winner', 'political_savvy'],
      },
      {
        id: 'sb1_data',
        text: '用数据和政策依据据理力争',
        label: 'B',
        effects: {
          stats: { ability: 8, achievement: 6, political: -3 },
          hidden: { orgScore: 5 },
          statExplanations: {
            ability: '专业的论证材料体现了你的业务能力',
            political: '过于技术性的论证在博弈中缺少情感温度',
          },
        },
        consequence: '你的预算申请材料是所有处室里最厚的，每一项开支都附了政策依据。财务会上你据理力争，最终拿到了七成经费——没有全额，但已是最公平的一份。',
        isEasiestChoice: true,
      },
      {
        id: 'sb1_trade',
        text: '与其他处室交换支持',
        label: 'C',
        effects: {
          stats: { teamwork: 8, achievement: 8, political: 5 },
          hidden: { network: 10, faction: 5 },
          statExplanations: {
            teamwork: '建立了跨部门的利益同盟',
            achievement: '通过联合谈判争取到了更优厚的预算',
          },
        },
        consequence: '你找了第三处的处长老曾私下谈判。你支持他们的设备采购，他支持你的项目经费，两处联合向财务施压。结果两家都超额完成了目标。体制内的博弈，有时候合作比对抗更有效率。',
        narrativeTags: ['coalition_builder'],
        delayedConsequence: {
          monthsLater: 4,
          effects: {
            stats: { teamwork: 5 },
            hidden: { network: 8 },
          },
          description: '与老曾结下的默契延伸到了其他工作，你们形成了一个稳固的横向联盟。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S5: 恩师变故
  {
    id: 'senior_mentor_betrayal',
    title: '关于配合相关部门开展调查工作的通知',
    category: 'fate',
    description: '你最重要的靠山——当年提拔你的老局长张明远，因为一起基建项目的问题被纪委双规了。消息像地震一样在系统里传开。下午，一个你不认识的人来找你，说要"了解一些情况"，并递给你一张没有单位落款的名片。',
    triggerCondition: { minRankLevel: 5, maxRankLevel: 5 },
    choices: [
      {
        id: 'smt1_cooperate',
        text: '如实配合调查，讲清楚你知道的',
        label: 'A',
        effects: {
          stats: { political: 10, risk: -8, impression: 5 },
          hidden: { discipline: -10, orgScore: 10, mentality: -8 },
          statExplanations: {
            political: '清白表态让你在调查中站稳了脚跟',
            risk: '如实说明与违纪事项切割干净',
          },
        },
        consequence: '你说了你所了解的，没有隐瞒，也没有主动揭发不确定的事。对方记了很多笔记，临走说了句"谢谢配合"。你不知道这次谈话最终会有什么影响，但你知道自己没有撒谎。',
        narrativeTags: ['survived_purge', 'clean_record'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { impression: 8, political: 5 },
            hidden: { orgScore: 8 },
          },
          description: '调查结束，你被认定与违纪事项无关。新任局长对你的"清白"有所耳闻，开始单独找你谈话。',
        },
      },
      {
        id: 'smt1_deflect',
        text: '谨慎应对，只说场面话',
        label: 'B',
        effects: {
          stats: { risk: 5, political: -3 },
          hidden: { mentality: -10, discipline: 5 },
          statExplanations: {
            risk: '模糊表态可能被认为是在包庇',
            political: '两面不得罪，但也两面不讨好',
          },
        },
        consequence: '"我平时和张局长主要是工作关系……具体的事我不太清楚。"你字斟句酌，说了半小时废话。对方离开前问了一句："你想清楚了，如果有什么要补充的，随时可以联系我们。"那张名片压在你抽屉最深处。',
        isEasiestChoice: true,
      },
      {
        id: 'smt1_lawyer',
        text: '私下联系律师，搞清楚自己的法律风险',
        label: 'C',
        effects: {
          stats: { ability: 5, risk: -5, political: 5 },
          hidden: { mentality: 5, discipline: -5 },
          statExplanations: {
            ability: '用法律思维保护自己，体现了成熟',
            risk: '明确了边界，避免了不必要的麻烦',
          },
        },
        consequence: '律师告诉你：如实陈述是最安全的，沉默反而容易引起怀疑。第二天你主动联系了调查组，把时间线和事实捋清楚交代了一遍。对方明显满意了许多。',
        narrativeTags: ['legally_aware'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S6: 下属捅娄子
  {
    id: 'senior_subordinate_trouble',
    title: '关于反映相关工作人员违规问题的举报信处理',
    category: 'fate',
    description: '纪检部门转来一封举报信，实名举报你的下属小刘在一次行政执法中收取了当事人的"辛苦费"。证据是一张转账记录截图，金额两千元。小刘是你一手提拔的，平时工作尽职，家里上有老下有小。但规矩就是规矩。',
    triggerCondition: { minRankLevel: 5, maxRankLevel: 5 },
    choices: [
      {
        id: 'ss1_report',
        text: '如实上报，按规定处理',
        label: 'A',
        effects: {
          stats: { political: 10, teamwork: -8, impression: 5 },
          hidden: { discipline: -12, orgScore: 12, mentality: -8 },
          addStain: false,
          statExplanations: {
            political: '依规处置体现了你对规矩的坚守',
            teamwork: '下属们对你的冷酷有些心寒',
          },
        },
        consequence: '小刘被处以警告处分并退还款项，调离了执法岗位。他走那天，没有来和你道别。你在规矩和情感之间选择了前者——这个选择没有对错，但你要学会与它的代价共处。',
        narrativeTags: ['rule_enforcer'],
        delayedConsequence: {
          monthsLater: 8,
          effects: {
            stats: { impression: 10, political: 8 },
            hidden: { orgScore: 10 },
          },
          description: '上级在廉政考核中专门肯定了你的处置方式，认为你"在关键时刻守住了底线"。',
        },
      },
      {
        id: 'ss1_cover',
        text: '先内部谈话，让他退钱了事',
        label: 'B',
        effects: {
          stats: { teamwork: 5, popularity: 5, risk: 15 },
          hidden: { discipline: 15, faction: 3, mentality: -5 },
          addStain: true,
          statExplanations: {
            risk: '瞒报举报信是非常严重的违规行为',
            teamwork: '下属感激你，向心力增强',
          },
        },
        consequence: '你私下找小刘谈话，他连夜退了钱，写了检讨。举报人没有再追。一切看起来平息了。但那封举报信的副本留在纪检系统里，你的"瞒报"行为也被系统记录了。有些账，暂时压下去，不代表不存在。',
        isEasiestChoice: true,
        narrativeTags: ['covered_for_subordinate'],
      },
      {
        id: 'ss1_investigate',
        text: '先核实真相，再决定如何处理',
        label: 'C',
        effects: {
          stats: { ability: 8, political: 5, achievement: 5 },
          hidden: { orgScore: 5, mentality: -3 },
          statExplanations: {
            ability: '谨慎核实体现了成熟的管理能力',
            political: '既没冒进，也没姑息，处置有分寸',
          },
        },
        consequence: '你查了转账记录，又问了当事人。事实是：那笔钱是老乡借款，和执法无关，举报人是小刘的竞争对手。你向纪检如实说明情况，附上了核实材料。小刘得以澄清，但这件事让你意识到：管人，比管事更难。',
        narrativeTags: ['thorough_investigator'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S7: 起草政策
  {
    id: 'senior_policy_draft',
    title: '关于起草重要政策文件的工作安排',
    category: 'daily',
    description: '领导指定你主笔起草一份关于本市行业整顿的政策文件，这份文件将在全市层面下发。各方利益复杂：企业代表通过各种渠道向你表达了"期待"，老领导递话说"要考虑就业大局"，纪检也打招呼说"不能手软"。最终的文字，由你来写。',
    triggerCondition: { minRankLevel: 5, maxRankLevel: 5 },
    choices: [
      {
        id: 'spd1_strict',
        text: '按照纪检要求，写严格版本',
        label: 'A',
        effects: {
          stats: { achievement: 12, political: 5, popularity: -5 },
          hidden: { orgScore: 12, discipline: -8, network: -5 },
          statExplanations: {
            achievement: '政策执行有力度，整顿效果显著',
            popularity: '企业界和部分官员对你有意见',
          },
        },
        consequence: '文件下发后，行业里一片哗然。几家企业联名反映"执行压力太大"。但领导在会上说了一句话："这个文件，写得硬气。"你知道，文字是有骨气的，代价是得罪了一批人。',
        narrativeTags: ['policy_hardliner'],
        delayedConsequence: {
          monthsLater: 9,
          effects: {
            stats: { political: 10, achievement: 8 },
          },
          description: '这份文件被上级当作优秀政策范本在全省推广，你的名字出现在了政研报告的注脚里。',
        },
      },
      {
        id: 'spd1_balance',
        text: '在各方压力间寻求平衡',
        label: 'B',
        effects: {
          stats: { ability: 10, political: 8, achievement: 8 },
          hidden: { orgScore: 5, network: 5, mentality: -5 },
          statExplanations: {
            ability: '协调各方利益的能力得到充分锻炼',
            political: '在复杂局面下维系了各方关系',
          },
        },
        consequence: '你改了十二稿，每一稿都在某处让了步，又在另一处守住了。文件最终出来，没有人完全满意，也没有人明确反对。这，就是政策文件的艺术——或者说，妥协的艺术。',
        narrativeTags: ['policy_balancer'],
        isEasiestChoice: true,
      },
      {
        id: 'spd1_consult',
        text: '广泛征求基层意见，写接地气的版本',
        label: 'C',
        effects: {
          stats: { popularity: 10, ability: 8, achievement: 10 },
          hidden: { orgScore: 8, network: 8 },
          statExplanations: {
            popularity: '基层对这份文件评价极高，认为说到了点子上',
            achievement: '政策落地顺畅，整顿效果实在',
          },
        },
        consequence: '你花了三周时间下到基层调研，听了大量一线执行人员的意见。写出来的文件有血有肉，条款都是实际可操作的。领导批示"务实之作"，企业和基层都说"这次的政策是能落地的"。',
        narrativeTags: ['grassroots_connector', 'practical_policymaker'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 处长 (Level 6) ----

  // D1: 派系施压
  {
    id: 'director_faction_pressure',
    title: '关于近期重要工作协调的内部通报',
    category: 'life_choice',
    description: '厅里两个副厅长的矛盾已是公开的秘密。李副厅长是改革派，王副厅长是稳健派。最近一个重要项目同时落在两人的分管范围内，两人都单独找过你谈话，意思都很明确——需要你的处室"配合好"，言下之意是站队。走廊上碰见下属，他们眼神都在问：处长，咱们跟谁？',
    triggerCondition: { minRankLevel: 6, maxRankLevel: 6 },
    choices: [
      {
        id: 'dfp1_li',
        text: '倾向李副厅长，跟改革派走',
        label: 'A',
        effects: {
          stats: { political: 12, achievement: 8, risk: 10 },
          hidden: { faction: 15, network: 8 },
          statExplanations: {
            political: '改革派将你视为自己人，仕途前景光明',
            risk: '一旦改革派落败，你的处境将非常危险',
          },
        },
        consequence: '你向李副厅长的方向靠拢，在几次关键会议上为改革方案发声。李副厅长当着众人的面表扬了你"有魄力"。但王副厅长那边的眼神开始变得意味深长。你上了一艘大船，能不能靠岸，要看风向。',
        narrativeTags: ['reform_camp', 'faction_committed'],
        delayedConsequence: {
          monthsLater: 12,
          effects: {
            stats: { political: 15, impression: 10 },
            hidden: { faction: 10 },
          },
          description: '李副厅长升任厅长，第一件事就是推荐了你进入厅党委的考察名单。',
        },
      },
      {
        id: 'dfp1_wang',
        text: '倾向王副厅长，跟稳健派走',
        label: 'B',
        effects: {
          stats: { political: 8, risk: 5, impression: 5 },
          hidden: { faction: 10, network: 10 },
          statExplanations: {
            political: '稳健派根基深厚，是更安全的选择',
            impression: '王副厅长将你视为可靠的人',
          },
        },
        consequence: '你在几次汇报中有意强调了稳定和风险控制，与王副厅长的立场吻合。王副厅长找你私下谈了一次，说话比以前随和了很多。选择稳健派，意味着更慢但更安全的路。',
        narrativeTags: ['conservative_camp'],
      },
      {
        id: 'dfp1_neutral',
        text: '保持中立，做好本职工作',
        label: 'C',
        effects: {
          stats: { political: -5, impression: 3, ability: 5 },
          hidden: { mentality: 5, faction: -5 },
          statExplanations: {
            political: '两边都不完全信任你，晋升机会减少',
            ability: '把精力放在业务上，能力确实提升了',
          },
        },
        consequence: '你两边都不明确表态，用工作成绩说话。两个副厅长对你都有些不满意，但也都拿你没什么办法。中立的代价是——在关键节点，没有人会主动推你一把。',
        isEasiestChoice: true,
        narrativeTags: ['lone_wolf'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D2: 发现腐败
  {
    id: 'director_corruption_discover',
    title: '关于开展年度专项审查工作的情况说明',
    category: 'fate',
    description: '你带队去下属单位开展例行检查，无意间发现了一本不该存在的"内部账"：三年内有超过八十万元的资金通过虚假发票流向了不明账户。更让你心跳加速的是——账目上有一个你认识的名字：现任分管副厅长的小舅子。',
    triggerCondition: { minRankLevel: 6, maxRankLevel: 6 },
    choices: [
      {
        id: 'dcd1_report',
        text: '第一时间向纪检委报告',
        label: 'A',
        effects: {
          stats: { political: 15, risk: -10, impression: 10 },
          hidden: { orgScore: 15, discipline: -15, mentality: -10 },
          statExplanations: {
            political: '主动举报腐败，在上层建立了清廉形象',
            risk: '切割了与违纪人员的关系',
          },
        },
        consequence: '你把账本复印了一份，当天晚上通过保密渠道提交纪检委。两个月后，案件查实，涉案人员被处理。你的名字出现在了内部通报的"举报人"栏里——那一栏通常是空白的。这一步，你没有后退的余地，但你向前走了。',
        narrativeTags: ['whistleblower', 'corruption_fighter'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { political: 12, achievement: 10 },
            hidden: { orgScore: 12 },
          },
          description: '纪检委对你的举报行为给予了内部表彰，同时将你列为重点培养对象上报省委组织部。',
        },
      },
      {
        id: 'dcd1_hide',
        text: '当作没看见，把账本放回去',
        label: 'B',
        effects: {
          stats: { risk: 20, political: -10 },
          hidden: { discipline: 20, mentality: -15 },
          addStain: true,
          statExplanations: {
            risk: '知情不报本身已构成严重违规',
            political: '你与腐败链条产生了关联',
          },
        },
        consequence: '你把账本轻轻放回原处，检查报告上什么都没写。回程的车上，你一言不发。你以为这是聪明的选择。你不知道的是，纪检系统里已经有一条线索指向了这本账，而你的检查报告将成为另一个疑点。',
        isEasiestChoice: true,
        narrativeTags: ['turned_blind_eye'],
      },
      {
        id: 'dcd1_investigate',
        text: '悄悄多收集证据，再决定怎么办',
        label: 'C',
        effects: {
          stats: { ability: 10, political: 5, risk: 8 },
          hidden: { orgScore: 5, mentality: -8 },
          statExplanations: {
            ability: '谨慎的证据收集体现了成熟的判断',
            risk: '拖延举报时间可能被认为是有顾虑',
          },
        },
        consequence: '你用手机悄悄拍了关键页面，留了后手。回到单位后你查阅了相关采购记录，确认了数据矛盾。两周后，你以"专项审查补充材料"的名义，将完整证据链提交了纪检。有备而来，证据更扎实。',
        narrativeTags: ['evidence_collector'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D3: 晋升阻力
  {
    id: 'director_promotion_block',
    title: '关于干部考察工作的相关通知',
    category: 'fate',
    description: '组织部来考察，所有人都知道这次有副厅长的空缺，你是最有竞争力的候选人之一。但你通过可靠渠道得知，有人在考察组面前提出了对你的"疑虑"，措辞很有技巧——不是否定，而是"希望再锻炼锻炼"。说这话的人，是和你竞争同一个位置的另一个处长。',
    triggerCondition: { minRankLevel: 6, maxRankLevel: 6 },
    choices: [
      {
        id: 'dpb1_compete',
        text: '主动争取，展示工作成绩',
        label: 'A',
        effects: {
          stats: { achievement: 12, political: 8, impression: 10 },
          hidden: { orgScore: 10, mentality: -5 },
          statExplanations: {
            achievement: '充分展示了你的工作实绩',
            impression: '考察组对你的综合表现留下深刻印象',
          },
        },
        consequence: '你整理了三年来所有重要工作的量化成果，在考察谈话中从容陈述。你没有提那个人，也没有为自己辩解——只是用事实说话。考察结束后，组织部的人单独找你聊了半小时。这个半小时，很有意思。',
        narrativeTags: ['self_advocate'],
        delayedConsequence: {
          monthsLater: 4,
          effects: {
            stats: { political: 15, impression: 12 },
            hidden: { orgScore: 15 },
          },
          description: '晋升公示出来了，你的名字在第一位。那个"建议再锻炼"的人，被调去了偏远地区挂职。',
        },
      },
      {
        id: 'dpb1_network',
        text: '托关系，找靠得住的人打招呼',
        label: 'B',
        effects: {
          stats: { political: 10, impression: 5 },
          hidden: { faction: 12, network: 10, mentality: -8 },
          statExplanations: {
            political: '通过关系网化解了暗中的阻力',
            impression: '靠山在关键时刻发挥了作用',
          },
        },
        consequence: '你打了几个关键的电话，找到了一个与组织部有来往的退休老领导。他在合适的场合说了几句公道话。你不知道那些话的分量有多重，但一周后考察的气氛明显变了。',
        narrativeTags: ['used_network'],
        isEasiestChoice: true,
      },
      {
        id: 'dpb1_confront',
        text: '当面找那个处长谈清楚',
        label: 'C',
        effects: {
          stats: { political: -5, impression: 5, popularity: 8 },
          hidden: { mentality: 8, faction: -5 },
          statExplanations: {
            impression: '敢于当面沟通，展示了你的气度',
            political: '但在组织面前表现得不够沉稳',
          },
        },
        consequence: '你请他喝了杯咖啡，平静地告诉他你知道了考察组里发生的事。他脸色变了几变，最终挤出一句"都是误解"。你没有逼他道歉——你只是让他知道，你是明白人。这件事之后，他很少在你面前抬起头来。',
        narrativeTags: ['direct_confrontation'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D4: 重大项目拍板
  {
    id: 'director_major_project',
    title: '关于重大建设项目审批工作的请示',
    category: 'life_choice',
    description: '一个总投资十二亿的产业园区项目来到你的案头，需要你签字审批。项目本身符合政策方向，但施工方是由市里某个领导的亲属实际控制的企业，而且施工方案存在几处技术瑕疵。审批部门已经催了三次，说"上面很关注这个项目"。',
    triggerCondition: { minRankLevel: 6, maxRankLevel: 6 },
    choices: [
      {
        id: 'dmp1_sign',
        text: '签字通过，相信"上面关注"',
        label: 'A',
        effects: {
          stats: { political: 8, risk: 15 },
          hidden: { discipline: 15, faction: 8, mentality: -8 },
          addStain: true,
          statExplanations: {
            risk: '技术瑕疵一旦出问题，审批责任在你',
            political: '顺应了上面的意思，关系维持住了',
          },
        },
        consequence: '你在审批表上签了名。项目顺利推进，领导点了头。半年后，园区一期施工出现了质量问题，造成了损失。调查组找到你的审批记录，发现你没有对技术瑕疵提出书面意见。你的签名成了铁证。',
        isEasiestChoice: true,
        narrativeTags: ['rubber_stamped'],
      },
      {
        id: 'dmp1_condition',
        text: '提出整改条件，改完再签',
        label: 'B',
        effects: {
          stats: { ability: 12, achievement: 10, political: -5 },
          hidden: { orgScore: 12, discipline: -8, mentality: -5 },
          statExplanations: {
            ability: '坚持程序正义，用专业能力保护自己',
            political: '让"上面关注"的人等了，有些人不高兴了',
          },
        },
        consequence: '你出具了一份书面整改意见，列出了三处技术问题，要求施工方整改后重新报审。对方拖了两个月，修改了方案后重新来报。你再次仔细审查，签字。这两个月让部分人对你有了意见，但你留下了可以保护自己的书面证据。',
        narrativeTags: ['due_process'],
        delayedConsequence: {
          monthsLater: 8,
          effects: {
            stats: { impression: 10, political: 5 },
            hidden: { orgScore: 10 },
          },
          description: '项目推进顺利，质量没有问题。当年催你签字的人私下说："你当时坚持整改，确实是对的。"这句话，你记在了心里。',
        },
      },
      {
        id: 'dmp1_defer',
        text: '提请分管厅长集体研究决定',
        label: 'C',
        effects: {
          stats: { political: 5, risk: -8, impression: 5 },
          hidden: { orgScore: 8, faction: 3, mentality: 5 },
          statExplanations: {
            political: '把风险转移给了集体决策，保护了自己',
            risk: '集体决策让你不用独自承担责任',
          },
        },
        consequence: '你写了一份请示，将项目的背景、关注点和技术问题都列明，提请厅长办公会议研究。厅长看了请示，召集了一次专题会议。最终决定由集体表决通过——责任也由集体承担。有时候，把球传出去，是一种智慧。',
        narrativeTags: ['collective_decision'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D5: 同学求助
  {
    id: 'director_old_classmate',
    title: '关于接待大学同学来访的个人事项',
    category: 'emotional',
    description: '大学同学徐磊突然联系你，说要来拜访。你们二十年没怎么联系，他经营一家中型企业。见面后寒暄了没几句，他切入正题：他的公司在申请一个资质认证，刚好就在你们处室的审批范围内，材料已经递进来了，他希望你"关注一下"。桌上放着一个信封，他说"这是一点心意"。',
    triggerCondition: { minRankLevel: 6, maxRankLevel: 6 },
    choices: [
      {
        id: 'doc1_decline',
        text: '退回信封，正常走程序',
        label: 'A',
        effects: {
          stats: { political: 10, popularity: -3, impression: 8 },
          hidden: { discipline: -12, orgScore: 12, mentality: -5 },
          statExplanations: {
            political: '保持廉洁，长远看是最正确的选择',
            popularity: '徐磊有些失望，二十年的情谊出现了裂缝',
          },
        },
        consequence: '你把信封推回去："老徐，你的材料我知道了，如果符合条件，我们会按规定办理。"徐磊沉默了一会儿，把信封收了回去，然后说"好"。他走后，你坐了很久，脑子里全是大学时候他帮你搬宿舍的画面。规矩和情义，有时候真的没法两全。',
        narrativeTags: ['refused_bribery', 'integrity_kept'],
        delayedConsequence: {
          monthsLater: 5,
          effects: {
            stats: { impression: 8, political: 5 },
            hidden: { orgScore: 8, discipline: -8 },
          },
          description: '徐磊的资质申请材料完整，审批按正常程序通过了。他打电话来说了声谢谢，话里的意思，是他明白了。',
        },
      },
      {
        id: 'doc1_accept',
        text: '收下信封，打个招呼',
        label: 'B',
        effects: {
          stats: { popularity: 5, risk: 18 },
          hidden: { discipline: 18, network: 5, mentality: -10 },
          addStain: true,
          statExplanations: {
            risk: '收受贿赂的风险无论金额大小都是红线',
            popularity: '徐磊感激你，关系更近了',
          },
        },
        consequence: '你把信封放进了抽屉。两周后，徐磊的资质顺利通过。你们在一家私人会所吃了顿饭，他说"以后有什么需要，尽管开口"。一切看起来很好。但你不知道，那个信封里的钱已经留下了一条清晰的来往记录。',
        isEasiestChoice: true,
        narrativeTags: ['accepted_bribery'],
      },
      {
        id: 'doc1_redirect',
        text: '婉拒信封，但私下帮他协调流程',
        label: 'C',
        effects: {
          stats: { teamwork: 5, political: -3, risk: 8 },
          hidden: { network: 8, discipline: 5, mentality: -3 },
          statExplanations: {
            political: '打了程序的擦边球，有被认定违规的风险',
            teamwork: '协调了各方关系，让流程更顺畅',
          },
        },
        consequence: '你没收信封，但给负责审批的干事打了声招呼，让他"认真对待、正常程序"。这话的意思，懂的人都懂。一周后，徐磊的申请进入了快速通道。你告诉自己没收钱，所以没问题——但深夜里，你不确定这条线到底划在哪里。',
        narrativeTags: ['grey_zone_help'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D6: 带队检查
  {
    id: 'director_inspection_lead',
    title: '关于赴下属单位开展工作检查的通知',
    category: 'daily',
    description: '你带队去下面县区检查工作。到了驻地，县里的接待规格明显超标：酒店是五星的，晚宴摆了八桌，桌上的酒水价格放在台面上，一眼就能看出来。县委副书记亲自陪同，笑容可掬地说"不好意思，简单安排了一下"。',
    triggerCondition: { minRankLevel: 6, maxRankLevel: 6 },
    choices: [
      {
        id: 'dil1_refuse',
        text: '当场指出问题，要求降低规格',
        label: 'A',
        effects: {
          stats: { political: 12, impression: 10, popularity: -5 },
          hidden: { orgScore: 12, discipline: -10, network: -5 },
          statExplanations: {
            political: '展示了对廉政要求的坚守，上级欣赏',
            popularity: '让主人很下不来台，被认为"难相处"',
          },
        },
        consequence: '你当着所有人的面说："今晚换到单位食堂，自助餐，酒水自费。"空气凝固了三秒。县委副书记脸色白了白，但还是改了安排。当晚检查组几个人都有点不适应。第二天，检查工作进行得异常顺利——他们不想再给你挑毛病的机会了。',
        narrativeTags: ['frugality_enforcer'],
        delayedConsequence: {
          monthsLater: 3,
          effects: {
            stats: { impression: 10, political: 8 },
            hidden: { orgScore: 10 },
          },
          description: '厅纪检室得知了这件事，在廉政简报上点名表扬了你的处置。这条简报被上级领导看到了。',
        },
      },
      {
        id: 'dil1_accept',
        text: '睁一只眼闭一只眼，接受了',
        label: 'B',
        effects: {
          stats: { popularity: 3, political: -5, risk: 10 },
          hidden: { discipline: 12, network: 3, mentality: -5 },
          addStain: true,
          statExplanations: {
            risk: '接受超标接待是违反八项规定的',
            popularity: '县里的人感觉你好相处',
          },
        },
        consequence: '你坐下来了。酒喝了，菜吃了，回去睡了个好觉。检查报告写得也不错。但三个月后，另一个检查组在这个县发现了接待记录，你那次检查组的名字也在上面。审计找过来时，你解释了很久。',
        isEasiestChoice: true,
        narrativeTags: ['accepted_violation'],
      },
      {
        id: 'dil1_middle',
        text: '私下要求退掉高档酒水，保留宴请形式',
        label: 'C',
        effects: {
          stats: { political: 5, popularity: 3, risk: 5 },
          hidden: { network: 5, discipline: 5, mentality: 3 },
          statExplanations: {
            political: '保留了面子，又有所收敛',
            risk: '仍然存在违规嫌疑，只是程度轻了',
          },
        },
        consequence: '你悄悄叫来县里的联络员："把那几瓶茅台换成矿泉水，其他不动。"宴席照开，但规格降下来了一半。你没有当众让人难堪，县里也松了口气。这是体制内的一种折中——既不完全从众，也不完全对抗。',
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D7: 退二线暗示
  {
    id: 'director_retirement_prep',
    title: '关于干部队伍结构优化工作的谈话通知',
    category: 'fate',
    description: '厅组织处处长来找你"聊聊"。谈话气氛轻松，但每句话都字斟句酌。他说："您为厅里做了很多贡献，厅党委非常肯定。考虑到年龄结构……是否考虑转任调研员，为年轻同志腾出位置……当然，待遇一分不少。"你今年五十四岁，离法定退休还有六年。',
    triggerCondition: { minRankLevel: 6, maxRankLevel: 6 },
    choices: [
      {
        id: 'drp1_accept',
        text: '大度接受，主动配合',
        label: 'A',
        effects: {
          stats: { political: 10, popularity: 8, impression: 8 },
          hidden: { mentality: -15, orgScore: 10 },
          statExplanations: {
            political: '展示了大局意识，领导层高度评价你的姿态',
            popularity: '下属和同事敬重你的格局',
          },
        },
        consequence: '你笑着说："组织的安排，我服从。我这个年纪，也该给年轻人让位了。"回到办公室，你一个人坐了很久。窗外的城市和二十年前没有太大区别，但你的位置已经不同了。有些事，体面地结束，也是一种赢。',
        narrativeTags: ['graceful_exit'],
        delayedConsequence: {
          monthsLater: 3,
          effects: {
            stats: { popularity: 8, political: 5 },
            hidden: { mentality: -5 },
          },
          description: '你的接班人上任后，遇到困难还是会来找你请教。你的影响力以另一种方式延续了下去。',
        },
      },
      {
        id: 'drp1_resist',
        text: '委婉但明确地表示还想继续干',
        label: 'B',
        effects: {
          stats: { political: -8, risk: 8, impression: -5 },
          hidden: { mentality: 8, faction: -5 },
          statExplanations: {
            political: '被认为不识大体，晋升通道关闭',
            risk: '抵制组织安排是有风险的',
          },
        },
        consequence: '"我的工作还没做完，身体也还好……能不能再考虑考虑？"组织处处长的脸微微沉了一下，说"我会转达您的想法"。第二天，你发现自己被排除在了几个重要会议的通知名单之外。体制内，有些门一旦关了，就是关了。',
        isEasiestChoice: true,
        narrativeTags: ['resisted_retirement'],
      },
      {
        id: 'drp1_negotiate',
        text: '提条件：希望在一个体面位置退',
        label: 'C',
        effects: {
          stats: { political: 3, impression: 3 },
          hidden: { network: 5, mentality: 3, faction: 3 },
          statExplanations: {
            political: '为自己的最后一程争取了体面',
            impression: '展示了你对自身价值的清醒认知',
          },
        },
        consequence: '你说："我理解组织的考虑。但能否让我在退之前，主持完正在进行的那个重点项目？我也希望能以一个好的方式收尾。"组织处处长思考了一下，说"这个可以研究"。一个月后，你被任命为某重点项目的督导专员，带着处长级待遇——体面地走向了终点。',
        narrativeTags: ['negotiated_exit'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 副厅长 (Level 7) ----

  // V1: 重大政治博弈
  {
    id: 'vp_political_gambit',
    title: '关于参加省级重要会议的工作安排',
    category: 'life_choice',
    description: '省委召开一次重要工作会议，你作为厅代表发言。分配给你的议题是本系统的改革方向——但你清楚，这个问题在省委内部有分歧。你的发言稿草稿被秘书拟好了，中规中矩，但你感到它缺少力度。台下坐着的，包括省委书记和几位你多年来的对手。这是一个罕见的机会，也是一个可能走错的赌局。',
    triggerCondition: { minRankLevel: 7 },
    choices: [
      {
        id: 'vpg1_bold',
        text: '发出真正有立场的声音',
        label: 'A',
        effects: {
          stats: { political: 20, achievement: 15, risk: 15 },
          hidden: { faction: 15, orgScore: 15, mentality: -5 },
          statExplanations: {
            political: '旗帜鲜明的观点引起了省委书记的关注',
            risk: '同时得罪了立场不同的人',
          },
        },
        consequence: '你放下了秘书的稿子，说了你真正想说的。三分钟的发言，会场里有几次明显的沉默。省委书记在笔记本上写了什么。散会后，两个人主动来找你握手，另外三个人没有看你的方向。在权力的最高层，沉默有时候比掌声更有重量。',
        narrativeTags: ['bold_stance', 'political_gambler'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { political: 15, impression: 12 },
            hidden: { faction: 12, orgScore: 12 },
          },
          description: '省委书记专程到你们厅调研，点名和你进行了一次深度交流。你意识到，那次发言，种下了今天的果。',
        },
      },
      {
        id: 'vpg1_safe',
        text: '按稿子念，四平八稳',
        label: 'B',
        effects: {
          stats: { political: 3, impression: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '你的发言八分钟，无懈可击，也无处可记。散会后没有人主动来找你。回到车里，秘书说"发言很稳"。稳，有时候是一种美德，有时候是一种遗憾。',
        isEasiestChoice: true,
      },
      {
        id: 'vpg1_signal',
        text: '发言中埋下信号，让懂的人看见',
        label: 'C',
        effects: {
          stats: { political: 12, ability: 10, impression: 8 },
          hidden: { faction: 10, network: 10, mentality: 3 },
          statExplanations: {
            political: '高层政治中，有时候话说七分比说十分更高明',
            ability: '展示了娴熟的政治表达能力',
          },
        },
        consequence: '你在几处关键论述里用了特定的词汇——那些词，外行听了是普通官话，内行听了知道你的站位。散会后，一位省委委员特意走过来说了句"听了你的发言很有启发"，握手时力道多了三分。在权力场里，有时候，话说出来就已经表了态。',
        narrativeTags: ['political_signaling', 'subtle_stance'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // V2: 留名工程
  {
    id: 'vp_legacy_project',
    title: '关于推动重大民生基础设施建设的请示报告',
    category: 'life_choice',
    description: '你在任期间想推动一个有分量的项目——一条连接山区的公路，能够让三十万人受益，但预算缺口大，需要协调多个部门，还要过省发改委的关。你的秘书说："厅长，这个项目可能你退休前都未必能竣工。"你知道，有些事做了不一定留名，但不做一定留憾。',
    triggerCondition: { minRankLevel: 7 },
    choices: [
      {
        id: 'vpl1_push',
        text: '全力推动，哪怕任期内看不到结果',
        label: 'A',
        effects: {
          stats: { achievement: 20, political: 10, health: -8 },
          hidden: { orgScore: 20, mentality: 10, burnout: 15 },
          statExplanations: {
            achievement: '项目立项成功，造福了大量基层群众',
            health: '为此耗费了大量心血',
          },
        },
        consequence: '你花了一年半时间协调各方，三次亲自去省发改委汇报，五次下山区调研。项目最终在你退休前三个月完成立项审批。开工那天，你没有出席——让继任者去剪彩。但你在家看了新闻直播，那条路的名字，不在公文里，但在你心里。',
        narrativeTags: ['legacy_builder', 'public_servant'],
        delayedConsequence: {
          monthsLater: 18,
          effects: {
            stats: { popularity: 15, achievement: 10 },
            hidden: { orgScore: 15 },
          },
          description: '公路通车了。当地群众自发立了一块石碑，上面写着"惠民路"，旁边的小字里有你的名字。没有任何官方授权，那是最真实的认可。',
        },
      },
      {
        id: 'vpl1_caution',
        text: '先评估可行性，不冒进',
        label: 'B',
        effects: {
          stats: { ability: 8, political: 5, achievement: 5 },
          hidden: { mentality: 5, orgScore: 5 },
          statExplanations: {
            ability: '谨慎务实的决策方式体现了成熟',
            achievement: '项目推进虽慢，但稳扎稳打',
          },
        },
        consequence: '你委托专业机构做了半年可行性研究，评估了风险点。报告出来，项目可行但困难重重。你决定先推动其中两个小节点，积累经验。这是一种务实，也是一种保全——完整的工程，留给了继任者。',
        isEasiestChoice: true,
      },
      {
        id: 'vpl1_partner',
        text: '引入社会资本，PPP模式推进',
        label: 'C',
        effects: {
          stats: { achievement: 15, ability: 10, political: 8 },
          hidden: { network: 10, orgScore: 12, mentality: 5 },
          statExplanations: {
            achievement: '创新融资模式让项目得以快速推进',
            ability: '引入社会资本展示了开阔的视野',
          },
        },
        consequence: '你找到了三家有意向的社会资本方，谈判持续了四个月。最终以政府出一半、社会资本出一半的方式解决了资金问题。项目在你退休前一年动工。这条路用了你大半任期，但你走的时候，它已经在地图上有了一个坐标。',
        narrativeTags: ['innovative_financing', 'legacy_builder'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // V3: 选择接班人
  {
    id: 'vp_successor_choice',
    title: '关于推荐后备干部人选的征询意见',
    category: 'life_choice',
    description: '你即将退休，组织部来征询你对接班人的意见。有三个人选摆在面前：老部下张涛，能力强、跟你理念一致，但性格强硬、在厅里人际关系一般；另一个是厅长亲自属意的年轻干部李晓明，背景硬但缺少历练；还有一个是多年来在一线默默耕耘的女干部陈淑芬，口碑好但不擅长政治博弈。你推谁，就是你给这片土地留下的最后一份影响。',
    triggerCondition: { minRankLevel: 7 },
    choices: [
      {
        id: 'vsc1_zhang',
        text: '推荐张涛，选能力最强的人',
        label: 'A',
        effects: {
          stats: { achievement: 12, political: -5, popularity: -3 },
          hidden: { faction: -5, orgScore: 8, network: 5 },
          statExplanations: {
            achievement: '张涛的能力能让这份工作继续高质量推进',
            political: '厅长对你没有尊重他的属意人选有些不满',
          },
        },
        consequence: '你在征询意见表上写下了张涛的名字，并附了三页详细的理由。组织部看了看，没有当场表态。一周后，你听说厅长在一次会上说了句"老同志有老同志的看法"。张涛最终通过了考察——他在你的位置上，干得很扎实。',
        narrativeTags: ['chose_ability', 'mentor_loyalty'],
        delayedConsequence: {
          monthsLater: 12,
          effects: {
            stats: { achievement: 10, popularity: 8 },
          },
          description: '张涛上任一年后，专程来看望你，说"厅长，您当年推荐我，我没有给您丢脸"。那一刻，你觉得一切值得。',
        },
      },
      {
        id: 'vsc1_li',
        text: '顺着厅长的意思推荐李晓明',
        label: 'B',
        effects: {
          stats: { political: 8, impression: 5 },
          hidden: { faction: 10, network: 8, mentality: -8 },
          statExplanations: {
            political: '尊重厅长的意见，维系了最后的和谐',
            impression: '被认为识大体、顾全局',
          },
        },
        consequence: '你写了李晓明的名字。他年轻，有空间，也有背景。你在推荐语里特地写了几条希望他成长的方向。厅长特意来感谢你"顾全大局"。退休那天，李晓明代表厅里送你离开，笑容干净，你却不确定，他是否真的准备好了。',
        isEasiestChoice: true,
      },
      {
        id: 'vsc1_chen',
        text: '力荐陈淑芬，相信口碑和实干',
        label: 'C',
        effects: {
          stats: { popularity: 15, political: -3, impression: 8 },
          hidden: { orgScore: 12, network: 8, mentality: 8 },
          statExplanations: {
            popularity: '基层干部群众对你推荐陈淑芬一片叫好',
            political: '打破了某些人的预期，引起了一些摩擦',
          },
        },
        consequence: '你写下陈淑芬的名字，在意见栏里写了一行字："实干者，应得其位。"这个推荐出乎所有人意料。讨论了两轮，组织部最终认定陈淑芬通过。她上任那天，你接到了很多基层干部的电话，他们说"总算有人懂我们了"。你觉得，这才是你该做的最后一件事。',
        narrativeTags: ['chose_integrity', 'grassroots_champion'],
        delayedConsequence: {
          monthsLater: 10,
          effects: {
            stats: { popularity: 12, achievement: 8 },
          },
          description: '陈淑芬任期内推动了多项基层改革，口碑极佳。有人说这是你留下的遗产，也是你对这个系统最后的判断。',
        },
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // V4: 旧案重提
  {
    id: 'vp_old_case_resurface',
    title: '关于历史遗留项目专项审查工作的通知',
    category: 'fate',
    description: '一个审计组突然来访，调查对象是十年前你主导批准的一个旧改项目。那个项目最终出现了质量问题，造成了损失，当时已经处理了直接责任人。但这次审查指向了"审批链条的完整性"——意思是，当时的批准者也需要配合调查。你清楚那个项目的来龙去脉，有些事，不是你的错，但你也不是毫无关系。',
    triggerCondition: { minRankLevel: 7 },
    choices: [
      {
        id: 'vor1_cooperate',
        text: '主动配合，坦诚还原历史',
        label: 'A',
        effects: {
          stats: { political: 10, risk: -12, impression: 10 },
          hidden: { orgScore: 15, discipline: -10, mentality: -10 },
          statExplanations: {
            political: '坦诚配合让调查顺利结束',
            risk: '主动说清楚，大大降低了被认定为共谋的风险',
          },
        },
        consequence: '你找出了当年的审批记录和会议纪要，一件一件对着时间线陈述。审查组问了三个小时，你一一作答。两个月后，调查结论是：你的批准程序合规，但对监管存在疏漏，作出书面说明存档。你接受了。历史不能改写，但你选择了如实面对它。',
        narrativeTags: ['faced_history', 'transparent_account'],
        delayedConsequence: {
          monthsLater: 4,
          effects: {
            stats: { impression: 8, political: 5 },
            hidden: { orgScore: 8 },
          },
          description: '调查报告最终结论对你有利，审计组在内部认定你"配合调查态度良好，历史遗留问题与本人无直接关联"。',
        },
      },
      {
        id: 'vor1_lawyer',
        text: '委托律师，依法保护自己',
        label: 'B',
        effects: {
          stats: { ability: 10, risk: -8, political: 3 },
          hidden: { mentality: 8, discipline: -5 },
          statExplanations: {
            ability: '用法律手段保护自己，体现了成熟',
            risk: '明确了法律边界，避免了被扩大调查',
          },
        },
        consequence: '律师告诉你，审批记录是你最好的保护。你提供了完整的档案，并附上了法律意见书，说明当时的审批依据。审查组看到材料后，询问方向发生了变化，逐渐聚焦到了当时的施工监管方。你的部分顺利过关。',
        narrativeTags: ['legally_protected'],
        isEasiestChoice: true,
      },
      {
        id: 'vor1_political',
        text: '通过关系，先了解调查意图',
        label: 'C',
        effects: {
          stats: { political: 8, risk: 5 },
          hidden: { faction: 8, network: 8, mentality: -5 },
          statExplanations: {
            political: '摸清了调查方向，应对更有针对性',
            risk: '通过关系打探消息本身存在一定风险',
          },
        },
        consequence: '你托了一个在纪检系统认识的老朋友，侧面了解到这次调查其实是从另一个腐败案延伸过来的，你只是需要排查的"关联节点"。了解了这一点，你心里有了底，配合调查时更加从容，措辞也更准确。知己知彼，永远是权力场的基本功。',
        narrativeTags: ['intelligence_gathering'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // V5: 家庭代价
  {
    id: 'vp_family_sacrifice',
    title: '关于个人生活与工作平衡问题的深夜思考',
    category: 'emotional',
    description: '孩子打来电话，说要结婚了，问你能不能来。你翻了翻日历——结婚那天，你有一个省委的重要会议，还有一个已经排好的调研行程。孩子在电话那头沉默了很久，最后说了一句话："爸爸/妈妈，我不认识你了。"然后挂了电话。办公室里灯还亮着，窗外城市的夜景和你当初刚入职的时候没什么两样。',
    triggerCondition: { minRankLevel: 7 },
    choices: [
      {
        id: 'vfs1_attend',
        text: '推掉工作，参加孩子的婚礼',
        label: 'A',
        effects: {
          stats: { political: -5, health: 5 },
          hidden: { mentality: 20, burnout: -15, orgScore: -5 },
          statExplanations: {
            political: '缺席了重要会议，有些人注意到了',
            health: '难得的放下，让你休息了几天',
          },
        },
        consequence: '你让秘书重新安排了日程，给调研组的其他成员发了说明。孩子婚礼那天，你坐在台下，看着他/她的笑容，想起了你第一次抱他/她的那个傍晚。那是二十多年前。有些事情，错过了就是错过了。你选择了不错过这一次。',
        narrativeTags: ['chose_family', 'human_moment'],
        delayedConsequence: {
          monthsLater: 1,
          effects: {
            stats: { health: 5 },
            hidden: { mentality: 10, burnout: -10 },
          },
          description: '孩子婚后第一个月，给你发了一条消息："谢谢你来了。"就这五个字，你看了很久很久。',
        },
      },
      {
        id: 'vfs1_work',
        text: '坚持工作，请孩子谅解',
        label: 'B',
        effects: {
          stats: { political: 5, achievement: 3 },
          hidden: { mentality: -15, burnout: 10 },
          statExplanations: {
            political: '没有缺席重要会议，维系了职业责任',
            achievement: '调研工作顺利完成',
          },
        },
        consequence: '你给孩子发了一条很长的信息，解释了工作的重要性，说了很多"以后补偿"的话。婚礼上你缺席了。一个月后，你去看了孩子，他/她笑着说"没事的"，但你知道那个"没事"里藏着什么。有些账，不是用工作成绩能还清的。',
        isEasiestChoice: true,
        narrativeTags: ['chose_work', 'family_debt'],
      },
      {
        id: 'vfs1_half',
        text: '想办法调整日程，两头都赶',
        label: 'C',
        effects: {
          stats: { political: -2, health: -5, achievement: 2 },
          hidden: { mentality: 5, burnout: 5 },
          statExplanations: {
            political: '赶场让你两边都不在状态',
            health: '连轴转耗损了身体',
          },
        },
        consequence: '你在会议间隙赶到婚礼现场，正好赶上仪式。孩子看到你来了，眼眶红了。你握了握他/她的手，然后又接到了电话，得回去签字。离开的时候，你听到身后孩子轻声说了句什么，你没有听清。也许，有些话，本来就不打算让你听见。',
        narrativeTags: ['tried_both_worlds'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // V6: 最后的诱惑
  {
    id: 'vp_final_temptation',
    title: '关于退休后个人发展安排的私人洽谈',
    category: 'fate',
    description: '你距离退休还有三个月。一个你见过几面的商人约你私下见面，他开门见山：他旗下的一家上市公司想聘你退休后担任独立董事，年薪两百万，另有股权激励。"您多年积累的资源和人脉，是最宝贵的。"他说。你知道，他想要的，是你电话本里的那些名字。',
    triggerCondition: { minRankLevel: 7 },
    choices: [
      {
        id: 'vft1_refuse',
        text: '断然拒绝，守住最后的底线',
        label: 'A',
        effects: {
          stats: { political: 10, impression: 10 },
          hidden: { orgScore: 15, discipline: -15, mentality: 10 },
          statExplanations: {
            political: '干净退出，赢得了最后的尊重',
            impression: '晚节保全，这才是真正的政治遗产',
          },
        },
        consequence: '"谢谢您的好意。但我退休以后，打算种种花，带带孙子。"你站起来送客。商人有些意外，礼貌地告别了。走出那家餐厅，夜风吹来，你忽然觉得很轻松。一辈子走到这里，清白地结束——这是你给自己最好的交代。',
        narrativeTags: ['resisted_final_temptation', 'clean_retirement'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { impression: 10 },
            hidden: { mentality: 10, orgScore: 10 },
          },
          description: '退休半年后，那个商人因行贿被调查。你庆幸那晚的决定，那是你最后一次，也是最重要的一次，说了"不"。',
        },
      },
      {
        id: 'vft1_accept',
        text: '接受安排，为退休后铺路',
        label: 'B',
        effects: {
          stats: { risk: 25 },
          hidden: { discipline: 25, network: 10, mentality: -15 },
          addStain: true,
          statExplanations: {
            risk: '"权力期满后"的利益输送是腐败的经典模式',
          },
        },
        consequence: '你和他握了手，说"可以考虑"。三个月后你退休，独立董事的聘书准时送到了家里。年薪打进账户的时候，你告诉自己这是合法的。但一年后，纪委来了，他们手里有一份你在任期间的批文，和这个公司的发展轨迹，放在一起，形成了一个很清晰的证据链。一辈子的光环，就在那一刻，碎了。',
        narrativeTags: ['fell_to_temptation'],
      },
      {
        id: 'vft1_report',
        text: '主动向纪检报告此次接触',
        label: 'C',
        effects: {
          stats: { political: 15, impression: 15 },
          hidden: { orgScore: 18, discipline: -18, mentality: 5 },
          statExplanations: {
            political: '主动报告让你在上级眼中成为了廉洁标杆',
            impression: '这一举动被传为体制内的佳话',
          },
        },
        consequence: '你回到单位，找到纪检书记，如实汇报了那次会面的内容。纪检书记沉默了一会儿，然后说："谢谢您告诉我。"三个月后，那个商人在另一件事上被查了。你的举报记录，被归入了正面教育材料。退休那天的欢送会上，厅长说了一句话："我们送走的是一位值得我们学习的老同志。"你低着头，没有说话。',
        narrativeTags: ['proactive_reporting', 'exemplary_retirement'],
        delayedConsequence: {
          monthsLater: 3,
          effects: {
            stats: { impression: 12, political: 8 },
            hidden: { orgScore: 12 },
          },
          description: '你的退休事迹被写入了厅史，作为廉洁从政的典型案例保存下来。有人说，这是一个官员最好的结局。',
        },
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
