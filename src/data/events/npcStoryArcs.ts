// ==========================================
// v2.0-beta: NPC Story Arcs (4 arcs × 3-4 events each)
// Events chain through narrativeTags + hasNarrativeTag conditions
// ==========================================

import type { GameEvent } from '../../types/events'

export const NPC_STORY_ARC_EVENTS: GameEvent[] = [

  // ============================================
  // ARC 1: 钱进 — "笑面虎的真面目" (3 events)
  // Chain: qian_friendly → qian_betrayal → qian_reckoning
  // ============================================

  // Arc1-1: 钱进主动示好
  {
    id: 'arc_qian_friendly',
    title: '关于加强科室间协作的倡议',
    category: 'daily',
    description: '钱进最近对你特别热情——帮你复印材料、中午主动叫你一起吃饭、还帮你在领导面前说好话。你有些受宠若惊，毕竟之前你们只是点头之交。"咱俩以后多走动走动嘛。"他笑容满面地说。',
    requiresNPC: 'qian_jin',
    triggerCondition: { notHasNarrativeTag: 'qian_arc_started' },
    choices: [
      {
        id: 'arc_q1_accept',
        text: '接受好意，和他走近',
        label: 'A',
        effects: {
          stats: { teamwork: 3, popularity: 2 },
          hidden: { network: 5 },
        },
        consequence: '你和钱进开始频繁走动，他带你认识了不少人。你觉得也许之前对他的印象有偏差——人嘛，多相处才了解。',
        narrativeTags: ['qian_arc_started', 'qian_trusted'],
      },
      {
        id: 'arc_q1_cautious',
        text: '保持礼貌但不走太近',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '"谢了钱哥，最近比较忙。"你客气地保持距离。钱进笑容不变，但眼神闪了一下。你知道笑面虎这个外号不是白叫的。',
        narrativeTags: ['qian_arc_started', 'qian_distant'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc1-2: 钱进的暗算
  {
    id: 'arc_qian_betrayal',
    title: '关于近期工作失误的内部通报',
    category: 'fate',
    description: '你突然发现一个项目出了大问题——审批流程有漏洞，数据对不上。而这个项目是钱进"好心"帮你接的。你仔细一查，发现关键环节的责任人写的是你的名字，但实际操作的是钱进的人。',
    requiresNPC: 'qian_jin',
    triggerCondition: { hasNarrativeTag: 'qian_arc_started' },
    choices: [
      {
        id: 'arc_q2_confront',
        text: '拿着证据找钱进对质',
        label: 'A',
        effects: {
          stats: { ability: 5, teamwork: -5, risk: -3 },
          hidden: { mentality: 5 },
          statExplanations: {
            ability: '你学会了在文件中找破绽',
            teamwork: '和钱进彻底撕破脸',
            risk: '掌握了证据就掌握了主动权',
          },
        },
        consequence: '你把所有邮件记录、签字时间线摆在钱进面前。他脸上的笑容终于消失了："你想怎样？"你说："把责任人改回去，这件事我可以当没发生。"他沉默了很久，最终照做了。',
        narrativeTags: ['qian_confronted'],
      },
      {
        id: 'arc_q2_report',
        text: '直接向领导汇报真相',
        label: 'B',
        effects: {
          stats: { impression: 5, political: 5, teamwork: -8 },
          hidden: { orgScore: 5 },
          statExplanations: {
            impression: '领导赞赏你的坦诚',
            political: '你选择了正道',
            teamwork: '钱进从此把你当死敌',
          },
        },
        consequence: '你把完整的证据链交给了领导。领导脸色铁青，叫来了钱进。钱进出办公室时看了你一眼——那个眼神，你一辈子都忘不了。',
        narrativeTags: ['qian_reported'],
      },
      {
        id: 'arc_q2_absorb',
        text: '自己扛下来，不想惹事',
        label: 'C',
        effects: {
          stats: { impression: -5, risk: 8 },
          hidden: { mentality: -10 },
        },
        consequence: '你默默把锅背了。钱进来跟你说"谢了兄弟"的时候，你觉得胃里翻江倒海。但你告诉自己：忍一时风平浪静。真的吗？',
        narrativeTags: ['qian_absorbed'],
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { risk: 5, impression: -3 } },
          description: '钱进又故技重施，这次把一个更大的烂摊子"分享"给你。看来忍让只会让笑面虎更加肆无忌惮。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc1-3: 钱进的结局
  {
    id: 'arc_qian_reckoning',
    title: '关于钱进同志违规问题的处理决定',
    category: 'fate',
    description: '钱进终于翻车了。他私下操作的一个项目被审计查出问题，涉及金额不小。纪委找了好几个人谈话，你也在名单上。钱进托人带话给你："帮我说句好话，以前的事一笔勾销。"',
    requiresNPC: 'qian_jin',
    triggerCondition: { hasNarrativeTag: 'qian_arc_started' },
    choices: [
      {
        id: 'arc_q3_truth',
        text: '如实向纪委说明情况',
        label: 'A',
        effects: {
          stats: { political: 8, risk: -5 },
          hidden: { orgScore: 8, discipline: -8 },
          statExplanations: {
            political: '组织对你的评价大幅提升',
            risk: '配合调查让你完全脱身',
          },
        },
        consequence: '你把知道的都说了。一个月后，钱进被免职调离。走的那天他没看你，但你听说他跟别人说了一句："我看错人了。"你不确定这是在说你还是在说他自己。',
        narrativeTags: ['qian_arc_end_justice'],
      },
      {
        id: 'arc_q3_minimal',
        text: '只说自己知道的，不多不少',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -3 },
        },
        consequence: '你谨慎地只回答了纪委的问题，没有主动提供额外信息。钱进被处分但保住了编制。他后来被调到一个冷门部门，再也没有翻起浪花。',
        isEasiestChoice: true,
        narrativeTags: ['qian_arc_end_neutral'],
      },
      {
        id: 'arc_q3_cover',
        text: '帮他说好话，留个人情',
        label: 'C',
        condition: { hasNarrativeTag: 'qian_trusted' },
        effects: {
          stats: { risk: 10 },
          hidden: { discipline: 10, network: 5 },
          addStain: true,
        },
        consequence: '你帮钱进说了话。他的处分减轻了。但你不知道的是，纪委记了一笔：某某同志在谈话中有避重就轻的迹象。这笔账，早晚要算。',
        narrativeTags: ['qian_arc_end_complicit'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // ARC 2: 李婉清 — "百灵鸟的秘密" (3 events)
  // Chain: li_info → li_dilemma → li_reveal
  // ============================================

  // Arc2-1: 李婉清提供情报
  {
    id: 'arc_li_info',
    title: '关于人事调整的内部动态',
    category: 'daily',
    description: '李婉清在茶水间拉住你，压低声音："我听到一个消息，可能要调整分工了。如果是真的，你负责的板块可能会被划走。我觉得应该提前跟你说一声。"她看起来有些犹豫。',
    requiresNPC: 'li_wanqing',
    triggerCondition: { notHasNarrativeTag: 'li_arc_started' },
    choices: [
      {
        id: 'arc_l1_appreciate',
        text: '感谢她，认真对待这个信息',
        label: 'A',
        effects: {
          stats: { political: 3 },
          hidden: { network: 5, mentality: 3 },
        },
        consequence: '你回去仔细想了想，提前做了准备。两周后分工调整果然发生了——但因为你有准备，过渡得很顺利。李婉清的情报救了你一次。',
        narrativeTags: ['li_arc_started', 'li_grateful'],
      },
      {
        id: 'arc_l1_doubt',
        text: '谢谢，但不太当真',
        label: 'B',
        effects: {
          hidden: { mentality: -3 },
        },
        consequence: '"谢了婉清，我知道了。"你客气地应了，但没放在心上。两周后分工调整突然宣布，你措手不及。你后悔没听她的话。',
        narrativeTags: ['li_arc_started', 'li_doubted'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc2-2: 李婉清的困境
  {
    id: 'arc_li_dilemma',
    title: '关于同事个人情况的了解',
    category: 'emotional',
    description: '你发现李婉清最近不太对劲——话少了，眼圈发黑，中午经常一个人躲在天台打电话。终于有一天她找你："能不能帮我个忙？我妈住院了，家里经济有点紧……不是借钱，是能不能帮我跟领导请个长假？我不太好意思开口。"',
    requiresNPC: 'li_wanqing',
    triggerCondition: { hasNarrativeTag: 'li_arc_started' },
    choices: [
      {
        id: 'arc_l2_help',
        text: '帮她跟领导说，还帮忙分担工作',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3, health: -2 },
          hidden: { network: 8, burnout: 5 },
          statExplanations: {
            teamwork: '患难见真情',
            popularity: '大家都看到了你的善举',
          },
        },
        consequence: '你帮李婉清向领导解释了情况，还主动承担了她的一部分工作。她请了两周假回去照顾母亲。回来那天她给你带了家乡的特产，眼眶红红地说："记你一辈子。"',
        narrativeTags: ['li_helped_deeply'],
      },
      {
        id: 'arc_l2_partial',
        text: '帮她请假，但工作上帮不了太多',
        label: 'B',
        effects: {
          stats: { teamwork: 2 },
          hidden: { network: 3 },
        },
        consequence: '你帮她跟领导说了一声。假批了，但她的工作被临时分给了好几个人，大家都有些怨言。她回来后加了很多班补上。',
        isEasiestChoice: true,
        narrativeTags: ['li_helped_basic'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc2-3: 李婉清的回报
  {
    id: 'arc_li_reveal',
    title: '关于重要人事信息的提前通报',
    category: 'life_choice',
    description: '李婉清把你拉到一个没人的会议室："我告诉你一件大事——我从可靠渠道知道，下一轮提拔名单里，原本有你的名字。但有人在背后运作想把你挤掉。时间不多了，你得做点什么。"',
    requiresNPC: 'li_wanqing',
    triggerCondition: { hasNarrativeTag: 'li_arc_started' },
    choices: [
      {
        id: 'arc_l3_act',
        text: '感谢她，立即行动争取',
        label: 'A',
        effects: {
          stats: { political: 5, impression: 5 },
          hidden: { orgScore: 5, network: 3 },
          statExplanations: {
            political: '提前知道信息就是最大的优势',
            impression: '你的积极争取被看到了',
          },
        },
        consequence: '你在最后关头做了几件关键的事——向领导主动汇报了一个重要成果，在考核面谈时表现出色。最终名单公布时，你的名字还在上面。李婉清的情报网，又一次发挥了关键作用。',
        narrativeTags: ['li_arc_end_reward'],
      },
      {
        id: 'arc_l3_dignified',
        text: '谢谢她，但不想靠运作上位',
        label: 'B',
        effects: {
          stats: { political: 8 },
          hidden: { mentality: 5, orgScore: 3 },
        },
        consequence: '"知道了就好。我不想搞那些。如果凭实力不够，那就等下一次。"李婉清看着你，笑了："你啊，太正了。但我尊重你。"最终你没上名单，但你睡得很踏实。',
        narrativeTags: ['li_arc_end_principled'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // ARC 3: 赵鹏飞 — "关系户的陨落" (3 events)
  // Chain: zhao_favor → zhao_trouble → zhao_fall
  // ============================================

  // Arc3-1: 赵鹏飞的"好处"
  {
    id: 'arc_zhao_favor',
    title: '关于参加同事聚会的邀请',
    category: 'daily',
    description: '赵鹏飞拉你去一个"私人聚会"。到了才发现是一桌企业老板。赵鹏飞如鱼得水地周旋，不时把你介绍给在座的人。饭后，一个老板塞给你一个信封："赵总的朋友就是我的朋友。"你低头一看——里面是一沓购物卡。',
    requiresNPC: 'zhao_pengfei',
    triggerCondition: { notHasNarrativeTag: 'zhao_arc_started' },
    choices: [
      {
        id: 'arc_z1_refuse',
        text: '婉言谢绝，不收',
        label: 'A',
        effects: {
          stats: { political: 5, risk: -3 },
          hidden: { discipline: -5 },
        },
        consequence: '"谢了老板，心意领了但不能收。"你把信封推了回去。赵鹏飞看你的眼神有些复杂——他觉得你不上道，但也暗暗佩服你的底线。',
        narrativeTags: ['zhao_arc_started', 'zhao_clean'],
      },
      {
        id: 'arc_z1_accept',
        text: '收下，以后再说',
        label: 'B',
        effects: {
          stats: { risk: 8 },
          hidden: { network: 5, discipline: 8 },
          addStain: true,
        },
        consequence: '你犹豫了一下还是收了。赵鹏飞满意地拍了拍你的肩膀。回家的路上你把购物卡藏在了衣柜最深处。你知道这不对，但你告诉自己"就这一次"。',
        narrativeTags: ['zhao_arc_started', 'zhao_compromised'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc3-2: 赵鹏飞遇到麻烦
  {
    id: 'arc_zhao_trouble',
    title: '关于配合纪检监察工作的通知',
    category: 'fate',
    description: '赵鹏飞的后台出事了——他的"叔叔"被双规了。一夜之间，平时围着赵鹏飞转的人都消失了。他一个人坐在办公室，以前永远在响的手机安静了。他看到你，眼神里有从未有过的脆弱："我可能要完了。"',
    requiresNPC: 'zhao_pengfei',
    triggerCondition: { hasNarrativeTag: 'zhao_arc_started' },
    choices: [
      {
        id: 'arc_z2_comfort',
        text: '安慰他，陪他度过难关',
        label: 'A',
        effects: {
          stats: { popularity: 5, risk: 3 },
          hidden: { network: 3, mentality: 3 },
          statExplanations: {
            popularity: '所有人都看到你在他落难时没跑',
            risk: '和被调查者走太近有隐患',
          },
        },
        consequence: '你请他吃了一碗面。他吃着吃着眼泪就下来了："我这半辈子，靠别人靠惯了，从来没想过靠自己。"那一刻你觉得他也是个普通人。',
        narrativeTags: ['zhao_supported'],
      },
      {
        id: 'arc_z2_distance',
        text: '保持距离，明哲保身',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -5 },
        },
        consequence: '你开始有意无意地避开他。大家都这样做。赵鹏飞一个人走在走廊里的样子，像极了一只被群体抛弃的动物。你告诉自己这是对的，但心里不太好受。',
        isEasiestChoice: true,
        narrativeTags: ['zhao_abandoned'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc3-3: 赵鹏飞的结局
  {
    id: 'arc_zhao_fall',
    title: '关于赵鹏飞同志工作调整的通知',
    category: 'emotional',
    description: '赵鹏飞最终没被追究刑事责任，但被调到一个谁都不想去的部门。走的那天他收拾东西，办公室里很安静。他拿出一瓶酒放在你桌上："留着喝。"然后转身走了，没回头。',
    requiresNPC: 'zhao_pengfei',
    triggerCondition: { hasNarrativeTag: 'zhao_arc_started' },
    choices: [
      {
        id: 'arc_z3_farewell',
        text: '送他到楼下',
        label: 'A',
        effects: {
          stats: { popularity: 5 },
          hidden: { mentality: 5, network: 3 },
        },
        consequence: '你帮他提了一个箱子送到车上。他握了握你的手："以后靠自己了。"车开走了，你站在楼下想了很久。关系户的路，终究走不长。',
        narrativeTags: ['zhao_arc_end_farewell'],
      },
      {
        id: 'arc_z3_reflect',
        text: '在办公室默默目送',
        label: 'B',
        effects: {
          hidden: { mentality: 3 },
        },
        consequence: '你透过窗户看着他的车驶出大院。桌上那瓶酒是好酒——大概是他最后一点"关系"的遗产。你把酒收了起来，也许哪天喝，也许永远不会。',
        isEasiestChoice: true,
        narrativeTags: ['zhao_arc_end_silent'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // ARC 4: 张明远 — "一山不容二虎" (4 events)
  // Chain: zhang_compete → zhang_clash → zhang_truce → zhang_respect
  // ============================================

  // Arc4-1: 竞争的开始
  {
    id: 'arc_zhang_compete',
    title: '关于年度考核排名的公示',
    category: 'daily',
    description: '年度考核排名出来了——你和张明远并列第一。走廊里你们碰面，他笑了笑说："恭喜恭喜。"但你从他眼里看到了不服。从这一天起，你知道：你们之间的竞争，正式开始了。',
    requiresNPC: 'zhang_mingyuan',
    triggerCondition: { notHasNarrativeTag: 'zhang_arc_started', minStat: { achievement: 45 } },
    choices: [
      {
        id: 'arc_zm1_compete',
        text: '暗下决心，正面竞争',
        label: 'A',
        effects: {
          stats: { achievement: 3 },
          hidden: { mentality: 5 },
        },
        consequence: '你回到座位，把下个月的工作计划重新写了一遍。要赢，就堂堂正正地赢。',
        narrativeTags: ['zhang_arc_started', 'zhang_rival'],
      },
      {
        id: 'arc_zm1_cooperate',
        text: '找他喝杯咖啡，化竞争为合作',
        label: 'B',
        effects: {
          stats: { teamwork: 3, popularity: 2 },
          hidden: { network: 3 },
        },
        consequence: '"明远，咱俩与其互相消耗，不如合作把蛋糕做大。"他想了想："可以试试。"但你知道，合作的前提是实力对等。',
        narrativeTags: ['zhang_arc_started', 'zhang_ally'],
      },
      {
        id: 'arc_zm1_indifferent',
        text: '无所谓，做好自己的',
        label: 'C',
        effects: { hidden: { mentality: 3 } },
        consequence: '排名什么的不重要，做好手头的事才是正道。你这么想着，但还是多看了一眼张明远的分数。',
        narrativeTags: ['zhang_arc_started', 'zhang_neutral'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc4-2: 正面冲突
  {
    id: 'arc_zhang_clash',
    title: '关于重点项目负责人遴选的通知',
    category: 'life_choice',
    description: '一个重量级项目出来了，只能有一个人牵头。你和张明远都被列入候选人。领导说"你们各做一份方案，下周汇报，择优选用"。这是一场明刀明枪的PK。',
    requiresNPC: 'zhang_mingyuan',
    triggerCondition: { hasNarrativeTag: 'zhang_arc_started' },
    choices: [
      {
        id: 'arc_zm2_allout',
        text: '全力以赴拿出最好方案',
        label: 'A',
        roll: {
          successRate: 0.5,
          relevantStat: 'ability',
          successEffects: {
            stats: { achievement: 8, impression: 8 },
            hidden: { orgScore: 5 },
          },
          failureEffects: {
            stats: { achievement: 3 },
            hidden: { mentality: -5 },
          },
          successText: '你的方案更有创意也更务实。领导当场拍板："就按你的方案来。"张明远脸色平静但你知道他不服。赢了这一次，但战争还没结束。',
          failureText: '你的方案做得很用心，但张明远的方案更贴合领导的思路。他赢了这一轮。你心里不甘，但也承认——他确实有两把刷子。',
        },
        consequence: '',
        narrativeTags: ['zhang_pk_competed'],
      },
      {
        id: 'arc_zm2_merge',
        text: '主动提议和张明远合作',
        label: 'B',
        condition: { hasNarrativeTag: 'zhang_ally' },
        effects: {
          stats: { teamwork: 8, achievement: 5, impression: 5 },
          hidden: { network: 5 },
          statExplanations: { teamwork: '强强联合的效果超出预期' },
        },
        consequence: '你找到张明远："咱们合作做一份方案，比各干各的强。"他犹豫了一下答应了。最终方案确实比任何一个人单独做的都好。领导说："以后多搞这种合作。"',
        narrativeTags: ['zhang_pk_merged'],
      },
      {
        id: 'arc_zm2_yield',
        text: '主动让出这个机会',
        label: 'C',
        effects: {
          stats: { teamwork: 3, achievement: -5 },
          hidden: { mentality: -3 },
        },
        consequence: '"这个项目更适合明远来做。"你跟领导说。张明远得到了项目，但他走过你身边时停了一秒："谢了。"你不确定这算认输还是以退为进。',
        narrativeTags: ['zhang_pk_yielded'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Arc4-3: 惺惺相惜
  {
    id: 'arc_zhang_respect',
    title: '关于团队建设活动的通知',
    category: 'emotional',
    description: '加班到深夜，办公室里只剩你和张明远。他突然开口："其实我挺佩服你的。"你愣了一下。"不是客套，"他说，"你做事有底线，不像我……有时候为了赢什么都豁得出去。"他给你倒了杯茶。',
    requiresNPC: 'zhang_mingyuan',
    triggerCondition: { hasNarrativeTag: 'zhang_arc_started' },
    choices: [
      {
        id: 'arc_zm3_honest',
        text: '坦诚交心："你也让我学到了很多"',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { mentality: 8, network: 5 },
        },
        consequence: '你们聊了很久——从工作到家庭，从理想到现实。那个晚上，你们从竞争者变成了某种程度上的知己。在体制内，有一个势均力敌的对手，也许比有十个朋友更珍贵。',
        narrativeTags: ['zhang_arc_end_friends'],
      },
      {
        id: 'arc_zm3_reserved',
        text: '客气回应，保持距离',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '"各有各的路吧。"你微笑着说。张明远点点头，没再说什么。有些话说到这个程度就够了。竞争还会继续，但多了一份尊重。',
        narrativeTags: ['zhang_arc_end_respect'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
