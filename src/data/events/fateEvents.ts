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
]
