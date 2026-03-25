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

  // ============================================
  // ARC 5: 王建国 — "老黄牛的最后一站" (3 events)
  // Chain: wang_legacy → wang_crisis → wang_farewell
  // ============================================

  {
    id: 'arc_wang_legacy',
    title: '关于传帮带工作的安排',
    category: 'emotional',
    description: '王建国把你叫到茶水间，掏出一个旧文件夹："这是我这些年攒的各种模板、范文、注意事项。你拿着，以后用得着。"你翻了翻——厚厚一叠，每一页都有手写批注。',
    requiresNPC: 'wang_jianguo',
    triggerCondition: { notHasNarrativeTag: 'wang_arc_started' },
    choices: [
      {
        id: 'arc_w1_treasure',
        text: '如获至宝，认真学习',
        label: 'A',
        effects: { stats: { ability: 5 }, hidden: { network: 8, mentality: 5 } },
        consequence: '你花了三个晚上把文件夹翻了一遍。里面不只是模板，更是二十年的经验沉淀——哪些事领导在意，哪些坑千万别踩，全在里面了。',
        narrativeTags: ['wang_arc_started', 'wang_student'],
      },
      {
        id: 'arc_w1_polite',
        text: '礼貌收下，偶尔翻翻',
        label: 'B',
        effects: { hidden: { mentality: 2 } },
        consequence: '"谢谢王哥。"你把文件夹放在了抽屉最里面。也许哪天会看吧。也许不会。',
        narrativeTags: ['wang_arc_started'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_wang_crisis',
    title: '关于老同志健康状况的关注',
    category: 'emotional',
    description: '王建国在办公室突然捂着胸口倒下了。同事们手忙脚乱地叫了急救车。到了医院，医生说是心梗，抢救过来了但需要住院观察。你站在病房外，看着躺在床上插满管子的老王，想起他平时总说"我身体棒得很"。',
    requiresNPC: 'wang_jianguo',
    triggerCondition: { hasNarrativeTag: 'wang_arc_started' },
    choices: [
      {
        id: 'arc_w2_stay',
        text: '请假陪护，帮忙联系家属',
        label: 'A',
        effects: {
          stats: { popularity: 5, impression: -2 },
          hidden: { network: 5, family: -3, mentality: 5 },
        },
        consequence: '你在医院守了两天，帮他联系了外地的女儿。老王醒来第一眼看到你，眼泪就下来了："你这孩子……"有些情分，不是用"人脉"两个字能概括的。',
        narrativeTags: ['wang_cared'],
      },
      {
        id: 'arc_w2_visit',
        text: '下班后去探望',
        label: 'B',
        effects: { stats: { popularity: 2 }, hidden: { mentality: 3 } },
        consequence: '你买了水果去看他。老王嘴上说"不用来"，但眼里全是感动。病房里来看他的人不多——退休在即的老同志，已经不在大家的社交重点了。',
        isEasiestChoice: true,
        narrativeTags: ['wang_visited'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_wang_farewell',
    title: '关于欢送王建国同志退休的通知',
    category: 'emotional',
    description: '王建国退休了。欢送会上，领导说了些场面话，同事们拍了拍手。简单的仪式十分钟就结束了。老王站起来想说什么，但最终只说了句"谢谢大家"。散场后他一个人在收拾办公桌，你走过去。',
    requiresNPC: 'wang_jianguo',
    triggerCondition: { hasNarrativeTag: 'wang_arc_started' },
    choices: [
      {
        id: 'arc_w3_together',
        text: '陪他收拾，请他吃最后一顿饭',
        label: 'A',
        effects: {
          stats: { popularity: 5 },
          hidden: { mentality: 10, network: 5 },
        },
        consequence: '你帮他把二十年的东西装了两个箱子。饭桌上他喝了不少，说了很多平时不会说的话。"年轻人，记住老王一句话——做个好人比做个好官重要。"你把这句话记了很久很久。',
        narrativeTags: ['wang_arc_end_close'],
      },
      {
        id: 'arc_w3_wave',
        text: '在楼下送他上车',
        label: 'B',
        effects: { hidden: { mentality: 5 } },
        consequence: '你帮他提箱子送到车上。他拍了拍你的肩膀："好好干。"车开走了，你看着空空的车位发了一会儿呆。',
        isEasiestChoice: true,
        narrativeTags: ['wang_arc_end_simple'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // ARC 6: 孙晓梅 — "材料圣手的蜕变" (3 events)
  // Chain: sun_collaborate → sun_struggle → sun_growth
  // ============================================

  {
    id: 'arc_sun_collaborate',
    title: '关于联合起草重要文件的安排',
    category: 'daily',
    description: '领导安排你和孙晓梅一起写一份重要报告。她是出了名的"材料圣手"，但也出了名的内向不爱说话。合作第一天，她把一份详尽的提纲推到你面前，一个字都没多说。',
    requiresNPC: 'sun_xiaomei',
    triggerCondition: { notHasNarrativeTag: 'sun_arc_started' },
    choices: [
      {
        id: 'arc_s1_lead',
        text: '主动承担沟通协调，让她专心写',
        label: 'A',
        effects: { stats: { teamwork: 5, ability: 3 }, hidden: { network: 5 } },
        consequence: '你负责跑部门、收数据、跟领导对接，她负责写。这种分工出奇地高效——报告质量极高，领导连连称赞。你们默默形成了一个最佳搭档。',
        narrativeTags: ['sun_arc_started', 'sun_partner'],
      },
      {
        id: 'arc_s1_split',
        text: '各写各的部分，最后合并',
        label: 'B',
        effects: { stats: { ability: 2 } },
        consequence: '你们各写了一半。合并的时候发现风格差异很大——她的部分严谨规范，你的部分生动但不够正式。最终花了很多时间统一风格。',
        narrativeTags: ['sun_arc_started'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_sun_struggle',
    title: '关于心理健康关注的提示',
    category: 'emotional',
    description: '你注意到孙晓梅最近状态很差——交上来的材料开始出错，午饭经常不吃，有一次你看到她在楼梯间默默流泪。你从同事那里打听到她被领导批评了，而且家里也出了些事。',
    requiresNPC: 'sun_xiaomei',
    triggerCondition: { hasNarrativeTag: 'sun_arc_started' },
    choices: [
      {
        id: 'arc_s2_support',
        text: '找个安静的地方跟她谈谈',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { network: 8, mentality: 3 },
        },
        consequence: '你请她去了附近的咖啡馆。她沉默了很久，然后像决堤一样说了很多——工作压力、家庭问题、对未来的迷茫。你只是安静地听。有时候，一个愿意听的人比任何建议都重要。',
        narrativeTags: ['sun_supported'],
      },
      {
        id: 'arc_s2_work',
        text: '默默帮她分担一些工作',
        label: 'B',
        effects: { stats: { teamwork: 3 }, hidden: { burnout: 5 } },
        consequence: '你没有挑明，只是把一些能分担的活接了过来。她发现后给你发了一条消息："谢谢。"只有两个字，但你知道分量很重。',
        isEasiestChoice: true,
        narrativeTags: ['sun_helped_quietly'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_sun_growth',
    title: '关于表彰先进工作者的决定',
    category: 'emotional',
    description: '年终表彰大会上，孙晓梅获得了"先进工作者"称号。上台发言时，一向内向的她说了一段话，其中有一句："感谢一位同事在我最困难的时候没有放弃我。"她没说是谁，但看向了你的方向。',
    requiresNPC: 'sun_xiaomei',
    triggerCondition: { hasNarrativeTag: 'sun_arc_started' },
    choices: [
      {
        id: 'arc_s3_proud',
        text: '为她高兴，台下鼓掌',
        label: 'A',
        effects: { stats: { popularity: 3 }, hidden: { mentality: 8, network: 5 } },
        consequence: '你使劲鼓掌。散会后她走过来，难得地笑了："以后有什么材料需要帮忙的，找我。"一个"材料圣手"的承诺，在体制内的价值超过你的想象。',
        narrativeTags: ['sun_arc_end_ally'],
      },
      {
        id: 'arc_s3_nod',
        text: '低调回应，心照不宣',
        label: 'B',
        effects: { hidden: { mentality: 5 } },
        consequence: '你微微点头。有些情谊不需要宣之于口。',
        isEasiestChoice: true,
        narrativeTags: ['sun_arc_end_quiet'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // ARC 7: 周慧敏 — "铁面无私的代价" (3 events)
  // Chain: zhou_encounter → zhou_test → zhou_choice
  // ============================================

  {
    id: 'arc_zhou_encounter',
    title: '关于加强纪律教育的通知',
    category: 'daily',
    description: '周慧敏调到了纪检监察室。她来科里做廉政谈话时，态度公事公办、一丝不苟。同事们背后议论："这个人太认真了，以后小心点。"但你注意到她谈话结束后，独自一人在走廊站了很久。',
    requiresNPC: 'zhou_huimin',
    triggerCondition: { notHasNarrativeTag: 'zhou_arc_started' },
    choices: [
      {
        id: 'arc_zh1_approach',
        text: '找机会跟她聊聊',
        label: 'A',
        effects: { stats: { political: 3 }, hidden: { network: 3, mentality: 3 } },
        consequence: '"同事们都怕你呢。"你开玩笑说。她苦笑："做纪检的，被人怕是常态，被人恨也是常态。但总得有人做。"你发现铁面背后也有柔软。',
        narrativeTags: ['zhou_arc_started', 'zhou_friendly'],
      },
      {
        id: 'arc_zh1_avoid',
        text: '敬而远之',
        label: 'B',
        effects: { hidden: { mentality: 2 } },
        consequence: '纪检的人少打交道为妙。你跟大家一样，见到她就绕着走。',
        narrativeTags: ['zhou_arc_started'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_zhou_test',
    title: '关于某同志反映问题的初步核查',
    category: 'fate',
    description: '周慧敏找到你："有人举报你们科室存在违规报销问题。我需要你配合调查。"你知道科里确实有些不太规范的地方，但都是"惯例"——大家都这么做。现在她要你交出真实的账目。',
    requiresNPC: 'zhou_huimin',
    triggerCondition: { hasNarrativeTag: 'zhou_arc_started' },
    choices: [
      {
        id: 'arc_zh2_cooperate',
        text: '完全配合，提供真实材料',
        label: 'A',
        effects: {
          stats: { political: 8, teamwork: -5, risk: -5 },
          hidden: { discipline: -10, orgScore: 5 },
          statExplanations: {
            political: '你选择了站在规矩这一边',
            teamwork: '科室同事觉得你"胳膊肘往外拐"',
          },
        },
        consequence: '你把真实账目交了出来。科长脸色铁青地看着你。但周慧敏在报告里写了一句："某某同志主动配合调查，态度端正。"这句话的分量，日后你会明白。',
        narrativeTags: ['zhou_cooperated'],
      },
      {
        id: 'arc_zh2_balance',
        text: '交出材料，但不主动提供额外信息',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -5 },
        },
        consequence: '你按要求提供了材料，没有多说也没有少说。周慧敏看了你一眼，没有追问。你松了一口气，但心里不太踏实。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_zhou_choice',
    title: '关于纪检干部工作交流的通知',
    category: 'life_choice',
    description: '周慧敏被提拔为纪检组副组长。上任前她找你："组织上让我推荐一个人做纪检联络员。我第一个想到的是你。这个位置不讨好、容易得罪人，但对你的仕途有加分。你考虑一下。"',
    requiresNPC: 'zhou_huimin',
    triggerCondition: { hasNarrativeTag: 'zhou_arc_started' },
    choices: [
      {
        id: 'arc_zh3_accept',
        text: '接受，愿意做纪检联络员',
        label: 'A',
        effects: {
          stats: { political: 10, popularity: -5, risk: -8 },
          hidden: { discipline: -15, orgScore: 10 },
          addTag: '靠得住',
          statExplanations: {
            political: '纪检背景是一块金字招牌',
            popularity: '同事们对你更加忌惮了',
          },
        },
        consequence: '你成了科里的纪检联络员。从此开会多了，应酬少了，背后议论多了，但睡得更安稳了。周慧敏说："欢迎加入不受欢迎的队伍。"你笑了。',
        narrativeTags: ['zhou_arc_end_joined'],
      },
      {
        id: 'arc_zh3_decline',
        text: '感谢信任，但还是算了',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '"我性格不太合适……"你婉拒了。周慧敏理解地点点头。她找了另一个人，但你们之间的关系并没有因此变淡。有些尊重超越了选择。',
        narrativeTags: ['zhou_arc_end_respect'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // ARC 8: 陈大志 — "佛系青年的觉醒" (3 events)
  // Chain: chen_zen → chen_wake → chen_path
  // ============================================

  {
    id: 'arc_chen_zen',
    title: '关于职工业余生活调查的通知',
    category: 'daily',
    description: '午休时你发现陈大志在看哲学书——尼采的《查拉图斯特拉如是说》。"你看这个？"你有些意外。他笑了笑："体制内的工作嘛，得找点精神寄托。"他的桌上还放着一把吉他。',
    requiresNPC: 'chen_dazhi',
    triggerCondition: { notHasNarrativeTag: 'chen_arc_started' },
    choices: [
      {
        id: 'arc_c1_chat',
        text: '坐下来聊聊',
        label: 'A',
        effects: { hidden: { mentality: 8, burnout: -5 } },
        consequence: '你们聊了一个小时，从哲学到音乐到人生。陈大志说："我不是没有野心，我只是想清楚了什么对我最重要。"你发现"佛系"也许不是无能，而是一种选择。',
        narrativeTags: ['chen_arc_started', 'chen_close'],
      },
      {
        id: 'arc_c1_pass',
        text: '笑笑就走了',
        label: 'B',
        effects: { hidden: { mentality: 2 } },
        consequence: '"有意思。"你笑着走开了。每个人有每个人的活法。',
        narrativeTags: ['chen_arc_started'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_chen_wake',
    title: '关于紧急事务处理的表彰',
    category: 'fate',
    description: '一场突发暴雨引发了城区内涝。所有人都在忙着写报告、请示领导、等指令。陈大志默默穿上雨衣就出去了——他跑到最严重的几个点拍照记录、疏导交通、帮居民转移物资。直到晚上十点才回来，浑身湿透。',
    requiresNPC: 'chen_dazhi',
    triggerCondition: { hasNarrativeTag: 'chen_arc_started' },
    choices: [
      {
        id: 'arc_c2_respect',
        text: '给他递上热水和毛巾',
        label: 'A',
        effects: { stats: { teamwork: 3 }, hidden: { mentality: 8 } },
        consequence: '你递给他热水。他喝了一口说："有些事想做就去做了，不需要等通知。"那一刻你觉得，也许平时最"佛系"的人，骨子里反而最有担当。',
        narrativeTags: ['chen_respect'],
      },
      {
        id: 'arc_c2_report',
        text: '帮他向领导汇报他的表现',
        label: 'B',
        effects: { stats: { teamwork: 5, impression: 2 } },
        consequence: '你跟领导说了陈大志的事。领导有些意外："这个小陈，平时看着不声不响的……"第二天会上点名表扬了他。陈大志有些不好意思，但你看到他嘴角微微上扬。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  {
    id: 'arc_chen_path',
    title: '关于人生选择的对话',
    category: 'emotional',
    description: '陈大志告诉你他在考虑辞职——不是因为不满，而是他通过了一个公益组织的面试。"我想做点更有意义的事。"他看着你，"你觉得我是不是疯了？"',
    requiresNPC: 'chen_dazhi',
    triggerCondition: { hasNarrativeTag: 'chen_arc_started' },
    choices: [
      {
        id: 'arc_c3_support',
        text: '支持他追求理想',
        label: 'A',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 10 },
        },
        consequence: '"不疯。知道自己想要什么并且敢去追的人，比大多数人都清醒。"他眼睛亮了。三个月后他真的辞了职。朋友圈里全是他在山区支教的照片，笑容比在办公室里明亮了十倍。',
        narrativeTags: ['chen_arc_end_free'],
      },
      {
        id: 'arc_c3_caution',
        text: '建议他三思，编制不容易',
        label: 'B',
        effects: { hidden: { mentality: -3 } },
        consequence: '"大志，编制来之不易啊……"你说了一些现实的考量。他沉默了。最终他没有辞职，但你能感觉到他的眼神里少了点什么。有时候，最残忍的建议是最理智的建议。',
        isEasiestChoice: true,
        narrativeTags: ['chen_arc_end_stayed'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // ERA-BOUND STORY EVENTS (v2.1)
  // 16 events tied to specific eras or conditions
  // ============================================

  // ---- 钱进：在不同时代的变化 ----

  // arc_qian_anti_corruption: 反腐期，钱进突然低调
  {
    id: 'arc_qian_anti_corruption',
    title: '关于加强廉洁从政教育的紧急通知',
    category: 'fate',
    description: '钱进突然变了一个人。往日笑容满面、呼朋引伴的他，这几天像从人间蒸发了一样。你偶尔碰到他，发现他眼神闪躲、话也少了。茶水间有人悄悄告诉你：他的一个核心"关系"被带走调查了。钱进的笑脸第一次出现了裂缝。',
    requiresNPC: 'qian_jin',
    triggerCondition: {
      era: 'anti_corruption',
      hasNarrativeTag: 'qian_arc_started',
      notHasNarrativeTag: 'qian_era_anti_corruption_done',
    },
    choices: [
      {
        id: 'arc_qac_reassure',
        text: '主动跟他打招呼，表示不在意',
        label: 'A',
        effects: {
          stats: { popularity: 3, risk: 2 },
          hidden: { network: 5, mentality: 3 },
          statExplanations: {
            popularity: '落难时伸出手的人，钱进会记一辈子',
            risk: '与被调查者相关人员走近有隐患',
          },
        },
        consequence: '"钱哥，中午一起吃？"你若无其事地说。他愣了一下，眼眶微微红了："谢了。"饭桌上他吃得很少，不停地刷手机。你知道他的关系网正在经历一场地震，而你是少数还愿意出现的人。',
        narrativeTags: ['qian_era_anti_corruption_done', 'qian_supported_in_storm'],
      },
      {
        id: 'arc_qac_distance',
        text: '识时务地保持距离',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -3 },
        },
        consequence: '你跟大多数人一样，开始绕着钱进走。他的座位旁边总是空着的。你有时会想：如果换了你，会不会也这样被孤立？',
        narrativeTags: ['qian_era_anti_corruption_done'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_qac_probe',
        text: '找机会试探他知道多少',
        label: 'C',
        effects: {
          stats: { political: 5, risk: 5 },
          hidden: { discipline: 5, mentality: -5 },
          statExplanations: {
            political: '掌握信息就是掌握主动',
            risk: '主动打探敏感信息是双刃剑',
          },
        },
        consequence: '你装作关心地问了几个问题。钱进的眼神锐利起来，笑容重新爬上脸："你放心，我的事牵扯不到你。"你如释重负，同时也意识到——笑面虎即便在这个时候，也没有放下戒备。',
        narrativeTags: ['qian_era_anti_corruption_done', 'qian_probed'],
        delayedConsequence: {
          monthsLater: 2,
          effects: { stats: { risk: -3 } },
          description: '钱进安然度过了这次风波，他主动来谢你当时的关心，说："你那时候问的那些，让我想清楚了哪些话能说、哪些不能说。"你心里五味杂陈。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_qian_digital: 数字期，钱进进化了
  {
    id: 'arc_qian_digital',
    title: '关于加强政务信息化建设的工作部署',
    category: 'daily',
    description: '你的手机收到了钱进转发的一篇文章："《×局局长的三个工作习惯》——附全文分析"。这是他建的"内部参考"群发来的，群里已经有三十多个人。你发现钱进学会了用数字手段经营他的关系网——每周定期推送领导动态分析、重要会议解读、岗位调整预测。比以前更高效，也更难察觉。',
    requiresNPC: 'qian_jin',
    triggerCondition: {
      era: 'digital',
      notHasNarrativeTag: 'qian_era_digital_done',
    },
    choices: [
      {
        id: 'arc_qd_join',
        text: '留在群里，吸收有用信息',
        label: 'A',
        effects: {
          stats: { political: 5 },
          hidden: { network: 5, discipline: 3 },
          statExplanations: {
            political: '信息就是权力，掌握动态先人一步',
          },
        },
        consequence: '群里每周的推送质量确实不低，你借此掌握了不少别人不知道的动向。但你也注意到——钱进在信息里嵌入了很多对自己有利的叙事。信息即立场，看信息的人要学会辨别。',
        narrativeTags: ['qian_era_digital_done', 'qian_info_user'],
      },
      {
        id: 'arc_qd_exit',
        text: '退群，不想卷进他的信息战',
        label: 'B',
        effects: {
          stats: { political: 2, risk: -3 },
          hidden: { mentality: 3, discipline: -5 },
        },
        consequence: '你悄悄退出了群聊。钱进第二天找到你："怎么退了？"你笑笑："最近太忙，消息太多看不过来。"他意味深长地点头。你在信息上慢了别人一步，但少了一份隐患。',
        narrativeTags: ['qian_era_digital_done'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_qd_counter',
        text: '建一个自己的信息渠道',
        label: 'C',
        effects: {
          stats: { political: 8, impression: 3 },
          hidden: { network: 8, burnout: 5 },
          statExplanations: {
            political: '独立的信息渠道让你不再依赖他人',
            impression: '领导注意到你对信息的敏感度',
          },
        },
        consequence: '你开始自己整理工作动态，发给几个信任的同事。钱进听说后来问你："一起合并？"你婉拒了。两个平行的信息渠道，代表着两种截然不同的势力方向。',
        narrativeTags: ['qian_era_digital_done', 'qian_info_rival'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 李婉清：信息在不同时代的价值 ----

  // arc_li_transition: 转型期，内部消息
  {
    id: 'arc_li_transition',
    title: '关于机构改革内部讨论的情况',
    category: 'life_choice',
    description: '李婉清把你拉进了卫生间对话——是的，真的是卫生间，她说这是全楼最安全的谈话地点。"我跟你说，这次机构改革，我们科要并掉。"她的眼神里带着确信，"消息来自上面，还没公开。你要抓紧时间站队。"你感到一阵寒意：信息提前了，但"站队"这两个字比任何事都难。',
    requiresNPC: 'li_wanqing',
    triggerCondition: {
      era: 'transition',
      notHasNarrativeTag: 'li_era_transition_done',
    },
    choices: [
      {
        id: 'arc_lt_act',
        text: '感谢她，立刻着手运作',
        label: 'A',
        effects: {
          stats: { political: 8, impression: 5 },
          hidden: { network: 5, orgScore: 3 },
          statExplanations: {
            political: '提前布局者在改革中总能找到位置',
            impression: '你的积极和眼光被看在眼里',
          },
        },
        consequence: '你做了两件事：约见了一位你平时有联系的领导，主动汇报了工作；同时加快了一个重点项目的收尾，确保在改革前交出成绩。两个月后机构改革公告，你的调整位置比大多数人好得多。李婉清说："运气好。"但你知道，运气只青睐有准备的人。',
        narrativeTags: ['li_era_transition_done', 'li_info_acted'],
      },
      {
        id: 'arc_lt_wait',
        text: '知道了，静观其变',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { mentality: -3 },
        },
        consequence: '你没有大动作。改革公告出来的时候，你的调整结果尚可——不算好，但也没失去什么。李婉清有些遗憾："你要是早点动，能更好。"你苦笑：有时候，信息给了你，决心没有给。',
        narrativeTags: ['li_era_transition_done'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_lt_verify',
        text: '谢谢，但想先核实消息真实性',
        label: 'C',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { network: 3, mentality: 3 },
          statExplanations: {
            ability: '学会验证信息是一种稀缺能力',
          },
        },
        consequence: '你用了三天时间，通过几个不同渠道侧面印证了这个消息。确认为真后，你才开始行动。虽然比直接行动慢了几天，但你的每一步都走得扎实。李婉清有点意外："你比我想象的谨慎。"',
        narrativeTags: ['li_era_transition_done', 'li_info_verified'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_li_anti_corruption: 反腐期，李婉清知道了不该知道的事
  {
    id: 'arc_li_anti_corruption',
    title: '关于严守工作秘密的再次强调',
    category: 'emotional',
    description: '李婉清找到你的时候，手是抖的。"我偶然听到了一件事——不是我打听的，就是……恰巧在那个位置……"她说不下去了。你从她断断续续的叙述里拼出了一个轮廓：她无意间掌握了某位领导的一些把柄。这个信息对她来说既是筹码，也是炸弹。',
    requiresNPC: 'li_wanqing',
    triggerCondition: {
      era: 'anti_corruption',
      hasNarrativeTag: 'li_arc_started',
      notHasNarrativeTag: 'li_era_anti_corruption_done',
    },
    choices: [
      {
        id: 'arc_lac_report',
        text: '劝她向纪检部门反映',
        label: 'A',
        effects: {
          stats: { political: 5, impression: 3 },
          hidden: { orgScore: 5, network: 3 },
          statExplanations: {
            political: '这个时代，站在规矩一边是最正确的选择',
          },
        },
        consequence: '"婉清，反腐期间这种事你必须讲出来，不说才是最大的风险。"你帮她梳理了该怎么反映。她反复问了你三遍："你确定这样做是对的？"你说："我确定。"她鼓起勇气去了。一个月后，那位领导被调查。李婉清破格得到了一次表扬。',
        narrativeTags: ['li_era_anti_corruption_done', 'li_ac_reported'],
      },
      {
        id: 'arc_lac_forget',
        text: '劝她当作什么都没听到',
        label: 'B',
        effects: {
          stats: { risk: 5 },
          hidden: { mentality: -8, discipline: 8 },
          statExplanations: {
            risk: '帮助隐瞒涉及领导的问题是高风险行为',
          },
        },
        consequence: '"婉清，这个时代太敏感了，消息能让你出名，也能让你出事。装作没听见是最安全的。"她沉默良久，点了点头。她把那件事藏进了心底，但你看到她之后的很多个月里，笑容都少了一半。',
        narrativeTags: ['li_era_anti_corruption_done', 'li_ac_silence'],
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { risk: 5 }, hidden: { mentality: -5 } },
          description: '那位领导最终还是被查了，调查过程中有人提到"知情不报"。李婉清被约谈了一次，你帮她说了几句话才化解。她说："当时要是早说就好了。"你没有接话。',
        },
      },
      {
        id: 'arc_lac_counsel',
        text: '帮她分析利弊，让她自己决定',
        label: 'C',
        effects: {
          stats: { political: 3, ability: 3 },
          hidden: { network: 8, mentality: 5 },
          statExplanations: {
            ability: '理性分析复杂局面是难得的能力',
          },
        },
        consequence: '你为她列出了两个选项的所有可能后果，没有替她做决定。她思考了三天，选择了向纪检部门反映。事后她说："谢谢你没有替我做决定，但帮我想清楚了。"这是她说过的最感激你的一句话。',
        narrativeTags: ['li_era_anti_corruption_done', 'li_ac_counseled'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 赵鹏飞：关系户在变革中的沉浮 ----

  // arc_zhao_anti_corruption: 反腐期，靠山倒了
  {
    id: 'arc_zhao_anti_corruption',
    title: '关于某同志严重违纪违法问题的通报',
    category: 'fate',
    description: '通报上那个名字，赵鹏飞说过不下一百遍——"我舅"。赵鹏飞的靠山倒了，而且倒得彻底。他来找你的时候，脸色灰败，完全没有了以前的神气。"我现在连打个电话都不知道打给谁……"他坐在你对面，头一次像一个普通人。',
    requiresNPC: 'zhao_pengfei',
    triggerCondition: {
      era: 'anti_corruption',
      hasNarrativeTag: 'zhao_arc_started',
      notHasNarrativeTag: 'zhao_era_anti_corruption_done',
    },
    choices: [
      {
        id: 'arc_zac_guide',
        text: '告诉他靠自己才是出路',
        label: 'A',
        effects: {
          stats: { teamwork: 5, impression: 3 },
          hidden: { network: 5, mentality: 5 },
          statExplanations: {
            teamwork: '落难时真诚的话比任何关系都有价值',
          },
        },
        consequence: '"赵哥，你的能力不差，差的是你从来没用过。"你直视着他的眼睛说。他沉默了很久："但我不知道怎么靠自己。"你说："那就从现在开始学。"那天之后，赵鹏飞开始在工作上真的出力了——也许是第一次。',
        narrativeTags: ['zhao_era_anti_corruption_done', 'zhao_ac_guided'],
      },
      {
        id: 'arc_zac_comfort',
        text: '安慰他，先渡过眼前的难关',
        label: 'B',
        effects: {
          stats: { popularity: 3, risk: 3 },
          hidden: { network: 3, mentality: 3 },
          statExplanations: {
            risk: '与被调查者家属走近存在一定风险',
          },
        },
        consequence: '你没说大道理，只是陪他坐着，偶尔说几句闲话。他似乎平静了一些。"谢谢你，这段时间愿意搭理我的人不多。"眼前这个失去依靠的人，让你想起了很多关于人情冷暖的道理。',
        narrativeTags: ['zhao_era_anti_corruption_done'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_zac_distance',
        text: '表示同情，但明智地保持距离',
        label: 'C',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -5 },
        },
        consequence: '"赵哥，保重。"你说完就转身离开了。你知道自己做了最理性的选择，但那个在走廊里独自发呆的背影，让你想起了所有在体制里失去依靠的人——包括也许某一天的自己。',
        narrativeTags: ['zhao_era_anti_corruption_done', 'zhao_ac_abandoned'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_zhao_new_normal: 新常态，赵鹏飞靠自己翻身
  {
    id: 'arc_zhao_new_normal',
    title: '关于年度优秀个人评选结果的公示',
    category: 'emotional',
    description: '你看到公示名单的时候，愣了一下：赵鹏飞在列。不是因为关系，是他这一年主导完成了一个真实的项目，结果超出了所有人预期。大家都说"搞不懂"，你却有些感慨——你知道他这一年吃了多少苦、低了多少次头。',
    requiresNPC: 'zhao_pengfei',
    triggerCondition: {
      era: 'new_normal',
      hasNarrativeTag: 'zhao_arc_started',
      notHasNarrativeTag: 'zhao_era_new_normal_done',
    },
    choices: [
      {
        id: 'arc_znn_celebrate',
        text: '真心恭喜他，说说心里话',
        label: 'A',
        effects: {
          stats: { popularity: 5, teamwork: 5 },
          hidden: { network: 8, mentality: 8 },
          statExplanations: {
            popularity: '真心话比客套话更有力量',
            teamwork: '见证彼此成长是最深的同事情谊',
          },
        },
        consequence: '"赵哥，我知道这一年你有多不容易。"他愣了一下，然后笑了——那个笑容和以前不一样，以前的笑是表演，这次是发自内心的。"靠关系升的职，说不准哪天没了。但这次是我自己干出来的。"你举起杯子：这话值一杯酒。',
        narrativeTags: ['zhao_era_new_normal_done', 'zhao_nn_celebrated'],
      },
      {
        id: 'arc_znn_nod',
        text: '点头祝贺，不多说',
        label: 'B',
        effects: {
          stats: { popularity: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '"恭喜啊，赵哥。"你说。他咧嘴笑了。有些改变不需要言语来确认，你们心里都清楚。',
        narrativeTags: ['zhao_era_new_normal_done'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 张明远：工作狂的代价 ----

  // arc_zhang_burnout: 张明远晕倒了
  {
    id: 'arc_zhang_burnout',
    title: '关于保障职工身心健康的紧急提示',
    category: 'emotional',
    description: '下午三点，张明远在会议室做汇报，说到一半突然停住了——然后整个人往旁边倒去，撞倒了椅子。急救车来了，说是过度疲劳引发的晕厥。你在走廊里等消息，看着他的电脑屏幕还亮着，上面是那份没做完的PPT。',
    requiresNPC: 'zhang_mingyuan',
    triggerCondition: {
      minHidden: { burnout: 60 },
      notHasNarrativeTag: 'zhang_burnout_done',
    },
    choices: [
      {
        id: 'arc_zb_hospital',
        text: '陪他去医院，帮他处理后续',
        label: 'A',
        effects: {
          stats: { popularity: 5, teamwork: 5, health: -3 },
          hidden: { network: 5, burnout: 5, mentality: 5 },
          statExplanations: {
            popularity: '危急时刻的守候让所有人看到你的人品',
          },
        },
        consequence: '你帮他联系了家属，还把他遗留的工作处理了大半。他从医院回来那天来找你："谢了。"然后很罕见地说了一句话："明远，你知道我从来不觉得工作是全部……但看到你倒下，我想了很多。"他愣了一下，去倒了杯水。',
        narrativeTags: ['zhang_burnout_done', 'zhang_cared'],
      },
      {
        id: 'arc_zb_cover',
        text: '默默帮他接住紧急工作',
        label: 'B',
        effects: {
          stats: { teamwork: 5, achievement: 3 },
          hidden: { burnout: 8, network: 3 },
          statExplanations: {
            achievement: '关键时刻扛起责任，领导都看到了',
          },
        },
        consequence: '你没有去医院，但把他手头最紧急的几件事接了下来。他回来后发现一切井然有序，沉默了很久，只说了一句："谢。"在他们这种人的词典里，这个字的分量，比一篇演讲都重。',
        narrativeTags: ['zhang_burnout_done', 'zhang_work_covered'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_zb_reflect',
        text: '去探望，跟他说一些真心话',
        label: 'C',
        effects: {
          stats: { teamwork: 3, popularity: 3 },
          hidden: { mentality: 8, network: 3 },
          statExplanations: {
            teamwork: '真正的同事不只在工作上，也在生活里',
          },
        },
        consequence: '你去了医院。"明远，工作重要，但你只有一个身体。"他盯着天花板："我知道。但如果不拼，我拿什么……"他没说完，但你懂——拼是一种安全感，是证明自己的方式。你只是坐着陪他说了一会儿话。',
        narrativeTags: ['zhang_burnout_done', 'zhang_honest_talk'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { hidden: { mentality: 5 } },
          description: '张明远出院后调整了工作节奏，开始按时下班了。有一天他找你说："你那次说的话，我想了很久。"你没想到一次探望能有这样的力量。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_zhang_promotion: 张明远和你竞争同一岗位
  {
    id: 'arc_zhang_promotion',
    title: '关于科级干部岗位遴选的公告',
    category: 'life_choice',
    description: '公告出来了——就一个名额，而你和张明远都符合条件。领导办公室门口，你们碰面了。他点了下头，眼神里是你熟悉的那种燃烧感。竞争了这么久，这一次是真正的分叉路口：一个人上，一个人留。',
    requiresNPC: 'zhang_mingyuan',
    triggerCondition: {
      minRankLevel: 3,
      notHasNarrativeTag: 'zhang_promotion_done',
    },
    choices: [
      {
        id: 'arc_zp_compete',
        text: '全力以赴，争这个位置',
        label: 'A',
        roll: {
          successRate: 0.55,
          relevantStat: 'achievement',
          successEffects: {
            stats: { achievement: 10, impression: 8 },
            hidden: { orgScore: 8 },
          },
          failureEffects: {
            stats: { achievement: 5 },
            hidden: { mentality: -8 },
          },
          successText: '你拿到了那个岗位。张明远来握手："你赢了，服气。"那句话是他说过最难说出口、也是最真实的话。',
          failureText: '张明远得到了提拔。他走的时候来找你："下次是你。"你不知道这算不算安慰，但你告诉自己：失败也是一种积累。',
        },
        consequence: '',
        narrativeTags: ['zhang_promotion_done', 'zhang_promotion_competed'],
      },
      {
        id: 'arc_zp_recommend',
        text: '主动让出，推荐他',
        label: 'B',
        effects: {
          stats: { popularity: 8, impression: 5, achievement: -3 },
          hidden: { orgScore: 5, mentality: 3, network: 5 },
          statExplanations: {
            popularity: '以退为进有时比拼抢更见人品',
            impression: '领导对你的格局评价大幅提升',
            achievement: '这次让步在绩效上有代价',
          },
        },
        consequence: '你找到领导说："明远在这个岗位上比我更合适。"领导沉默了片刻，没追问原因。张明远知道后，愣了很久，然后说了一句话："欠你一个。"你后来意识到，在体制内，这三个字有时比提拔更值钱。',
        narrativeTags: ['zhang_promotion_done', 'zhang_promotion_yielded'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 王建国：老油条的智慧与退场 ----

  // arc_wang_retirement: 王建国退休前的最后一课
  {
    id: 'arc_wang_retirement',
    title: '关于老同志退休前谈心工作的安排',
    category: 'emotional',
    description: '王建国叫你去他那坐坐。泡茶的动作比以往慢，眼神也比以往深沉。"我再过两个月就走了。"他盯着茶叶在水里慢慢展开，"有些话，我走之前想跟你说——不说觉得对不住你。"',
    requiresNPC: 'wang_jianguo',
    triggerCondition: {
      minHidden: { totalMonths: 180 } as any,
      notHasNarrativeTag: 'wang_retirement_done',
    },
    choices: [
      {
        id: 'arc_wr_listen',
        text: '洗耳恭听，认真听他说',
        label: 'A',
        effects: {
          stats: { political: 8, ability: 5 },
          hidden: { mentality: 10, network: 5 },
          statExplanations: {
            political: '二十年的经验浓缩成的话，价值无可估量',
            ability: '前辈的教诲能帮你少走很多弯路',
          },
        },
        consequence: '"体制这个地方，不讲道理的事很多，但有一件事从来不变——做人是第一位的。你可以不聪明，但不能不厚道。"他停了停，"我这辈子没升上去，但我睡得着觉。"你把这句话记在心里，往后许多年，都想得起这一刻。',
        narrativeTags: ['wang_retirement_done', 'wang_last_lesson'],
      },
      {
        id: 'arc_wr_emotional',
        text: '有些难过，跟他说心里话',
        label: 'B',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 8, network: 3 },
        },
        consequence: '"王哥，你走了我少了个主心骨。"你说了心里话。他拍拍你的肩膀："主心骨要在自己身上找，不能靠别人。"他把那包没打开的好茶推给你："以后慢慢喝，别急。"',
        narrativeTags: ['wang_retirement_done', 'wang_farewell_warm'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_wang_era_wisdom: 转型期，王建国讲上一次改革
  {
    id: 'arc_wang_era_wisdom',
    title: '关于历史经验对当前工作的借鉴意义',
    category: 'daily',
    description: '转型期的消息满天飞，每个人都在猜自己的位置。你发现王建国这几天格外平静，甚至带着某种"见过世面"的从容。在茶水间，他主动开口："你知道我经历过几次改革吗？"他伸出了三根手指。',
    requiresNPC: 'wang_jianguo',
    triggerCondition: {
      era: 'transition',
      notHasNarrativeTag: 'wang_era_wisdom_done',
    },
    choices: [
      {
        id: 'arc_wew_ask',
        text: '请他讲讲当年的经历',
        label: 'A',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { mentality: 8, network: 5 },
          statExplanations: {
            political: '历史经验是最宝贵的政治资产',
            ability: '前人的踩坑记录能让你避开同样的陷阱',
          },
        },
        consequence: '"第一次改革，我急着表现，结果被人当枪使了。第二次，我退得太快，错过了机会。第三次，我才学会一个字——等。"他喝了口茶，"改革期间，动得快的死得快，动得太慢的被落下。最好的策略是：做好本职，等风向稳了再动。"你把这番话记下来，这是无价的经验。',
        narrativeTags: ['wang_era_wisdom_done', 'wang_wisdom_received'],
      },
      {
        id: 'arc_wew_discuss',
        text: '和他探讨这次改革的不同之处',
        label: 'B',
        effects: {
          stats: { political: 8, ability: 5 },
          hidden: { network: 3, mentality: 5 },
          statExplanations: {
            political: '能和老前辈平等对话，说明你有了真正的判断力',
          },
        },
        consequence: '你说出了自己对这次改革的几个判断，他听得很认真，时不时点头或反驳。"你这几点想得比我当年强。"他说，"不过有一点你漏了——改革都有死角，谁能找到死角谁就能存活。"这是他二十年才悟出的话，他用十分钟教给了你。',
        narrativeTags: ['wang_era_wisdom_done', 'wang_wisdom_mutual'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 孙晓梅：怀才不遇到绽放 ----

  // arc_sun_recognition: 玩家有能力帮孙晓梅了
  {
    id: 'arc_sun_recognition',
    title: '关于推荐优秀干部参与重点工作的通知',
    category: 'life_choice',
    description: '你现在的位置，已经可以在某些场合说上话了。孙晓梅的名字出现在一份"关注人才"的讨论里，但有人摇了摇头："她性格太内向，不适合露面的工作。"你坐在会议桌旁，知道这一句话可能决定了她未来几年。你终于有机会帮她说话了。',
    requiresNPC: 'sun_xiaomei',
    triggerCondition: {
      minRankLevel: 4,
      hasNarrativeTag: 'sun_arc_started',
      notHasNarrativeTag: 'sun_recognition_done',
    },
    choices: [
      {
        id: 'arc_sr_advocate',
        text: '当场为她发声',
        label: 'A',
        effects: {
          stats: { popularity: 5, impression: 5, teamwork: 5 },
          hidden: { network: 8, orgScore: 3 },
          statExplanations: {
            popularity: '仗义执言是稀缺品质，大家都看到了',
            impression: '领导对你的人品和判断力印象深刻',
          },
        },
        consequence: '"孙晓梅的能力我非常了解，她的材料功底是整个部门最强的，内向不代表不适合重要工作。"你说完，会议室安静了一秒。领导点了点头："可以考虑。"三个月后孙晓梅参与了那个重点项目，交出了一份让所有人刮目相看的成果。她发给你一条消息：谢谢。',
        narrativeTags: ['sun_recognition_done', 'sun_advocated'],
      },
      {
        id: 'arc_sr_private',
        text: '会后私下向领导推荐',
        label: 'B',
        effects: {
          stats: { political: 5, impression: 3 },
          hidden: { network: 5 },
          statExplanations: {
            political: '私下运作有时比当场表态更有效',
          },
        },
        consequence: '你会后找了个机会，向领导说了孙晓梅的具体情况和能力。领导若有所思："我再观察观察。"一个月后她得到了一个合适的项目机会。成效不如当场表态明显，但风险也更小——有时候，低调的帮助是最持久的帮助。',
        narrativeTags: ['sun_recognition_done', 'sun_private_recommendation'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_sr_mentor',
        text: '先帮她补上"露面"的短板再推',
        label: 'C',
        effects: {
          stats: { ability: 5, teamwork: 3 },
          hidden: { network: 5, burnout: 5 },
          statExplanations: {
            ability: '帮人也是提升自己的过程',
          },
        },
        consequence: '你找了几个场合让孙晓梅锻炼表达——汇报会的发言、小范围的介绍。她进步很快，两个月后她站在会议室里陈述方案，声音依然不大，但条理清晰、数据精准，没有一个人再说"不适合"。你帮她赢了，赢在她自己身上。',
        narrativeTags: ['sun_recognition_done', 'sun_coached'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_sun_departure: 孙晓梅决定辞职
  {
    id: 'arc_sun_departure',
    title: '关于人员流动情况的内部通报',
    category: 'emotional',
    description: '孙晓梅把辞职信放在你桌上的时候，你沉默了很久。她说她收到了一家出版社的邀约，做专职编辑——可以每天和文字打交道，不用写永远没有署名的材料。"我想了很久，"她的声音很平静，"我在这里把最好的文字全给了公文，我想为自己写点什么了。"',
    requiresNPC: 'sun_xiaomei',
    triggerCondition: {
      notHasNarrativeTag: 'sun_departure_done',
      hasNarrativeTag: 'sun_arc_started',
    },
    choices: [
      {
        id: 'arc_sd_support',
        text: '支持她，帮她办好离职手续',
        label: 'A',
        effects: {
          stats: { popularity: 5 },
          hidden: { mentality: 8, network: 5 },
          statExplanations: {
            popularity: '你的大度和真诚让所有人感动',
          },
        },
        consequence: '你帮她跑了所有手续，还亲自联系了那家出版社的负责人帮她打了个招呼。离职那天她送给你一本书，扉页上写着："感谢体制内最懂文字的那个人，让我知道离开是对的。"你把那本书放在了最显眼的位置。',
        narrativeTags: ['sun_departure_done', 'sun_sent_off'],
      },
      {
        id: 'arc_sd_persuade',
        text: '劝她再想想',
        label: 'B',
        effects: {
          stats: { teamwork: -2 },
          hidden: { mentality: -5 },
        },
        consequence: '"晓梅，你现在走时机不太好……"你说了一些现实的理由。她听着，最终还是摇了摇头："谢谢你，但这次我想听自己的。"她走了。你坐在她空下来的座位旁，想了很久——帮人留下来，有时候是为了对方，有时候是为了自己舍不得。',
        narrativeTags: ['sun_departure_done', 'sun_persuaded_stay'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 周慧敏：原则的考验 ----

  // arc_zhou_dilemma: 反腐期，周慧敏的两难
  {
    id: 'arc_zhou_dilemma',
    title: '关于纪检工作中遇到困难情况的处置',
    category: 'fate',
    description: '周慧敏来找你的时候，门是关着的。"我发现了一些问题……"她停顿了很久，"涉及的人，是当年推荐我进纪检的领导。"她把一个文件夹放在桌上，没有打开。你明白这意味着什么：她掌握了知遇之恩者的问题。原则和情义，在这一刻正面交锋。',
    requiresNPC: 'zhou_huimin',
    triggerCondition: {
      era: 'anti_corruption',
      hasNarrativeTag: 'zhou_arc_started',
      notHasNarrativeTag: 'zhou_era_dilemma_done',
    },
    choices: [
      {
        id: 'arc_zhd_principle',
        text: '告诉她规矩就是规矩，必须上报',
        label: 'A',
        effects: {
          stats: { political: 8, impression: 5 },
          hidden: { orgScore: 8, mentality: -3 },
          statExplanations: {
            political: '支持正确的做法，组织会记住',
            impression: '你在关键时刻的立场让领导高看一眼',
          },
        },
        consequence: '"慧敏，你进纪检是因为他相信你，但他相信的是你能守住规矩——包括对他自己。"你说完，周慧敏沉默了很久，然后打开了那个文件夹。一个月后，那位领导被立案调查。周慧敏说："谢谢你说了那句话。"有时候一句话，能让人坚定。',
        narrativeTags: ['zhou_era_dilemma_done', 'zhou_dilemma_principled'],
      },
      {
        id: 'arc_zhd_empathize',
        text: '理解她的难处，帮她梳理选择',
        label: 'B',
        effects: {
          stats: { political: 5, teamwork: 5 },
          hidden: { network: 8, mentality: 5 },
          statExplanations: {
            teamwork: '在她最难的时刻陪她想清楚，这是真正的同事',
          },
        },
        consequence: '你帮她把两条路的后果都理了一遍，没有替她做决定。她最终选择了上报，但你陪她准备了材料，帮她确保程序无懈可击。她说："最难的不是做决定，是找到一个人能说话。你给了我这个。"',
        narrativeTags: ['zhou_era_dilemma_done', 'zhou_dilemma_supported'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_zhd_silence',
        text: '这件事你管不着，让她自己决定',
        label: 'C',
        effects: {
          stats: { risk: -3 },
          hidden: { mentality: -5 },
        },
        consequence: '"这是你的事，我不好说什么。"你说完，她点点头，独自离开了。你后来听说她还是上报了——但一个人扛完了全部压力。她后来再也没主动找过你，不是因为恨，而是因为那一刻的孤独，让她学会了不期待。',
        narrativeTags: ['zhou_era_dilemma_done', 'zhou_dilemma_alone'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_zhou_rise: 新常态，周慧敏成了监督者
  {
    id: 'arc_zhou_rise',
    title: '关于纪检监察干部任职的公告',
    category: 'fate',
    description: '公告在内网挂出来了：周慧敏，任纪检监察组副组长。你和她认识了这么多年——从她做廉政谈话时的认真，到那次帮她扛过两难处境。现在她站在了监督者的位置上，而你就在她的监督名单里。',
    requiresNPC: 'zhou_huimin',
    triggerCondition: {
      era: 'new_normal',
      hasNarrativeTag: 'zhou_arc_started',
      notHasNarrativeTag: 'zhou_rise_done',
    },
    choices: [
      {
        id: 'arc_zr_congratulate',
        text: '真心恭喜，坦然面对新关系',
        label: 'A',
        effects: {
          stats: { political: 5, impression: 5 },
          hidden: { discipline: -10, orgScore: 5, mentality: 5 },
          statExplanations: {
            political: '与纪检建立良好关系是最安全的政治资产',
            impression: '坦荡的态度让她和领导都刮目相看',
          },
        },
        consequence: '"恭喜啊慧敏，以后我们科就多了道护身符了。"你笑着说。她哑然失笑："少来，我该查的还是会查。"但你们都清楚，朋友和监督者之间的分寸，不需要划清楚，因为你从没有需要被监督的事情。',
        narrativeTags: ['zhou_rise_done', 'zhou_rise_accepted'],
      },
      {
        id: 'arc_zr_cautious',
        text: '恭喜，但开始小心翼翼',
        label: 'B',
        effects: {
          stats: { political: 3, risk: -5 },
          hidden: { mentality: -5, discipline: -5 },
        },
        consequence: '你发了条"恭喜"的消息，然后把最近的账目翻了一遍，把几件"不太规范"的事提前处理了。周慧敏回复了一个"谢谢"。人和人之间的关系，有时候一个职务调整就能改变它的底色。',
        narrativeTags: ['zhou_rise_done'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ---- 陈大志：佛系的力量 ----

  // arc_chen_crisis: 集体躺平时，陈大志站出来
  {
    id: 'arc_chen_crisis',
    title: '关于应对突发情况的紧急部署',
    category: 'fate',
    description: '一个紧急任务突然砸下来，时间只有四十八小时。科室里弥漫着一股怨气——"周末的事""领导也太离谱了""凭什么我们"。连张明远都罕见地沉默了。就在大家互相推诿的时候，陈大志站了起来，拿了一块白板说："别废话了，我来分工。"全场愣住了。',
    requiresNPC: 'chen_dazhi',
    triggerCondition: {
      notHasNarrativeTag: 'chen_crisis_done',
      hasNarrativeTag: 'chen_arc_started',
    },
    choices: [
      {
        id: 'arc_cc_follow',
        text: '第一个响应他，加入进来',
        label: 'A',
        effects: {
          stats: { teamwork: 8, achievement: 5, impression: 5 },
          hidden: { mentality: 5, burnout: 5 },
          statExplanations: {
            teamwork: '关键时刻站出来是最有力的团队姿态',
            achievement: '任务完成质量超出所有人预期',
            impression: '领导专门在会上提到了你们',
          },
        },
        consequence: '"我来负责数据这块。"你说。一个接一个，其他人也加进来了。四十八小时后任务完成，陈大志最后一个收拾东西走。你问他："你平时那么佛，怎么突然……"他笑了："佛是因为没什么值得拼的。这件事值得。"这句话你记了很久。',
        narrativeTags: ['chen_crisis_done', 'chen_crisis_together'],
      },
      {
        id: 'arc_cc_observe',
        text: '在旁边观察，等情况明朗再决定',
        label: 'B',
        effects: {
          stats: { achievement: 3 },
          hidden: { mentality: -3 },
        },
        consequence: '你没有第一个响应，等其他人都动起来了你才加入。任务完成了，但陈大志在分工的时候只给了你辅助的部分。不是故意的——他只是把最重要的事，交给了第一个站出来的人。',
        narrativeTags: ['chen_crisis_done'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_zhao_development: 发展期，赵鹏飞的关系网在招商引资中大放异彩
  {
    id: 'arc_zhao_development',
    title: '关于参与重点招商引资项目的工作安排',
    category: 'life_choice',
    description: '发展优先期，招商引资是全局的头等大事。科长突然叫你去——旁边坐着的，是一脸春风得意的赵鹏飞。"这次有个大项目，要接待一批老板，赵鹏飞牵头，你配合。"你知道这意味着什么：赵鹏飞的关系网在这个年代就是金矿，而你跟着他，能喝到多少汤，全看你怎么接。',
    requiresNPC: 'zhao_pengfei',
    triggerCondition: {
      era: 'development',
      notHasNarrativeTag: 'zhao_era_development_done',
    },
    choices: [
      {
        id: 'arc_zd_deep',
        text: '深度配合，借机扩展自己的关系网',
        label: 'A',
        effects: {
          stats: { achievement: 8, impression: 5, risk: 5 },
          hidden: { network: 10, discipline: 5 },
          statExplanations: {
            achievement: '招商成果直接算进政绩',
            risk: '深度参与灰色地带项目累积风险',
          },
        },
        consequence: '接下来两个月，你跟着赵鹏飞跑了五个城市，接触了一批企业老板。赵鹏飞负责"通路子"，你负责谈实质条款。两个项目顺利落地，政绩单上添了两笔。赵鹏飞拍你肩膀："以后有好事少不了你。"你知道这个时代，关系就是生产力。',
        narrativeTags: ['zhao_era_development_done', 'zhao_dev_joined'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { achievement: 5 }, hidden: { discipline: 3 } },
          description: '其中一个项目的老板邀你去考察，顺便安排了高档晚宴。你去了，觉得没什么。但那笔接待记录后来在反腐期成了被核查的对象之一。',
        },
      },
      {
        id: 'arc_zd_assist',
        text: '做好协调工作，不深入利益圈子',
        label: 'B',
        effects: {
          stats: { achievement: 5, impression: 3 },
          hidden: { network: 3, mentality: 3 },
          statExplanations: {
            achievement: '完成本职分工，政绩有记录',
          },
        },
        consequence: '你负责安排日程、协调部门、整理材料，把自己定位在"执行者"而非"关系人"。项目落地了，赵鹏飞拿了大头的功劳，你拿到了稳稳的一份。清清白白，后来也没有后患。',
        narrativeTags: ['zhao_era_development_done', 'zhao_dev_supported'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_zd_observe',
        text: '借机研究他的运作方式，学为己用',
        label: 'C',
        effects: {
          stats: { political: 5, ability: 5 },
          hidden: { network: 5, mentality: 5 },
          statExplanations: {
            political: '看懂了"关系政治"的底层逻辑',
            ability: '把观察变成自己的判断力',
          },
        },
        consequence: '你跟着赵鹏飞参加了每一场饭局，但从不接受礼品，只是观察。你发现他的关系网有一个核心逻辑：让每个人都觉得"下次还能用到他"。你把这个逻辑记下来，开始构建一套属于自己的、干净版本的关系策略。',
        narrativeTags: ['zhao_era_development_done', 'zhao_dev_learned'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_zhang_digital: 数字期，张明远的老办法失灵了
  {
    id: 'arc_zhang_digital',
    title: '关于推进数字化转型工作的督导通报',
    category: 'emotional',
    description: '张明远站在新系统的培训课堂里，面无表情。讲师在讲数据看板、AI辅助审批、线上流程管理……他以前靠"比别人多加三小时班"建立起来的优势，在这套系统面前好像开始失效了——系统自动处理的内容，拼命加班也快不过。散会后他来找你，声音低了很多："我感觉我跟不上了。"',
    requiresNPC: 'zhang_mingyuan',
    triggerCondition: {
      era: 'digital',
      hasNarrativeTag: 'zhang_arc_started',
      notHasNarrativeTag: 'zhang_era_digital_done',
    },
    choices: [
      {
        id: 'arc_zdig_mentor',
        text: '帮他找到新时代的竞争优势',
        label: 'A',
        effects: {
          stats: { teamwork: 8, impression: 5 },
          hidden: { network: 8, mentality: 5 },
          statExplanations: {
            teamwork: '帮竞争对手转型，这是真正的格局',
            impression: '领导听说了你帮张明远的事，评价大幅提升',
          },
        },
        consequence: '"明远，你的优势从来不是加班，是你对业务逻辑的熟悉度。数字化需要的恰恰是这个——你比任何人都更懂哪些数据是真的，哪些是注水的。"他听完愣了一下。你帮他找了几个数字化转型的切入点，专门发挥他对业务的深度理解。三个月后他重新找回了节奏，在数据审核这件事上成了没人能替代的那个人。',
        narrativeTags: ['zhang_era_digital_done', 'zhang_digital_helped'],
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { impression: 5 }, hidden: { network: 5 } },
          description: '张明远后来在一个重要汇报上，当着领导的面说："这件事是某某提醒我的，让我找到了新的方向。"你没想到他会这样说，但在场所有人都听到了。',
        },
      },
      {
        id: 'arc_zdig_honest',
        text: '坦诚告诉他：必须主动学，没有捷径',
        label: 'B',
        effects: {
          stats: { teamwork: 5, ability: 3 },
          hidden: { mentality: 3 },
        },
        consequence: '"明远，这次不是努力不够，是方向要调整。数字化不是敌人，是工具——你得花时间真正学会它。"他沉默了，然后说："你说得对。"他报了个培训班，花了一个月补课。有时候最好的帮助，就是一句不带安慰的实话。',
        narrativeTags: ['zhang_era_digital_done', 'zhang_digital_frank'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_zdig_compete',
        text: '这是你超越他的机会，顺势而为',
        label: 'C',
        effects: {
          stats: { achievement: 5, impression: 3 },
          hidden: { mentality: -5, network: -3 },
          statExplanations: {
            achievement: '你在数字化转型中率先出成绩',
          },
        },
        consequence: '你没有主动去帮他。他在迷失，你在趁势发力——主动承接了几个数字化项目，在他最不擅长的地方建立了明显优势。业绩数据上你超过了他。你赢了这一局，但总觉得赢得有点空洞。张明远后来看你的眼神，也不一样了。',
        narrativeTags: ['zhang_era_digital_done', 'zhang_digital_competed'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_sun_anticorrupt: 反腐期，孙晓梅的内参被上面看到了
  {
    id: 'arc_sun_anticorrupt',
    title: '关于内部调研材料引发关注的情况说明',
    category: 'fate',
    description: '孙晓梅跑来找你，脸色苍白，声音都在颤抖："我写的那篇基层调研内参……被上面看到了。"她说的"上面"，不是科长，不是局长——是更高级别的单位。内参里她写了一些敏感但真实的问题，本来以为会被压着，结果不知怎么流传了出去，据说被某位重要领导批示了。一夜之间，她成了所有人都在问"这是谁写的"的神秘作者。',
    requiresNPC: 'sun_xiaomei',
    triggerCondition: {
      era: 'anti_corruption',
      hasNarrativeTag: 'sun_arc_started',
      notHasNarrativeTag: 'sun_era_anticorrupt_done',
    },
    choices: [
      {
        id: 'arc_sac_step_forward',
        text: '建议她主动亮明身份，抓住这次机会',
        label: 'A',
        effects: {
          stats: { impression: 5, political: 5 },
          hidden: { orgScore: 8, network: 5 },
          statExplanations: {
            impression: '你的判断力在关键时刻得到体现',
            political: '推动一次真正的"人才发现"，你的眼光被记住了',
          },
        },
        consequence: '你告诉她："你写的是真话，这个时代真话最值钱。站出来，不要被人代替你发声。"她犹豫了三天，最终主动向上级确认了身份。批示领导专门让人联系了她，称赞"文风务实，问题抓得准"。她破格参加了一次内部研讨会。那次会议之后，孙晓梅的名字出现在了一些人的视野里。',
        narrativeTags: ['sun_era_anticorrupt_done', 'sun_ac_rose'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { impression: 3 }, hidden: { orgScore: 5 } },
          description: '孙晓梅后来参与了一个省级调研项目。出发前她说："当时要不是你推了我一把，我可能就装作不知道了。"',
        },
      },
      {
        id: 'arc_sac_protect',
        text: '建议她暂时低调，等情况明朗',
        label: 'B',
        effects: {
          stats: { political: 3, risk: -3 },
          hidden: { mentality: 3 },
          statExplanations: {
            risk: '观望总比贸然行动更安全',
          },
        },
        consequence: '你的建议是："先看看风向，内参能引起重视是好事，但批示的内容不一定全是正面的，先等等。"她接受了建议，没有主动站出来。一个月后，她的身份通过其他渠道被确认了，但第一时间出来邀功的是另一个声称"指导过"这篇内参的人。孙晓梅错过了最好的时机。',
        narrativeTags: ['sun_era_anticorrupt_done', 'sun_ac_waited'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_sac_help_publicize',
        text: '帮她找几个关键人物，扩大这次影响',
        label: 'C',
        effects: {
          stats: { political: 8, impression: 8, teamwork: 5 },
          hidden: { orgScore: 5, network: 8 },
          statExplanations: {
            political: '把握时机的能力是最高级的政治素养',
            impression: '你帮人不留名但领导都知道是你推动的',
          },
        },
        consequence: '你动用了自己的关系，帮她的名字出现在了几个关键人物那里——不是炒作，是让正确的人知道这篇文章的作者是谁。事情发酵后，她收到了一封正式的约谈通知，被邀请参与一个政策研究课题组。她后来说："晓梅这辈子最感谢的就是你。"你说："是你写的东西好。"',
        narrativeTags: ['sun_era_anticorrupt_done', 'sun_ac_amplified'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_sun_digital: 数字期，孙晓梅的政务公号文章爆火
  {
    id: 'arc_sun_digital',
    title: '关于政务新媒体运营成效的情况通报',
    category: 'life_choice',
    description: '单位政务公号运营了两年，阅读量一直在两三百徘徊。直到上个月，孙晓梅接手写了一篇推文——语言鲜活、有细节、有温度，意外爆了，阅读量冲到了十万加，被十几家媒体转载。单位领导高兴坏了，马上安排她主导公号内容。但孙晓梅来找你，表情拧着："他们让我以后每篇都这么写，还要求每月两篇十万加……我写不了那种文章。那篇是真实的，逼出来的不是真实的。"',
    requiresNPC: 'sun_xiaomei',
    triggerCondition: {
      era: 'digital',
      hasNarrativeTag: 'sun_arc_started',
      notHasNarrativeTag: 'sun_era_digital_done',
    },
    choices: [
      {
        id: 'arc_sdig_principle',
        text: '支持她坚持原则，帮她跟领导沟通',
        label: 'A',
        effects: {
          stats: { teamwork: 5, impression: 5, popularity: 3 },
          hidden: { network: 5, mentality: 5 },
          statExplanations: {
            teamwork: '为同事的原则出头，是最深的同事情',
            impression: '领导发现你懂内容规律，而不只是追热点',
          },
        },
        consequence: '你帮她约了领导谈了一次，你说的是："十万加是结果，不能是指标。逼出来的流量会反噬单位形象。晓梅愿意做真正好的内容，但不能靠算法压力写出来。"领导思考了一下，把要求改成了"高质量"而非具体数字。孙晓梅说："有你在真的不一样。"',
        narrativeTags: ['sun_era_digital_done', 'sun_digital_principled'],
        delayedConsequence: {
          monthsLater: 5,
          effects: { stats: { impression: 5 }, hidden: { orgScore: 3 } },
          description: '孙晓梅后来的几篇文章篇篇过万，有两篇被省级平台转载。领导提起这件事的时候，专门点了你的名字。',
        },
      },
      {
        id: 'arc_sdig_compromise',
        text: '建议她尝试找到流量与原则的平衡',
        label: 'B',
        effects: {
          stats: { ability: 5, political: 3 },
          hidden: { mentality: 3 },
          statExplanations: {
            ability: '帮人找到务实的解法，是很强的能力',
          },
        },
        consequence: '你帮她分析了哪些话题既有真实价值又容易传播。她接受了这个思路，把接下来的选题调整到了两者的交集区域。结果不是每篇爆，但口碑很好。领导没有再施压，孙晓梅也找到了一种可以持续的工作状态。',
        narrativeTags: ['sun_era_digital_done', 'sun_digital_balanced'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_sdig_take_over',
        text: '接过公号运营，让她只负责内容创作',
        label: 'C',
        effects: {
          stats: { achievement: 5, impression: 5, teamwork: 8 },
          hidden: { burnout: 8, network: 5 },
          statExplanations: {
            achievement: '公号数据上涨，直接体现在你的绩效里',
            teamwork: '你们的搭档成了全单位最羡慕的组合',
          },
        },
        consequence: '你自告奋勇接手了数据分析、选题策划和排版推送，让孙晓梅专心写作。你们两个人分工，一个月内推了三篇破万的文章。领导说这是"新媒体运营的标杆组合"。孙晓梅说："你接的那部分活，是最累的那部分。"你说："因为你那部分最重要。"',
        narrativeTags: ['sun_era_digital_done', 'sun_digital_partnered'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_chen_transition: 转型期，竞聘上岗连佛系的陈大志也紧张了
  {
    id: 'arc_chen_transition',
    title: '关于公开竞聘上岗工作的实施方案',
    category: 'fate',
    description: '转型期机构改革的靴子终于落地：全科室竞聘上岗，不论资历，凭能力和表现重新排位。你在走廊看到陈大志，发现他手里拿着一本厚厚的材料，翻到了——全是竞聘准备的内容。一向"差不多就行"的他，今天居然戴上了眼镜，认认真真地在做笔记。你走过去，他抬起头，有些不好意思地说："其实我还是想留下来的。"',
    requiresNPC: 'chen_dazhi',
    triggerCondition: {
      era: 'transition',
      notHasNarrativeTag: 'chen_era_transition_done',
    },
    choices: [
      {
        id: 'arc_ctrans_help',
        text: '帮他准备竞聘，传授一些实用经验',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 5 },
          hidden: { network: 8, mentality: 5 },
          statExplanations: {
            teamwork: '雪中送炭的帮助让他记了一辈子',
            popularity: '你帮他这件事，全科室都看到了',
          },
        },
        consequence: '你和他在茶水间坐了两个小时，从竞聘答辩的逻辑到怎么展示自己的价值，你把自己知道的都说了。他一边记一边说："我以前真没想过要这么「经营」自己……"竞聘结果出来，他排名中等，保住了位置。他过来说："谢了，如果没你，我大概就佛了。"然后补了一句："但我只是这次不佛，下次还是的。"你笑了。',
        narrativeTags: ['chen_era_transition_done', 'chen_trans_helped'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { hidden: { network: 5, mentality: 3 } },
          description: '陈大志保住了位置后，在一次需要有人站出来帮你说话的会议上，他主动发了言。后来他说："当时你帮了我，该我了。"',
        },
      },
      {
        id: 'arc_ctrans_encourage',
        text: '鼓励他，告诉他佛系也是一种优势',
        label: 'B',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 8 },
          statExplanations: {
            popularity: '你的理解让他在众人面前更有自信',
          },
        },
        consequence: '"大志，你知道你最大的优势是什么吗？是你不焦虑。竞聘的时候越紧张越出错，你天生适合这种场合。"他愣了一下，然后笑了："我从来没想过佛系是优势。"竞聘那天他确实表现平稳，答题不算出彩，但没有人比他更沉着。他留下来了。',
        narrativeTags: ['chen_era_transition_done', 'chen_trans_encouraged'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_ctrans_honest',
        text: '直接问他：你真正想要什么',
        label: 'C',
        effects: {
          stats: { teamwork: 3, ability: 3 },
          hidden: { mentality: 10, network: 3 },
          statExplanations: {
            ability: '帮人想清楚比帮人备战更有价值',
            teamwork: '被人真正看见，同事情谊就此加深',
          },
        },
        consequence: '你问他："你今天第一次认真备考，这说明你其实是想留下来的。但你平时说的那些「无所谓」，是真的无所谓，还是保护自己不受伤的借口？"他沉默了很久，然后说："可能是后者。"他参加了竞聘，最终通过了。那次谈话之后，你发现他身上有了一点点细微的变化——他开始主动提出意见了，偶尔，只是偶尔。',
        narrativeTags: ['chen_era_transition_done', 'chen_trans_awakened'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_wang_newnormal: 新常态期，老王的最后传经
  {
    id: 'arc_wang_newnormal',
    title: '关于做好老同志退休前经验传承工作的通知',
    category: 'emotional',
    description: '新常态期，升迁通道越来越窄，大家都开始焦虑。王建国快退休了，但他反而比谁都平静。某个下班后的傍晚，他叫你坐下来，给你倒了一杯茶："年轻人啊，我有几件事，不说觉得对不住你。不是什么大道理，是在这地方待了二十年，只有口口相传才不会错的那些。"',
    requiresNPC: 'wang_jianguo',
    triggerCondition: {
      era: 'new_normal',
      notHasNarrativeTag: 'wang_era_newnormal_done',
    },
    choices: [
      {
        id: 'arc_wnn_listen_all',
        text: '洗耳恭听，让他说完所有想说的',
        label: 'A',
        effects: {
          stats: { political: 8, ability: 5, impression: 3 },
          hidden: { mentality: 10, network: 5, orgScore: 3 },
          statExplanations: {
            political: '二十年的经验里有比任何培训都真实的政治规律',
            ability: '前辈踩过的坑，你不用再踩一遍',
          },
        },
        consequence: '他说了整整两个小时。内容很杂——哪些领导喜欢什么风格的汇报，哪些"潜规则"其实是有渊源的、不能破，哪些看起来大的事其实不要紧，哪些小事绝对不能碰。你拿了本子记，他摆手："别记，记下来的不灵，要记在脑子里。"你第一次感受到，有些知识，只有人传人才不会走形。',
        narrativeTags: ['wang_era_newnormal_done', 'wang_nn_full_lesson'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { political: 5, impression: 3 } },
          description: '半年后你遇到了一件棘手的事，你想起了老王说的某句话，做出了一个别人都觉得"太稳了"但最终被证明是对的判断。你给他打了个电话告诉他。电话那头他笑了："孺子可教也。"',
        },
      },
      {
        id: 'arc_wnn_specific',
        text: '请他重点说说：这时代该怎么稳住',
        label: 'B',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { mentality: 8, network: 3 },
          statExplanations: {
            political: '新常态的核心是"不出事"，这是最重要的一课',
          },
        },
        consequence: '"你问对了。"他说，"新常态最重要的不是升——是不掉。现在升迁慢，但陷阱也多。记住两件事：一是不要卷进不该卷的事，二是维护好已经有的关系。"他顿了顿，"还有一件事——找个人生导师，不一定是领导，但要是你出事了第一个想到的那个人。"说完他看了你一眼，你懂了他的意思。',
        narrativeTags: ['wang_era_newnormal_done', 'wang_nn_stable_lesson'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_wnn_reciprocate',
        text: '也跟他说说你的困惑，互相倾诉',
        label: 'C',
        effects: {
          stats: { popularity: 3, teamwork: 3 },
          hidden: { mentality: 8, network: 8, family: 3 },
          statExplanations: {
            teamwork: '真正的同事关系需要双向的真实',
            popularity: '老王的圈子对你未来的口碑有影响',
          },
        },
        consequence: '你也说了一些近来的困惑——晋升无望的焦虑、家庭和工作的拉扯、不知道自己到底在为什么拼。他听完，没有立刻说话，只是慢慢地喝了口茶："你说的这些，我三十年前也有。后来我想通了：你的问题不是答案，是方向。有方向，慢一点也没事。"那句话，你想了很久。',
        narrativeTags: ['wang_era_newnormal_done', 'wang_nn_mutual'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // arc_chen_philosophy: 数字期，陈大志对数字化考核的看法
  {
    id: 'arc_chen_philosophy',
    title: '关于推进工作数字化管理的实施方案',
    category: 'daily',
    description: '新的数字化考核系统上线了——每个动作都有数据痕迹，打卡、文件处理时间、回复消息速度全部计入考核。大家都开始卷刷数据，连厕所都顾不上去。陈大志坐在那儿，表情平静地看着所有人，然后叫住了你："你有没有发现一件有意思的事？"',
    requiresNPC: 'chen_dazhi',
    triggerCondition: {
      era: 'digital',
      notHasNarrativeTag: 'chen_era_digital_done',
    },
    choices: [
      {
        id: 'arc_cd_ask',
        text: '问他发现了什么',
        label: 'A',
        effects: {
          stats: { political: 3, ability: 3 },
          hidden: { mentality: 8, burnout: -5 },
          statExplanations: {
            ability: '看穿系统逻辑是一种稀缺的批判性思维',
          },
        },
        consequence: '"这个系统让大家更努力了——但是努力的目的变了，不是把事做好，是把数据刷好。"他慢悠悠地说，"你想想，回复消息快不代表处理问题快，打卡早不代表效率高……但现在大家拼命刷的是前者。"你愣了一下，然后把下午准备刷数据的那两个小时，用来把一份积压的报告真正写完了。',
        narrativeTags: ['chen_era_digital_done', 'chen_digital_insight'],
      },
      {
        id: 'arc_cd_debate',
        text: '和他辩论：量化考核也有其合理性',
        label: 'B',
        effects: {
          stats: { ability: 5, political: 3 },
          hidden: { mentality: 5, network: 3 },
          statExplanations: {
            ability: '能和不同观点碰撞，思维才会磨砺',
          },
        },
        consequence: '"量化有合理性，没有数据更容易被人情绑架。"你提出了反驳。陈大志点头："你说得对。我不是反对量化，我是说——当所有人都在优化数字的时候，真正做实事的人反而看不见了。量化应该量真实的产出，不是表演的痕迹。"你们聊了一个小时，谁也没说服谁，但你感觉脑子比平时转得快了一倍。',
        narrativeTags: ['chen_era_digital_done', 'chen_digital_debated'],
        isEasiestChoice: true,
      },
      {
        id: 'arc_cd_ignore',
        text: '笑笑，继续刷自己的数据',
        label: 'C',
        effects: {
          stats: { achievement: 3 },
          hidden: { burnout: 5, mentality: -5 },
        },
        consequence: '你笑着转身走了，继续在系统里留下密集的操作痕迹。数据很好看。月底考核你排名第三。陈大志排名最后，但他帮一个新来的同事解决了一个困扰全科室半年的系统漏洞——那件事没有数据，但大家都知道。',
        narrativeTags: ['chen_era_digital_done'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
