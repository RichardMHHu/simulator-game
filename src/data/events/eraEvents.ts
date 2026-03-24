// ==========================================
// E类事件：时代专属事件（5个时代各1个核心事件）
// ==========================================

import type { GameEvent } from '../../types/events'

export const ERA_EVENTS: GameEvent[] = [
  // E1: 招商引资大会 (development era)
  {
    id: 'era_investment',
    title: '关于举办招商引资推介会的通知',
    category: 'fate',
    description: '上级要求你们区今年引进外资要翻一番。领导亲自带队去沿海招商，你被指定为随行秘书。饭局上，一个港商暗示：项目可以落你们这儿，但有些"协调费用"要提前安排。领导看了你一眼。',
    triggerCondition: { era: 'development', minRankLevel: 1 },
    choices: [
      {
        id: 'e1_facilitate',
        text: '帮领导安排"协调事宜"',
        label: 'A',
        effects: {
          stats: { achievement: 12, impression: 8, risk: 15 },
          hidden: { discipline: 10, network: 5 },
          addStain: true,
          statExplanations: {
            achievement: '大项目落地，政绩显著',
            impression: '领导觉得你能办事',
            risk: '灰色操作留下了隐患',
          },
        },
        consequence: '项目签约那天，全市表彰你们区"招商有功"。但那笔"协调费用"的收据，你知道放在哪里。在发展优先的年代，这不是第一次，也不会是最后一次。',
        narrativeTags: ['gray_zone', 'development_era_deal'],
      },
      {
        id: 'e1_by_the_book',
        text: '按规定走正式流程',
        label: 'B',
        effects: {
          stats: { achievement: -3, political: 5 },
          hidden: { discipline: -5, orgScore: 3 },
          statExplanations: {
            achievement: '港商嫌麻烦，项目搁置了',
            political: '你的原则立场被少数人看在眼里',
          },
        },
        consequence: '"小伙子太较真了。"港商客气地笑笑，再也没来电话。领导没说什么，但接下来一个月没叫你一起出差。有些机会，错过了就是错过了。',
        isEasiestChoice: true,
      },
      {
        id: 'e1_delay',
        text: '以"需要研究"为由拖延',
        label: 'C',
        effects: {
          stats: { impression: -5, ability: 3 },
          hidden: { mentality: -5 },
          statExplanations: {
            impression: '领导觉得你不够果断',
            ability: '但你学会了在夹缝中周旋',
          },
        },
        consequence: '你反复说"正在走流程""领导还在研究"。港商等不及，去了隔壁市。年底总结会上，你们区招商排名倒数第三。领导在会上被点名批评，散会后看了你一眼。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E2: 机构改革风声 (transition era)
  {
    id: 'era_restructure',
    title: '关于深化机构改革方案（征求意见稿）的通知',
    category: 'fate',
    description: '一份红头文件在内部悄悄流传：你们单位要和另外两个单位合并。科室要从12个缩减到6个。三分之一的人要分流。你所在的科室，恰好是"功能重叠"名单上的。',
    triggerCondition: { era: 'transition' },
    choices: [
      {
        id: 'e2_lobby',
        text: '积极活动，争取留在核心岗位',
        label: 'A',
        effects: {
          stats: { impression: 5, risk: 5, teamwork: -5 },
          hidden: { network: 8, faction: 10, mentality: -5 },
          statExplanations: {
            impression: '你的积极表态被新领导注意到了',
            risk: '活动太明显容易被人举报',
            teamwork: '同事觉得你只顾自己',
          },
        },
        consequence: '你托了三层关系找到新领导班子的人打听。终于得到消息：你会留下来，调到综合科。但你的三个同事，没那么幸运了。改革从来不是抽象的概念，它落在每个具体的人头上。',
        narrativeTags: ['reform_survivor', 'political_maneuvering'],
      },
      {
        id: 'e2_accept',
        text: '服从组织安排，去哪都行',
        label: 'B',
        effects: {
          stats: { political: 8, impression: 3 },
          hidden: { orgScore: 8, mentality: -8 },
          statExplanations: {
            political: '组织觉得你觉悟高',
            impression: '不争不抢反而留下了好印象',
          },
        },
        consequence: '"我听组织安排。"你在谈心谈话时只说了这一句。最终你被分到一个边缘科室。工资没变，但窗外的风景从市中心变成了城郊。人到中年，重新开始。',
        isEasiestChoice: true,
        narrativeTags: ['reform_obedient'],
      },
      {
        id: 'e2_propose',
        text: '写一份改革建议方案递上去',
        label: 'C',
        effects: {
          stats: { ability: 5, impression: 8, achievement: 5 },
          hidden: { orgScore: 5 },
          statExplanations: {
            ability: '写方案锻炼了系统思维',
            impression: '领导看到了你的全局观',
            achievement: '方案中有几条被采纳了',
          },
        },
        consequence: '你熬了三个通宵写出一份万字方案。新领导看了看，批了个"有见地"。改革后你被安排在政策研究室——不是最好的位置，但是一个能出活的位置。',
        narrativeTags: ['reform_proactive'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E3: 八项规定检查 (anti_corruption era)
  {
    id: 'era_eight_rules',
    title: '关于落实中央八项规定精神专项检查的通知',
    category: 'fate',
    description: '巡视组来了。全单位进入"战时状态"——公车封存、食堂降标、所有接待一律取消。领导要你赶紧清理过去三年的接待账本。翻到去年那次"调研接待"的账，你犹豫了——那次超标了整整一倍。',
    triggerCondition: { era: 'anti_corruption' },
    choices: [
      {
        id: 'e3_cover',
        text: '把超标部分拆分到其他科目里',
        label: 'A',
        effects: {
          stats: { impression: 5, risk: 20 },
          hidden: { discipline: 15 },
          addStain: true,
          statExplanations: {
            impression: '领导松了一口气',
            risk: '做假账被查出来是双倍惩罚',
          },
        },
        consequence: '你把一笔变成了五笔，分散在"办公用品""差旅费""培训费"里。账面上天衣无缝。但你知道，如果有人认真查，每一笔都经不起推敲。',
        narrativeTags: ['covered_up', 'financial_risk'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { risk: 10 },
            hidden: { discipline: 10 },
          },
          description: '审计抽查时，有一笔拆分的费用被标记为"存疑"。虽然没有深查，但你的名字进入了审计关注名单。',
        },
      },
      {
        id: 'e3_report',
        text: '如实上报，附说明材料',
        label: 'B',
        effects: {
          stats: { impression: -8, political: 10, risk: -5 },
          hidden: { discipline: -10, orgScore: 8 },
          statExplanations: {
            impression: '领导被通报批评了，对你很不满',
            political: '巡视组认为你实事求是',
            risk: '主动交代免于追责',
          },
        },
        consequence: '"这个小X，怎么不提前商量就交上去了？"领导在电话里骂了你十分钟。通报出来后，你们科室被点名。但巡视组的评价里也写了一句："该同志态度端正。"',
        narrativeTags: ['reported_truthfully', 'anti_corruption_era'],
      },
      {
        id: 'e3_consult',
        text: '先请示领导怎么处理',
        label: 'C',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -5, faction: 5 },
        },
        consequence: '"你怎么来问我？你自己看着办！"领导急了。你回到办公室，盯着那笔账，明白了一个道理：关键时刻，没有人会帮你做决定。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E4: 脱贫攻坚 (new_normal era)
  {
    id: 'era_poverty',
    title: '关于选派干部驻村帮扶的紧急通知',
    category: 'fate',
    description: '组织决定选派干部驻村扶贫，为期一年。科长在办公室征求意见，没人主动。沉默了五分钟后，科长看向你："小X，你年轻，去锻炼锻炼？"所有人都看着你。',
    triggerCondition: { era: 'new_normal' },
    choices: [
      {
        id: 'e4_volunteer',
        text: '主动请缨："我去！"',
        label: 'A',
        effects: {
          stats: { political: 10, achievement: 8, health: -5, impression: 5 },
          hidden: { orgScore: 12, family: -10, burnout: 10, mentality: 10 },
          addTag: '有魄力',
          statExplanations: {
            political: '主动下基层体现政治觉悟',
            achievement: '驻村经历是实实在在的政绩',
            health: '村里条件艰苦',
            impression: '领导赞赏你的态度',
          },
        },
        consequence: '村里没有暖气，手机信号时断时续，最近的超市骑摩托要半小时。第一个月你差点崩溃。但三个月后，你看着新修的路和亮起来的路灯，觉得这可能是你做过最有意义的事。',
        narrativeTags: ['village_assignment', 'grassroots_experience'],
      },
      {
        id: 'e4_negotiate',
        text: '先问清楚条件和待遇',
        label: 'B',
        effects: {
          stats: { impression: -3, political: -3 },
          hidden: { mentality: -3 },
          statExplanations: {
            impression: '科长觉得你斤斤计较',
            political: '组织觉得你觉悟不够高',
          },
        },
        consequence: '"补贴多少？能不能周末回来？孩子上学怎么办？"你问了一连串。科长的脸色越来越难看。最后你还是去了，但出发前的欢送会上，没人提"主动请缨"四个字。',
        isEasiestChoice: true,
      },
      {
        id: 'e4_refuse',
        text: '以家庭困难为由推辞',
        label: 'C',
        effects: {
          stats: { political: -8, impression: -10 },
          hidden: { family: 5, orgScore: -10, mentality: -5 },
          statExplanations: {
            political: '组织对你的评价大幅下降',
            impression: '领导直接把你拉进了"不靠谱"名单',
          },
        },
        consequence: '"我妈身体不好，孩子还小……"你说的都是实情。但组织不看实情，只看态度。另一个同事去了，一年后回来直接提了副科。你在原地看着，百感交集。',
        narrativeTags: ['refused_assignment'],
        delayedConsequence: {
          monthsLater: 12,
          effects: {
            stats: { political: -3, impression: -3 },
          },
          description: '去驻村的同事回来后被提拔了。每次开会你都能感觉到领导看你的眼神——"当初给你机会你不要"。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E5: 数字化考核 (digital era)
  {
    id: 'era_digital_archive',
    title: '关于全面推行数字化政务考核的通知',
    category: 'fate',
    description: '新系统上线了——所有工作必须在平台上"留痕"。写了多少材料、开了几次会、下了几次基层，全部量化打分。排名实时更新，全单位可见。你发现自己上个月排名倒数第五——不是因为没干活，而是忘了在系统里"打卡"。',
    triggerCondition: { era: 'digital' },
    choices: [
      {
        id: 'e5_adapt',
        text: '研究系统规则，优化打卡策略',
        label: 'A',
        effects: {
          stats: { ability: 5, achievement: 5, impression: 3 },
          hidden: { burnout: 8, mentality: -5 },
          statExplanations: {
            ability: '你很快掌握了系统逻辑',
            achievement: '排名蹭蹭往上涨',
            impression: '领导看排名表说"不错嘛"',
          },
        },
        consequence: '你发现：拍照上传>实际做事，写简报>解决问题，频繁打卡>深度工作。两周后你排名升到第三。同事问你秘诀，你苦笑："把干活的时间用来证明自己在干活。"',
        narrativeTags: ['digital_gaming', 'system_adaptation'],
      },
      {
        id: 'e5_genuine',
        text: '继续干实事，顺便补上记录',
        label: 'B',
        effects: {
          stats: { ability: 3, achievement: -3 },
          hidden: { mentality: 3 },
          statExplanations: {
            ability: '实际能力在提升',
            achievement: '排名没什么起色',
          },
        },
        consequence: '你每天多花一个小时补系统记录。排名从倒数第五升到中游。但你发现真正在一线解决问题的人，排名都不高。系统衡量的从来不是工作本身。',
        isEasiestChoice: true,
      },
      {
        id: 'e5_feedback',
        text: '向领导反映系统考核问题',
        label: 'C',
        effects: {
          stats: { political: 5, impression: -5 },
          hidden: { orgScore: 3, mentality: 5 },
          statExplanations: {
            political: '你的意见确实有道理',
            impression: '领导觉得你在找借口',
          },
        },
        consequence: '"你说的对，但这是上面统一要求的。"领导听完你的意见，表示理解但无法改变。你的排名问题还是得自己解决。三个月后这套系统被修改了——但没人提起是你的建议。',
        narrativeTags: ['spoke_up', 'digital_era_critic'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
