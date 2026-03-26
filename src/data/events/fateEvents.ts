// ==========================================
// D类事件：残酷/命运（8个）
// ==========================================

import type { GameEvent } from '../../types/events'

export const FATE_EVENTS: GameEvent[] = [
  // D1: 背后一刀
  {
    id: 'd_backstab',
    title: '关于近期工作情况的内部通报',
    category: 'fate',
    description: '最近领导对你的态度突然变冷。通过李婉清打听，你才知道——钱进在领导面前说了你的坏话，把一次工作失误全部推到你头上。而那件事明明是你们一起做的。',
    requiresNPC: 'qian_jin',
    choices: [
      {
        id: 'd1_confront',
        text: '当面质问钱进',
        label: 'A',
        effects: {
          stats: { impression: -3, popularity: 5, teamwork: 3 },
          hidden: { mentality: 5 },
          statExplanations: {
            impression: '当面冲突让领导觉得你不够稳重',
            popularity: '同事们看到你敢于面对不公',
            teamwork: '大家觉得你是个敢担当的人',
          },
        },
        consequence: '钱进脸上笑容不变："哎呀，误会误会，我可不是那个意思。"但眼神里没有一丝歉意。',
        delayedConsequence: {
          monthsLater: 8,
          effects: { stats: { teamwork: -4 }, hidden: { network: -5 } },
          description: '钱进没有正面报复，但开始在各种小事上为难你——会议通知晚发，材料审签拖延，信息不及时共享。全是细节，全是无法追究的细节。你明白了，在这里，让对方当众"输"一次，代价可以拖很久来还。',
        },
      },
      {
        id: 'd1_clarify',
        text: '找领导澄清事实',
        label: 'B',
        effects: {
          stats: { impression: 5, ability: 2, teamwork: -1 },
          hidden: { network: -3 },
          statExplanations: {
            impression: '用事实说话让领导重新审视你',
            ability: '整理材料的过程提升了工作能力',
            teamwork: '越级申诉让部分同事觉得你不好相处',
          },
        },
        consequence: '你准备了详细的工作记录去找领导。领导翻了翻，若有所思："嗯，我知道了。"但你不确定他信了多少。',
      },
      {
        id: 'd1_endure',
        text: '忍了，用工作说话',
        label: 'C',
        effects: {
          stats: { impression: -5, teamwork: -2 },
          hidden: { mentality: -10 },
          statExplanations: {
            impression: '沉默让领导的偏见继续加深',
            teamwork: '你开始提防同事，关系变得微妙',
          },
        },
        consequence: '你选择不撕破脸。但从此你对钱进多了一份防备。在这里，背后没有刀子的人，可能只是还没到时候。',
        isEasiestChoice: true,
      },
      {
        id: 'd1_retaliate',
        text: '以其人之道还治其人之身',
        label: 'D',
        effects: {
          stats: { risk: 5, impression: 3, teamwork: -5 },
          hidden: { network: 3, mentality: -5 },
          addTag: '滑头',
          statExplanations: {
            risk: '互相揭短容易引火烧身',
            impression: '领导觉得你有手段',
            teamwork: '同事们都不想卷入你们的争斗',
          },
        },
        consequence: '你也开始在领导面前"不经意"地提到钱进的一些问题。钱进很快感觉到了——从此你们成了明面上的对手。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 2,
  },

  // D2: 机构改革
  {
    id: 'd_restructure',
    title: '关于机构改革人员分流的方案',
    category: 'fate',
    description: '靴子终于落地了。你所在的科室被撤销合并，所有人需要重新竞聘上岗。名额减少了三分之一。有人笑着说"优化组合"，有人脸色铁青。你看了看竞聘条件——你的优势不算明显。',
    triggerCondition: { era: 'transition' },
    choices: [
      {
        id: 'd2_compete',
        text: '全力准备竞聘',
        label: 'A',
        effects: {
          stats: { ability: 5, teamwork: -2 },
          hidden: { burnout: 10, mentality: -5 },
          statExplanations: {
            ability: '竞聘准备提升了综合能力',
            teamwork: '竞争关系让同事之间有些紧张',
          },
        },
        consequence: '你熬了几个通宵准备竞聘材料和演讲。',
        roll: {
          successRate: 0.6,
          relevantStat: 'ability',
          successEffects: {
            stats: { impression: 5, achievement: 5 },
            hidden: { orgScore: 5 },
          },
          failureEffects: {
            stats: { impression: -10, achievement: -5 },
            hidden: { mentality: -20 },
          },
          successText: '你成功留了下来，但身边少了几张熟悉的面孔。',
          failureText: '你落选了。被分流到了一个新成立的、谁也说不清前景的部门。',
        },
      },
      {
        id: 'd2_network',
        text: '找关系打点',
        label: 'B',
        effects: {
          stats: { risk: 8 },
          hidden: { network: -5 },
        },
        consequence: '你请了几顿饭，暗示了几次。有人含糊地说"放心"。但你知道，所有人都在找关系。',
        roll: {
          successRate: 0.5,
          relevantStat: 'impression',
          successEffects: {
            stats: { impression: 3 },
            hidden: { network: 5 },
          },
          failureEffects: {
            stats: { impression: -5, risk: 5 },
            hidden: { mentality: -15 },
          },
          successText: '关系起了作用，你被安排到了一个不错的位置。',
          failureText: '关系没用上。你发现，关键时刻每个人都自身难保。',
        },
      },
      {
        id: 'd2_accept',
        text: '听天由命，服从安排',
        label: 'C',
        effects: {
          hidden: { mentality: -10 },
        },
        consequence: '你什么都没做。最后被分到了一个边缘部门。同事安慰你"塞翁失马"，你苦笑。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D3: 靠山倒台
  {
    id: 'd_patron_falls',
    title: '关于某领导干部严重违纪违法的通报',
    category: 'fate',
    description: '你曾经的贵人——推荐你、提拔你的老领导，被中央巡视组带走了。消息传开时，办公室里一片死寂。有人悄悄开始删聊天记录。你想起他当年在你困难时拉了你一把的情景。',
    choices: [
      {
        id: 'd3_cut',
        text: '立即划清界限',
        label: 'A',
        effects: {
          stats: { political: 5, risk: -5 },
          hidden: { discipline: -5, network: -10, faction: 0 },
          removeTag: '靠得住',
        },
        consequence: '你在民主生活会上主动表态，和老领导划清界限。有人说你"识时务"，也有人说你"忘恩负义"。',
        delayedConsequence: {
          monthsLater: 10,
          effects: { stats: { political: 3 }, hidden: { network: -8 } },
          description: '老领导的旧部里，有几个人当时是把你看作"自己人"的。你划清界限的那番表态，他们都看在眼里。后来有件事需要他们配合，他们没有拒绝，但也没有出力。有些关系，是用沉默来回应的。',
        },
      },
      {
        id: 'd3_silent',
        text: '沉默，不表态',
        label: 'B',
        effects: {
          stats: { risk: 5 },
          hidden: { discipline: 5, mentality: -5 },
        },
        consequence: '你什么都不说。但你知道，组织在观察每个人的反应。沉默有时候也是一种态度。',
        isEasiestChoice: true,
      },
      {
        id: 'd3_cooperate',
        text: '主动配合组织调查',
        label: 'C',
        effects: {
          stats: { political: 10, impression: -5, risk: -8 },
          hidden: { discipline: -10, orgScore: 8, network: -15 },
        },
        consequence: '你如实交代了你所知道的一切。组织对你的态度是积极的，但你在圈子里成了"不可靠"的人。',
        delayedConsequence: {
          monthsLater: 14,
          effects: { stats: { political: 8 }, hidden: { orgScore: 10, network: -5 } },
          description: '组织部门在考察你时，将你"主动配合调查、如实说明情况"列为正面记录。与此同时，你知道圈子里的某些人提起你，背后有个隐形的标签："这个人，靠不住的。"两件事都是真的。',
        },
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    triggerCondition: { minRankLevel: 2 },
  },

  // D4: 被诬告
  {
    id: 'd_false_accusation',
    title: '关于收到实名举报的调查通知',
    category: 'fate',
    description: '纪委的人找到你，说收到实名举报，指控你在某个项目中收受贿赂。你完全没有做过这件事。举报人提供了"证据"——一张模糊的转账截图和一段录音。你的心跳加速。',
    choices: [
      {
        id: 'd4_cooperate',
        text: '全力配合调查，积极自证',
        label: 'A',
        effects: {
          stats: { political: 5, health: -5, risk: 5 },
          hidden: { burnout: 15, discipline: 10, mentality: -15 },
        },
        consequence: '你提供了所有能证明清白的材料。调查持续了两个月，你瘦了十斤。最终结论：举报不实。但这两个月，你经历了什么，只有自己知道。',
        roll: {
          successRate: 0.8,
          relevantStat: 'political',
          successEffects: {
            stats: { political: 10, risk: -10 },
            hidden: { discipline: -15, orgScore: 5, mentality: 10 },
          },
          failureEffects: {
            stats: { risk: 15, impression: -10 },
            hidden: { discipline: 15, mentality: -20 },
          },
          successText: '调查彻底还你清白，举报人被追责。你重新回到正轨。',
          failureText: '虽然定性为不实举报，但"有过被查记录"这个标签，可能跟你一辈子。',
        },
      },
      {
        id: 'd4_lawyer',
        text: '请律师，准备依法维权',
        label: 'B',
        effects: {
          stats: { risk: -3 },
          hidden: { network: -5, mentality: -5 },
        },
        consequence: '律师建议你先配合调查，同时准备反诉材料。这条路很长，也很消耗精力。',
      },
      {
        id: 'd4_find_source',
        text: '想办法查出是谁举报的',
        label: 'C',
        effects: {
          stats: { risk: 8 },
          hidden: { network: 5 },
        },
        consequence: '你通过各种渠道打听，似乎和之前的一次人事竞争有关。但知道了又怎样？证据呢？',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
    triggerCondition: { minRankLevel: 2 },
  },

  // D5: 怀才不遇
  {
    id: 'd_overlooked',
    title: '关于本年度晋升名单的公示',
    category: 'fate',
    description: '提拔名单公布了。全科室公认能力最强的你，不在名单上。上去的是赵鹏飞——他能力平平，但舅舅是副区长。办公室里很安静，没人敢看你。',
    triggerCondition: { minStat: { ability: 70 } },
    choices: [
      {
        id: 'd5_accept',
        text: '默默接受，继续努力',
        label: 'A',
        effects: {
          stats: { ability: 3, teamwork: 3 },
          hidden: { mentality: -15 },
          addTag: '老黄牛',
          statExplanations: {
            ability: '继续埋头苦干，业务更加精进',
            teamwork: '同事们同情你的遭遇，对你更亲近了',
          },
        },
        consequence: '你继续埋头做事。但那天夜里你在车库里坐了很久，方向盘上全是眼泪的痕迹。',
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { ability: 5 }, hidden: { mentality: 10 } },
          description: '赵鹏飞那个副处上去之后，在一次重要会议上的发言漏洞百出，被上级批评了。之后的工作越来越多压到你肩上，因为"只有你懂"。没有头衔，却做着副处的活。领导说，"下次你的机会来了。"你已经不确定自己还信不信"下次"了。',
        },
      },
      {
        id: 'd5_question',
        text: '找领导问原因',
        label: 'B',
        effects: {
          stats: { impression: -5 },
          hidden: { mentality: -10 },
        },
        consequence: '领导说了很多——"综合考量""经验积累""下次一定有机会"。翻译过来就是：你缺的不是能力。',
      },
      {
        id: 'd5_resign',
        text: '认真考虑是否还要继续',
        label: 'C',
        effects: {
          hidden: { mentality: -20 },
        },
        consequence: '你打开了招聘网站。外面的世界很精彩，但你知道，走出去也不一定更好。你关上了网页。',
        isEasiestChoice: true,
      },
      {
        id: 'd5_confront',
        text: '公开表达不满',
        label: 'D',
        effects: {
          stats: { impression: -15, popularity: 10, teamwork: 5 },
          hidden: { mentality: 5 },
          addTag: '刺头',
          statExplanations: {
            impression: '公开质疑让领导非常不满',
            popularity: '群众觉得你敢说真话',
            teamwork: '同事们暗暗支持你，关系更近了',
          },
        },
        consequence: '你在科务会上直接说了。同事们暗暗支持你，但领导的脸色很难看。你知道，说出来的代价可能比忍着更大。',
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // D6: 站队失败
  {
    id: 'd_faction_failure',
    title: '关于领导班子竞争性选拔的结果通报',
    category: 'fate',
    description: '单位"一把手"的竞争尘埃落定。你押注的那位落败了。胜出者是对立阵营的人。你的名字出现在了"需要谈话"的名单上。',
    triggerCondition: { minHidden: { faction: 30 } },
    choices: [
      {
        id: 'd6_switch',
        text: '主动向新领导靠拢',
        label: 'A',
        effects: {
          stats: { impression: 5, risk: 5, teamwork: -4 },
          hidden: { faction: -40, network: -10 },
          addTag: '墙头草',
          statExplanations: {
            impression: '新领导暂时接纳了你',
            risk: '频繁站队让你的立场不可信',
            teamwork: '同事们觉得你不可靠，两边都疏远你',
          },
        },
        consequence: '你迅速转向。新领导收了你的"投名状"，但旧阵营的人把你视为叛徒。两边都不信任你。',
        delayedConsequence: {
          monthsLater: 11,
          effects: { stats: { risk: 10 }, hidden: { faction: -10, network: -8 } },
          description: '新领导在一次重要评优中，没有提名你。办公室里的消息是——他觉得你"立场不稳定，跑得太快的人不可靠"。你帮他做过的那些事，在他眼里只是"投名状"，不是忠诚。',
        },
      },
      {
        id: 'd6_low',
        text: '夹起尾巴做人',
        label: 'B',
        effects: {
          stats: { impression: -10, political: 3 },
          hidden: { mentality: -10 },
        },
        consequence: '你变得透明了。不参加任何非必要活动，不主动发言，不站队。但你知道，在这里，透明也是一种危险。',
        isEasiestChoice: true,
      },
      {
        id: 'd6_transfer',
        text: '申请调到其他单位',
        label: 'C',
        effects: {
          stats: { impression: -5 },
          hidden: { orgScore: -5, network: -10 },
        },
        consequence: '你递交了调动申请。这等于承认了失败，但也许能找到新的开始。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D7: 审计风暴
  {
    id: 'd_audit_storm',
    title: '关于开展专项审计的通知',
    category: 'fate',
    description: '审计组进驻单位，重点审查过去五年的财务和项目管理。你突然想起当年经手的那笔款项——当时"大家都这么操作"，领导也默许了。但现在的标准变了，那笔操作可能被定性为违规。',
    triggerCondition: { era: 'anti_corruption' },
    choices: [
      {
        id: 'd7_confess',
        text: '主动向审计组说明情况',
        label: 'A',
        effects: {
          stats: { risk: -5, political: 8 },
          hidden: { discipline: -10, mentality: -5 },
        },
        consequence: '你主动交代了情况。审计组认定为"历史原因造成的程序不规范"，从轻处理。但你的名字被写进了审计报告。',
      },
      {
        id: 'd7_hide',
        text: '祈祷他们查不到',
        label: 'B',
        effects: {
          stats: { risk: 10 },
          hidden: { discipline: 10, mentality: -15 },
        },
        consequence: '你每天提心吊胆。审计组在你的科室待了一周，翻了大量的档案。你不知道他们发现了什么。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { risk: 15 }, hidden: { discipline: 15 } },
          description: '审计报告出来了，那笔款项赫然在列……',
        },
      },
      {
        id: 'd7_blame',
        text: '把责任推给当时的领导',
        label: 'C',
        effects: {
          stats: { risk: -3, impression: -10 },
          hidden: { network: -10, discipline: -3 },
          addStain: true,
        },
        consequence: '你说了实话——确实是领导安排的。但在体制里，"甩锅上级"这件事的代价可能比问题本身更大。',
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D8: 组织谈话
  {
    id: 'd_org_talk',
    title: '关于组织谈话的通知',
    category: 'fate',
    description: '纪委找你谈话，不是关于你的问题——是让你说说某位领导的情况。你知道一些事情，有些是真的，有些是听说的。对面坐着两位纪委同志，笔和纸都准备好了。',
    triggerCondition: { minStat: { risk: 40 } },
    choices: [
      {
        id: 'd8_truth',
        text: '如实回答，知道什么说什么',
        label: 'A',
        effects: {
          stats: { political: 8, risk: -5 },
          hidden: { discipline: -5, network: -10, orgScore: 5 },
        },
        consequence: '你如实陈述了你所知道的。走出谈话室时，你长出了一口气。但你知道，如果领导查不出问题，你可能会有麻烦。',
        narrativeTags: ['cooperated_investigation', 'high_integrity'],
        delayedConsequence: {
          monthsLater: 7,
          effects: { stats: { political: 5 }, hidden: { orgScore: 8, network: -5 } },
          description: '调查结果出来了，那位领导确实有问题。纪委给你发了一封"感谢配合调查"的函，措辞很官方。但那位领导的圈子里，现在提起你的名字，声音会压低一两度。',
        },
      },
      {
        id: 'd8_minimal',
        text: '只说确定知道的，保守回答',
        label: 'B',
        effects: {
          stats: { political: 3, risk: -2 },
          hidden: { mentality: -3 },
        },
        consequence: '你每句话都很谨慎，只说有证据的事实。纪委同志看了你一眼，没有追问。',
        isEasiestChoice: true,
      },
      {
        id: 'd8_protect',
        text: '为领导说好话',
        label: 'C',
        effects: {
          stats: { impression: 5, risk: 10 },
          hidden: { discipline: 10 },
          addStain: true,
        },
        consequence: '你替领导圆了话。但纪委的人什么都没说，只是在本子上记了几笔。你不知道他们信不信。',
        narrativeTags: ['protected_leader', 'compromised_integrity'],
        delayedConsequence: {
          monthsLater: 9,
          effects: { stats: { risk: 12 }, hidden: { discipline: 12 } },
          description: '领导被查实了。纪委再次找你，这次的问题不再是"了解什么情况"，而是："你上次说的那些话，和我们掌握的事实不符，请你解释一下。"你那时才明白，纪委的本子上，你说的每一句话都有存档。',
        },
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // D9: 网络舆情突发
  {
    id: 'd_online_scandal',
    title: '关于应对网络舆情的紧急通知',
    category: 'fate',
    description: '一条短视频在本地论坛疯传——有人拍到你单位的公车停在高档会所门口。视频里的车牌号是你科室的。领导震怒："查！谁用的车？"你知道那天是你出去办事顺路停了一下，买了个东西。但视频里看不出你买东西的画面。',
    triggerCondition: { era: 'digital', minRankLevel: 2 },
    choices: [
      {
        id: 'd9_explain',
        text: '立即向领导说明真相',
        label: 'A',
        effects: {
          stats: { impression: -3, risk: -5, political: 3 },
          hidden: { mentality: -5, discipline: -3 },
          statExplanations: {
            impression: '虽然是误会但领导觉得你不够谨慎',
            risk: '主动说明降低了被调查的风险',
            political: '坦诚面对体现政治素养',
          },
        },
        consequence: '"以后注意影响！"领导虽然信了，但余怒未消。同事们看你的眼神也有些复杂。在这个时代，解释的成本比过错本身还高。',
        narrativeTags: ['digital_scrutiny'],
      },
      {
        id: 'd9_evidence',
        text: '调取附近监控自证清白',
        label: 'B',
        effects: {
          stats: { risk: -8, ability: 3 },
          hidden: { mentality: -3 },
        },
        consequence: '你花了两天调监控、找店家证明、写情况说明。真相大白了，但这两天你什么正事都没干。时代变了，自证清白也是一种能力。',
      },
      {
        id: 'd9_silent',
        text: '不作声，看看会不会过去',
        label: 'C',
        effects: {
          stats: { risk: 12 },
          hidden: { discipline: 8, mentality: -10 },
        },
        consequence: '你赌热度会过去。但三天后纪委来电话了——"例行了解一下情况"。你的心沉到了谷底。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 1,
          effects: { stats: { impression: -10, risk: 5 } },
          description: '纪委正式立案初查，虽然最终澄清了，但你的名字上了"重点关注"名单。',
        },
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D10: 上级暗访发现问题
  {
    id: 'd_surprise_inspection',
    title: '关于通报暗访发现问题的通知',
    category: 'fate',
    description: '上级纪委暗访组不打招呼来了你们单位。恰好查到你分管的项目有一笔支出说不清楚——不是你经手的，是下面的人操作的，但你签了字。签字的时候你扫了一眼就过了，根本没细看。',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'd10_responsibility',
        text: '主动承担监管失职责任',
        label: 'A',
        effects: {
          stats: { impression: 5, risk: 5, political: 5 },
          hidden: { discipline: 5, orgScore: 5, mentality: -5 },
          statExplanations: {
            impression: '领导觉得你有担当',
            risk: '承认失职留下了记录',
            political: '主动承担体现政治成熟',
          },
        },
        consequence: '"我签的字，我负责。"你在检讨书里写了这句话。组织给了你一个诫勉谈话。不重，但足够让你记住——签字这件事，比天大。',
        narrativeTags: ['took_responsibility'],
      },
      {
        id: 'd10_investigate',
        text: '先内部查清楚再回应',
        label: 'B',
        effects: {
          stats: { ability: 3, risk: 3 },
          hidden: { mentality: -8 },
        },
        consequence: '你连夜翻账本、找当事人核实。问题查清了——下面的人确实有猫腻。但你也确实没尽到审核责任。',
      },
      {
        id: 'd10_deflect',
        text: '指出是具体经办人的问题',
        label: 'C',
        effects: {
          stats: { risk: -3, teamwork: -10, impression: -3 },
          hidden: { network: -8 },
          statExplanations: {
            risk: '甩出了直接责任',
            teamwork: '下属和同事对你心寒了',
            impression: '领导觉得你缺乏担当',
          },
        },
        consequence: '"这不是我经手的。"你说的没错，但从此以后，再没有人愿意在你手下做事了。',
        narrativeTags: ['deflected_blame'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D11: 同事突然被调查
  {
    id: 'd_colleague_investigated',
    title: '关于配合组织调查的通知',
    category: 'fate',
    description: '早上刚到办公室，就看到走廊尽头围了一圈人。打听才知道——赵鹏飞被纪委带走了。办公室被贴了封条。消息瞬间传开，每个人的脸上都写着三个字："不会吧。"你想起上个月还和他一起吃过饭。',
    requiresNPC: 'zhao_pengfei',
    triggerCondition: { era: 'anti_corruption' },
    choices: [
      {
        id: 'd11_distance',
        text: '立即清理和他的所有往来痕迹',
        label: 'A',
        effects: {
          stats: { risk: -5, teamwork: -5 },
          hidden: { discipline: -3, mentality: -10, network: -5 },
          statExplanations: {
            risk: '尽量切割，减少牵连',
            teamwork: '其他同事觉得你太冷血',
          },
        },
        consequence: '你删了聊天记录，退了他拉的几个群。有人看到你在碎纸机前忙了一个小时。这些动作本身，也在被人看着。',
      },
      {
        id: 'd11_calm',
        text: '正常工作，保持距离就好',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -5 },
        },
        consequence: '你告诉自己"身正不怕影子斜"。但接下来的一周，你每次看到纪委的人在走廊里走过，心都要跳快几拍。',
        isEasiestChoice: true,
      },
      {
        id: 'd11_cooperate',
        text: '主动找纪委说明自己知道的情况',
        label: 'C',
        effects: {
          stats: { political: 8, risk: -8, teamwork: -3 },
          hidden: { orgScore: 8, discipline: -5 },
          statExplanations: {
            political: '主动配合调查获得组织认可',
            risk: '坦白从宽，风险大降',
            teamwork: '有人觉得你在"落井下石"',
          },
        },
        consequence: '你把你知道的都说了。纪委的人对你态度很好，"谢谢配合"。但走出来的时候，你在想：如果被调查的人是你，谁会来说？',
        narrativeTags: ['cooperated_investigation'],
      },
      {
        id: 'd11_help_family',
        text: '私下看望他家人',
        label: 'D',
        condition: { minStat: { popularity: 55 } },
        effects: {
          stats: { popularity: 5, risk: 5, teamwork: 5 },
          hidden: { mentality: 5, network: 3 },
          statExplanations: {
            popularity: '大家觉得你有人情味',
            risk: '被调查者的关系人会被关注',
            teamwork: '同事们暗暗敬佩你的义气',
          },
        },
        consequence: '你买了些东西去了他家。他妻子红着眼说"谢谢你还记得我们"。回来的路上你想：对和错的边界，有时候没那么清楚。',
        narrativeTags: ['showed_loyalty'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D12: 意外获得重用
  {
    id: 'd_unexpected_promotion',
    title: '关于紧急调整干部分工的通知',
    category: 'fate',
    description: '分管领导突然被调走了（有说法是"被带走了"）。他负责的一大摊子事没人管。新来的局长不认识几个人，翻了翻花名册，看到了你的名字——因为你上个月的一份报告写得不错。"就你了，先顶上。"',
    triggerCondition: { minStat: { ability: 55 }, minRankLevel: 2 },
    choices: [
      {
        id: 'd12_seize',
        text: '抓住机会，全力以赴',
        label: 'A',
        effects: {
          stats: { impression: 12, achievement: 10, health: -5 },
          hidden: { orgScore: 10, burnout: 15, mentality: 10 },
          statExplanations: {
            impression: '新领导对你的表现非常满意',
            achievement: '临危受命出了不少成绩',
            health: '高强度工作消耗巨大',
          },
        },
        consequence: '你接过了一堆烂摊子。头两个月几乎天天加班到凌晨。但慢慢地，事情理顺了，你的名字开始在更高层的会议上被提起。有时候，命运就是这么荒诞——别人的灾难，成了你的机遇。',
        narrativeTags: ['seized_opportunity', 'crisis_leader'],
      },
      {
        id: 'd12_cautious',
        text: '做好本职，不揽太多',
        label: 'B',
        effects: {
          stats: { impression: 3, political: 3 },
          hidden: { mentality: 3 },
        },
        consequence: '你完成了分内的工作，没有越界。新领导觉得你"稳重但缺乏魄力"。另一个更积极的人很快被安排补位了。',
        isEasiestChoice: true,
      },
      {
        id: 'd12_team',
        text: '组建临时团队分担工作',
        label: 'C',
        effects: {
          stats: { teamwork: 8, impression: 8, achievement: 5 },
          hidden: { network: 8 },
          addTag: '有魄力',
          statExplanations: {
            teamwork: '你展现了组织协调能力',
            impression: '领导看到了你的领导力',
            achievement: '团队协作效率很高',
          },
        },
        consequence: '你拉了三个人组成临时工作组，分工明确、运转高效。新领导在全体会上说："以后就照这个模式来。"你的名字，被记住了。',
        narrativeTags: ['team_leader', 'crisis_management'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D13: 巡视组进驻
  {
    id: 'd_audit_incoming',
    title: '关于上级巡视组进驻本单位的紧急通知',
    category: 'fate',
    description: '巡视组突然进驻，全单位进入紧张状态。领导找你私下谈了一次，让你"配合做好接待工作"——但话里有话，有些材料的口径需要"统一一下"。',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'd13_comply_partial',
        text: '照常配合，口径上打些擦边球',
        label: 'A',
        effects: {
          stats: { impression: 5, risk: 8 },
          hidden: { discipline: -8, orgScore: -5, mentality: -8 },
          statExplanations: {
            impression: '领导对你的配合很满意',
            risk: '口径问题一旦被查出后果严重',
          },
        },
        consequence: '你统一了口径。巡视组来了三天，一切按程序走，没有出问题。领导私下跟你说了声"辛苦"。但你知道，那份材料现在压在你的名字上。',
        delayedConsequence: {
          monthsLater: 14,
          effects: { stats: { risk: 10 }, hidden: { discipline: -10 } },
          description: '一年多后，巡视组的部分结论在系统内部通报中被重新提及。其中一项数据，和你当年"统一口径"的那份材料高度相关。没有人点名，但你知道那条线索指向哪里。那几天你睡得不好。',
        },
      },
      {
        id: 'd13_honest',
        text: '如实配合巡视，不修改材料',
        label: 'B',
        effects: {
          stats: { political: 8, risk: -10, impression: -8 },
          hidden: { discipline: 12, orgScore: 10, network: -10, mentality: -10 },
          addTag: '敢担当',
          statExplanations: {
            political: '巡视组对你的客观配合留下了正面印象',
            impression: '领导对你的不配合很不满',
          },
        },
        consequence: '你如实提供了材料，没有做任何修改。领导知道后，脸色很难看，说了句"你还年轻，要学会保护自己"。你不确定那句话是警告还是教训。',
        narrativeTags: ['integrity_path', 'political_risk'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { political: 10, impression: 5 }, hidden: { orgScore: 12, network: 5 } },
          description: '一年半后，那位领导被调离了。巡视组的报告里有几条直接相关的问题。后来新来的领导在找谈话对象时，有人提到了你的名字，说"这个人靠得住"。代价很大，但种下了根。',
        },
      },
      {
        id: 'd13_delay',
        text: '装作没收到领导的暗示，拖延表态',
        label: 'C',
        effects: {
          stats: { impression: -3 },
          hidden: { mentality: -5, burnout: 8 },
        },
        consequence: '你假装没听出话里的意思，说"我按程序办就好"。领导看了你一眼，没再说什么。那几天你很煎熬，不知道自己算是选了哪条路。',
        isEasiestChoice: true,
      },
      {
        id: 'd13_report_up',
        text: '通过正规渠道向更高层级反映情况',
        label: 'D',
        condition: { minStat: { political: 50 } },
        effects: {
          stats: { political: 12, risk: 15, impression: -15 },
          hidden: { discipline: 15, orgScore: 15, network: -20, mentality: -15 },
          addTag: '硬骨头',
        },
        consequence: '你递交了一份正式报告，说明了情况。这是一条没有回头路的路。领导很快知道了，你的处境急转直下——但上面对你的看法，悄悄变了。',
        narrativeTags: ['integrity_path', 'whistleblower', 'political_risk'],
        delayedConsequence: {
          monthsLater: 24,
          effects: { stats: { political: 15, impression: 10 }, hidden: { orgScore: 20, network: 5 } },
          description: '两年后，你所在单位经历了一次大范围的人事调整。你因为那次报告被某个更高层级记住了，在调整名单里，你的名字出现在了一个不寻常的位置。你为此付出的代价，有人在某个地方一直记着。',
        },
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D14: 匿名举报
  {
    id: 'd_anonymous_report',
    title: '关于收到匿名举报材料的处理通知',
    category: 'fate',
    description: '纪检部门告诉你，收到了一份针对你的匿名举报。内容是说你在某次审批中存在"利益输送"。你脑子飞速转——你确实做过那件事，但你问心无愧，程序是对的。问题是，谁举报的你？',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'd14_cooperate',
        text: '全力配合调查，等待结论',
        label: 'A',
        effects: {
          stats: { political: 5, health: -5, risk: 5 },
          hidden: { burnout: 12, discipline: 10, mentality: -12 },
          statExplanations: {
            health: '心理压力极大，作息受到严重影响',
            political: '配合调查是最正确的姿态',
          },
        },
        consequence: '你提供了所有材料和记录。调查持续了五周。那五周，你每天早上进单位都觉得所有人都在看你。最终结论：举报内容查无实据。但那五周，你不想再经历第二次。',
        roll: {
          successRate: 0.75,
          relevantStat: 'political',
          successEffects: {
            stats: { political: 10, risk: -10 },
            hidden: { discipline: -8, orgScore: 8, mentality: 10 },
          },
          failureEffects: {
            stats: { risk: 15, impression: -12 },
            hidden: { discipline: 15, mentality: -20 },
          },
          successText: '调查结论还你清白，你的档案里留了一条"配合核查、结论清白"的记录。',
          failureText: '调查虽然未定性，但"曾被举报"这个标签在圈子里流传开来。',
        },
      },
      {
        id: 'd14_investigate_source',
        text: '暗中查举报人',
        label: 'B',
        effects: {
          stats: { risk: 10 },
          hidden: { network: 5, mentality: -8 },
          addTag: '滑头',
          statExplanations: {
            risk: '查举报人可能被认定为干扰调查',
          },
        },
        consequence: '你托了几层关系，大致摸清了方向——似乎是曾经和你有过竞争的某个人。但你手里没有实证。知道又如何，不知道又如何。',
        delayedConsequence: {
          monthsLater: 10,
          effects: { stats: { risk: 8 }, hidden: { network: -5, mentality: -5 } },
          description: '十个月后，那个你认为是举报人的人在另一件事上再次出现在你的视野里。你们保持着表面上的礼貌，但彼此都知道，那份关系已经回不去了。',
        },
      },
      {
        id: 'd14_low_profile',
        text: '配合调查，同时主动降低存在感',
        label: 'C',
        effects: {
          stats: { impression: -3 },
          hidden: { burnout: 5, mentality: -5, orgScore: 3 },
        },
        consequence: '你在调查期间刻意低调，少说话，少发朋友圈，少参加非必要的活动。调查结束后，你的清白被证明了，但你也发现，消失了一段时间之后，有些位置已经有别人站进去了。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D15: 派系摊牌
  {
    id: 'd_faction_war',
    title: '关于近期人事调整传言的内部分析',
    category: 'fate',
    description: '单位两大派系的矛盾终于公开化。在一次扩大会议上，双方代表人物当众交锋，局势剑拔弩张。散会后，两边的人分别私下找到你，都说："这次，你该表态了。"',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'd15_side_a',
        text: '明确站队强势派',
        label: 'A',
        effects: {
          stats: { impression: 8, risk: 10, political: 5 },
          hidden: { faction: 20, network: 10, mentality: -5 },
          addTag: '会来事',
          statExplanations: {
            impression: '强势派对你的忠诚很满意',
            risk: '派系胜负未定，选边站有风险',
          },
        },
        consequence: '你做了选择。那一夜你想了很久——不是因为后悔，而是因为你知道，从今天起，你的路和那条线绑在一起了。',
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { political: 10, impression: 5 }, hidden: { faction: 15, network: 10 } },
          description: '一年后，你选的那一边赢了。新的格局下，你的名字出现在了一些重要的场合里。但你也注意到，另一边的人见到你时，眼神已经变了。',
        },
      },
      {
        id: 'd15_neutral',
        text: '拒绝表态，声称只认工作不认派系',
        label: 'B',
        effects: {
          stats: { risk: 5, political: -3 },
          hidden: { network: -10, mentality: 5 },
          addTag: '独行侠',
          statExplanations: {
            political: '两边都觉得你不够忠诚',
            risk: '两头不靠有时候比选边更危险',
          },
        },
        consequence: '你说了一句："我只做好本职工作。"两边的人都冷淡地点了点头，转身离开了。你知道，这个回答，两边都不满意——但你暂时不愿意做那个选择。',
        narrativeTags: ['independent_path', 'political_risk'],
        delayedConsequence: {
          monthsLater: 8,
          effects: { stats: { risk: 8 }, hidden: { network: -8, mentality: -5 } },
          description: '八个月后，两边势力重新划分完毕。你没有站队，结果是：两边都不带你。某些你本来可以参与的会议，开始少了你的名字。墙头草不好当，但最危险的可能是既不是草也不是墙的那种人。',
        },
      },
      {
        id: 'd15_mediate',
        text: '尝试做中间人，推动双方和解',
        label: 'C',
        condition: { minStat: { teamwork: 60 } },
        effects: {
          stats: { political: 10, risk: 15, teamwork: 8 },
          hidden: { network: 5, mentality: -8, orgScore: 8 },
          addTag: '有魄力',
          statExplanations: {
            political: '敢于斡旋显示出你的政治成熟度',
            risk: '两边都可能认为你在"挑事"',
          },
        },
        consequence: '你主动约了双方核心人物，说了很多话。有几句让两边都沉默了。没有立刻和解，但剑拔弩张的气氛松动了一点。你知道，从此你在这件事里是一个变量。',
        narrativeTags: ['mediator_path', 'political_skill'],
        delayedConsequence: {
          monthsLater: 15,
          effects: { stats: { political: 8, teamwork: 5 }, hidden: { orgScore: 10, network: 8 } },
          description: '一年多后，两边的关系重新趋于平稳——不完全是因为你，但你的那次介入被一些人记住了。某个时候有人当众说了句："还是得靠XX，当年那次如果不是他/她……"那句话你装作没听见，但心里明白了。',
        },
      },
      {
        id: 'd15_side_b',
        text: '站队弱势派，因为他们更有原则',
        label: 'D',
        effects: {
          stats: { risk: 15, political: -3 },
          hidden: { discipline: 10, faction: -20, mentality: -10, network: -5 },
          addTag: '刺头',
          statExplanations: {
            risk: '站弱势派在短期内非常危险',
          },
        },
        consequence: '你做了一个大多数人不会做的选择。周围的人用一种奇怪的眼神看你，有敬意，也有些不解。弱势派的那个人握着你的手，没说什么，但握得很紧。',
        narrativeTags: ['integrity_path', 'political_risk'],
        delayedConsequence: {
          monthsLater: 24,
          effects: { stats: { political: 12 }, hidden: { discipline: 15, orgScore: 12, faction: 10 } },
          description: '两年后，局势发生了逆转——弱势派的那个人在外部力量的介入下重新翻身。他第一个想到的，是当年站在他那边的人。你的名字，进入了一份新的名单。有些赌注，要等很长时间才知道赌对了。',
        },
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D16: 帮领导掩盖丑闻
  {
    id: 'd_scandal_cover',
    title: '关于某项工作需要协调处理的紧急请示',
    category: 'fate',
    description: '领导深夜打来电话，声音很低，说有件事需要你"帮个忙"——一份材料涉及他早年的一个灰色决定，现在要被翻出来审查，需要有人帮忙"处理一下存档记录"。他说，你是他最信任的人。',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'd16_refuse',
        text: '拒绝，说自己做不了这种事',
        label: 'A',
        effects: {
          stats: { political: 8, risk: -5, impression: -12 },
          hidden: { discipline: 12, network: -15, mentality: -8 },
          addTag: '有魄力',
          statExplanations: {
            impression: '领导对你的拒绝非常不满',
          },
        },
        consequence: '电话那头沉默了很久，然后说："我知道了。"从此以后，领导和你之间多了一层只有你们两个人知道的东西。你不知道他会怎么做，但你知道，你能睡着了。',
        narrativeTags: ['integrity_path', 'political_risk'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { political: 10, risk: -8 }, hidden: { discipline: 10, orgScore: 8 } },
          description: '一年后，领导被查了。调查中，你被问话。你如实回答了一切，包括那通深夜电话的内容。调查人员看了看你，说："你是对的。"那句话不长，但你等了整整一年。',
        },
      },
      {
        id: 'd16_comply',
        text: '同意了，帮他处理了那份材料',
        label: 'B',
        effects: {
          stats: { impression: 10, risk: 20 },
          hidden: { discipline: -15, mentality: -15, network: 8 },
          addTag: '关系户',
          statExplanations: {
            impression: '领导对你的绝对信任大幅提升',
            risk: '共谋的风险极高，可能随时引爆',
          },
        },
        consequence: '你做了。那份材料消失了，领导那边的危机暂时解除了。他第二天约你吃饭，说"以后有什么事找我"。你知道这是一种绑定，从这一刻起，你们的命运连在了一起。',
        narrativeTags: ['corruption_path', 'high_risk'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { risk: 25, impression: -20 }, hidden: { discipline: -20, stains: 2, mentality: -20 } },
          description: '一年半后，调查范围扩大，那份消失的材料的缺口被发现了。调查人员直接找到了你。领导已经被带走了。你在门口站了很久，不知道接下来该怎么办——你早该知道，这条路，没有全身而退的。',
        },
      },
      {
        id: 'd16_redirect',
        text: '建议他通过正规渠道主动说明',
        label: 'C',
        effects: {
          stats: { political: 5, impression: -5 },
          hidden: { discipline: 8, network: -5, mentality: -5 },
          statExplanations: {
            political: '提供了有建设性的建议，体现政治成熟',
            impression: '领导认为你不够仗义',
          },
        },
        consequence: '你说："如果真的程序上没问题，主动说明比掩盖安全得多。"领导沉默了一下，没有正面回应，挂了电话。你不知道他后来怎么处理，但你的建议，是你能给的最好的东西了。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 9,
          effects: { hidden: { mentality: 5 } },
          description: '九个月后，那件事似乎没有进一步发酵。领导对你的态度也慢慢回暖了一些——他大概明白了你那晚给的是真心话，而不是推脱。但你们之间已经有了某种裂缝，只是谁都没有提。',
        },
      },
    ],
    triggerWeight: 2,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D17: 举报还是沉默
  {
    id: 'd_whistleblower',
    title: '关于发现单位重大违规的个人决策困境',
    category: 'fate',
    description: '你在整理一批旧档案时，偶然发现了一份隐藏得很深的内部记录——证明本单位在三年前的一次重大采购中，存在明确的利益输送，涉及金额超过五百万，涉事人员包括现任一位副职领导。你盯着那份文件，手有点抖。',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'd17_report_formal',
        text: '通过正规渠道实名举报',
        label: 'A',
        effects: {
          stats: { political: 15, risk: 20, impression: -15 },
          hidden: { discipline: 20, orgScore: 15, network: -20, mentality: -15, stains: 0 },
          addTag: '刺头',
          statExplanations: {
            political: '实名举报重大违规将留下重要的政治记录',
            risk: '涉事人员可能反扑，短期内处境极危险',
          },
        },
        consequence: '你整理了材料，写了实名举报信，通过上一级纪检递交。从那天起，你就知道，这件事不会有静悄悄的结局。',
        narrativeTags: ['whistleblower', 'integrity_path', 'political_risk'],
        delayedConsequence: {
          monthsLater: 20,
          effects: { stats: { political: 20, impression: 15 }, hidden: { orgScore: 20, discipline: 15, network: 5 } },
          description: '二十个月后，案件查处完毕，涉事人员被处理。你的实名举报是关键线索之一。上级来人谈话，说了很多，其中一句是："这件事，你做得对。"那是你在这条路上走得最踏实的一天。',
        },
      },
      {
        id: 'd17_anonymous',
        text: '匿名举报，保护自己',
        label: 'B',
        effects: {
          stats: { political: 5, risk: 8 },
          hidden: { discipline: 8, orgScore: 5, mentality: -8, burnout: 5 },
          statExplanations: {
            political: '匿名举报也是正确的方向，但效力略低',
            risk: '匿名不保证完全安全',
          },
        },
        consequence: '你复印了关键材料，通过一个不追溯的渠道递了上去。之后你继续工作，表面一切如常，但每次经过那位副职的办公室，你心里都会快速跳一下。',
        delayedConsequence: {
          monthsLater: 15,
          effects: { stats: { risk: -5 }, hidden: { discipline: 5, orgScore: 5, mentality: 5 } },
          description: '一年多后，那件事被查了，涉事领导被立案。你不知道是不是因为你那次举报。但那位领导走的那天，你在走廊上看到他被人陪着出去，心里有一种说不清的感觉——不是轻松，是复杂。',
        },
      },
      {
        id: 'd17_bury',
        text: '把文件放回去，当做没看见',
        label: 'C',
        effects: {
          stats: { risk: -5 },
          hidden: { discipline: -10, mentality: -15, burnout: 8 },
          statExplanations: {
            risk: '短期内远离了风险',
          },
        },
        consequence: '你把那份材料放回了原处，关好柜子，走出档案室，去喝了杯水。但那份文件的内容，你一个字都没忘。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 8,
          effects: { hidden: { discipline: -8, mentality: -10, burnout: 5 } },
          description: '八个月后，那位副职领导在一次表彰会上被点名表扬，说他"廉洁奉公、踏实肯干"。你坐在台下，想起了那份文件。你知道自己当时做了什么选择——那个问题，会跟你很长时间。',
        },
      },
      {
        id: 'd17_consult',
        text: '先和一个信任的老同志私下商量',
        label: 'D',
        condition: { minStat: { teamwork: 50 } },
        effects: {
          stats: { political: 5, risk: 5 },
          hidden: { network: 5, mentality: -3, burnout: 5 },
        },
        consequence: '老同志沉默了很久，说了一句话："这件事，你自己得想清楚，你能承受什么。"没有帮你决定，但帮你想清楚了你在面对什么。',
        narrativeTags: ['mentor_wisdom', 'moral_dilemma'],
        delayedConsequence: {
          monthsLater: 2,
          effects: { hidden: { network: 3, mentality: 3 } },
          description: '两个月后，你做了决定——不管是举报还是沉默，那是你在想清楚之后的选择，而不是在慌乱中做的。老同志没有问你结果，只是有一次经过你工位，拍了拍你肩膀。',
        },
      },
    ],
    triggerWeight: 2,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D18: 与好友竞争同一职位
  {
    id: 'd_promotion_rival',
    title: '关于副科长岗位竞争上岗的公告',
    category: 'fate',
    description: '提拔名额只有一个。你和你最好的朋友、同事林建国同时被列为候选人。你们认识五年，喝过酒，搭过班，在最难熬的加班里互相撑过来的那种朋友。现在，你们是竞争对手。',
    choices: [
      {
        id: 'd18_compete_fair',
        text: '公平竞争，全力以赴，赢了不愧疚，输了不埋怨',
        label: 'A',
        effects: {
          stats: { ability: 5, achievement: 3 },
          hidden: { mentality: 5, network: 3 },
          addTag: '老实人',
          statExplanations: {
            ability: '认真准备竞聘材料，锻炼了综合能力',
          },
        },
        consequence: '你们私下说好了：好好比，比完还是朋友。竞聘会上，你们都拿出了真本事。无论结果怎样，你知道这是你和他最默契的一次竞争——彼此都是对方最好的对手。',
        narrativeTags: ['fair_competition', 'genuine_friendship'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { network: 8, mentality: 8 } },
          description: '六个月后，不管谁赢了那次竞聘，你们的友谊都没有散。有时候你觉得，那次竞争反而让你们更了解彼此了——因为在最想赢的时候，你们都没有做那些让自己后悔的事。',
        },
      },
      {
        id: 'd18_pull_back',
        text: '主动退出，把机会让给他',
        label: 'B',
        effects: {
          stats: { popularity: 8, impression: 3 },
          hidden: { network: 12, mentality: -5, burnout: 5 },
          addTag: '靠得住',
        },
        consequence: '你找到组织，说自己条件还不成熟，建议把机会给林建国。领导有些意外，但接受了。林建国知道后，沉默了很久，说了两个字："谢谢。"你笑着说没事，但那晚你在车里坐了很久。',
        delayedConsequence: {
          monthsLater: 12,
          effects: { hidden: { network: 15, mentality: 5 } },
          description: '一年后，林建国在另一件事上帮了你一个没有人知道的大忙，他没有提起这两件事之间的联系，你也没有说。但你们都知道。有些账，不需要当面算。',
        },
      },
      {
        id: 'd18_tactics',
        text: '利用私下了解到的对方弱点，悄悄影响评委',
        label: 'C',
        effects: {
          stats: { impression: 5, risk: 10, teamwork: -8 },
          hidden: { network: -15, mentality: -12, discipline: -5 },
          addTag: '滑头',
          statExplanations: {
            teamwork: '朋友圈里对你的信任下降',
            risk: '手段一旦被察觉，后果严重',
          },
        },
        consequence: '你赢了那个位置。但林建国知道了一些风声，从那以后，他见到你时，眼神里多了一种什么。你们没有正式决裂，但那种东西，再也回不去了。',
        narrativeTags: ['betrayal', 'friendship_cost'],
        delayedConsequence: {
          monthsLater: 15,
          effects: { hidden: { network: -10, mentality: -8 } },
          description: '一年多后，在一次关键节点上，你需要有人帮你说话。你想到了林建国，但犹豫了。最后没有开口。你知道那个人还在那里，但你已经失去了随时开口的权利。失去朋友，不是一刀，是一次次小小的消磨。',
        },
      },
      {
        id: 'd18_honest_talk',
        text: '找他坦诚聊了一次，说清楚彼此的想法',
        label: 'D',
        effects: {
          stats: { popularity: 5, teamwork: 5 },
          hidden: { network: 10, mentality: 8 },
        },
        consequence: '那次聊天持续了三个小时。你们说了很多平时不说的话，包括对未来的想法，对这份工作的感受，对彼此的看法。最后你们说：不管谁拿到，都替对方高兴。那次谈话，比那个职位更重要。',
        narrativeTags: ['honest_conversation', 'genuine_friendship'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D19: 政策被否
  {
    id: 'd_policy_u_turn',
    title: '关于某重点工作推进方案的调整说明',
    category: 'fate',
    description: '你用了四个月，牵头推进了一项改革方案，方案已经在局内通过，正在试点。突然，上面来了一道指示：叫停，方向转变。没有说明，没有解释，只有一个执行通知。之前所有的工作，归零。',
    choices: [
      {
        id: 'd19_accept',
        text: '接受现实，立刻转向执行新指令',
        label: 'A',
        effects: {
          stats: { impression: 5, political: 5 },
          hidden: { burnout: 10, mentality: -10 },
          addTag: '老黄牛',
          statExplanations: {
            impression: '执行力和服从性获得领导认可',
          },
        },
        consequence: '你开会宣布了方向调整。底下有人交头接耳，有人表情复杂，你装作没看见。会后，你一个人坐了很久——四个月，就这样。',
        isEasiestChoice: true,
      },
      {
        id: 'd19_ask_why',
        text: '通过正规渠道请示：能否了解调整原因',
        label: 'B',
        effects: {
          stats: { political: 3, impression: -3 },
          hidden: { discipline: 5, mentality: -5 },
          statExplanations: {
            impression: '有些领导认为你在质疑上级决策',
          },
        },
        consequence: '你的请示往上报了，回来一句话："政策层面的调整，下级做好执行即可。"你把那条答复看了很久，然后关上了屏幕。',
        delayedConsequence: {
          monthsLater: 10,
          effects: { hidden: { mentality: 5, discipline: 3 } },
          description: '十个月后，有人私下跟你说，那次叫停的原因涉及一次上层博弈，和你的方案本身无关。你听完，沉默了一下，说："我知道了。"那不是释然，但至少有了一个轮廓。',
        },
      },
      {
        id: 'd19_preserve',
        text: '把方案完整归档，留下历史记录',
        label: 'C',
        effects: {
          stats: { ability: 3 },
          hidden: { mentality: 3, discipline: 5 },
        },
        consequence: '你把那四个月的所有资料、调研、分析全部整理归档，写了一份详细的备忘录，标注了时间线和推进过程。领导问你为什么，你说："万一以后方向再变，有完整记录。"领导看了你一眼，没说话。',
        narrativeTags: ['institutional_memory', 'pragmatic_approach'],
        delayedConsequence: {
          monthsLater: 16,
          effects: { stats: { ability: 5, achievement: 3 }, hidden: { orgScore: 5 } },
          description: '十六个月后，新来的领导在研究某个工作思路时，你的那份归档报告被翻出来了。他说："这个人当时做了非常完整的前期工作。"那份报告，成了一个新项目的参考基础。',
        },
      },
      {
        id: 'd19_reflect',
        text: '和团队成员深谈，帮他们消化这次挫折',
        label: 'D',
        effects: {
          stats: { teamwork: 8, popularity: 5 },
          hidden: { network: 5, mentality: -3, burnout: 5 },
          addTag: '靠得住',
          statExplanations: {
            teamwork: '你的担当让团队对你的信任更深',
          },
        },
        consequence: '你没有只是宣布结果，而是单独找了几个付出最多的人谈了谈，说了你对这件事的看法，也感谢了他们。有人红了眼眶。你知道，这四个月不是白做的——至少这个团队，变得更结实了。',
        narrativeTags: ['team_leader', 'emotional_intelligence'],
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D20: 媒体曝光
  {
    id: 'd_media_exposure',
    title: '关于某媒体报道引发舆论关注的紧急处置',
    category: 'fate',
    description: '一篇关于你单位某项工作的负面报道在网上迅速发酵，评论数以万计，你们单位的名字挂上了热搜。领导找你——"你来写情况说明，你文字最好，你来对接媒体。"你突然成了风口浪尖上的人。',
    choices: [
      {
        id: 'd20_transparent',
        text: '如实说明情况，发布真实的回应声明',
        label: 'A',
        effects: {
          stats: { popularity: 10, political: 5, impression: 8 },
          hidden: { orgScore: 10, discipline: 5, burnout: 15, mentality: -5 },
          addTag: '靠得住',
          statExplanations: {
            popularity: '透明回应获得公众信任',
            },
        },
        consequence: '你写了一份措辞真实、不回避问题的说明，提出了整改措施。上面犹豫了一下，但批了。声明发出后，舆情开始降温，有评论说"这个回应有诚意"。这不是最容易的选择，但是最对的那个。',
        narrativeTags: ['crisis_management', 'integrity_path', 'public_servant'],
        delayedConsequence: {
          monthsLater: 8,
          effects: { stats: { political: 8, popularity: 5 }, hidden: { orgScore: 8, discipline: 5 } },
          description: '八个月后，那次舆情被一家媒体做了后续跟踪，评价你单位是"少数能做到公开回应并切实整改的部门"。那篇报道在系统内部传开了，领导把那篇文章转给你，说了一句："当时你做对了。"',
        },
      },
      {
        id: 'd20_deflect',
        text: '写一份模糊化问题的官方公告，先把舆情压下去',
        label: 'B',
        effects: {
          stats: { impression: 5, political: -3, risk: 10 },
          hidden: { orgScore: -5, discipline: -5, mentality: -8 },
          statExplanations: {
            impression: '完成了领导交代的任务',
            risk: '模糊回应可能引发更大质疑',
          },
        },
        consequence: '公告发出后，舆情暂时降温，但评论区还有人追问。领导说"差不多了"，你知道这不是结束，只是压了一下。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { risk: 10, popularity: -5 }, hidden: { orgScore: -8 } },
          description: '六个月后，那个问题因为另一件事再次被媒体提起，带上了你们当时那份"回避实质"的公告。这一次，外部问询来得更正式了。领导再次找你，这次的语气不一样了。',
        },
      },
      {
        id: 'd20_push_back',
        text: '向领导建议：主动约见记者，做深度说明',
        label: 'C',
        effects: {
          stats: { political: 8, risk: 5, impression: 5 },
          hidden: { orgScore: 5, discipline: 8, mentality: -8, burnout: 10 },
          statExplanations: {
            risk: '主动接触媒体有一定不确定性',
            },
        },
        consequence: '领导犹豫了，但同意了。你安排了一次面对媒体的会议，准备了很久。那次会议没有激烈对抗，但记者的每一个问题都不好回答——你全部正面回应了。之后，舆情转向了。',
        narrativeTags: ['crisis_management', 'proactive_approach'],
        delayedConsequence: {
          monthsLater: 10,
          effects: { stats: { political: 5, popularity: 8 }, hidden: { orgScore: 10 } },
          description: '十个月后，另一家媒体回访，把你单位列为"危机处置有效案例"。上级专门来调研学习经验。你在汇报时说了一句："没什么诀窍，就是真实。"',
        },
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D21: 恩师被带走
  {
    id: 'd_mentor_scandal',
    title: '关于某领导同志停职接受审查的通知',
    category: 'fate',
    description: '你进单位时最重要的引路人、帮你解决过无数难题的前辈领导，今天被纪委带走了。消息下午传开，整个走廊都静了。你想到了他帮你的那些事，也想到了——他曾给你的那些"方便"，到底有多少在灰色地带。',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'd21_stay_low',
        text: '保持低调，等待调查结果，不主动表态',
        label: 'A',
        effects: {
          stats: { risk: -5 },
          hidden: { network: -5, mentality: -10, burnout: 8 },
          addTag: '老成持重',
        },
        consequence: '你在那段时间里比平时沉默了很多。同事们有人在背后说他的事，你没有参与，也没有辩解。那种感觉，叫做无处安放。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { network: -3, mentality: -5 } },
          description: '六个月后，案子有了结论。你从头到尾没有被牵涉进去，但那段时间留下的某种阴影，让你此后对建立新的重要人际关系变得格外谨慎——你不确定这是成熟，还是受伤。',
        },
      },
      {
        id: 'd21_proactive_check',
        text: '主动向组织说明你们之间的往来情况',
        label: 'B',
        effects: {
          stats: { political: 8, risk: -10 },
          hidden: { discipline: 12, orgScore: 8, network: -5, mentality: -8 },
          addTag: '敢担当',
          statExplanations: {
            political: '主动坦白是自保和正确的双重选择',
            },
        },
        consequence: '你写了一份详细的说明，列出你们之间所有的工作往来，以及他帮过你的事。你不确定这是否保护了自己，但你知道，把该说的都说了，比等着被问更踏实。',
        narrativeTags: ['integrity_path', 'proactive_cooperation'],
        delayedConsequence: {
          monthsLater: 10,
          effects: { stats: { political: 5 }, hidden: { orgScore: 10, discipline: 8 } },
          description: '十个月后，调查结束，你完全未被牵连。有人私下说你"处置得聪明"。但你知道，你做那件事不是聪明，是因为那是唯一让你睡得着的选择。',
        },
      },
      {
        id: 'd21_visit',
        text: '去见了他的家人，表示关心',
        label: 'C',
        effects: {
          stats: { risk: 8, popularity: 3 },
          hidden: { network: 5, mentality: 5, discipline: -5 },
          statExplanations: {
            risk: '在敏感时期与涉案人员家属接触有一定风险',
            popularity: '部分同事认为你重情义',
          },
        },
        consequence: '他家里冷清得很。他妻子见到你，眼眶红了，说："他常提起你，说你是个好孩子。"你没说什么，坐了一会儿，走了。有些情分，不是因为他对不对，而是因为它真实存在过。',
        narrativeTags: ['human_loyalty', 'moral_complexity'],
      },
      {
        id: 'd21_reflect',
        text: '仔细回想他给你的帮助，思考自己是否干净',
        label: 'D',
        effects: {
          hidden: { discipline: 8, mentality: -8, burnout: 5 },
        },
        consequence: '你把他帮你的每一件事在脑子里过了一遍。大多数是正常的工作关照，但有几件，在回想起来时，有一种隐约的不安。你最终确认，你没有触过那条线——但那种不安，提醒了你：离那条线，你曾经有多近。',
        narrativeTags: ['self_reflection', 'moral_awareness'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { hidden: { discipline: 5, mentality: 3 } },
          description: '三个月后，你在某件事上遇到了一个机会，可以走捷径，也可以走正路。你想起了那次回想，选择了正路，慢了三个月，但心里干净。',
        },
      },
    ],
    triggerWeight: 2,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // D22: 暗示你做灰色操作的重大机遇
  {
    id: 'd_golden_opportunity',
    title: '关于一个不寻常的工作机遇的个人决策',
    category: 'fate',
    description: '上级领导在一次单独谈话结束时，压低声音对你说了一件事：他手里有一个重要职位的推荐权，下一轮调整会用上。他说你是他看好的人，但"这种事，要让别人知道你值得"——他停顿了一下，说了一个数字。',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'd22_refuse_clearly',
        text: '明确拒绝，假装没有听懂那个暗示',
        label: 'A',
        effects: {
          stats: { risk: -15, political: 5, impression: -10 },
          hidden: { discipline: 15, orgScore: 8, network: -10, mentality: -5 },
          addTag: '铁骨铮铮',
          statExplanations: {
            risk: '拒绝绑定，规避了重大法律风险',
            impression: '领导对你失去了兴趣',
          },
        },
        consequence: '你笑了笑，说："谢谢领导关心，我会继续努力的。"那个数字，你当作没听见。领导的表情僵了一下，然后恢复平静，说："好，那你先忙吧。"你知道这扇门，刚刚关上了。',
        narrativeTags: ['integrity_path', 'career_sacrifice'],
        delayedConsequence: {
          monthsLater: 24,
          effects: { stats: { political: 12 }, hidden: { discipline: 10, orgScore: 12 } },
          description: '两年后，那位领导被查了，"权钱交易"是其中一条罪名。你无意中得知，他同时期找过的几个人，都出现在了调查名单里。你想起了那次谈话，想起了你假装没听懂的那个停顿。你感谢了一下当时的自己。',
        },
      },
      {
        id: 'd22_consider',
        text: '没有立刻拒绝，说"让我考虑一下"',
        label: 'B',
        effects: {
          stats: { risk: 10 },
          hidden: { mentality: -10, burnout: 8 },
        },
        consequence: '你走出领导办公室，手心是汗。那句"让我考虑一下"，像一条线，把你挂在了一个你不确定是不是想进的地方。你知道这个"考虑"，每晚都会让你睡不好。',
        delayedConsequence: {
          monthsLater: 1,
          effects: { stats: { risk: 5 }, hidden: { mentality: -8, burnout: 5 } },
          description: '一个月后，你必须给出一个答案了。不管你怎么回答，那一个月的煎熬，让你第一次真实地感受到：你是一个什么样的人，不是你说了算，是你在那些时刻怎么选了算。',
        },
      },
      {
        id: 'd22_comply',
        text: '接受了那个暗示，安排了那笔钱',
        label: 'C',
        effects: {
          stats: { political: 5, risk: 30, impression: 8 },
          hidden: { discipline: -20, stains: 2, mentality: -20, orgScore: -10 },
          addTag: '滑头',
          statExplanations: {
            risk: '行贿是极高风险的违法行为',
            },
        },
        consequence: '那笔钱打出去的那一刻，你感到一种奇怪的平静——那是一种"已经走上了这条路"的平静，不是安心，是麻木。职位推荐如期兑现。你升了，但你知道，那个干净的你，消失了。',
        narrativeTags: ['corruption_path', 'point_of_no_return'],
        delayedConsequence: {
          monthsLater: 20,
          effects: { stats: { risk: 30, political: -15, impression: -20 }, hidden: { discipline: -20, stains: 3, mentality: -25 } },
          description: '二十个月后，那位领导被查。调查中，资金流向被追溯到了你名下的一个账户。那一天，纪检的人走进你办公室，关上了门。你想起了打出那笔钱时的那种平静——那是你最后一次真正的平静。',
        },
      },
      {
        id: 'd22_report',
        text: '回去后向上级纪检部门报告这次谈话',
        label: 'D',
        condition: { minStat: { political: 50 } },
        effects: {
          stats: { political: 15, risk: 10, impression: -15 },
          hidden: { discipline: 20, orgScore: 15, network: -15, mentality: -10 },
          addTag: '硬骨头',
          statExplanations: {
            political: '主动举报是极具分量的政治正确行为',
            risk: '举报前被打击报复的风险真实存在',
          },
        },
        consequence: '你写了一份详细的记录，时间、地点、原话，连那个停顿都写进去了。然后你递了上去，等待接下来发生什么。那是你做过的最难的一件事之一，因为你不知道接下来是解脱还是更大的麻烦。',
        narrativeTags: ['whistleblower', 'integrity_path', 'political_risk'],
        delayedConsequence: {
          monthsLater: 16,
          effects: { stats: { political: 20, impression: 15 }, hidden: { orgScore: 20, discipline: 15, network: 5 } },
          description: '十六个月后，案子查清了，你的举报是关键证据之一。上级来人正式谈话，说了一句："你选了一条难走的路，走对了。"有些时刻，你不是因为知道结果才选，而是因为别的路走不下去才选——最后它成了对的。',
        },
      },
    ],
    triggerWeight: 2,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
