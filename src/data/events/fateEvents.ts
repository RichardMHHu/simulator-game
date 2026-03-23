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
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },
]
