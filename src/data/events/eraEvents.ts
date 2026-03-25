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

  // E6: 开发区征地事件 (development era)
  {
    id: 'era_development_zone',
    title: '关于开发区扩区征地补偿工作的紧急部署通知',
    category: 'fate',
    description: '区里的开发区要扩建，新征三百亩地，涉及两个村、四百户村民。领导把这块硬骨头交给你——限期三个月完成搬迁，不然外资项目就流到隔壁市去了。第一次下村，村支书小声跟你说："有几户老大难，光靠政策是谈不下来的。"',
    triggerCondition: { era: 'development', minRankLevel: 1 },
    choices: [
      {
        id: 'e6_pressure',
        text: '动用关系和压力强行推进',
        label: 'A',
        effects: {
          stats: { achievement: 10, impression: 8, popularity: -15, risk: 12 },
          hidden: { discipline: 8, network: 5, mentality: -8 },
          statExplanations: {
            achievement: '征地如期完成，项目顺利落地',
            impression: '领导赞你"能打硬仗"',
            popularity: '村民怨声载道，有人上访',
            risk: '强迁留下法律和舆论隐患',
          },
        },
        consequence: '三个月后，三百亩地清了。开发区的招牌在荒地上竖起来，外资正式签约。但有两户村民住在空地边搭的棚子里，说要等说法。夜里你回家，经过那片地，月光下棚子里透出一点灯光。',
        narrativeTags: ['forced_relocation', 'development_era_cost'],
        delayedConsequence: {
          monthsLater: 8,
          effects: {
            stats: { risk: 8, popularity: -5 },
            hidden: { discipline: 5 },
          },
          description: '其中一户村民把当时的录像发到了媒体，上级纪委来函要求说明情况。你花了半个月写材料自证清白。',
        },
      },
      {
        id: 'e6_negotiate',
        text: '逐户谈判，找出每家的诉求',
        label: 'B',
        effects: {
          stats: { achievement: 5, popularity: 8, ability: 5, health: -8 },
          hidden: { network: 3, mentality: 5, orgScore: 5 },
          statExplanations: {
            achievement: '慢了半个月，但矛盾最小',
            popularity: '村民觉得你是个"好官"',
            ability: '学会了一套处理复杂群众关系的方法',
            health: '跑了两个月的村，人瘦了一圈',
          },
        },
        consequence: '你把那几户老大难一家家谈了三遍。有个老太太说，她不要钱，就要孩子的城里学位。你请了三层关系才办下来。最后只拖了半个月，一户没强迁。回城的那天，老太太塞给你一袋自家种的花生。',
        isEasiestChoice: true,
        narrativeTags: ['grassroots_negotiation', 'patient_governance'],
      },
      {
        id: 'e6_pass_up',
        text: '把难题往上推，申请延期',
        label: 'C',
        effects: {
          stats: { impression: -12, achievement: -5 },
          hidden: { mentality: -8, orgScore: -5 },
          statExplanations: {
            impression: '领导觉得你遇到困难就退缩',
            achievement: '项目延误，外资方发出警告',
          },
        },
        consequence: '"申请延期？"领导在电话里沉默了三秒，"你知道项目方昨天给我发了什么邮件吗？"最终任务转给了另一个同事，三周完成了。你在旁边看着，什么都没说。',
        narrativeTags: ['avoided_hard_task'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E7: 土地出让金分配事件 (development era)
  {
    id: 'era_land_acquisition',
    title: '关于黄金地块国有土地使用权出让工作方案的请示',
    category: 'fate',
    description: '城中心一块三十亩的黄金地块要出让，起拍价两个亿。你负责起草方案。方案里有一个关键条款——"竞买资格审查"——谁能参加竞拍，你的笔有决定权。开标前一周，你接到了三个"打招呼"的电话，一个是市里某常委秘书，一个是本区领导的亲戚，还有一个是省里过来打招呼的。',
    triggerCondition: { era: 'development' },
    choices: [
      {
        id: 'e7_open',
        text: '按规定开放资格，公开透明竞价',
        label: 'A',
        effects: {
          stats: { political: 10, risk: -5, impression: -5 },
          hidden: { discipline: -8, orgScore: 8, mentality: 8 },
          statExplanations: {
            political: '程序合规，经得起审查',
            risk: '没有把柄留下',
            impression: '有几个打了招呼的人不高兴了',
          },
        },
        consequence: '地块最终拍出了两亿八，溢价四成。市里媒体表扬这次拍卖"规范透明"。但那几个打过招呼的人，有一个之后一年都没再接过你的电话。',
        narrativeTags: ['by_the_book', 'land_auction_clean'],
      },
      {
        id: 'e7_tilt',
        text: '在资格条款上做些"技术处理"',
        label: 'B',
        effects: {
          stats: { impression: 10, achievement: 5, risk: 18 },
          hidden: { discipline: 12, network: 8, faction: 10 },
          addStain: true,
          statExplanations: {
            impression: '关系户对你大加赞赏',
            achievement: '项目快速推进，领导面子上好看',
            risk: '操控竞拍资格属于严重违规',
          },
        },
        consequence: '你把竞买资格里的"注册资本"门槛从五千万提到了一个亿，一下把市场上大半竞争者挡在了门外。地块最终被那个省里来的买家拿走了。事后他托人送来一个信封，你犹豫了三秒，收下了。那三秒，是你职业生涯里最长的三秒。',
        narrativeTags: ['gray_zone', 'land_corruption'],
        delayedConsequence: {
          monthsLater: 18,
          effects: {
            stats: { risk: 15 },
            hidden: { discipline: 15 },
          },
          description: '反腐专项审计启动，这块地的出让程序被列为重点核查对象。纪委的人打电话来，说"有些情况请你配合说明"。',
        },
      },
      {
        id: 'e7_delay',
        text: '以"方案需要完善"为由拖过去',
        label: 'C',
        effects: {
          stats: { achievement: -5 },
          hidden: { mentality: -5, faction: -5 },
          statExplanations: {
            achievement: '项目延期，市里追问',
          },
        },
        consequence: '你把方案一改再改，从资格条款到底价测算，每条都找出"需要研究"的地方。地块就这样搁了三个月。领导忍不住了，让另一个人接手。你松了口气，但你知道，下次有什么好差事，领导不会想起你。',
        isEasiestChoice: true,
        narrativeTags: ['avoided_dilemma'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E8: 竞聘上岗事件 (transition era)
  {
    id: 'era_recompete',
    title: '关于开展中层岗位竞聘上岗工作的通知',
    category: 'fate',
    description: '合并后的新单位推行竞聘上岗，副科长以上岗位全部重新竞争。你现在的岗位也在竞聘范围内。通知要求：三天后交五千字的施政方案，一周后公开演讲答辩，委员会当场打分，公示排名，末位者转岗。你翻开文件，发现报名的有十二个人，你熟悉的老同事就有三个。',
    triggerCondition: { era: 'transition', minRankLevel: 2 },
    choices: [
      {
        id: 'e8_compete',
        text: '认真准备，全力竞争',
        label: 'A',
        effects: {
          stats: { ability: 8, achievement: 5, impression: 8, health: -5, teamwork: -3 },
          hidden: { mentality: 8, orgScore: 5, burnout: 10 },
          statExplanations: {
            ability: '写方案、做演讲，综合能力大提升',
            achievement: '竞聘成功，站稳了新单位的脚跟',
            impression: '新领导看到了你的认真',
            health: '三天没怎么睡觉',
            teamwork: '竞争让部分同事有些疏远',
          },
        },
        consequence: '你熬了两个通宵写方案，又花一天对着镜子练演讲。答辩那天，你是第三个上场的，讲了二十分钟，回答了七个问题。成绩出来，你排第二。老科长走过来拍了拍你的肩膀，没说什么。',
        narrativeTags: ['competed_openly', 'survived_reform'],
      },
      {
        id: 'e8_connections',
        text: '先摸清打分委员会的构成，打好招呼',
        label: 'B',
        effects: {
          stats: { impression: 10, risk: 8 },
          hidden: { network: 10, faction: 8, discipline: 5, mentality: -5 },
          statExplanations: {
            impression: '关键评委对你印象加分',
            risk: '打招呼这件事如果传出去会很难看',
          },
        },
        consequence: '你托人查清楚委员会五个人分别是谁，挨个打了招呼。演讲那天，你发挥一般，但最终打分排名第一。老同事们私下嘀咕，你假装听不见。胜者为王，这是你说服自己的话。',
        narrativeTags: ['used_connections', 'political_maneuvering'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { teamwork: -8 },
            hidden: { mentality: -5 },
          },
          description: '有人在内部论坛发了一个匿名帖子，暗指竞聘"有水分"。虽然没指名道姓，但老同事们的眼神让你明白，他们知道是谁。',
        },
      },
      {
        id: 'e8_give_up',
        text: '顺势申请转岗，不参与竞聘',
        label: 'C',
        effects: {
          stats: { health: 5, political: -5, impression: -8 },
          hidden: { mentality: -10, orgScore: -8, burnout: -5 },
          statExplanations: {
            health: '省去了一场折腾',
            political: '组织觉得你缺乏进取心',
            impression: '新领导对你的第一印象是"躺平"',
          },
        },
        consequence: '你在报名截止前一天填了转岗申请，理由写的是"服从组织统一调配"。最终你去了档案室。新单位正式成立那天，你一个人整理了一上午的旧档案，外面隐约传来新人就职演讲的掌声。',
        isEasiestChoice: true,
        narrativeTags: ['stepped_down', 'reform_obedient'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E9: 分流安置事件 (transition era)
  {
    id: 'era_divert',
    title: '关于机构改革人员分流安置的具体实施方案',
    category: 'fate',
    description: '改革落地，科室超编，有三个人要分流到下属单位。名单里有老李——跟你共事了八年，两个孩子，一个还在读小学。他这两天没说话，中午也不去食堂了。昨晚给你发了条微信："兄弟，你在领导那边有点面子，能不能帮我说说话？"你盯着这条消息看了很久。',
    triggerCondition: { era: 'transition' },
    choices: [
      {
        id: 'e9_help',
        text: '去领导那边替老李活动一下',
        label: 'A',
        effects: {
          stats: { teamwork: 10, impression: -5, risk: 5 },
          hidden: { network: 5, faction: 5, mentality: -5 },
          statExplanations: {
            teamwork: '老李和同事们都知道你够义气',
            impression: '领导觉得你不顾大局',
            risk: '为个人说情可能被扣上"抵制改革"的帽子',
          },
        },
        consequence: '你找到领导，说了老李的情况。领导听完，把笔放下，停顿了一会儿："名单是上面定的，我也很为难。"最终老李还是走了，去了城郊的检测中心。分别那天他请你喝酒，一直说"够意思"。你没告诉他领导其实没松口，是名单里另一个人主动申请替换的。',
        narrativeTags: ['helped_colleague', 'loyalty_over_career'],
        delayedConsequence: {
          monthsLater: 3,
          effects: {
            stats: { impression: -3 },
            hidden: { faction: 3 },
          },
          description: '领导在一次私下谈话中提到："改革时期，要以大局为重。"语气平淡，但你听懂了。',
        },
      },
      {
        id: 'e9_honest',
        text: '告诉老李实情，帮他做好心理准备',
        label: 'B',
        effects: {
          stats: { teamwork: 5, political: 3 },
          hidden: { mentality: 5, orgScore: 3 },
          statExplanations: {
            teamwork: '老李感谢你的坦诚',
            political: '你没有越权干预组织决定',
          },
        },
        consequence: '你回复老李："我去探了个口风，名单应该是定的了，但下属单位条件没那么差，我帮你打听了一下……"老李那晚回了个"谢谢"，后来再没提这件事。半年后他约你喝茶，说适应了，孩子学校的事也解决了。有些事，接受了就过去了。',
        isEasiestChoice: true,
        narrativeTags: ['told_truth', 'practical_support'],
      },
      {
        id: 'e9_ignore',
        text: '不回复，装作没看见那条消息',
        label: 'C',
        effects: {
          stats: { teamwork: -12, impression: 3 },
          hidden: { mentality: -10, faction: -5 },
          statExplanations: {
            teamwork: '老李和其他同事寒了心',
            impression: '领导认为你"识大体"',
          },
        },
        consequence: '你把那条消息设为"已读"，两天没回。老李最终也没再发第二条。发名单那天，他收拾了一个纸箱，里面装着一盆多肉和两本工作手册，没和任何人道别就离开了。你们后来见过两次，都是点头寒暄。那条微信，你没删，有时候会翻出来看看。',
        narrativeTags: ['ignored_colleague', 'self_preservation'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E10: 巡视组进驻事件 (anti_corruption era)
  {
    id: 'era_inspection',
    title: '关于配合省委巡视组进驻工作的紧急通知',
    category: 'fate',
    description: '巡视组明天上午九点进驻。领导昨晚把你叫到办公室，声音压得很低："这次配合工作，你来具体负责。材料准备、陪同接待、信息对接——都归你。"他停顿了一下，"有些东西，你懂的，要处理一下。"你回到办公室，打开文件柜，开始翻三年来的往来材料。',
    triggerCondition: { era: 'anti_corruption' },
    choices: [
      {
        id: 'e10_clean',
        text: '如实准备材料，不做任何处理',
        label: 'A',
        effects: {
          stats: { political: 12, risk: -8, impression: -10 },
          hidden: { discipline: -10, orgScore: 10, mentality: 10 },
          statExplanations: {
            political: '配合巡视、实事求是，组织认可',
            risk: '没有造假，经得起查',
            impression: '领导对你处理方式极度不满',
          },
        },
        consequence: '你把三年的材料原样装订，一份没少。巡视组第一天就夸"材料准备规范"。领导当天中午叫你去，没说一句话，只是把茶杯往桌上一放，离开了。你后来才知道，巡视组从材料里发现了一个三年前的超标接待记录，领导被谈话了。',
        narrativeTags: ['cooperated_with_inspection', 'anti_corruption_era'],
        delayedConsequence: {
          monthsLater: 3,
          effects: {
            stats: { impression: -5 },
            hidden: { faction: -8 },
          },
          description: '领导被谈话后虽然没有实质处分，但此后对你明显疏远，好差事不再想着你。',
        },
      },
      {
        id: 'e10_selective',
        text: '把有问题的材料"分类整理"一下',
        label: 'B',
        effects: {
          stats: { impression: 8, risk: 18 },
          hidden: { discipline: 15, faction: 10 },
          addStain: true,
          statExplanations: {
            impression: '领导感谢你"处理得当"',
            risk: '干扰巡视是严重违纪行为',
          },
        },
        consequence: '你把那些说不清楚的接待记录拿出来，重新分类到一个不起眼的文件夹，改了标注日期。巡视组没查到那部分。领导和你喝了顿酒，话不多，但端起杯子时眼神有一点松动。你知道，你们之间多了一根绳子。',
        narrativeTags: ['helped_cover_up', 'complicit'],
        delayedConsequence: {
          monthsLater: 12,
          effects: {
            stats: { risk: 20 },
            hidden: { discipline: 20 },
          },
          description: '上级在第二轮巡视中对比了两次材料，发现日期不一致的文件，专案组开始介入调查。',
        },
      },
      {
        id: 'e10_ask',
        text: '请示纪委，说明领导的"要求"',
        label: 'C',
        effects: {
          stats: { political: 8, impression: -15, risk: -5 },
          hidden: { discipline: -15, orgScore: 15, mentality: -8 },
          statExplanations: {
            political: '检举行为组织高度认可',
            impression: '你和领导的关系彻底破裂',
            risk: '自己摘清楚了',
          },
        },
        consequence: '你给纪委委员发了一条短信，把昨晚领导说的原话附上了。对方只回了两个字："知道了。"第二天，巡视组进驻前两个小时，领导突然取消了和你的工作对接，换了另一个人。你在走廊上遇见他，他看了你一眼，没有开口。',
        narrativeTags: ['reported_superior', 'whistleblower'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E11: 领导被查事件 (anti_corruption era)
  {
    id: 'era_leader_investigated',
    title: '关于对相关同志进行组织审查的通知',
    category: 'fate',
    description: '那个带你三年的老领导，昨天下午四点被两辆车接走了，手机已关机。消息在单位炸开。你有他的私人微信，有过年拜访的照片，有一起出差的报销记录，甚至有他让你代拿的一个信封——你当时以为是普通文件，从没打开过。纪委今早电话通知：全面配合调查，近期会找你谈话。',
    triggerCondition: { era: 'anti_corruption' },
    choices: [
      {
        id: 'e11_cooperate_full',
        text: '主动联系纪委，如实说明一切',
        label: 'A',
        effects: {
          stats: { political: 10, impression: -10, risk: -10 },
          hidden: { discipline: -12, orgScore: 12, mentality: -10 },
          statExplanations: {
            political: '主动配合，组织认为你立场清晰',
            impression: '新领导班子对你的感情短期内很复杂',
            risk: '如实陈述，自己的责任最小',
          },
        },
        consequence: '你把所有记录整理好，包括那个信封——你终于打开了，里面是一份关于某项目的内部资料，你也不知道是什么意思。纪委谈话谈了三次，每次两个小时。最终结论：你属于"不知情接触"。你松了口气，但那三次谈话的问题，你记了很久。',
        narrativeTags: ['cooperated_with_investigation', 'survived_purge'],
      },
      {
        id: 'e11_lay_low',
        text: '保持沉默，等待纪委主动找你',
        label: 'B',
        effects: {
          stats: { political: -5, risk: 5 },
          hidden: { mentality: -12, faction: -5 },
          statExplanations: {
            political: '态度不积极，组织有看法',
            risk: '沉默本身会被过度解读',
          },
        },
        consequence: '你把手机静音，不发朋友圈，不和人谈论这件事。纪委在第九天找到你，第一句话是："你为什么一直没有主动联系？"你说"等组织通知"。对方记了一笔。沉默有时候不是金，是一把锁，从里面锁上，外面的人就开始猜你在藏什么。',
        isEasiestChoice: true,
        narrativeTags: ['stayed_quiet', 'passive_in_crisis'],
      },
      {
        id: 'e11_destroy',
        text: '趁消息传开前清理相关记录',
        label: 'C',
        effects: {
          stats: { risk: 25, impression: 3 },
          hidden: { discipline: 20, mentality: -15 },
          addStain: true,
          statExplanations: {
            risk: '毁灭证据是刑事行为，一旦查实后果严重',
            impression: '暂时没人知道，表面平静',
          },
        },
        consequence: '你把微信聊天记录、出差合影、那个信封全部处理掉了。删得很干净，你以为。但纪委早在三天前就已经备份了单位的公务系统记录。谈话那天，调查人员把你以为删掉的东西一张张摆在桌上。那一刻，你感到了一种彻底的、无路可退的绝望。',
        narrativeTags: ['destroyed_evidence', 'made_it_worse'],
        delayedConsequence: {
          monthsLater: 2,
          effects: {
            stats: { risk: 30 },
            hidden: { discipline: 25 },
          },
          description: '专案组以"妨碍调查"立案，你被停职配合审查。',
        },
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E12: 环保督察事件 (new_normal era)
  {
    id: 'era_environmental',
    title: '关于配合中央生态环保督察组开展现场核查的紧急通知',
    category: 'fate',
    description: '督察组突击抽查，选中了你辖区的一家化工企业。你接到电话时正在开会——这家企业是区里纳税大户，你和他们打交道三年了。电话是企业老总打来的，声音很平静："你们领导知道吗？我这边的……监测数据，有些地方可能需要核实一下。"你明白他的意思：他们上报的排放数据，有水分。',
    triggerCondition: { era: 'new_normal', minRankLevel: 2 },
    choices: [
      {
        id: 'e12_expose',
        text: '如实向督察组汇报问题企业',
        label: 'A',
        effects: {
          stats: { political: 12, achievement: -8, popularity: 8, impression: -8 },
          hidden: { discipline: -10, orgScore: 12, mentality: 8 },
          statExplanations: {
            political: '环保问题上立场正确，组织认可',
            achievement: '区里纳税大户被处罚，今年招商数据难看',
            popularity: '群众对环境问题有共鸣',
            impression: '领导为这家企业说过话，你让他很尴尬',
          },
        },
        consequence: '你把真实排放数据和监测记录如实提交给督察组。那家企业被处以三百万罚款，停产整改。区里的GDP数据当季度下滑了一个点。领导在内部会议上说"要实事求是"，目光刚好落在你身上，一秒就移开了。',
        narrativeTags: ['reported_violation', 'environmental_integrity'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { political: 5, impression: 3 },
            hidden: { orgScore: 5 },
          },
          description: '省级督察通报将你辖区列为"整改积极"典型，上级对你的印象反而有所改观。',
        },
      },
      {
        id: 'e12_delay',
        text: '拖延督察组的核查进程',
        label: 'B',
        effects: {
          stats: { impression: 5, risk: 15, achievement: 3 },
          hidden: { discipline: 12, faction: 8, mentality: -8 },
          addStain: true,
          statExplanations: {
            impression: '领导和企业老总都感谢你',
            risk: '干扰督察是严重违规',
            achievement: '企业暂时没被停产，短期数据好看',
          },
        },
        consequence: '你以"材料正在汇总"为由拖了督察组两天，企业那边抓紧修改了几条数据。最终督察组没有深查。企业老总事后请你吃了顿饭，说"以后有什么需要尽管开口"。你知道你们之间欠了一笔账，不知道什么时候要还。',
        narrativeTags: ['covered_for_enterprise', 'environmental_violation'],
      },
      {
        id: 'e12_push_up',
        text: '立刻上报领导，让领导来决定',
        label: 'C',
        effects: {
          stats: { political: 3, impression: -3 },
          hidden: { mentality: 3, orgScore: 3 },
          statExplanations: {
            political: '请示程序正确',
            impression: '领导希望你能自己处理，你的主动性让他有点失望',
          },
        },
        consequence: '你挂断企业老总的电话，立刻拨给领导。领导沉默了十秒，说："这个事你来把握，你是分管领导。"你又挂了电话，还是要自己决定。推上去的问题，最终还是推回来了。',
        isEasiestChoice: true,
        narrativeTags: ['passed_decision_up'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E13: 安全生产检查事件 (new_normal era)
  {
    id: 'era_safety_check',
    title: '关于辖区安全生产事故的紧急情况报告',
    category: 'fate',
    description: '今天凌晨三点，辖区一家建筑工地发生脚手架坍塌，三名工人受伤，一名重伤正在抢救。你是分管安全生产的副职，七点接到电话时还在睡梦里。赶到现场，工地负责人一见你就说："就是个小意外，别扩大，企业这边配合，能不能帮忙在报告上……稍微处理一下？"',
    triggerCondition: { era: 'new_normal', minRankLevel: 2 },
    choices: [
      {
        id: 'e13_truthful',
        text: '如实上报，按规程启动应急响应',
        label: 'A',
        effects: {
          stats: { political: 10, achievement: -5, impression: -5, popularity: 5 },
          hidden: { discipline: -8, orgScore: 10, mentality: 8 },
          statExplanations: {
            political: '事故处置规范，立场清晰',
            achievement: '辖区出了事故，今年安全指标难看',
            impression: '企业和领导都希望你低调处理，你没配合',
            popularity: '工人家属感谢你依规处置',
          },
        },
        consequence: '你当场启动了应急预案，同步上报市级安监部门。企业负责人脸色铁青，你没有理会。上午十点，市里督查组下来了。那名重伤工人下午脱离了危险。你在医院走廊等消息的时候，想起自己刚进体制时写过的那个誓词。',
        narrativeTags: ['followed_protocol', 'safety_integrity'],
      },
      {
        id: 'e13_minimize',
        text: '把事故等级往轻了定，压下去',
        label: 'B',
        effects: {
          stats: { impression: 8, risk: 20, achievement: 5 },
          hidden: { discipline: 15, faction: 8, mentality: -12 },
          addStain: true,
          statExplanations: {
            impression: '领导和企业都松了一口气',
            risk: '瞒报安全事故是重大违法行为',
            achievement: '今年安全指标保住了',
          },
        },
        consequence: '你把"较大事故"改成"一般事故"，联系医院那边统一了口径，报告晚了四个小时才发出去。企业老板当天晚上送来一个信封，你推开了，但那份改过的报告，你没办法推开。重伤工人后来留下了后遗症，家属一直在上访，你每次看到他们的名字，手都有些抖。',
        narrativeTags: ['falsified_accident_report', 'safety_corruption'],
        delayedConsequence: {
          monthsLater: 10,
          effects: {
            stats: { risk: 20 },
            hidden: { discipline: 18 },
          },
          description: '工人家属通过律师调到了原始记录，与你的报告对不上。媒体开始介入，上级责令重新调查。',
        },
      },
      {
        id: 'e13_document',
        text: '依规处置，同时帮企业做好善后',
        label: 'C',
        effects: {
          stats: { political: 5, achievement: 3, popularity: 8, impression: 3 },
          hidden: { orgScore: 8, mentality: 5, network: 3 },
          statExplanations: {
            political: '处置规范，也展现了协调能力',
            achievement: '妥善善后，减少了后续麻烦',
            popularity: '工人家属和企业都相对满意',
            impression: '领导觉得你处理得体',
          },
        },
        consequence: '你如实上报，同时安排企业全力做好伤者医疗保障和家属安抚。报告发出的同时，你亲自带人去了工人家里。上级督查组来了之后，看到善后工作做得扎实，在通报里写了"应对及时，处置得当"。那个工地负责人后来见到你，说"当时吓坏了，幸好有你在"。',
        isEasiestChoice: false,
        narrativeTags: ['balanced_response', 'crisis_management'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E14: 舆情危机事件 (digital era)
  {
    id: 'era_new_media',
    title: '关于网络舆情应急处置工作的紧急通知',
    category: 'fate',
    description: '昨晚一个村民在抖音发了一段视频，说你们办事处工作人员处理投诉时态度恶劣，推诿扯皮，视频配了字幕，配乐是《感觉身体被掏空》。到你早上看手机，已经有三十七万播放量，评论区一片倒，有人@了市长热线。领导打来电话，只说了一句话："四十八小时内解决，给我个说法。"',
    triggerCondition: { era: 'digital' },
    choices: [
      {
        id: 'e14_respond',
        text: '直接联系当事人，公开道歉并解决问题',
        label: 'A',
        effects: {
          stats: { political: 8, popularity: 12, achievement: 5, impression: 5 },
          hidden: { orgScore: 8, mentality: 5, burnout: 8 },
          statExplanations: {
            political: '舆情应对快速透明，上级认可',
            popularity: '群众看到了解决问题的诚意',
            achievement: '危机化解，反而变成正面案例',
            impression: '领导认为你处置得当',
          },
        },
        consequence: '你亲自找到那位村民，登门道歉，当场解决了他的问题。他第二天更新了一条视频："问题解决了，政府办事效率还是有的。"评论区风向开始转。领导拿着截图跟你说："这次处理得不错，报个总结材料上来。"你突然意识到，这场危机最后变成了政绩。',
        narrativeTags: ['proactive_response', 'new_media_literate'],
      },
      {
        id: 'e14_suppress',
        text: '联系平台要求删除视频',
        label: 'B',
        effects: {
          stats: { popularity: -15, risk: 15, impression: -3 },
          hidden: { discipline: 8, mentality: -10, orgScore: -5 },
          statExplanations: {
            popularity: '强行删帖会引发更大的反弹',
            risk: '被认定为"压制舆论"后果严重',
            impression: '领导觉得你把小事搞大了',
          },
        },
        consequence: '你联系平台，视频被下架了，但截图已经传到了微博、小红书、知乎。有人专门写了一篇"某地政府删帖"的文章，转发量超过了原视频。第二天，市纪委要求"说明情况"的函件发过来了。',
        narrativeTags: ['censored_online', 'dunning_kruger_crisis'],
        delayedConsequence: {
          monthsLater: 1,
          effects: {
            stats: { popularity: -8, risk: 10 },
            hidden: { orgScore: -8 },
          },
          description: '这次删帖事件被媒体作为"政府舆情应对反面案例"写进了一篇报道，全国转发。',
        },
      },
      {
        id: 'e14_investigate',
        text: '先内部查清楚责任，再对外发声',
        label: 'C',
        effects: {
          stats: { political: 5, popularity: 3, ability: 5 },
          hidden: { orgScore: 5, mentality: 3 },
          statExplanations: {
            political: '处置程序规范，有据可查',
            popularity: '群众看到了处置过程',
            ability: '摸索出了一套舆情应对方法',
          },
        },
        consequence: '你花了十二个小时把整个投诉受理过程查清楚，发现确实是接待窗口的同事态度有问题。你写了一份情况通报，承认不足，说明处理措施。四十六小时内发布，评论区有人说"总算说了句人话"。那个同事被批评教育，视频没有继续发酵。',
        isEasiestChoice: true,
        narrativeTags: ['investigated_first', 'methodical_response'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // E15: 数据造假事件 (digital era)
  {
    id: 'era_data_fraud',
    title: '关于配合数字化治理绩效指标核查工作的通知',
    category: 'fate',
    description: '上级要来核查数字化治理考核数据，你在整理材料时发现了问题：有三项核心指标的基础数据明显"注了水"，最离谱的一项，实际完成量不到报表数字的一半。数据是上个季度在领导授意下"优化"的，当时你没说话。现在核查组三天后到，你需要决定怎么办。',
    triggerCondition: { era: 'digital' },
    choices: [
      {
        id: 'e15_correct',
        text: '主动提出更正数据，承担后果',
        label: 'A',
        effects: {
          stats: { political: 12, achievement: -10, impression: -15 },
          hidden: { discipline: -12, orgScore: 12, mentality: 10 },
          statExplanations: {
            political: '主动纠错，政治觉悟高',
            achievement: '考核数据大幅下滑，今年排名难看',
            impression: '领导知道是你推动更正的，非常不满',
          },
        },
        consequence: '你写了一份内部备忘，附上真实数据，送到分管副职的案头。副职沉默了很久，最终批了"同意更正"。数据改正后，你们区这项考核从全市第二变成了倒数第三。领导在会上没有点你的名，但那次之后，你在科室里的位置开始微妙地改变了。',
        narrativeTags: ['corrected_data_fraud', 'integrity_at_cost'],
        delayedConsequence: {
          monthsLater: 6,
          effects: {
            stats: { political: 5 },
            hidden: { orgScore: 5 },
          },
          description: '上级的专项审计通报表扬了你们区"主动纠错、实事求是的工作作风"，你的名字出现在了通报里。',
        },
      },
      {
        id: 'e15_maintain',
        text: '维持原数据，做好应对核查的准备',
        label: 'B',
        effects: {
          stats: { achievement: 8, impression: 5, risk: 18 },
          hidden: { discipline: 15, faction: 10, mentality: -12 },
          addStain: true,
          statExplanations: {
            achievement: '考核数据依然好看，排名靠前',
            impression: '领导满意，你"顾全大局"',
            risk: '核查中一旦被发现，性质极其严重',
          },
        },
        consequence: '你和同事对了三遍口径，把几个数据的来源材料补得尽量合理。核查组来了，你全程陪同，每个问题都对答如流。核查报告出来，你们区通过了。领导拍了你的肩膀说"辛苦了"。你笑了笑，心里知道，这次赌赢了；但下次，就不知道了。',
        narrativeTags: ['maintained_false_data', 'passed_inspection_by_luck'],
        delayedConsequence: {
          monthsLater: 9,
          effects: {
            stats: { risk: 15 },
            hidden: { discipline: 12 },
          },
          description: '另一个部门的数据核查中暴露了系统性造假问题，上级决定对同批次所有区的数据进行重新审计。',
        },
      },
      {
        id: 'e15_partial',
        text: '更正一部分，把最严重的问题留着',
        label: 'C',
        effects: {
          stats: { political: 3, achievement: -3, risk: 8 },
          hidden: { discipline: 5, mentality: -5 },
          statExplanations: {
            political: '部分纠正，态度说得过去',
            achievement: '数据略有下滑，但不太难看',
            risk: '留下的那部分如果被查，更难解释',
          },
        },
        consequence: '你更正了两个问题小的指标，把那个差一半的大项留了下来，理由是"数据还在核实中"。核查组没有深追，说"后续补报"。你暂时把这件事搁下了，但那个未完成的"数据核实"，像一根刺，一直没有拔掉。',
        isEasiestChoice: true,
        narrativeTags: ['partial_correction', 'deferred_problem'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
