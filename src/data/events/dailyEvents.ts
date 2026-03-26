// ==========================================
// A类事件：日常困境（12个）
// ==========================================

import type { GameEvent } from '../../types/events'
import { MEETING_BINGO_PHRASES } from '../miniGameData'

export const DAILY_EVENTS: GameEvent[] = [
  // A1: 加班写材料
  {
    id: 'a_overtime_writing',
    title: '关于紧急材料报送的通知',
    category: 'daily',
    description: '今晚孩子幼儿园有汇报演出，你答应了一定去。下午五点，领导突然发来消息：省厅明早要一份调研报告，"今晚务必交稿"。你看了看桌上的演出门票。',
    speaker: '科长',
    speakerTitle: '直属领导',
    choices: [
      {
        id: 'a1_stay',
        text: '留下加班写材料',
        label: 'A',
        effects: {
          stats: { impression: 8, ability: 3, achievement: 5, teamwork: -2 },
          hidden: { burnout: 15, family: -10, mentality: -5 },
          statExplanations: { impression: '领导看到你主动留下加班', teamwork: '独自加班疏远了同事', achievement: '高质量报告为部门增色' },
        },
        consequence: '你熬夜完成了报告，领导很满意。但孩子在演出结束后一直等你，最后是妈妈接走的。',
        narrativeTags: ['overtime_accepted', 'family_sacrificed'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { family: -5 } },
          description: '孩子提起那次演出时说："爸爸/妈妈从来不来看我。"',
        },
      },
      {
        id: 'a1_rush',
        text: '先去看演出，回来赶稿',
        label: 'B',
        effects: {
          stats: { impression: -3, ability: 2 },
          hidden: { burnout: 20, family: 8 },
        },
        consequence: '看完演出赶回办公室，凌晨三点勉强交了稿。质量一般，领导没说什么但脸色不好看。',
      },
      {
        id: 'a1_delegate',
        text: '找同事帮忙分担',
        label: 'C',
        effects: {
          stats: { impression: -2, popularity: -3, teamwork: -4 },
          hidden: { family: 5 },
          statExplanations: { teamwork: '把活推给同事让人反感', popularity: '同事背后有怨言' },
        },
        consequence: '同事勉强答应了，但事后在办公室里嘟囔"凭什么帮你干活"。',
        isEasiestChoice: true,
      },
      {
        id: 'a1_refuse',
        text: '直接跟领导说去不了',
        label: 'D',
        effects: {
          stats: { impression: -10 },
          hidden: { family: 10, mentality: 5 },
        },
        consequence: '领导沉默了两秒，说"行，我自己写。"之后一周没给你安排任何工作。',
        condition: { minStat: { impression: 50 } },
      },
      {
        id: 'a_overtime_writing_expert',
        text: '驾轻就熟，快速完成',
        label: 'E',
        effects: {
          stats: { achievement: 5, ability: 3, impression: 3 },
          hidden: { burnout: 3 },
        },
        consequence: '凭借深厚的文字功底，你很快就完成了材料，同事们投来佩服的目光。',
        condition: { specialty: 'writing' },
      },
    ],
    triggerWeight: 8,
    maxTriggerCount: 3,
  },

  // A2: 标点符号之战（新人专属：刚入职不懂「服从即美德」）
  {
    id: 'a_punctuation_war',
    title: '关于文件校对意见的批复',
    category: 'daily',
    description: '你花了三天写的汇报材料，领导看了八遍，每次都改几个字。第八次，领导把文件扔回来："第三段第二行，这个逗号应该是顿号。改了重新印。"你深吸一口气。',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      {
        id: 'a2_obey',
        text: '照改不误，重新打印',
        label: 'A',
        effects: {
          stats: { impression: 3, teamwork: 2 },
          hidden: { burnout: 5, mentality: -3 },
          statExplanations: { impression: '服从指示领导很满意', teamwork: '配合度高同事觉得好相处' },
        },
        consequence: '你默默改了。但心里知道，这个逗号本来就是对的——按照《标点符号用法》。',
        delayedConsequence: {
          monthsLater: 4,
          effects: { hidden: { mentality: -5 } },
          description: '你发现自己已经习惯了不去查国标，每次改稿不再抬头，只等领导点头。那个曾经较真的自己，不知道哪天开始消失了。',
        },
      },
      {
        id: 'a2_explain',
        text: '委婉地解释国标规范',
        label: 'B',
        effects: {
          stats: { impression: -5, ability: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '领导皱了皱眉："我干了二十年公文，你教我？改。"',
        roll: {
          successRate: 0.3,
          relevantStat: 'political',
          successEffects: { stats: { impression: 5, ability: 3, teamwork: -1 }, addTag: '学习型干部', statExplanations: { impression: '领导认可你的专业素养', teamwork: '纠正领导让同事有些紧张' } },
          failureEffects: { stats: { impression: -8, teamwork: -3 }, addTag: '刺头', statExplanations: { impression: '顶撞领导让气氛很尴尬', teamwork: '同事觉得你太冲了' } },
          successText: '领导犹豫了一下，翻开国标，沉默片刻："行，就按你说的。"',
          failureText: '领导拍桌："跟我掰扯这个？改！"',
        },
      },
      {
        id: 'a2_both',
        text: '打印两版让领导选',
        label: 'C',
        effects: {
          stats: { impression: 5, teamwork: 1 },
          hidden: { burnout: 3 },
          statExplanations: { impression: '圆滑处理让领导舒心', teamwork: '同事觉得你会来事' },
        },
        consequence: '领导看了两版，选了他要的那个。你聪明地避开了正面冲突。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 2,
  },

  // A3: 两小时会议
  {
    id: 'a_long_meeting',
    title: '关于召开专题工作会议的通知',
    category: 'daily',
    description: '局务会已经开了两个小时，领导正在做重要部署。你的手机突然震了——是合作项目方的紧急电话。项目下周验收，这个电话可能关系到一笔大项目。但会议室里，所有人都看着领导。',
    choices: [
      {
        id: 'a3_ignore',
        text: '无视电话，继续开会',
        label: 'A',
        effects: {
          stats: { impression: 3, achievement: -5 },
          hidden: { mentality: -3 },
        },
        consequence: '会议结束后你回拨电话，对方冷冷地说已经找了别的部门对接。',
        delayedConsequence: {
          monthsLater: 5,
          effects: { stats: { achievement: -5, teamwork: -3 } },
          description: '那个合作项目最终由另一个科室接手，年终绩效评分他们科排名一跃而上。同事说起这件事时，你只能笑笑。',
        },
      },
      {
        id: 'a3_sneak',
        text: '假装去洗手间，偷偷接电话',
        label: 'B',
        effects: {
          stats: { achievement: 5, risk: 3 },
        },
        consequence: '你在走廊快速交代了项目情况。回到会议室时，领导扫了你一眼但没说什么。',
        roll: {
          successRate: 0.7,
          relevantStat: 'ability',
          successEffects: { stats: { achievement: 8, impression: -1 } },
          failureEffects: { stats: { impression: -8, risk: 3 } },
          successText: '项目方非常满意你的高效处理，项目顺利推进。',
          failureText: '领导在会后叫住你："开会的时候接电话，你以为我没看见？"',
        },
      },
      {
        id: 'a3_note',
        text: '短信回复稍后联系',
        label: 'C',
        effects: {
          stats: { impression: 1, achievement: -2 },
        },
        consequence: '你低头快速发了条短信。项目方回复"好的"。但等会散了再打回去时，已经过了最佳沟通时间。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 3,
    triggerCondition: { maxRankLevel: 2 },
  },

  // A4: 信访办的下午
  {
    id: 'a_petition',
    title: '关于群众来访接待的情况说明',
    category: 'daily',
    description: '一位老大爷连续三周来信访办反映同一个问题——他家门口的路灯坏了三个月没人修。按规定这属于市政部门的事，但他坚持要你们解决。老大爷眼眶红了："我老伴晚上摔了一跤，就因为没有路灯。"',
    choices: [
      {
        id: 'a4_procedure',
        text: '按程序转交市政部门',
        label: 'A',
        effects: {
          stats: { political: 3, popularity: -5 },
        },
        consequence: '你认真填了转办单。老大爷走的时候回头看了你一眼，什么都没说。三周后你跟踪了一下，路灯还是没修。',
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { popularity: -5 }, hidden: { mentality: -3 } },
          description: '老大爷又来了，带来了一份联名投诉信，上面有二十几个签名。他找到你时说："我们就是想要一盏灯，你们为什么这么难？"',
        },
      },
      {
        id: 'a4_personal',
        text: '亲自打电话协调市政',
        label: 'B',
        effects: {
          stats: { popularity: 8, ability: 2, achievement: 3, teamwork: 3 },
          hidden: { burnout: 5, network: 3 },
          statExplanations: { popularity: '群众口碑传开了', teamwork: '主动协调跨部门获得同事认可', achievement: '解决实际问题是真政绩' },
        },
        consequence: '你打了七八个电话，终于找到市政的负责人。路灯一周后修好了。老大爷专门来送了面锦旗。',
        narrativeTags: ['helped_citizen', 'proactive_coordination'],
        easterEggFlag: 'helpedCitizen_lantern',
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { popularity: 5 }, hidden: { network: 5 } },
          description: '老大爷的儿子是镇上的施工队老板。他找到你："那年我爸的事，我记着呢，您这边有什么工程需要人，打个招呼。"',
        },
      },
      {
        id: 'a4_boss',
        text: '请示领导出面协调',
        label: 'C',
        effects: {
          stats: { impression: -3, popularity: 3 },
        },
        consequence: '领导皱着眉头说"这种小事也要我出面？"但还是让秘书打了个电话。路灯修好了，但领导对你的评价下降了。',
      },
      {
        id: 'a4_ignore',
        text: '耐心安抚，但不多做',
        label: 'D',
        effects: {
          stats: { popularity: -3 },
          hidden: { mentality: -2 },
        },
        consequence: '你安慰了老大爷好一会儿，递了杯水。老大爷走的时候叹气："你们就会说好话。"',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 3,
  },

  // A5: 考核材料注水
  {
    id: 'a_data_inflation',
    title: '关于年度工作数据统计的说明',
    category: 'daily',
    description: '年底了，领导叫你整理科室的年度数据。看着报表，领导意味深长地说："这个服务群众的数据……能不能好看一点？上面要看亮点，你懂的。"',
    speaker: '科长',
    speakerTitle: '直属领导',
    choices: [
      {
        id: 'a5_inflate',
        text: '适当"优化"数据',
        label: 'A',
        effects: {
          stats: { impression: 10, achievement: 8, risk: 8, teamwork: 2 },
          hidden: { discipline: 5 },
          addStain: true,
          statExplanations: { impression: '领导对"好看"的数据很满意', teamwork: '配合领导的要求同事也松了口气', risk: '造假是迟早要还的债' },
        },
        consequence: '数据漂亮了很多，领导很高兴。但你知道，这些数字里有多少水分。',
        narrativeTags: ['data_inflated', 'compromised_integrity'],
        delayedConsequence: {
          monthsLater: 24,
          effects: { stats: { risk: 10 }, hidden: { discipline: 10 } },
          description: '审计组翻旧账，当年的数据被重新核查……',
        },
      },
      {
        id: 'a5_real',
        text: '如实报告，据理力争',
        label: 'B',
        effects: {
          stats: { impression: -8, political: 3, risk: -3 },
          hidden: { mentality: 5 },
        },
        consequence: '领导不高兴了，但你心里踏实。年底数据在全局排名靠后，被点名批评。',
        narrativeTags: ['data_honest', 'stood_ground'],
      },
      {
        id: 'a5_artful',
        text: '换个统计口径，合规地好看',
        label: 'C',
        effects: {
          stats: { impression: 5, ability: 5, achievement: 5, risk: 3, teamwork: -1 },
          statExplanations: { ability: '巧妙的统计技巧展现了水平', risk: '打擦边球多少有些风险', teamwork: '独自操作没和同事商量' },
        },
        consequence: '你巧妙地调整了统计维度，在不造假的前提下让数据更漂亮。领导满意，你也安心。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 2,
    seasonalMonth: 12,
    triggerCondition: { maxStat: { impression: 60 } },
  },

  // A6: 饭局邀约
  {
    id: 'a_dinner_invite',
    title: '关于外单位交流活动的请示',
    category: 'daily',
    description: '外单位的老处长打电话请你吃饭，说是"几个朋友聚聚"。你到了才发现，饭桌上还有一位做工程的企业老板，正在跟你们单位有业务往来。',
    triggerCondition: { era: 'anti_corruption' },
    choices: [
      {
        id: 'a6_stay',
        text: '留下吃饭，正常交际',
        label: 'A',
        effects: {
          stats: { risk: 5 },
          hidden: { network: 8, discipline: 3 },
        },
        consequence: '酒过三巡，老板递来一张名片："以后有什么需要帮忙的，尽管说。"你接了。',
        narrativeTags: ['accepted_dinner', 'business_contact'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { hidden: { network: 5 } },
          description: '那位老板在你需要帮忙的时候，果然出了力。',
        },
      },
      {
        id: 'a6_leave',
        text: '找借口提前离开',
        label: 'B',
        effects: {
          stats: { risk: -2 },
          hidden: { network: -3 },
        },
        consequence: '你装作家里有事提前走了。处长有点不高兴，之后联系少了。',
        isEasiestChoice: true,
      },
      {
        id: 'a6_report',
        text: '事后向组织报告这次饭局',
        label: 'C',
        effects: {
          stats: { political: 5, risk: -5 },
          hidden: { discipline: -5, network: -5, mentality: 3 },
        },
        consequence: '你如实报告了饭局情况。领导表扬了你的政治觉悟，但那位处长从此把你列入了"不可交"名单。',
        narrativeTags: ['reported_dinner', 'high_integrity'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 2,
  },

  // A7: 借调风波
  {
    id: 'a_secondment',
    title: '关于借调工作人员的函',
    category: 'daily',
    description: '上级机关发来借调函，点名要你去帮忙三个月。这是个难得的露脸机会。但你的直属领导脸色很不好看——正是项目攻坚期，少一个人压力很大。',
    choices: [
      {
        id: 'a7_go',
        text: '欣然接受借调',
        label: 'A',
        effects: {
          stats: { impression: -8, ability: 5, achievement: 5, teamwork: -4 },
          hidden: { orgScore: 10, network: 8, burnout: 10 },
          statExplanations: { impression: '离开让领导觉得你不忠', teamwork: '走了之后同事要帮你分担工作', ability: '上级机关视野更开阔' },
        },
        consequence: '你去了上级机关。视野开阔了不少，也结识了一些"能量"更大的人。但原单位领导对你颇有微词。',
        delayedConsequence: {
          monthsLater: 9,
          effects: { stats: { impression: -5 }, hidden: { network: 10 } },
          description: '借调期间认识的上级机关处长，在你的职称评定上悄悄帮你说了话。但原单位的领导在年终考评上给了你一个"良好"而不是"优秀"。',
        },
      },
      {
        id: 'a7_decline',
        text: '找理由婉拒',
        label: 'B',
        effects: {
          stats: { impression: 8, teamwork: 3 },
          hidden: { orgScore: -5 },
          statExplanations: { impression: '关键时刻靠得住', teamwork: '留下来和同事并肩战斗', },
        },
        consequence: '领导很感动："关键时刻靠得住啊。"但你知道，这样的机会可能不会再有第二次了。',
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { impression: 5 }, hidden: { orgScore: -8 } },
          description: '那次被你拒绝的借调岗位，后来的人升了副处。你和领导的关系依然不错，但你心里有个念头再也压不下去了。',
        },
      },
      {
        id: 'a7_negotiate',
        text: '跟两边都商量，缩短到一个月',
        label: 'C',
        effects: {
          stats: { impression: -2, ability: 3 },
          hidden: { orgScore: 5, network: 4, burnout: 5 },
        },
        consequence: '两边各退一步。你累了点，但两边面子都保住了。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
    triggerCondition: { minRankLevel: 2 },
  },

  // A8: 同事请假你顶岗
  {
    id: 'a_cover_shift',
    title: '关于临时调整工作安排的通知',
    category: 'daily',
    description: '同事家里老人住院了，请了两周假。科长把他的工作全部压给你。连续加班十天后，你已经精疲力竭。今天是周六，你原本计划好好休息，但手机又响了……',
    choices: [
      {
        id: 'a8_accept',
        text: '继续扛着，不抱怨',
        label: 'A',
        effects: {
          stats: { impression: 5, health: -5, teamwork: 5 },
          hidden: { burnout: 20, family: -5 },
          addTag: '老黄牛',
          statExplanations: { teamwork: '帮同事扛活让大家很感激', health: '连续加班身体扛不住', impression: '领导认可你的担当' },
        },
        consequence: '你默默坚持了下来。同事回来后感激涕零，但你的身体发出了抗议。',
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { health: -3, teamwork: 3 }, hidden: { burnout: 5 } },
          description: '体检发现颈椎有问题，医生说是长期伏案所致。那位被你顶岗的同事，特意请你吃了顿饭，席间好几次说"你这个人真是太好了"，但你吃出了一种叫做"理所当然"的味道。',
        },
      },
      {
        id: 'a8_complain',
        text: '跟领导反映工作量过大',
        label: 'B',
        effects: {
          stats: { impression: -5, health: -2, teamwork: -2 },
          hidden: { burnout: 10 },
          statExplanations: { impression: '领导觉得你不够担当', teamwork: '抱怨让同事觉得你不好合作' },
        },
        consequence: '领导敷衍地说"再坚持几天"。但之后安排了其他人分担了一部分。',
      },
      {
        id: 'a8_sick',
        text: '自己也请一天病假',
        label: 'C',
        effects: {
          stats: { impression: -3, health: 3 },
          hidden: { burnout: -10, family: 5 },
        },
        consequence: '你终于休息了一天。领导没说什么，但同事们的眼神有点复杂。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 3,
    triggerCondition: { maxRankLevel: 2 },
  },

  // A9: 培训进修名额
  {
    id: 'a_training_quota',
    title: '关于选派人员参加业务培训的通知',
    category: 'daily',
    description: '省委党校有一个为期两个月的培训班名额，含金量很高——去过的人升迁明显加速。但名额只有一个，你和张明远都想去。领导让你们各写一篇申请。',
    requiresNPC: 'zhang_mingyuan',
    choices: [
      {
        id: 'a9_compete',
        text: '全力以赴写申请，公平竞争',
        label: 'A',
        effects: {
          stats: { ability: 3 },
          hidden: { burnout: 5, mentality: 5 },
        },
        consequence: '你写了一篇很好的申请。最后谁去，还要看领导的决定。',
        roll: {
          successRate: 0.5,
          relevantStat: 'ability',
          successEffects: {
            stats: { ability: 10, political: 5, teamwork: -3 },
            hidden: { orgScore: 8 },
            statExplanations: { ability: '党校培训大幅提升水平', teamwork: '竞争获胜让同事有些嫉妒' },
          },
          failureEffects: {
            stats: { ability: 2, teamwork: 2 },
            hidden: { mentality: -10 },
            statExplanations: { teamwork: '落选反而让同事对你多了些同情' },
          },
          successText: '你获得了这个名额。张明远嘴上恭喜，心里不是滋味。',
          failureText: '张明远去了。你心里有点难受，但也说不出什么。',
        },
      },
      {
        id: 'a9_yield',
        text: '主动让给张明远',
        label: 'B',
        effects: {
          stats: { popularity: 5, teamwork: 5 },
          hidden: { mentality: -5 },
          statExplanations: { popularity: '大度让人的做法赢得口碑', teamwork: '主动谦让让同事关系更好' },
        },
        consequence: '张明远很感激，领导也觉得你大度。但两个月后张明远回来，你发现差距更大了。',
        delayedConsequence: {
          monthsLater: 8,
          effects: { stats: { teamwork: 5 }, hidden: { mentality: -8, network: 5 } },
          description: '张明远从党校回来，明显更受领导器重。提干候选人讨论时，领导说"小张党校培训过，理论基础扎实"。你当时让出去的那个名额，此刻具体变成了什么形状，你终于看清楚了。',
        },
      },
      {
        id: 'a9_lobby',
        text: '私下找领导表态想去',
        label: 'C',
        effects: {
          stats: { impression: 3, risk: 2, teamwork: -4 },
          hidden: { network: 3 },
          statExplanations: { impression: '主动争取让领导记住了你', teamwork: '走后门的事传开了同事很不满', risk: '私下活动有些风险' },
        },
        consequence: '领导若有所思地点点头。最终你去了，但张明远知道后态度变了。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { teamwork: -5 }, hidden: { network: 3 } },
          description: '张明远在一次非正式聚会上，当着几个同事的面说了一句意味深长的话："有些人拿到东西，自己心里清楚是怎么拿的。"没人接话，但都低下了头。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
    triggerCondition: { minRankLevel: 3, maxRankLevel: 4 },
  },

  // A10: 公车私用的诱惑
  {
    id: 'a_car_temptation',
    title: '关于公务用车管理的补充规定',
    category: 'daily',
    description: '暴雨之夜，孩子突然发高烧，急需去医院。打车软件显示等待时间45分钟，外面瓢泼大雨。你想起单位的公车钥匙就在你手边——你是公车管理员。',
    triggerCondition: { minStat: { risk: 20 } },
    choices: [
      {
        id: 'a10_use',
        text: '开公车去医院',
        label: 'A',
        effects: {
          stats: { risk: 10 },
          hidden: { family: 10, discipline: 5 },
          addStain: true,
        },
        consequence: '孩子及时送到了医院。但你心里很清楚，这笔油费和出车记录都是问题。',
        delayedConsequence: {
          monthsLater: 8,
          effects: { stats: { risk: 8 }, hidden: { discipline: 8 } },
          description: '单位整治公车使用，翻查出车台账。车辆管理员找你谈话，说那次出车记录"没有签批手续"，要你补个说明。你写了一个"家庭紧急情况"，但那份说明被归入了你的人事档案。',
        },
      },
      {
        id: 'a10_wait',
        text: '坚持等出租车',
        label: 'B',
        effects: {
          stats: { health: -3, political: 3 },
          hidden: { family: -5 },
        },
        consequence: '等了半小时终于叫到车。到医院时孩子烧到39.5度，爱人一边哭一边埋怨你。',
      },
      {
        id: 'a10_neighbor',
        text: '请邻居帮忙开车',
        label: 'C',
        effects: {
          stats: { health: -1 },
          hidden: { family: 5, network: 2 },
        },
        consequence: '隔壁老杨二话没说就把车开出来了。事后你带了礼物去感谢。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
  },

  // A11: 述职报告的艺术
  {
    id: 'a_work_report',
    title: '关于年度述职工作的安排',
    category: 'daily',
    description: '年终述职，每人5分钟。你这一年说实话没做出什么大成绩，但也没出什么篓子。5分钟里，你怎么讲？',
    triggerCondition: { minRankLevel: 3 },
    choices: [
      {
        id: 'a11_honest',
        text: '实事求是，简短汇报',
        label: 'A',
        effects: {
          stats: { impression: -3, political: 3 },
          hidden: { mentality: 3 },
        },
        consequence: '你的汇报朴实无华，领导面无表情。同事们觉得你"太实在了"。',
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { popularity: 5 }, hidden: { mentality: 5 } },
          description: '半年后，当年那些包装漂亮的述职里说的"亮点"大多无疾而终，反倒是你列出的那项"存在不足"，被领导在一次会议上当成了改进案例。"敢于说实话的人不多了。"',
        },
      },
      {
        id: 'a11_package',
        text: '精心包装，突出亮点',
        label: 'B',
        effects: {
          stats: { impression: 8, achievement: 5, teamwork: -3 },
          statExplanations: { impression: '包装到位领导很满意', achievement: '亮点被放大了', teamwork: '同事觉得你在抢功' },
        },
        consequence: '你把日常工作讲得有声有色，PPT做得漂亮。领导频频点头，但有同事在下面撇嘴。',
        delayedConsequence: {
          monthsLater: 5,
          effects: { stats: { impression: 5, achievement: -5 }, hidden: { mentality: -5 } },
          description: '年初领导提到你述职时说的"亮点项目"，问进展如何。你说了一堆理由解释为什么没完成。领导沉默了一会儿："当时汇报得挺好的。"',
        },
      },
      {
        id: 'a11_tearful',
        text: '打感情牌，说说辛苦',
        label: 'C',
        effects: {
          stats: { popularity: 5, impression: 3, teamwork: 3, ability: -2 },
          hidden: { mentality: -3 },
          statExplanations: { teamwork: '同事们感同身受', ability: '感情牌盖过了业务实力', popularity: '真情流露赢得认可' },
        },
        consequence: '你说到加班到深夜时声音哽咽了。同事们深有共鸣，领导也有些动容。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 4,
    seasonalMonth: 12,
  },

  // A12: 节前紧急任务
  {
    id: 'a_holiday_rush',
    title: '关于节前安全检查的紧急通知',
    category: 'daily',
    description: '除夕下午三点，你已经买好了六点的火车票。突然，省厅发来紧急通知：要求各单位在24小时内提交安全隐患排查报告。领导扫了一圈办公室——只剩你和两个实习生。',
    seasonalMonth: 12,
    choices: [
      {
        id: 'a12_stay',
        text: '退掉火车票，留下完成',
        label: 'A',
        effects: {
          stats: { impression: 10, achievement: 5, health: -3 },
          hidden: { burnout: 10, family: -15, mentality: -5 },
        },
        consequence: '你在空荡荡的办公室里过了除夕。发完报告已是凌晨，窗外是零星的鞭炮声。妈妈在电话那头哭了。',
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { family: -8 } },
          description: '父亲住院，你请假赶回去。妈妈说，去年除夕你没回来，爸爸一晚上没说话。这句话之后，你和父亲的每一次见面，都会想起那个独自在办公室里的除夕夜。',
        },
      },
      {
        id: 'a12_rush_both',
        text: '在火车上用手机赶工',
        label: 'B',
        effects: {
          stats: { impression: 3, ability: 3, health: -2 },
          hidden: { burnout: 8, family: -5 },
        },
        consequence: '信号时断时续，你在摇晃的车厢里完成了一份勉强能交的报告。质量一般，但至少交了。',
        roll: {
          successRate: 0.5,
          relevantStat: 'ability',
          successEffects: { stats: { impression: 5, achievement: 3 } },
          failureEffects: { stats: { impression: -5 } },
          successText: '报告质量竟然还不错，领导很满意。',
          failureText: '报告漏洞百出，领导年后把你叫去办公室谈了话。',
        },
      },
      {
        id: 'a12_pretend',
        text: '假装没看到通知',
        label: 'C',
        effects: {
          stats: { impression: -10 },
          hidden: { family: 10 },
        },
        consequence: '你"刚好"已经离开办公室了。年后领导谈话时，你说"手机没电了"。领导信不信，你心里有数。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { impression: -5 }, hidden: { mentality: -5 } },
          description: '单位评先进时，领导说了一句"那种关键时刻掉链子的就算了"。没有点名，但科室里所有人都安静了几秒，然后若无其事地继续。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 2,
  },

  // === 链式事件：基于之前的选择触发 ===

  // 链式1: 帮助群众后的后续——群众口碑传开
  {
    id: 'chain_citizen_reputation',
    title: '关于群众好评反馈的情况说明',
    category: 'daily',
    description: '你之前帮助群众解决问题的事迹传开了。今天，一位记者联系到单位，希望采访你做一期"为民办实事"的专题报道。领导把你叫到办公室商量。',
    triggerCondition: { hasNarrativeTag: 'helped_citizen' },
    choices: [
      {
        id: 'chain1_accept',
        text: '接受采访，宣传正能量',
        label: 'A',
        effects: {
          stats: { popularity: 8, achievement: 5, impression: 5, teamwork: -2 },
          hidden: { orgScore: 5 },
          statExplanations: { popularity: '媒体报道让群众更认可你', teamwork: '出风头让个别同事不太舒服' },
        },
        consequence: '报道播出后反响很好，领导也觉得你给单位争了光。',
        narrativeTags: ['media_exposure'],
      },
      {
        id: 'chain1_decline',
        text: '婉拒采访，低调做事',
        label: 'B',
        effects: {
          stats: { popularity: 3, impression: -2, teamwork: 3 },
          hidden: { mentality: 5 },
          statExplanations: { impression: '领导觉得错过了宣传机会', teamwork: '低调做人让同事更亲近' },
        },
        consequence: '你谢绝了采访。领导有点惋惜，但同事们更敬佩你的低调。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // 链式2: 多次加班后的健康警告
  {
    id: 'chain_overtime_health',
    title: '关于职工健康体检结果的通知',
    category: 'daily',
    description: '年度体检报告出来了。因为之前频繁加班，你的身体亮了红灯——血压偏高，颈椎有问题，还有轻度脂肪肝。医生严肃地说："再不注意，可能要住院。"',
    triggerCondition: { hasRecentNarrativeTag: { tag: 'overtime_accepted', withinMonths: 12 } },
    choices: [
      {
        id: 'chain2_rest',
        text: '听医生的话，减少加班',
        label: 'A',
        effects: {
          stats: { health: 5, impression: -3 },
          hidden: { burnout: -15, family: 5 },
        },
        consequence: '你开始按时下班，注意锻炼。领导有些不满，但你的身体慢慢好转了。',
        narrativeTags: ['prioritized_health'],
      },
      {
        id: 'chain2_ignore',
        text: '吃点药继续干',
        label: 'B',
        effects: {
          stats: { health: -5, impression: 3 },
          hidden: { burnout: 10 },
        },
        consequence: '你把体检报告塞进抽屉，继续工作。但深夜头疼的时候，你会想起医生的话。',
        narrativeTags: ['ignored_health_warning'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // 链式3: 之前正直行为的回报——组织部关注
  {
    id: 'chain_integrity_reward',
    title: '关于后备干部培养计划的通知',
    category: 'daily',
    description: '组织部的人找你谈话，说你"在多次考验中表现出了较高的政治觉悟和原则性"，问你愿不愿意参加后备干部培训班。这通常是晋升的前奏。',
    triggerCondition: { hasNarrativeTag: 'high_integrity' },
    choices: [
      {
        id: 'chain3_accept',
        text: '感谢组织信任，积极参加',
        label: 'A',
        effects: {
          stats: { political: 5, ability: 5, teamwork: -2 },
          hidden: { orgScore: 10, burnout: 5 },
          statExplanations: { political: '后备干部培训提升了格局', ability: '培训拓宽了视野', teamwork: '被组织培养让同事有些嫉妒' },
        },
        consequence: '培训班上你结识了不少优秀的同龄人，视野开阔了不少。组织对你的培养意图越来越明显。',
        narrativeTags: ['org_cultivated'],
      },
      {
        id: 'chain3_humble',
        text: '表示能力不足，需要再锻炼',
        label: 'B',
        effects: {
          stats: { popularity: 3 },
          hidden: { orgScore: 3, mentality: 3 },
        },
        consequence: '组织部的人笑了笑："谦虚是好事，但别过头了。名单已经报上去了。"',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ===== v2.0: New daily events (A13-A30) =====

  // A13: 上级突击检查
  {
    id: 'a_surprise_inspection',
    title: '关于迎接上级检查的紧急通知',
    category: 'daily',
    description: '突然接到通知，上级部门明天来检查工作。领导召集所有人开紧急会："今晚必须把材料整理好，谁也不准走。"',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { era: 'anti_corruption' },
    choices: [
      { id: 'a13_allnight', text: '通宵准备材料', label: 'A', effects: { stats: { impression: 6, achievement: 4, health: -5 }, hidden: { burnout: 15 }, statExplanations: { impression: '领导看到你主动留下加班' } }, consequence: '你熬了一夜，材料准备得很充分。检查顺利通过，领导松了口气。' },
      { id: 'a13_organize', text: '组织大家分工', label: 'B', effects: { stats: { teamwork: 5, impression: 3 }, hidden: { burnout: 8 } }, consequence: '你合理分配任务，大家协作完成了准备工作。效率不错。' },
      { id: 'a13_fake', text: '找以前的材料改改', label: 'C', effects: { stats: { achievement: 2, risk: 4 }, hidden: { discipline: 3 } }, consequence: '你把旧材料翻新了一下，看起来还行。但愿检查组别看太仔细。', narrativeTags: ['cut_corners'] },
    ],
    triggerWeight: 4,
  },

  // A14: 办公室八卦
  {
    id: 'a_office_gossip',
    title: '关于办公室舆论管理的思考',
    category: 'daily',
    description: '午饭后，几个同事围在茶水间热议某位领导的私事。你刚好路过，他们冲你招手："快来听听这个！"',
    choices: [
      { id: 'a14_join', text: '凑过去听听', label: 'A', effects: { stats: { popularity: 3, political: -2 }, hidden: { network: 3 } }, consequence: '你听了一耳朵劲爆八卦，虽然有趣但总觉得不太合适。' },
      { id: 'a14_avoid', text: '找借口走开', label: 'B', effects: { stats: { political: 3, popularity: -2 } }, consequence: '你客气地推辞了。同事们有些扫兴，但你觉得少知道点比较安全。' },
      { id: 'a14_stop', text: '提醒大家注意影响', label: 'C', effects: { stats: { political: 4, popularity: -4 }, hidden: { mentality: 3 } }, consequence: '你好意提醒，但同事们白了你一眼："真扫兴。"' },
    ],
    triggerWeight: 4,
  },

  // A15: 数据注水压力
  {
    id: 'a_data_pressure',
    title: '关于季度数据报送的请示',
    category: 'daily',
    description: '科长拿着报表找你："这个数据……能不能再好看一点？上面要的指标我们差了不少。你懂的。"',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { era: 'development' },
    choices: [
      { id: 'a15_inflate', text: '按领导意思调整', label: 'A', effects: { stats: { impression: 5, risk: 8 }, hidden: { discipline: 5 } }, consequence: '你把数据"优化"了一下，科长满意地点了点头。', narrativeTags: ['data_fraud'] },
      { id: 'a15_refuse', text: '坚持如实报送', label: 'B', effects: { stats: { impression: -5, political: 5, risk: -3 } }, consequence: '科长脸色不好看："你是不是不想干了？"但你问心无愧。', narrativeTags: ['refused_fraud'] },
      { id: 'a15_middle', text: '小幅调整不出格', label: 'C', effects: { stats: { impression: 2, risk: 3 }, hidden: { discipline: 2, mentality: -3 } }, consequence: '你做了一些"技术性调整"，不算造假但也不完全真实。心里有些不踏实。' },
    ],
    triggerWeight: 3,
  },

  // A16: 新系统上线
  {
    id: 'a_new_system',
    title: '关于推行新办公系统的通知',
    category: 'daily',
    description: '单位引进了新的OA系统，所有审批流程要在网上走。年纪大的同事一脸茫然，领导让你负责培训。',
    triggerCondition: { era: 'digital' },
    choices: [
      { id: 'a16_teach', text: '耐心教大家用', label: 'A', effects: { stats: { popularity: 5, teamwork: 4, ability: 2 }, hidden: { burnout: 8 } }, consequence: '你花了一周手把手教同事，大家对你感激不尽。' },
      { id: 'a16_doc', text: '写个操作手册', label: 'B', effects: { stats: { ability: 4, achievement: 3 }, hidden: { burnout: 5 } }, consequence: '你编了一份图文并茂的手册，领导转发到了全局群里。' },
      { id: 'a16_ignore', text: '让他们自己摸索', label: 'C', effects: { stats: { popularity: -3 } }, consequence: '同事们在新系统上摸索了很久，有人私下说你不够热心。' },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
  },

  // A17: 同事请假你顶岗
  {
    id: 'a_cover_shift_extended',
    title: '关于临时调整工作安排的通知',
    category: 'daily',
    description: '同事家里老人住院了，请了两周假。科长把他的工作全部压给你。连续两周你要干两个人的活。',
    choices: [
      { id: 'a17_accept', text: '继续扛着，不抱怨', label: 'A', effects: { stats: { impression: 6, health: -5, teamwork: 6 }, hidden: { burnout: 12 }, addTag: '老黄牛', statExplanations: { impression: '领导认可你的担当', health: '连续加班身体扛不住', teamwork: '帮同事扛活让大家很感激' } }, consequence: '你默默坚持了下来。同事回来后感激涕零，但你的身体发出了抗议。' },
      { id: 'a17_complain', text: '跟领导反映工作量过大', label: 'B', effects: { stats: { impression: -3, health: 2 }, hidden: { mentality: 5 } }, consequence: '领导皱了皱眉："大家都不容易，你先顶一下。"虽然没用，但至少表达了。' },
      { id: 'a17_sickleave', text: '自己也请一天病假', label: 'C', effects: { stats: { impression: -5, health: 3, teamwork: -3 }, hidden: { burnout: -5 } }, consequence: '你请了一天假休息。回来后发现工作堆得更多了。', isEasiestChoice: true },
    ],
    triggerWeight: 4,
  },

  // A18: 材料被退回
  {
    id: 'a_report_rejected',
    title: '关于修改报送材料的通知',
    category: 'daily',
    description: '你花了三天写的报告被上级退回，批注密密麻麻。领导冷冷地说："重写，后天交。"',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      { id: 'a18_rewrite', text: '熬夜重写', label: 'A', effects: { stats: { ability: 4, impression: 3, health: -3 }, hidden: { burnout: 10 } }, consequence: '你推翻重来，质量明显提升。领导终于点了头。' },
      { id: 'a18_patch', text: '按批注修修改改', label: 'B', effects: { stats: { ability: 1, impression: -1 }, hidden: { burnout: 5 } }, consequence: '你逐条修改了批注，勉强过关。但领导觉得你缺乏主动性。' },
      { id: 'a18_help', text: '请教写作好的同事', label: 'C', effects: { stats: { ability: 3, teamwork: 3 }, hidden: { network: 3, burnout: 5 } }, consequence: '同事帮你修改了结构，质量大幅提升。你也学到了不少。' },
    ],
    triggerWeight: 4,
  },

  // A19: 群众投诉电话
  {
    id: 'a_complaint_call',
    title: '关于处理群众来电的记录',
    category: 'daily',
    description: '值班电话响了，一位大爷在电话里激动地投诉社区问题。他越说越激动，声音大得整个办公室都能听见。',
    choices: [
      { id: 'a19_patient', text: '耐心倾听，认真记录', label: 'A', effects: { stats: { popularity: 5, ability: 2 }, hidden: { burnout: 5, mentality: -3 } }, consequence: '你花了四十分钟听完，大爷最后说："小同志，就你态度最好。"' },
      { id: 'a19_transfer', text: '记下信息，转给对口部门', label: 'B', effects: { stats: { popularity: 1, ability: 1 } }, consequence: '你礼貌地记下了信息，转给了相关科室。程序正确但大爷觉得被踢皮球了。' },
      { id: 'a19_brush', text: '敷衍几句打发', label: 'C', effects: { stats: { popularity: -5, risk: 3 } }, consequence: '大爷更火了："你们就是这个态度！我要去网上曝光！"' },
    ],
    triggerWeight: 4,
  },

  // A20: 领导秘书暗示
  {
    id: 'a_secretary_hint',
    title: '关于近期工作动态的非正式沟通',
    category: 'daily',
    description: '领导的秘书在电梯里遇到你，意味深长地说："最近领导对XX方面的工作很关注，你可以留意一下。"',
    triggerCondition: { minRankLevel: 3, maxRankLevel: 4 },
    choices: [
      { id: 'a20_act', text: '立即着手准备相关工作', label: 'A', effects: { stats: { impression: 5, achievement: 3 }, hidden: { burnout: 5 } }, consequence: '你提前准备了相关材料。果然，领导第二天就问起了这个事。' },
      { id: 'a20_thank', text: '记住但不急着行动', label: 'B', effects: { stats: { political: 3 }, hidden: { network: 2 } }, consequence: '你把这个信息记在心里，打算观察一下再说。' },
      { id: 'a20_ignore', text: '没当回事', label: 'C', effects: { stats: { impression: -3 } }, consequence: '两天后领导问你进展，你一脸茫然。错过了一次表现机会。' },
    ],
    triggerWeight: 3,
  },

  // A21: 新来的实习生
  {
    id: 'a_new_intern',
    title: '关于接收实习生的工作安排',
    category: 'daily',
    description: '科室来了个大学实习生，领导安排你带。这孩子挺热情但啥也不会，问题一个接一个。',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      { id: 'a21_mentor', text: '认真带教', label: 'A', effects: { stats: { popularity: 4, teamwork: 3, ability: 1 }, hidden: { burnout: 8 } }, consequence: '你手把手教了一个月，实习生进步很大。走的时候对你千恩万谢。' },
      { id: 'a21_task', text: '给些简单任务自己琢磨', label: 'B', effects: { stats: { teamwork: 1 }, hidden: { burnout: 2 } }, consequence: '实习生磕磕绊绊地完成了一些基础工作，也算有所收获。' },
      { id: 'a21_dump', text: '把杂活都丢给他', label: 'C', effects: { stats: { teamwork: -2, popularity: -2 }, hidden: { burnout: -5 } }, consequence: '实习生成了你的跑腿工。同事们看在眼里有些不满。' },
    ],
    triggerWeight: 3,
  },

  // A22: 年底突击花钱
  {
    id: 'a_year_end_budget',
    title: '关于年度预算执行的紧急通知',
    category: 'daily',
    description: '离年底还有一个月，科室预算还剩30万没花完。不花完明年预算要被砍。领导让你想办法。',
    seasonalMonth: 11,
    triggerCondition: { minRankLevel: 3 },
    choices: [
      { id: 'a22_training', text: '组织培训学习', label: 'A', effects: { stats: { ability: 3, achievement: 2, political: 2 } }, consequence: '你组织了几场业务培训，既花了钱又有实际收获。' },
      { id: 'a22_equipment', text: '采购办公设备', label: 'B', effects: { stats: { achievement: 2, risk: 2 }, hidden: { discipline: 2 } }, consequence: '换了一批新电脑新打印机，审计时可能会被问。' },
      { id: 'a22_creative', text: '搞个创新项目充账', label: 'C', effects: { stats: { achievement: 4, risk: 5 }, hidden: { discipline: 5 } }, consequence: '项目看起来高大上，但实际产出存疑。万一被查就麻烦了。', narrativeTags: ['budget_abuse'] },
    ],
    triggerWeight: 4,
  },

  // A23: 上级来调研
  {
    id: 'a_research_visit',
    title: '关于接待上级调研的工作方案',
    category: 'daily',
    description: '省厅的调研组要来你们单位了解基层情况。领导让你全程陪同并准备汇报材料。',
    triggerCondition: { minRankLevel: 3, maxRankLevel: 4 },
    choices: [
      { id: 'a23_full', text: '精心准备，全力配合', label: 'A', effects: { stats: { impression: 5, achievement: 4, health: -3 }, hidden: { burnout: 10, orgScore: 5 } }, consequence: '调研组对你们的工作很满意，临走时特意表扬了接待工作。' },
      { id: 'a23_honest', text: '如实汇报问题', label: 'B', effects: { stats: { impression: -3, political: 5, popularity: 3 }, hidden: { orgScore: 3 } }, consequence: '领导事后有些不高兴，但调研组觉得你很务实。', narrativeTags: ['honest_report'] },
      { id: 'a23_script', text: '按照领导准备的稿子说', label: 'C', effects: { stats: { impression: 3, political: 2 } }, consequence: '中规中矩地完成了接待任务，不出彩也不出错。' },
    ],
    triggerWeight: 3,
  },

  // A24: 红头文件传阅
  {
    id: 'a_document_circulation',
    title: '关于重要文件传阅的提醒',
    category: 'daily',
    description: '一份标有"特急"的红头文件到了你手里，需要在今天内传阅给六个人签字。但有两个人出差了。',
    choices: [
      { id: 'a24_phone', text: '打电话远程确认', label: 'A', effects: { stats: { ability: 3, teamwork: 2 } }, consequence: '你电话联系了出差的同事，对方口头确认了。虽然不够规范但保证了时效。' },
      { id: 'a24_wait', text: '等他们回来再签', label: 'B', effects: { stats: { impression: -3 }, hidden: { discipline: -2 } }, consequence: '文件延误了两天，领导问起来你被批评了一顿。' },
      { id: 'a24_forge', text: '帮他们代签', label: 'C', effects: { stats: { risk: 5 }, hidden: { discipline: 5 } }, consequence: '你代签了。文件是按时送出了，但你心里总觉得不踏实。', narrativeTags: ['forged_signature'] },
    ],
    triggerWeight: 3,
  },

  // A25: 科室聚餐AA
  {
    id: 'a_team_dinner',
    title: '关于科室聚餐的非正式讨论',
    category: 'daily',
    description: '科室决定搞一次聚餐。关于谁请客的问题，大家都看着你——因为你最近刚拿了一个先进。',
    triggerCondition: { era: 'new_normal' },
    choices: [
      { id: 'a25_treat', text: '大方请客', label: 'A', effects: { stats: { popularity: 5, teamwork: 4 }, hidden: { family: -3 } }, consequence: '你请了一桌，大家吃得很高兴。月底一看银行账户，有点心疼。' },
      { id: 'a25_aa', text: '建议AA制', label: 'B', effects: { stats: { popularity: -2 }, hidden: { family: 2 } }, consequence: '有人小声嘀咕"太抠了"，但也有人觉得AA合理。' },
      { id: 'a25_skip', text: '找借口不去', label: 'C', effects: { stats: { popularity: -4, teamwork: -3 } }, consequence: '同事们聚餐的照片发到群里，你的缺席很明显。' },
    ],
    triggerWeight: 3,
  },

  // A26: 办公室空调之争
  {
    id: 'a_thermostat_war',
    title: '关于办公环境管理的非正式讨论',
    category: 'daily',
    description: '夏天办公室里因为空调温度吵了起来。怕冷的同事要26度，怕热的同事要22度。两边都看着你。',
    choices: [
      { id: 'a26_mediate', text: '提出折中方案', label: 'A', effects: { stats: { teamwork: 3, popularity: 2 } }, consequence: '你建议24度加小风扇，两边勉强接受了。和事佬不好当。' },
      { id: 'a26_ignore', text: '戴上耳机不管', label: 'B', effects: { stats: { teamwork: -2 }, hidden: { mentality: 3 } }, consequence: '你假装在工作，让他们自己吵去。清净。' },
      { id: 'a26_boss', text: '搬出节能规定说事', label: 'C', effects: { stats: { political: 2, popularity: -3 } }, consequence: '你说按规定不能低于26度。怕热的同事翻了个白眼。' },
    ],
    triggerWeight: 3,
  },

  // A27: 单位运动会
  {
    id: 'a_sports_day',
    title: '关于参加单位运动会的通知',
    category: 'daily',
    description: '单位组织运动会，科长让你代表科室参加拔河比赛和接力跑。你最近体力不太好。',
    triggerCondition: { maxStat: { health: 60 } },
    choices: [
      { id: 'a27_allout', text: '拼尽全力上场', label: 'A', effects: { stats: { popularity: 5, teamwork: 4, health: -4 }, hidden: { burnout: 5, mentality: 5 } }, consequence: '你在拔河赛中拼命拉，最后赢了。虽然累得不行但大家很开心。' },
      { id: 'a27_casual', text: '参加但随便跑跑', label: 'B', effects: { stats: { popularity: 2, teamwork: 2, health: -1 } }, consequence: '你跑了个中等成绩，不丢人但也不出彩。' },
      { id: 'a27_excuse', text: '以身体不适推辞', label: 'C', effects: { stats: { popularity: -3, teamwork: -3 }, hidden: { burnout: -5 } }, consequence: '同事们有些失望，但你确实觉得需要保存体力。' },
    ],
    triggerWeight: 3,
  },

  // A28: 加班费争议
  {
    id: 'a_overtime_dispute',
    title: '关于加班补贴发放的意见反映',
    category: 'daily',
    description: '这个月加班了八天，但加班费只算了两天。有同事提议联名向上反映，问你签不签。',
    triggerCondition: { minHidden: { burnout: 50 } },
    choices: [
      { id: 'a28_sign', text: '签名支持', label: 'A', effects: { stats: { popularity: 5, impression: -4 }, hidden: { mentality: 3 } }, consequence: '你签了名。领导知道后没说什么，但看你的眼神有些不同了。' },
      { id: 'a28_refuse', text: '不签，劝大家忍忍', label: 'B', effects: { stats: { impression: 3, popularity: -4 } }, consequence: '同事们有些失望："就知道你不敢。"但领导那边你的形象倒是更稳了。' },
      { id: 'a28_anon', text: '匿名在平台反映', label: 'C', effects: { stats: { risk: 3 }, hidden: { discipline: 2 } }, consequence: '你在内部反映平台匿名提交了。不知道会不会有人追查。' },
    ],
    triggerWeight: 3,
  },

  // A29: 食堂改革
  {
    id: 'a_canteen_reform',
    title: '关于改善职工餐厅的征求意见',
    category: 'daily',
    description: '单位征求食堂改革意见。有人建议引入外包，有人觉得自己做更卫生。领导让你牵头做个方案。',
    triggerCondition: { minRankLevel: 3, maxRankLevel: 4 },
    choices: [
      { id: 'a29_research', text: '认真调研出方案', label: 'A', effects: { stats: { ability: 3, popularity: 4, achievement: 2 }, hidden: { burnout: 5 } }, consequence: '你搞了个问卷调查出了详细方案，大家觉得很靠谱。' },
      { id: 'a29_copy', text: '参考其他单位的做法', label: 'B', effects: { stats: { ability: 1, achievement: 1 } }, consequence: '你照搬了兄弟单位的方案，省事但缺乏针对性。' },
      { id: 'a29_avoid', text: '拖着不办', label: 'C', effects: { stats: { impression: -3, popularity: -2 } }, consequence: '一个月过去了方案还没出来，领导和同事都在催。' },
    ],
    triggerWeight: 3,
  },

  // A30: 办公用品争夺
  {
    id: 'a_office_supplies',
    title: '关于办公用品采购的协调事项',
    category: 'daily',
    description: '新到了一批办公用品，其中有一把人体工学椅。三个科室都说是自己先报的名。办公室让你协调。',
    choices: [
      { id: 'a30_fair', text: '按报名先后分配', label: 'A', effects: { stats: { ability: 2, impression: 2 }, hidden: { mentality: 2 } }, consequence: '你翻出了报名记录，按时间先后排了序。虽然有人不服但无话可说。' },
      { id: 'a30_leader', text: '请领导定夺', label: 'B', effects: { stats: { impression: 1 } }, consequence: '领导随手指了个科室。其他科室有怨言但不敢说什么。' },
      { id: 'a30_draw', text: '建议抽签决定', label: 'C', effects: { stats: { popularity: 3, teamwork: 2 } }, consequence: '三个科室抽了签。虽然有点儿戏，但大家觉得公平。' },
    ],
    triggerWeight: 3,
  },

  // A31: 批阅公文日（小游戏：滑动决策）
  {
    id: 'a_paperwork_swipe',
    title: '关于集中处理积压文件的通知',
    category: 'daily',
    description: '桌上堆了一摞需要你签字的文件。每一份都需要快速判断：同意还是驳回。科长说今天下班前必须全部处理完。',
    choices: [
      { id: 'a31_play', text: '开始批阅', label: 'A', effects: { stats: { ability: 2 } }, consequence: '你拿起笔开始逐份处理。' },
      { id: 'a31_skip', text: '先处理紧急的，其余明天再说', label: 'B', effects: { stats: { impression: -2 }, hidden: { mentality: 3 } }, consequence: '你挑了几份急件处理了，其余推到了明天。科长看了你一眼没说话。', isEasiestChoice: true },
    ],
    triggerWeight: 3,
    minigame: {
      type: 'swipe',
      data: [
        { text: '同事请你帮忙写总结', leftLabel: '婉拒', rightLabel: '帮忙', leftEffects: { stats: { teamwork: -2 } }, rightEffects: { stats: { teamwork: 3, achievement: -1 }, hidden: { burnout: 5 } }, leftPreview: '同事有些失望', rightPreview: '花了一小时帮忙' },
        { text: '领导让你周末加班', leftLabel: '有事推掉', rightLabel: '没问题', leftEffects: { stats: { impression: -4 }, hidden: { family: 5 } }, rightEffects: { stats: { impression: 4, achievement: 3 }, hidden: { burnout: 10, family: -5 } }, leftPreview: '领导脸色不太好', rightPreview: '又一个没有的周末' },
        { text: '实习生问你问题', leftLabel: '让他自己查', rightLabel: '耐心指导', leftEffects: { stats: { popularity: -2 } }, rightEffects: { stats: { popularity: 3, teamwork: 2 }, hidden: { burnout: 3 } }, leftPreview: '实习生有些委屈', rightPreview: '教了半小时' },
        { text: '有人请你转发通知', leftLabel: '太忙了', rightLabel: '马上转', leftEffects: { stats: { popularity: -1 } }, rightEffects: { stats: { popularity: 1 } }, leftPreview: '举手之劳都不帮', rightPreview: '顺手的事' },
        { text: '隔壁科室借你们的会议室', leftLabel: '今天排满了', rightLabel: '下午可以', leftEffects: { stats: { teamwork: -1 } }, rightEffects: { stats: { teamwork: 2, popularity: 1 } }, leftPreview: '对方有些不高兴', rightPreview: '小忙赢个人情' },
      ],
    },
  },

  // A32: 领导约谈（小游戏：察言观色）
  {
    id: 'a_leader_face_reading',
    title: '关于近期工作情况的个别谈话通知',
    category: 'daily',
    description: '领导让秘书通知你去办公室一趟，"聊聊最近的工作"。你推开门，领导放下手中的文件，示意你坐下。你需要从他的表情判断他的真实态度。',
    choices: [
      { id: 'a32_play', text: '仔细观察领导表情', label: 'A', effects: { stats: { impression: 2 } }, consequence: '你定了定神，决定先看看领导的态度再回答。' },
      { id: 'a32_direct', text: '直接汇报工作', label: 'B', effects: { stats: { ability: 2 }, hidden: { mentality: 2 } }, consequence: '你没多想，直接把最近的工作进展说了一遍。领导听完点了点头。' },
    ],
    triggerWeight: 3,
    minigame: {
      type: 'face_reading',
      data: {
        npcName: '领导',
        scenario: '约你谈话',
        expressions: [
          { browAngle: -5, mouthCurve: 0.1, eyeDirection: 'center', attitude: 'testing' },
          { browAngle: 5, mouthCurve: -0.2, eyeDirection: 'down', attitude: 'disapprove' },
          { browAngle: 0, mouthCurve: 0.5, eyeDirection: 'center', attitude: 'approve' },
        ],
        choices: [
          { text: '认真汇报成绩', correctForAttitude: 'approve', effects: { stats: { impression: 3 } }, wrongEffects: { stats: { impression: -2 } } },
          { text: '主动承认不足', correctForAttitude: 'disapprove', effects: { stats: { impression: 3, political: 2 } }, wrongEffects: { stats: { impression: -1 } } },
          { text: '试探性询问领导意见', correctForAttitude: 'testing', effects: { stats: { impression: 2, ability: 2 } }, wrongEffects: { stats: { ability: -1 } } },
          { text: '保持沉默等领导先说', correctForAttitude: 'hesitate', effects: { stats: { political: 2 } }, wrongEffects: { stats: { impression: -2 } } },
        ],
      },
    },
  },

  // A33: 公示栏上的名单
  {
    id: 'a_notice_board',
    title: '关于公示有关事项的通知',
    category: 'daily',
    description: '公示栏上贴出了一份名单——拟推荐优秀公务员候选人。你扫了一眼，没有你的名字。但你注意到，有个平时业绩不如你的人赫然在列。',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      { id: 'a33_accept', text: '坦然接受，继续努力', label: 'A', effects: { hidden: { mentality: -5 } }, consequence: '你告诉自己"是金子总会发光"。但回到座位后，还是盯着天花板发了好一会儿呆。' },
      { id: 'a33_ask', text: '找领导了解评选标准', label: 'B', effects: { stats: { impression: -2, political: 3 } }, consequence: '"标准是综合考虑的。"领导的回答没有回答任何问题。你明白了——有些标准不在纸上。' },
      { id: 'a33_compete', text: '暗下决心，下次一定要上榜', label: 'C', effects: { stats: { achievement: 3 }, hidden: { mentality: 5 } }, consequence: '你回到座位，默默制定了一份新的工作计划。不是为了那个名单，而是为了证明给自己看。', isEasiestChoice: true },
    ],
    triggerWeight: 3,
  },

  // A34: 电梯里的尴尬
  {
    id: 'a_elevator_awkward',
    title: '关于文明乘梯的温馨提示',
    category: 'daily',
    description: '电梯里就你和局长两个人。从一楼到七楼，大概四十秒。你们面对面站着。你该说什么？什么都不说是不是显得不礼貌？但说什么呢？天气？太俗了。工作？太突然了。',
    choices: [
      { id: 'a34_greet', text: '主动打招呼问好', label: 'A', effects: { stats: { impression: 2 } }, consequence: '"局长好，最近工作辛苦了。"你笑着说。局长微笑点头。简单，但得体。有些机会就在四十秒里。' },
      { id: 'a34_silent', text: '微笑点头，安静站着', label: 'B', effects: { hidden: { mentality: 2 } }, consequence: '你礼貌地点了点头。四十秒过去了，没有一句话。出了电梯你长出一口气。', isEasiestChoice: true },
      { id: 'a34_chat', text: '找话题聊两句', label: 'C', effects: { stats: { impression: 3, political: 2 }, hidden: { network: 3 } }, consequence: '"局长，上次那个创新项目推进得不错。"你挑了一个不错的话题。局长来了兴致聊了几句。出电梯时他说"有空再聊"。这四十秒值了。' },
    ],
    triggerWeight: 4,
  },

  // A35: 工位上的花
  {
    id: 'a_desk_plant',
    title: '关于办公区域绿化美化的倡议',
    category: 'daily',
    description: '隔壁同事的桌上放了一盆多肉，然后整个科室开始了一场绿植竞赛。有人养了绿萝，有人带了仙人掌。领导看了看说："把这股劲用在工作上就好了。"',
    choices: [
      { id: 'a35_join', text: '也养一盆，入乡随俗', label: 'A', effects: { stats: { popularity: 2 }, hidden: { mentality: 3, burnout: -3 } }, consequence: '你买了一盆小绿萝放在桌角。浇水的时候你觉得，这可能是整个工作日里最放松的三十秒。' },
      { id: 'a35_skip', text: '没兴趣，工作要紧', label: 'B', effects: { stats: { achievement: 1 } }, consequence: '你埋头工作。但偶尔看一眼那些花花草草，心里也挺舒服的。', isEasiestChoice: true },
    ],
    triggerWeight: 3,
  },

  // A36: 值班那一夜
  {
    id: 'a_night_duty',
    title: '关于安排夜间值班的通知',
    category: 'daily',
    description: '轮到你值夜班了。空荡荡的办公楼里只有你一个人，荧光灯嗡嗡响。桌上放着值班记录本和一台旧电话。你不确定今晚会不会有事——大多数值班夜什么都不会发生，但万一呢？',
    triggerCondition: { minHidden: { burnout: 40 } },
    choices: [
      { id: 'a36_alert', text: '保持警醒，认真值守', label: 'A', effects: { stats: { political: 2, health: -2 }, hidden: { burnout: 5 } }, consequence: '你强撑着没睡，每小时巡视一遍。凌晨三点电话响了一次，是打错的。天亮后你像行尸走肉一样回家，但值班记录写得很完整。' },
      { id: 'a36_nap', text: '在沙发上打个盹', label: 'B', effects: { stats: { health: 1 }, hidden: { mentality: 2 } }, consequence: '你在沙发上迷迷糊糊睡了几个小时。还好什么事都没发生。第二天精神还行，但总觉得有点心虚。', isEasiestChoice: true },
      { id: 'a36_study', text: '趁机学习充电', label: 'C', effects: { stats: { ability: 3 }, hidden: { burnout: 3 } }, consequence: '你打开了一直想看但没时间看的业务资料。安静的夜晚反而效率很高。天亮的时候，你觉得这个夜班比白天上班收获更大。' },
    ],
    triggerWeight: 3,
    seasonalMonth: undefined,
  },

  // ===== 生活切片事件（S系列）—— 让玩家"会心一笑"的体制内日常 =====

  // S1: 第一次做会议记录
  {
    id: 'daily_first_meeting_notes',
    title: '关于指定会议记录人员的通知',
    category: 'daily',
    description: '领导扫视了一圈会议室，目光最终落在你身上："小X，你来记录。"你连忙点头，掏出笔记本。领导开始讲话，语速极快——每分钟大约一百五十个字，你最多能记七十个。你左手握笔，右手攥着手机准备偷录，脑子里飞速运转：这句话是重点吗？这个数字要写准确吗？那个名字怎么写？领导停下来喝了口茶，你低头看着自己的本子——全是东一句西一句的碎片，第二段起的字迹越来越潦草，最后三行已经退化成了某种失传的速记符号。',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      {
        id: 's1_struggle',
        text: '硬着头皮整理，能写多少写多少',
        label: 'A',
        effects: {
          stats: { impression: 2, ability: 3 },
          hidden: { burnout: 8, mentality: -3 },
        },
        consequence: '你花了两个小时，把碎片拼成了一份勉强能看的纪要。有几处实在记不清只好模糊处理。领导看了说"还行"，但你心里知道有三处数字是你自己估的。',
        narrativeTags: ['first_meeting_notes'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { ability: 3 }, hidden: { mentality: 5 } },
          description: '三个月后，你做会议记录已经驾轻就熟。坐在那把椅子上，你甚至有点同情今天刚被点名记录的新同事，她的眼神和你当初一模一样。',
        },
      },
      {
        id: 's1_ask_colleague',
        text: '会后悄悄问同事帮忙回忆细节',
        label: 'B',
        effects: {
          stats: { ability: 2, teamwork: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '"第三项决议是什么来着？"老李想了想，"好像是说Q3指标要上调，还是下调？算了，你写个「结合实际情况适时调整」，万能的。"你郑重地记下来。',
        isEasiestChoice: true,
      },
      {
        id: 's1_phone_record',
        text: '趁人不注意悄悄打开手机录音',
        label: 'C',
        effects: {
          stats: { ability: 4, risk: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '手机藏在笔记本下面，录了整整九十分钟。会后你用录音整理出了一份有史以来最完整的会议纪要，连领导说了句"好了我们继续"都被忠实记录。领导满意地说："以后会议记录就你来。"这不一定是好消息。',
        narrativeTags: ['clever_workaround'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 2,
  },

  // S2: 第一次出差不知道坐哪
  {
    id: 'daily_first_business_trip',
    title: '关于参加外出调研工作的通知',
    category: 'daily',
    description: '你人生中第一次跟着领导出差。到了站台，领导和副科长往前走，你跟在后面不知道该和谁并排走。上了火车，领导坐了靠窗的座位，副科长坐了对面，你扫了一眼剩下的座位——是不是应该坐走廊那个？还是坐副科长旁边？万一坐错了有什么讲究？你站在过道里僵持了大约十秒钟，车厢里的人都在看着你，你感觉比任何工作汇报都更紧张。',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      {
        id: 's2_ask',
        text: '笑着问"领导，我坐哪儿合适？"',
        label: 'A',
        effects: {
          stats: { impression: 3, ability: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '领导指了指旁边的位置，说了句"随便坐"。就这么简单——但你花了十秒才想到可以直接问这个问题。从此你明白了很多体制内的困境，其实只差一句"我可以问一下吗"。',
        narrativeTags: ['learned_directness'],
      },
      {
        id: 's2_stand',
        text: '先站着假装看风景，等人坐定再找空位',
        label: 'B',
        effects: {
          stats: { impression: -1 },
          hidden: { mentality: -2, burnout: 3 },
        },
        consequence: '你在过道里站了整整五分钟，直到副科长说"坐啊，干站着干嘛"。你连忙道谢坐下，假装刚才只是在欣赏沿途风景。',
        isEasiestChoice: true,
      },
      {
        id: 's2_observe',
        text: '观察领导的落座逻辑，下次出差一定能搞懂',
        label: 'C',
        effects: {
          stats: { political: 2, ability: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '你坐下后偷偷把座位规律记在手机备忘录里。"靠窗/领导，对面/副手，走廊/我。"你甚至给这条笔记加了置顶。下次出差，你会是全车厢最淡定的那个。',
        narrativeTags: ['systematic_observer'],
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { political: 2 }, hidden: { mentality: 5 } },
          description: '带新人出差时，你看到她站在过道里一脸茫然，笑着说："来，坐这儿。"你成了那个懂得规则、也愿意告诉别人的人。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },

  // S3: 电梯里只有你和大领导
  {
    id: 'daily_elevator_awkward',
    title: '关于加强领导干部廉洁自律的通知',
    category: 'daily',
    description: '电梯门打开的瞬间，你发现里面只有一个人——分管你们的副局长，比你高五个级别的存在。你们都没有退路，你只能走进去，电梯门缓缓关上。副局长看了你一眼，你飞速在脑子里搜索：他认识你吗？要主动打招呼吗？说什么？汇报工作？夸天气？十楼，目前在三楼，还有四十秒。',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      {
        id: 's3_greet',
        text: '主动打招呼，简单汇报近期工作',
        label: 'A',
        effects: {
          stats: { impression: 5, political: 2 },
          hidden: { mentality: 3, burnout: 3 },
        },
        consequence: '"局长好！我是XX科的小X。"副局长嗯了一声，随口问了句"最近工作怎么样"。你用最快的语速做了个三十秒的工作汇报，电梯到了十楼。副局长点了点头走了出去。你站在电梯里深吸一口气——刚才那个汇报，比任何一次正式述职都紧张。',
        isEasiestChoice: true,
        narrativeTags: ['impressed_senior_leader'],
      },
      {
        id: 's3_silent',
        text: '低头看手机，假装没注意到他',
        label: 'B',
        effects: {
          stats: { impression: -2 },
          hidden: { mentality: -5 },
        },
        consequence: '四十秒的沉默，漫长得像四十年。你盯着一条已读的微信，假装在看重要消息。副局长出了电梯，没有多看你一眼。你松了口气，同时感到莫名的失落——这是你离他最近的一次，你什么都没做。',
        delayedConsequence: {
          monthsLater: 2,
          effects: { hidden: { mentality: -3 } },
          description: '一个月后，副局长在会议上提到"科里的年轻人要主动展示自己"，你不确定他是不是在说你。',
        },
      },
      {
        id: 's3_weather',
        text: '说句"今天天气不错"破个冰',
        label: 'C',
        effects: {
          stats: { impression: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '你鼓起勇气说了句"局长，今天天气挺好的啊。"副局长抬头看了看天花板，"嗯，不错。"接下来又是沉默，但不知为何，这种沉默比刚才舒服多了。有时候，尬聊比沉默更像个人。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 2,
  },

  // S4: 食堂座位的隐形规则
  {
    id: 'daily_canteen_hierarchy',
    title: '关于规范职工食堂秩序的通知',
    category: 'daily',
    description: '你端着餐盘在食堂环顾四周，找了个靠窗的空位坐下，感觉不错。旁边的同事小李悄悄凑过来，压低声音说："这桌……是局长他们吃饭的桌。"你看了看桌子，和其他桌没有任何区别——同样的塑料桌椅，同样的油渍。但每个老员工都知道，这是不能坐的。你的餐盘还没打开。',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      {
        id: 's4_move',
        text: '道谢后立刻换桌',
        label: 'A',
        effects: {
          stats: { political: 2, impression: 2 },
          hidden: { mentality: -3 },
        },
        consequence: '你端着餐盘移到了普通区域。新人总要把这些隐形规则一条一条地学会，每次代价不同，这次还好只是换个位置。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { political: 3 }, hidden: { mentality: 5 } },
          description: '半年后你带新来的实习生去吃饭，他端着盘子往那张桌子走，你不动声色地引开了他。你发现，自己已经成了那个懂规矩也传规矩的人。',
        },
      },
      {
        id: 's4_stay',
        text: '佯装不知道，继续坐着',
        label: 'B',
        effects: {
          stats: { impression: -5, political: -2 },
          hidden: { mentality: 5 },
        },
        consequence: '你当了回刺头，吃完饭从那桌离开的。不知道是否有人注意到了，但有时候，不是每个规矩都值得遵守。代价是一周内有几个老同事看你的眼神带了些耐人寻味。',
        narrativeTags: ['ignored_unspoken_rule'],
      },
      {
        id: 's4_investigate',
        text: '记下这条规则，回头整理体制内隐形规则清单',
        label: 'C',
        effects: {
          stats: { political: 3, ability: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '你一边换桌一边在手机备忘录里记下："食堂第三排靠窗=领导桌，不能坐。"这已经是你的隐形规则清单第七条了。职场生存，本质上是一本永远在更新的攻略。',
        narrativeTags: ['systematic_observer'],
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },

  // S5: 工作群消息点赞的陷阱
  {
    id: 'daily_wechat_group_trap',
    title: '关于规范工作群使用的提醒',
    category: 'daily',
    description: '领导在工作群里发了一条消息："今天的工作完成得很好，感谢大家的努力。"你盯着屏幕看了三秒，手指悬在屏幕上方——要第一个点赞吗？点赞是不是太谄媚？不点赞会不会显得冷漠？还是要回一句"辛苦了领导"？此时你注意到已有一个小红点，是副科长点了赞。然后第二个赞出现了，然后第三个……每隔几秒就有人补上，你数着，快轮到你了，还是等一等？',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      {
        id: 's5_first_like',
        text: '果断成为第一波点赞的人',
        label: 'A',
        effects: {
          stats: { impression: 3, political: 1 },
          hidden: { mentality: -2 },
        },
        consequence: '你点了赞，第四个。领导大概不会注意到第几个赞，但你注意到了。之后很长一段时间，你都在思考：那三秒的犹豫算什么？',
        isEasiestChoice: true,
      },
      {
        id: 's5_late_like',
        text: '等到下班前，低调地补上一个赞',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { mentality: 2 },
        },
        consequence: '你是第十七个点赞的，已经有人发了"辛苦了领导""感谢领导带领"等回复。你的赞淹没在一片热情里，不显眼，但也在。',
      },
      {
        id: 's5_reply',
        text: '发一条"感谢领导，继续努力！"',
        label: 'C',
        effects: {
          stats: { impression: 5, teamwork: -1 },
          hidden: { mentality: -3 },
        },
        consequence: '你的消息刚发出去，下面紧跟着几条相似的："向领导学习！""科长辛苦了！"你们形成了一个微型的表忠心接龙，领导最后回了个"大家辛苦了"的表情包，结束了这场集体仪式。',
        narrativeTags: ['social_performance'],
        delayedConsequence: {
          monthsLater: 1,
          effects: { hidden: { mentality: -5 } },
          description: '一个月后有个新来的同事不回复工作群的内容，只是安静地做事。你看着他，想起了入职第一天的自己，不知道该羡慕还是担心他。',
        },
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 3,
  },

  // S6: 发现同事给你起了外号
  {
    id: 'daily_nickname_discovery',
    title: '关于加强科室团队建设的倡议',
    category: 'daily',
    description: '茶水间，你端着杯子路过，隐约听到有人说"……X老师那份材料写得不错……"你愣了一下。X老师？那是……你吗？你在这个科室待了不到一年，居然已经有了外号——"X老师"，因为你写材料写得比较认真。你站在门口，一时不知道是该走进去还是假装没听到。',
    choices: [
      {
        id: 's6_join',
        text: '推门进去，笑着说"听到了，哈哈"',
        label: 'A',
        effects: {
          stats: { popularity: 5, teamwork: 3 },
          hidden: { mentality: 8 },
        },
        consequence: '大家哄笑，气氛反而更融洽了。有人说："你确实厉害，上次那个报告写得……"这个外号，慢慢成了一种认可的方式。',
        isEasiestChoice: true,
        narrativeTags: ['earned_nickname'],
      },
      {
        id: 's6_back_away',
        text: '悄悄退出去，假装没听到',
        label: 'B',
        effects: {
          hidden: { mentality: 5 },
        },
        consequence: '你悄悄溜走了。但心里有什么东西悄悄暖了一下——他们叫你"X老师"，说明在他们眼里你有两把刷子。这个发现比任何绩效评分都让你高兴。',
      },
      {
        id: 's6_investigate',
        text: '找最熟的同事问清楚这个外号怎么来的',
        label: 'C',
        effects: {
          stats: { teamwork: 2 },
          hidden: { mentality: 6, network: 2 },
        },
        consequence: '"就是说你材料写得好呗。"同事解释说，"科里还有个叫\'拖拉机\'的，就是那个……你懂的。"你一下子明白了这个科室的隐秘语言体系，每个人都有个外号，外号是一种微型的人格评价。',
        delayedConsequence: {
          monthsLater: 5,
          effects: { stats: { popularity: 3 }, hidden: { network: 5 } },
          description: '五个月后科里来了个新人，你发现大家已经开始用外号称呼他了——"小眼镜"。你主动去跟他解释了这个"定名仪式"，他感激地说"谢谢，你太懂了"。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
  },

  // S7: 过年亲戚问公务员是干嘛的
  {
    id: 'daily_parents_explain',
    title: '关于做好春节走亲访友文明引导的通知',
    category: 'daily',
    description: '大年初三，亲戚聚会。小舅妈第三次端着酒杯找到你，拉着你说："小X啊，你那个公务员，每天都在干嘛呢？是不是就是盖章？"旁边坐着她儿子，今年刚高考失利准备复读，用一种复杂的眼神看着你。你想了想怎么解释你这一年：开会、写材料、开会、再开会、写更多材料、处理群众投诉、开会……',
    seasonalMonth: 1,
    choices: [
      {
        id: 's7_honest',
        text: '如实说，主要是开会写材料',
        label: 'A',
        effects: {
          hidden: { mentality: 5, family: 3 },
        },
        consequence: '"开会写材料？那你们上班不就是聊聊天？"你点了点头，没有解释。有些工作的价值，在亲戚聚会的饭桌上说不清楚，也不必说清楚。',
        isEasiestChoice: true,
      },
      {
        id: 's7_package',
        text: '包装一下，说你在参与地方治理',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '"我们参与政策制定和执行，推动民生项目落地……"你说到一半，小舅妈已经转头去关注别人了。没关系，你把剩下的那段话吞回去，发现它其实也是你今年工作总结的第一段。',
      },
      {
        id: 's7_redirect',
        text: '笑着转移话题，聊她儿子复读的事',
        label: 'C',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 5, family: 5 },
        },
        consequence: '"小舅妈，你儿子明年打算报什么？"话题成功切换。你深知，在亲戚聚会上，最好的自我保护就是把聚光灯打到别人身上。这也是你在体制内学到的：话语的方向比话语的内容更重要。',
        narrativeTags: ['social_wisdom'],
        delayedConsequence: {
          monthsLater: 8,
          effects: { hidden: { family: 3, mentality: 3 } },
          description: '八个月后，小舅妈的儿子考上了大学，打电话来问你公务员考试的经验。你花了一个小时认认真真讲了。那天你感觉特别好。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // S8: 翻到入职第一天的照片
  {
    id: 'daily_old_photo',
    title: '关于加强职工精神文明建设的通知',
    category: 'daily',
    description: '整理手机相册，你翻出了入职第一天的照片。照片里的你穿着新买的衬衫，站在单位门口，笑得有点拘谨，有点期待。那时候你还不知道逗号和顿号的公文规范，还不会在会议结束前就判断出今天能不能准时走，还对"材料要有灵魂"这句话一脸懵逼。你看着照片里的自己，一时没有说话。',
    choices: [
      {
        id: 's8_nostalgic',
        text: '给这张照片点了个赞——给当时的自己',
        label: 'A',
        effects: {
          hidden: { mentality: 10, burnout: -5 },
        },
        consequence: '你把这张照片设成了手机壁纸。不是因为那时候的你更好，而是因为你想记住那个还相信很多事情的自己。',
        isEasiestChoice: true,
        narrativeTags: ['career_reflection'],
      },
      {
        id: 's8_compare',
        text: '拍了张现在的自己做对比',
        label: 'B',
        effects: {
          hidden: { mentality: -5, burnout: 5 },
        },
        consequence: '你看看当年的自己，再看看镜头里现在的自己——眼睛下面有了淡淡的阴影，领带不那么方正了，笑容也更像一个习惯性动作而非真实情绪。你把两张照片都删了。',
      },
      {
        id: 's8_write',
        text: '写一封信给当时的自己',
        label: 'C',
        effects: {
          hidden: { mentality: 12, burnout: -8 },
          stats: { ability: 2 },
        },
        consequence: '"亲爱的第一天的我：你以为最难的是写材料，其实最难的是想清楚你到底想要什么……"你在备忘录里写了五百字，没有发给任何人，但写完后感觉轻松了很多。',
        narrativeTags: ['self_reflection'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { hidden: { mentality: 10 } },
          description: '一年后你又翻到了这封信，发现一年前的自己提出的问题，你现在竟然可以回答其中的几个了。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    triggerCondition: { minRankLevel: 1 },
  },

  // S9: 厕所里听到关于自己的议论
  {
    id: 'daily_toilet_wisdom',
    title: '关于加强办公环境文明建设的倡议',
    category: 'daily',
    description: '你在隔间里，两个同事推门进来，洗手的同时随意交谈着。然后你听到了自己的名字。"……小X嘛，能干是挺能干，就是有时候太较真……""是啊，上次那个报告……"你屏住呼吸，脚尖抬起来。',
    choices: [
      {
        id: 's9_listen',
        text: '继续听下去',
        label: 'A',
        effects: {
          hidden: { mentality: -5, network: 3 },
        },
        consequence: '"……不过这种人靠得住，关键时候不会坑你。"——后半段你听到了。人从来都是复杂的，评价也是。你从隔间出来，他们吓了一跳，尴尬地笑了笑，然后迅速走了。你们谁都没提这件事。',
        narrativeTags: ['overheard_honest_opinion'],
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { teamwork: 3 }, hidden: { mentality: 5 } },
          description: '四个月后你和那两个同事在一次项目里配合得很好。你不知道他们是否还记得厕所那次，但你记得他们说的"靠得住"，你决定一直做那种人。',
        },
      },
      {
        id: 's9_cough',
        text: '轻轻咳嗽一声，提醒他们有人在',
        label: 'B',
        effects: {
          stats: { popularity: 3, teamwork: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '外面立刻安静了两秒，然后水龙头关上，门关上。你一个人在隔间里，对着瓷砖露出了一个苦笑。这种处理方式，体面，也善意。',
        isEasiestChoice: true,
      },
      {
        id: 's9_confront',
        text: '出来后若无其事地跟他们打招呼',
        label: 'C',
        effects: {
          stats: { popularity: 2, teamwork: 4 },
          hidden: { mentality: 8 },
        },
        consequence: '你推开隔间门，对着他们微笑打了声招呼，就好像什么都没发生。他们僵硬地回应，然后仓皇离去。你洗手时看着镜子里的自己——这种坦然，是最高级的给对方的压力。',
        narrativeTags: ['social_confidence'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // S10: 接待时叫错了领导的名字
  {
    id: 'daily_forgot_leader_name',
    title: '关于接待工作规范的补充说明',
    category: 'daily',
    description: '市里来了个调研组，你负责接待。领导事先交代了一遍，你也记下来了：带队的是张局长，但他喜欢被叫"张总"；还有个王处长，不带眼镜那个……你还没理清楚，车队已经到了。握手的瞬间，你张嘴就说了句"李局长您好"——对方楞了一秒，脸上的微笑僵了0.3秒，然后说："我是张局长。"',
    choices: [
      {
        id: 's10_apologize',
        text: '立刻道歉，"对不起对不起，张局您好！"',
        label: 'A',
        effects: {
          stats: { impression: -3 },
          hidden: { mentality: -5, burnout: 5 },
        },
        consequence: '你一连说了三个"对不起"，对方摆摆手说没关系，但你明显感觉气氛硬了一下。接下来两个小时你如履薄冰，名字的问题没了，但过度紧张带来了新的问题——递名片时你把名片递反了。',
        isEasiestChoice: true,
      },
      {
        id: 's10_smooth',
        text: '不动声色地过去，继续正常接待',
        label: 'B',
        effects: {
          stats: { impression: 3, ability: 3 },
          hidden: { mentality: 3 },
        },
        consequence: '"啊，您好您好！"你立刻切换，没有过度道歉，没有尴尬停顿，直接进入正常接待流程。事后领导说："你处理得还行。"接待工作有时候考验的就是这种从容。',
        narrativeTags: ['handled_awkward_moment'],
      },
      {
        id: 's10_joke',
        text: '轻轻自嘲一句化解尴尬',
        label: 'C',
        effects: {
          stats: { impression: 5, popularity: 3 },
          hidden: { mentality: 8 },
        },
        consequence: '"真是对不起，紧张坏了——张局您好！欢迎来指导！"对方哈哈一笑："年轻人，紧张正常。"气氛一下子轻松了。会自嘲的人，总是更容易赢得信任。',
        narrativeTags: ['charming_recovery'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { impression: 3 }, hidden: { mentality: 5 } },
          description: '三个月后，那个张局长又来了一次，竟然记得你，还主动开玩笑说"这次记住我了吗"。你笑了——原来有时候，出糗比顺利更让人记住你。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 2,
    triggerCondition: { maxRankLevel: 2 },
  },

  // S11: 重要场合穿错了衣服
  {
    id: 'daily_dress_code_fail',
    title: '关于重要活动着装要求的说明',
    category: 'daily',
    description: '今天有个重要活动，通知上写的是"正式着装"。你换上了深色西装，到了才发现——所有人都穿着统一发的红马甲。你是唯一一个穿西装的人，像一只误入麻雀群的乌鸦。主办方的人拿着一件最后的备用马甲走过来：小，而且左边有一块洗不掉的墨水渍。',
    choices: [
      {
        id: 's11_wear',
        text: '穿上那件有墨水渍的备用马甲',
        label: 'A',
        effects: {
          stats: { impression: 3, teamwork: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '你穿上了那件尴尬的马甲，覆盖住了西装的上半身。看起来有点奇怪，但总算没有格格不入。合群，有时候需要付出形象代价。',
        isEasiestChoice: true,
      },
      {
        id: 's11_stay',
        text: '婉拒马甲，说会注意站在画面外',
        label: 'B',
        effects: {
          stats: { political: 2, impression: -2 },
          hidden: { mentality: 5 },
        },
        consequence: '你在集体合影时主动退到了镜头边缘，站在后排角落。对自己的失误有自知之明，懂得减少影响，这本身就是一种工作能力。',
        narrativeTags: ['handled_awkward_moment'],
      },
      {
        id: 's11_lean_in',
        text: '坦然接受，调侃自己"行走的对比度"',
        label: 'C',
        effects: {
          stats: { popularity: 5, impression: 2 },
          hidden: { mentality: 10 },
        },
        consequence: '旁边的同事没忍住笑了出来，活动前的紧张气氛松动了一下。领导听到了，也笑着说了句"小X就是有特色"。有些尴尬，你坦然接受了，反而变成了独特的记忆点。',
        narrativeTags: ['charming_recovery', 'social_confidence'],
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { popularity: 3 }, hidden: { mentality: 5 } },
          description: '四个月后的团建上，有人说起那次活动，还专门提到"那个穿西装的"——笑声里都是善意。你从那次以后，出门前一定要提前问清着装要求。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
  },

  // S12: 第一次代表单位盖公章
  {
    id: 'daily_stamp_ritual',
    title: '关于规范印章使用管理的规定',
    category: 'daily',
    description: '同事临时有事，让你去档案室代为在一份文件上盖章。你捧着那枚沉甸甸的单位公章走到文件前，停下来了。那是一个你从没拿过的东西——两寸见方，钢印，上面刻着单位全称。你忽然意识到，这一下盖下去，代表的是整个机构的意志。你的手……有点抖。',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      {
        id: 's12_careful',
        text: '深呼吸，端端正正盖下去',
        label: 'A',
        effects: {
          stats: { ability: 3, political: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '你盖得歪了一点点，但在合法范围内。你对着印记看了很久，想起你站在这里的原因，想起这份工作的意义，想起你曾经对它有过期待。那一刻，你感觉到了某种真实的重量。',
        narrativeTags: ['official_responsibility'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { political: 3 }, hidden: { mentality: 5 } },
          description: '一年后，盖章对你来说已经是日常操作。但有一天你看见一个新同事第一次拿起公章，那种紧张和郑重，让你想起了曾经的自己。你告诉他："别紧张，但也别忘记紧张的感觉。"',
        },
      },
      {
        id: 's12_check',
        text: '先打电话确认：这份文件我可以盖章吗？',
        label: 'B',
        effects: {
          stats: { political: 3, impression: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '同事接了电话，说了句"可以，放心盖"。你盖了。多问一句，是对权力的敬畏，也是对自己的保护——这在体制内不叫多余，叫谨慎。',
        isEasiestChoice: true,
        narrativeTags: ['procedural_compliance'],
      },
      {
        id: 's12_practice',
        text: '先在白纸上盖一下练练手',
        label: 'C',
        effects: {
          stats: { ability: 2 },
          hidden: { mentality: 8 },
        },
        consequence: '你找了张废纸，先盖了一下确认用力和角度。正式的那一下，端正、清晰。你把那张废纸折叠好放进口袋，说不清楚为什么——也许是你人生中第一次真正意义上的"预演"，值得留着。',
        narrativeTags: ['meticulous', 'first_stamp'],
        delayedConsequence: {
          monthsLater: 2,
          effects: { stats: { ability: 2 }, hidden: { mentality: 3 } },
          description: '两个月后，你在整理口袋时翻到了那张废纸上的练习章印。你笑了，把它放进了抽屉里——留着，当入职纪念品用。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },

  // A37: 食堂阿姨的特殊待遇
  {
    id: 'a_canteen_auntie',
    title: '关于改善职工用餐体验的建议',
    category: 'daily',
    description: '你发现食堂阿姨每次给你打菜都特别多。今天更夸张——别人一勺，你三勺。排在你后面的同事看了看你的盘子，又看了看自己的，表情复杂。',
    choices: [
      { id: 'a37_accept', text: '感恩地接受，以后常打招呼', label: 'A', effects: { stats: { popularity: 1, health: 1 }, hidden: { network: 2 } }, consequence: '你多说了句"谢谢阿姨"。别小看食堂阿姨，在这个单位里，她知道的八卦比你多得多。' },
      { id: 'a37_share', text: '分一些给同事', label: 'B', effects: { stats: { popularity: 2, teamwork: 1 } }, consequence: '"吃不完，分你点。"你把多出来的菜分给了旁边的同事。小事一桩，但人情都是这么积累的。', isEasiestChoice: true },
      { id: 'a37_decline', text: '客气地让阿姨少打点', label: 'C', effects: { stats: { political: 1 } }, consequence: '"阿姨，少打点就够了。"你微笑着说。食堂阿姨有些意外，但还是照做了。有时候，公平比面子重要。' },
    ],
    triggerWeight: 3,
  },

  // A38: 快递到单位
  {
    id: 'a_office_delivery',
    title: '关于规范办公区域收发快递的通知',
    category: 'daily',
    description: '你在网上买了一个新键盘，快递送到了单位门口。你去取的时候，正好碰到了领导。领导看了一眼你手里的大箱子，什么都没说就走了。',
    triggerCondition: { maxRankLevel: 2 },
    choices: [
      { id: 'a38_explain', text: '主动解释"是工作用品"', label: 'A', effects: { stats: { impression: 1 } }, consequence: '"领导，这是键盘，打字多手腕疼所以换一个。"领导嗯了一声。其实他根本不在意，但你的主动解释反而让人觉得你心思细。' },
      { id: 'a38_ignore', text: '当什么都没发生', label: 'B', effects: { hidden: { mentality: 2 } }, consequence: '你抱着箱子回了工位。其实领导根本不会在意你买了什么，在意的是你——你在意领导怎么看你。', isEasiestChoice: true },
    ],
    triggerWeight: 2,
  },

  // A39: 又是一场漫长的会（小游戏：会议BINGO）
  {
    id: 'a_long_meeting_bingo',
    title: '关于召开本季度工作推进会的通知',
    category: 'daily',
    description: '全体大会，预计两个半小时。你坐在后排，翻开笔记本。领导清了清嗓子，开始了惯例的长篇大论。你决定给自己找点乐子——玩一局"会议BINGO"。',
    choices: [
      { id: 'a39_play', text: '开始会议BINGO', label: 'A', effects: { stats: { political: 1 } }, consequence: '你在本子上画了一个九宫格，写上会议常用词。' },
      { id: 'a39_notes', text: '认真做笔记', label: 'B', effects: { stats: { political: 2, ability: 1 }, hidden: { burnout: 3 } }, consequence: '你认认真真记了满满一页。散会后领导说"把会议纪要整理一下"——看来你的认真被注意到了。', isEasiestChoice: true },
    ],
    triggerWeight: 3,
    minigame: {
      type: 'meeting_bingo',
      // Use the full expanded phrase bank — MeetingBingo component picks 9 at random
      data: {
        phrases: MEETING_BINGO_PHRASES,
      },
    },
  },

  // A40: 接待晚宴（小游戏：敬酒排序）
  {
    id: 'a_dinner_toast',
    title: '关于接待省厅考察组晚宴的安排',
    category: 'daily',
    description: '晚宴开始了。一桌十个人，从省厅到区里的领导排了一溜。轮到你敬酒了——但问题是，先敬谁？在体制内，敬酒的顺序就是一张考卷。',
    triggerCondition: { minRankLevel: 1 },
    choices: [
      { id: 'a40_play', text: '仔细想想敬酒顺序', label: 'A', effects: { stats: { political: 2 } }, consequence: '你深吸一口气，端起酒杯站了起来。' },
      { id: 'a40_follow', text: '跟着别人的顺序来', label: 'B', effects: { stats: { political: 1 } }, consequence: '你等前面的人敬完才站起来，照着他的顺序来了一遍。虽然没出彩，但也没出错。', isEasiestChoice: true },
    ],
    triggerWeight: 3,
    minigame: {
      type: 'toast_order',
      data: {
        people: [
          { name: '王厅长', rank: 9, title: '省厅副厅长' },
          { name: '刘处长', rank: 7, title: '省厅处长' },
          { name: '赵局长', rank: 6, title: '市局局长' },
          { name: '孙副局', rank: 5, title: '市局副局长' },
          { name: '陈科长', rank: 3, title: '区里科长' },
        ],
      },
    },
  },

  // A41: 公文写作考核（小游戏：公文填空）
  {
    id: 'a_doc_writing_test',
    title: '关于组织公文写作能力测试的通知',
    category: 'daily',
    description: '单位组织公文写作能力测试。你需要在限定时间内完成一份公文，关键位置需要选择最合规的表述。这是展示"笔杆子"实力的好机会。',
    choices: [
      { id: 'a41_play', text: '认真作答', label: 'A', effects: { stats: { ability: 2 } }, consequence: '你拿起笔，开始审题。' },
      { id: 'a41_skip', text: '随便写写交差', label: 'B', effects: { stats: { ability: -1 }, hidden: { mentality: 3 } }, consequence: '你草草写了一份交上去。科长看了一眼放到了最下面那摞里。', isEasiestChoice: true },
    ],
    triggerWeight: 3,
    maxTriggerCount: 2,
    minigame: {
      type: 'fill_blank',
      data: {
        title: '关于推进重点工作的请示',
        scenario: '起草一份向上级汇报工作进展的请示文件',
        blanks: [
          {
            context: '根据上级部署要求，我单位',
            options: ['高度重视，认真落实', '非常重视，抓紧落实', '十分重视，马上落实', '格外重视，迅速落实'],
            correctIndex: 0,
            explanation: '"高度重视，认真落实"是最规范的公文表述，体现了态度和行动的结合。',
          },
          {
            context: '现将有关情况',
            options: ['汇报如下', '报告如下', '通报如下', '反映如下'],
            correctIndex: 0,
            explanation: '向上级行文用"汇报"，同级用"通报"，"报告"用于正式报告文种。',
          },
          {
            context: '下一步，我单位将',
            options: ['进一步加大工作力度', '更加努力地工作', '继续加油干', '全力以赴搞好工作'],
            correctIndex: 0,
            explanation: '"进一步加大工作力度"是标准的公文承诺用语，避免口语化表达。',
          },
          {
            context: '以上请示，',
            options: ['妥否，请批示', '请领导审批', '望予以批准', '请尽快答复'],
            correctIndex: 0,
            explanation: '"妥否，请批示"是请示类公文的标准结束语。',
          },
        ],
      },
    },
  },

  // ==========================================
  // Level 4-7 政治博弈事件（科长/处长级）
  // ==========================================

  // P1: 人事去留 — 你第一次有权决定下属命运
  {
    id: 'daily_power_personnel',
    title: '关于科室人员调整的内部研究',
    category: 'daily',
    description: '你刚升到科长不久，人事科的小王私下找到你："科里有个老同志，干了二十年，一直在最末尾档，局里想借这次机构调整换掉他，让你这边配合——写个「工作表现不适应」的评语。"你想起这个老同志，他人不坏，只是年纪大了做事慢。但上面的意思很明确。下午他还给你带了一把自家种的蒜苗。',
    triggerCondition: { minRankLevel: 4 },
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_personnel_comply',
        text: '配合上面，写评语',
        label: 'A',
        effects: {
          stats: { impression: 10, political: 5, popularity: -8, teamwork: -5 },
          hidden: { orgScore: 8, faction: 5, mentality: -10 },
          statExplanations: {
            impression: '上级看到你识大体，有眼色',
            popularity: '下属听说后，心里开始有了距离',
            teamwork: '科室气氛微妙，大家各自掂量',
          },
        },
        consequence: '你写下了那几行字。老同志第二周就办了离岗手续，走的时候没跟你打招呼。',
        narrativeTags: ['sacrificed_subordinate', 'power_compliant'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { hidden: { mentality: -8, orgScore: 3 } },
          description: '一年后，有人在背后叫你"踩着老人上位的人"。你的科室没人敢当面说，但年终匿名考核，你的"廉洁自律"一项评分罕见地偏低。',
        },
      },
      {
        id: 'dp_personnel_protect',
        text: '向上反映，为老同志说话',
        label: 'B',
        effects: {
          stats: { impression: -8, popularity: 10, teamwork: 8 },
          hidden: { orgScore: -5, mentality: 8, network: 3 },
          statExplanations: {
            impression: '上面觉得你不好用，有些不满',
            popularity: '下属对你刮目相看，感到踏实',
            teamwork: '科室凝聚力上升，大家更愿意跟你干',
          },
        },
        consequence: '你找局里说了情，老同志暂时留岗。局长叫你"想清楚以后的路怎么走"。',
        narrativeTags: ['protected_subordinate', 'power_resistant'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { network: 8, orgScore: -3 } },
          description: '老同志逢人便说你是"好科长"，他的亲戚——市里某位调研员——主动加了你的联系方式。',
        },
      },
      {
        id: 'dp_personnel_dodge',
        text: '以"需要再观察"为由拖延',
        label: 'C',
        effects: {
          stats: { impression: -3, teamwork: 2 },
          hidden: { burnout: 5, mentality: 3 },
          statExplanations: {
            impression: '上面觉得你在拖，有些不悦',
            teamwork: '下属觉得你没有立刻顺着上面走，稍感安心',
          },
        },
        consequence: '你以"还需再看看"搪塞了过去。人事科的人嗯了一声，挂了电话。问题只是被推后了。',
        narrativeTags: ['power_evasive'],
        isEasiestChoice: true,
      },
    ],
  },

  // P2: 预算分配权 — 各方来拉拢
  {
    id: 'daily_power_budget',
    title: '关于年度经费分配方案的征求意见函',
    category: 'daily',
    description: '你分管的科室今年意外多拿了一笔专项经费，金额不大但足够在几个项目间做选择。消息传出去，三路人马都来了：老王说项目A是局长点过名的；小李说项目B是自己在基层跑出来的真实需求；财务科张姐说项目C符合上级指导意见，最容易报账。你知道，钱分出去那天，你就站队了。',
    triggerCondition: { minRankLevel: 4 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_budget_leader',
        text: '支持项目A，跟领导走',
        label: 'A',
        effects: {
          stats: { impression: 12, achievement: 3, popularity: -5 },
          hidden: { faction: 8, orgScore: 5 },
          statExplanations: {
            impression: '局长满意，你懂事',
            popularity: '基层同志觉得你光顾着讨好上面',
          },
        },
        consequence: '经费拨下去，局长在协调会上提到"科里执行力不错"。老李没说什么，只是之后开会不再坐你旁边了。',
        narrativeTags: ['budget_leader_aligned'],
        delayedConsequence: {
          monthsLater: 8,
          effects: { stats: { impression: 5 }, hidden: { faction: 5 } },
          description: '项目A结项时，局长特意发来一条消息："这次做得漂亮。"你感到离核心又近了一步。',
        },
      },
      {
        id: 'dp_budget_grassroots',
        text: '支持项目B，解决基层问题',
        label: 'B',
        effects: {
          stats: { popularity: 10, achievement: 5, impression: -5 },
          hidden: { mentality: 8, orgScore: 3 },
          statExplanations: {
            popularity: '基层干部记住了你，口碑悄悄传开',
            impression: '局长觉得你没读懂他的意思',
          },
        },
        consequence: '经费用在了最有实际意义的地方，基层的反馈很好。局长那边没表态，张姐说"你这个人啊，太实了"。',
        narrativeTags: ['budget_grassroots_aligned'],
        delayedConsequence: {
          monthsLater: 10,
          effects: { stats: { popularity: 5 }, hidden: { network: 6 } },
          description: '几个乡镇干部在市里调研时主动提了你的名字："这个科长是真干事的人。"',
        },
      },
      {
        id: 'dp_budget_safe',
        text: '支持项目C，最安全的路',
        label: 'C',
        effects: {
          stats: { achievement: 2, risk: -3 },
          hidden: { burnout: 2, mentality: -3 },
          statExplanations: {
            achievement: '项目合规，好报账，能交差',
            risk: '没有得罪任何人，风险降低',
          },
        },
        consequence: '经费按最稳妥的方式拨了出去。谁也没说什么，你也没得罪谁——但同样，谁也不欠你情。',
        narrativeTags: ['budget_safe_choice'],
        isEasiestChoice: true,
      },
    ],
  },

  // P3: 列席常委会
  {
    id: 'daily_power_standing_committee',
    title: '关于列席党委常委会的通知',
    category: 'daily',
    description: '你第一次收到通知，要列席党委常委会——作为分管业务处长，就一个重点项目向常委们汇报。会前，老同事拍了拍你的肩："常委会上，讲什么不重要，怎么讲才重要。"走进会议室那一刻，你数了数，椅子上坐着七位常委，最大的是副书记。你在门口站了三秒，调整了一下呼吸。',
    triggerCondition: { minRankLevel: 5 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_committee_bold',
        text: '直接讲问题和建议，不绕弯',
        label: 'A',
        roll: {
          successRate: 0.45,
          relevantStat: 'political',
          successEffects: {
            stats: { impression: 15, political: 8, achievement: 6 },
            hidden: { orgScore: 10, mentality: 10 },
            statExplanations: {
              impression: '常委们认为你有担当，说真话',
              political: '直接表达问题展示了政治格局',
            },
          },
          failureEffects: {
            stats: { impression: -10, risk: 8 },
            hidden: { orgScore: -5, mentality: -8 },
            statExplanations: {
              impression: '常委们觉得你过于冒进，不懂分寸',
              risk: '你的话让几位委员皱眉，留下了印象',
            },
          },
          successText: '副书记点了点头："这个同志说话实在，思路清晰。"会后有人悄悄告诉你，书记问起了你的名字。',
          failureText: '你刚说到问题的核心，一位常委打断："这个不是今天讨论的范围。"你意识到自己越线了。',
        },
        consequence: '一场汇报，你用自己的方式亮了相。',
        narrativeTags: ['committee_bold_speaker'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { orgScore: 5, network: 5 } },
          description: '半年后，组织部的人约你谈话，问了一些职业发展方向的问题。你隐约感到，那次常委会上的发言，有人记住了。',
        },
      },
      {
        id: 'dp_committee_safe',
        text: '按照准备好的稿子照本宣科',
        label: 'B',
        effects: {
          stats: { impression: 3, risk: -2 },
          hidden: { burnout: 3 },
          statExplanations: {
            impression: '稳妥完成了任务，没有出错',
          },
        },
        consequence: '你一字不差地念完了稿子，没有出错。会后没有任何人特别关注你——这是一次零分险胜。',
        narrativeTags: ['committee_safe_speaker'],
        isEasiestChoice: true,
      },
      {
        id: 'dp_committee_strategic',
        text: '重点展示成绩，问题轻描淡写',
        label: 'C',
        effects: {
          stats: { impression: 8, achievement: 3, risk: 3 },
          hidden: { orgScore: 3, discipline: 3 },
          statExplanations: {
            impression: '领导满意，你善于展示工作',
            risk: '隐瞒的问题如果暴露，后患无穷',
          },
        },
        consequence: '常委们听得频频点头。但会后，一位纪委常委专门问你："你说的那个项目，有没有什么遗留问题？"你心头一紧。',
        narrativeTags: ['committee_selective_reporting'],
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { risk: 5 }, hidden: { discipline: 5 } },
          description: '那位纪委常委没有再追问，但三个月后，分管你业务的副书记叫你单独谈话，话里有话："凡事要实事求是。"',
        },
      },
    ],
  },

  // P4: 上面来调查
  {
    id: 'daily_power_investigation',
    title: '关于开展专项督察工作的通知',
    category: 'daily',
    description: '上级部门派了一个三人调研组下来，说是"了解情况"，实际上人人都知道这是在查你分管的那块业务去年的一笔专项资金去向。调研组组长找到你，态度很客气，但问题很具体："那笔钱，用在哪儿了？票据都在吗？"你分管了两年，大部分情况你清楚，但有几笔是前任留下的烂摊子，票据不全，当时没有仔细交接。',
    triggerCondition: { minRankLevel: 5 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_investigation_transparent',
        text: '如实交代，包括前任的问题',
        label: 'A',
        effects: {
          stats: { risk: -10, political: 8, impression: -5 },
          hidden: { discipline: -5, mentality: 5 },
          statExplanations: {
            risk: '如实说明情况，减少了被动局面',
            political: '展现出了直面问题的政治素养',
            impression: '上级觉得你的前任给你惹了麻烦',
          },
        },
        consequence: '调研组组长记录了你的陈述，说"会客观反映情况"。你知道自己清白，但等待总是煎熬的。',
        narrativeTags: ['investigation_transparent'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { risk: -5 }, hidden: { orgScore: 5 } },
          description: '督察报告出来，你被列为"主动配合、积极说明情况"，前任的问题由前任承担。你的档案没有新的记录。',
        },
      },
      {
        id: 'dp_investigation_cover',
        text: '模糊说明，尽量保护前任',
        label: 'B',
        effects: {
          stats: { risk: 8, teamwork: 3 },
          hidden: { discipline: 8, network: 5 },
          statExplanations: {
            risk: '遮掩可能留下后患',
            teamwork: '同事觉得你讲义气',
          },
        },
        consequence: '调研组走了，你帮前任挡了一些话。同事们私下都说你"够意思"。但那几张票据，你心里清楚，迟早是个问题。',
        narrativeTags: ['investigation_protective'],
        delayedConsequence: {
          monthsLater: 9,
          effects: { stats: { risk: 12 }, hidden: { discipline: 10 } },
          description: '九个月后，上级再次启动专项审计，这次范围更大。调研组的人再次出现在你的办公室，语气不再那么客气了。',
        },
      },
      {
        id: 'dp_investigation_lawyer',
        text: '委托单位法律顾问，按流程回应',
        label: 'C',
        effects: {
          stats: { risk: -3, impression: 2 },
          hidden: { burnout: 5, network: 3 },
          statExplanations: {
            risk: '走法律途径最大程度保护自己',
            impression: '调研组认为你处事规范',
          },
        },
        consequence: '法律顾问帮你整理了材料，回应合规。调研组对这种方式有些意外，但也只能认可。你的应对为同级干部提供了一个新思路。',
        narrativeTags: ['investigation_procedural'],
      },
    ],
  },

  // P5: 派系争夺
  {
    id: 'daily_power_faction_war',
    title: '关于干部选拔任用工作的相关情况',
    category: 'daily',
    description: '机构改革的风声刚出来，两个派系的人都开始活动了。副书记A的人找到你，话说得很明确："你只要表个态，未来不会亏待你。"两天后，副书记B的人也来了："B记对你评价很高，到时候提名推荐你这边一个职位。"两位领导都有实力，都在等你。更要命的是，你同时受到两个派系青睐，意味着你现在还没有明确站队——这本身就是一种危险。',
    triggerCondition: { minRankLevel: 5 },
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_faction_a',
        text: '向副书记A靠拢',
        label: 'A',
        effects: {
          stats: { impression: 10, risk: 5 },
          hidden: { faction: -20, orgScore: 5, network: 8 },
          statExplanations: {
            impression: '副书记A认为你识时务，拉你进了核心圈',
            risk: '站队意味着你在B系那里已经"被登记"',
          },
        },
        consequence: '你通过一次饭局传达了自己的倾向。副书记A的人点头说"记住了"。副书记B从此见到你只是礼貌性点头。',
        narrativeTags: ['faction_a_aligned'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { impression: 8 }, hidden: { faction: -10 } },
          description: '一年半后，副书记A提拔了一批人，你在名单里——但副书记B恰好也升了一级，日后的日子，你得小心了。',
        },
      },
      {
        id: 'dp_faction_b',
        text: '向副书记B靠拢',
        label: 'B',
        effects: {
          stats: { impression: 10, risk: 5 },
          hidden: { faction: 20, orgScore: 5, network: 8 },
          statExplanations: {
            impression: '副书记B认为你识时务',
            risk: '站队意味着你在A系那里已经"被登记"',
          },
        },
        consequence: '你选择了副书记B，对方表示"有机会会想到你的"。之后副书记A在一次会议上对你的发言没有给任何回应。',
        narrativeTags: ['faction_b_aligned'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { impression: 8 }, hidden: { faction: 10 } },
          description: '副书记B的圈子里你站稳了脚跟，但当A系在某次人事讨论中否决了你的一项提案，你明白代价来了。',
        },
      },
      {
        id: 'dp_faction_neutral',
        text: '保持中立，两边都不明确表态',
        label: 'C',
        effects: {
          stats: { risk: 8, impression: -5 },
          hidden: { mentality: -5, burnout: 8 },
          statExplanations: {
            risk: '两边都不满意，随时可能成为牺牲品',
            impression: '两位副书记都觉得你不可靠',
          },
        },
        consequence: '你用含糊的话应付了两边。表面上什么都没发生，但两边的人开始在背后叫你"骑墙派"。你知道，这条路走不了太久。',
        narrativeTags: ['faction_neutral_stance'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { risk: 8 }, hidden: { orgScore: -5 } },
          description: '一年后机构调整，两个派系各拿了一批名额，没有一个位置留给你。你的名字出现在了"暂不考虑"的那一列。',
        },
      },
    ],
  },

  // P6: 媒体危机
  {
    id: 'daily_power_media',
    title: '关于媒体采访事项的请示',
    category: 'daily',
    description: '一位自称是省级媒体记者的人联系上了你，说是"正在做一组基层治理专题报道，想采访你们部门"。但你的联系人悄悄告诉你，这个记者之前写过几篇揭露地方政府问题的深度稿，"他来不是为了夸你的"。你翻了翻，他要关注的正是去年你分管的那个项目，有一些执行细节当时有争议。一边是群众知情权，一边是单位形象——更要命的是，分管你的副局长说："这件事，你自己拿主意。"',
    triggerCondition: { minRankLevel: 5 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_media_open',
        text: '接受采访，开放透明',
        label: 'A',
        roll: {
          successRate: 0.4,
          relevantStat: 'political',
          successEffects: {
            stats: { popularity: 15, political: 8, impression: -5, achievement: 6 },
            hidden: { mentality: 8, orgScore: 5 },
            statExplanations: {
              popularity: '公众认为你敢于面对媒体，好感度上升',
              impression: '上级认为你"不请示就接受采访"不够稳重',
            },
          },
          failureEffects: {
            stats: { risk: 15, impression: -12, popularity: -5 },
            hidden: { discipline: 8 },
            statExplanations: {
              risk: '采访内容被断章取义，引发舆论风波',
              impression: '上级认为你捅了娄子，追究责任',
            },
          },
          successText: '报道出来，角度客观公正，你的回应被引用为"干部敢于担当"的正面案例，上级没有追究——甚至悄悄称赞。',
          failureText: '报道出来，重点落在了那些执行争议上，单位被推上了舆论风口。副局长第二天叫你谈话，语气冰冷。',
        },
        consequence: '你选择了直面媒体。结果如何，取决于那位记者的立场。',
        narrativeTags: ['media_open_response'],
      },
      {
        id: 'dp_media_block',
        text: '以"单位程序"为由婉拒采访',
        label: 'B',
        effects: {
          stats: { risk: -5, popularity: -8, impression: 5 },
          hidden: { discipline: -3, mentality: -5 },
          statExplanations: {
            risk: '暂时避开了舆论风险',
            popularity: '公众觉得政府在回避，形象受损',
          },
        },
        consequence: '记者吃了闭门羹，在社交媒体上发了一条"某部门拒绝采访"。阅读量不高，但点赞的人不少。',
        narrativeTags: ['media_blocked'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { popularity: -5 }, hidden: { discipline: 3 } },
          description: '三个月后，那位记者换了个切入点，写了一篇分析稿，"拒绝采访"作为开头被引用，阅读量破了十万。',
        },
      },
      {
        id: 'dp_media_redirect',
        text: '把记者引导到"正面成果"上',
        label: 'C',
        effects: {
          stats: { impression: 8, popularity: 3, achievement: 3 },
          hidden: { burnout: 5, mentality: 3 },
          statExplanations: {
            impression: '上级认为你处置得体，善于公关',
            popularity: '公众看到了一些实际成果',
          },
        },
        consequence: '你提前准备了一套数据和案例，把采访引导到了成绩部分。记者按要求写了一篇中规中矩的正面报道。争议的那部分，他没有放弃，只是还没发。',
        narrativeTags: ['media_managed'],
        isEasiestChoice: true,
      },
    ],
  },

  // P7: 物色接班人
  {
    id: 'daily_power_successor',
    title: '关于干部培养工作的系统安排',
    category: 'daily',
    description: '你在这个位置坐了几年，上面开始有意无意地提示：要"注意梯队建设"，要"带好年轻人"。你明白这话的意思——是时候开始物色接班人了。科里有两个年轻人：小陈，能力强，想法多，但有点锋芒毕露，有时会让你下不了台；小吴，踏实肯干，服从性好，但缺乏独当一面的气魄。你还有一个选项：向外借调一个你信任的人来接手。',
    triggerCondition: { minRankLevel: 6 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_successor_capable',
        text: '培养小陈，选有能力的人',
        label: 'A',
        effects: {
          stats: { achievement: 8, teamwork: 3, impression: -3 },
          hidden: { orgScore: 8, mentality: 5, network: 5 },
          statExplanations: {
            achievement: '有能力的接班人让工作延续性更好',
            impression: '上级认为你有气度，但小陈日后可能抢你风头',
          },
        },
        consequence: '你开始刻意让小陈接触更多重要工作。他很快就证明了自己——有时甚至比你更出色。你意识到，真正的"传承"需要放下自我。',
        narrativeTags: ['successor_capable_choice'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { achievement: 5 }, hidden: { orgScore: 10 } },
          description: '小陈顺利成长，接手了你的工作。上级在一次考核中提到你"善于培养干部，有领导格局"——这句话，含金量很高。',
        },
      },
      {
        id: 'dp_successor_loyal',
        text: '培养小吴，选忠诚的人',
        label: 'B',
        effects: {
          stats: { teamwork: 8, impression: 3 },
          hidden: { faction: 5, network: 3, mentality: 3 },
          statExplanations: {
            teamwork: '忠诚的接班人保证了工作的平稳过渡',
            impression: '上级觉得你的班子稳定，没有麻烦',
          },
        },
        consequence: '你选了小吴。他认真、可靠，把你的思路完整延续了下去。但两年后，外界开始觉得这个科室"缺乏创新"。',
        narrativeTags: ['successor_loyal_choice'],
        isEasiestChoice: true,
      },
      {
        id: 'dp_successor_external',
        text: '向外部借调信任的人',
        label: 'C',
        effects: {
          stats: { impression: 5, teamwork: -5, risk: 5 },
          hidden: { network: 8, faction: 3 },
          statExplanations: {
            impression: '上级认为你有资源调动能力',
            teamwork: '科里的老人觉得你不信任自己人',
          },
        },
        consequence: '你运作了一个借调指标，从系统外调来了一位熟人。科里的老同志表面配合，背后各有说法。但你信任的人就位了。',
        narrativeTags: ['successor_external_choice'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { hidden: { network: 5, faction: 5 } },
          description: '借调的人在你离开后站稳了脚跟，成了你在这个部门的"眼睛"。有消息说，上面正在研究你的下一步安排。',
        },
      },
    ],
  },

  // P8: 政策落地的代价
  {
    id: 'daily_power_legacy',
    title: '关于推进重大改革政策落地工作的通报',
    category: 'daily',
    description: '你花了两年时间推动的一项改革政策，终于到了正式落地的时候。方案经过了层层审批，从上到下都签了字。但实际执行中，有人来找你——一位老干部代表，说这个政策会让三十多户长期依赖补贴的困难家庭失去现有保障，虽然新政策整体上更"科学"，但过渡期的安置问题没解决好。"你是拍板的人，"他说，"你得管。"',
    triggerCondition: { minRankLevel: 6 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_legacy_adjust',
        text: '暂停推进，增加过渡期安置方案',
        label: 'A',
        effects: {
          stats: { popularity: 12, achievement: -5, impression: -3 },
          hidden: { mentality: 10, orgScore: 3 },
          statExplanations: {
            popularity: '受影响群众感到被照顾，口碑上升',
            achievement: '政策推进时间延迟，指标受影响',
          },
        },
        consequence: '你叫停了强推，重新讨论过渡期安置。上级有些不满你"拖进度"，但你睡得着觉。',
        narrativeTags: ['legacy_humane_adjustment'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { popularity: 8, achievement: 3 }, hidden: { orgScore: 5 } },
          description: '调整后的政策在全省被评为"以人为本的改革典范"，你的名字出现在了官方总结材料里。',
        },
      },
      {
        id: 'dp_legacy_push',
        text: '按计划推进，相信政策整体正确',
        label: 'B',
        effects: {
          stats: { achievement: 8, impression: 5, popularity: -10 },
          hidden: { mentality: -8, orgScore: 5 },
          statExplanations: {
            achievement: '政策按时推进，上级满意',
            popularity: '受影响群众有怨言，评价下降',
          },
        },
        consequence: '政策如期落地，你完成了任务指标。但三十多户家庭的问题没有解决，其中有几个人去上访了。',
        narrativeTags: ['legacy_rigid_push'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { risk: 8, popularity: -5 }, hidden: { discipline: 5 } },
          description: '上访事件被省里信访办记录在案，你收到了一封要求"书面说明情况"的函件。你开始理解，"政绩"和"口碑"有时是两回事。',
        },
      },
      {
        id: 'dp_legacy_coordinate',
        text: '协调民政部门，寻求联合解决方案',
        label: 'C',
        effects: {
          stats: { achievement: 4, popularity: 6, teamwork: 6, impression: 3 },
          hidden: { burnout: 8, network: 5 },
          statExplanations: {
            achievement: '政策推进同时解决了遗留问题',
            teamwork: '跨部门协作增强了系统能力',
          },
        },
        consequence: '你花了一个月协调了三个部门，给那三十多户家庭争取了过渡补贴。政策也没有完全停下来，只是慢了些。',
        narrativeTags: ['legacy_coordinated_solution'],
        isEasiestChoice: true,
      },
    ],
  },

  // P9: 被要求背锅
  {
    id: 'daily_power_sacrifice',
    title: '关于某专项工作责任认定的内部研究',
    category: 'daily',
    description: '上面出了一个问题——一笔经费的使用被省级审计指出"流程不规范"。问题本身不大，但上面需要有人出来承担责任，写一份"情况说明"，认下"管理疏漏"。你的上级找你谈话，话说得很隐晦，但意思很清楚：你是分管负责人，这顶帽子戴在你头上最合适。"你年轻，影响不大，以后还有机会。"他说。但你知道，档案里一旦有这个记录，有些门会悄悄关上。',
    triggerCondition: { minRankLevel: 5 },
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_sacrifice_accept',
        text: '接受，写情况说明承担责任',
        label: 'A',
        effects: {
          stats: { impression: 10, risk: -8 },
          hidden: { orgScore: 8, mentality: -12 },
          statExplanations: {
            impression: '领导认为你识大体，欠你一个人情',
          },
        },
        consequence: '你签了那份说明。领导说"以后有机会补偿你"。你不知道这句话值多少，但知道档案里多了一条记录。',
        narrativeTags: ['scapegoat_accepted'],
        delayedConsequence: {
          monthsLater: 24,
          effects: { stats: { impression: 8 }, hidden: { orgScore: 5 } },
          description: '两年后，一次提拔机会，你的名字最终出现在名单上，据说领导内部力挺了你。那份情，还了。但那条记录，还在档案里。',
        },
      },
      {
        id: 'dp_sacrifice_refuse',
        text: '拒绝，提出问题是系统性的',
        label: 'B',
        effects: {
          stats: { impression: -15, risk: 5, political: 5 },
          hidden: { mentality: 10, orgScore: -8, discipline: 5 },
          statExplanations: {
            impression: '领导认为你不识好歹，开始疏远',
            political: '展现了原则性，下属认为你有担当',
          },
        },
        consequence: '你提出了系统性问题，把上级也牵涉了进去。领导沉默了很久，说"你想清楚了再决定"。你说想清楚了。之后很长时间，你的工作没有任何新进展。',
        narrativeTags: ['scapegoat_refused'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { risk: 8 }, hidden: { orgScore: -5 } },
          description: '一年过去，审计问题被"妥善处理"了，但没有人再提补偿。你在这个岗位上继续做事，只是少了一些晋升机会出现在你面前。',
        },
      },
      {
        id: 'dp_sacrifice_negotiate',
        text: '谈条件：接受，但要换一个承诺',
        label: 'C',
        roll: {
          successRate: 0.5,
          relevantStat: 'political',
          successEffects: {
            stats: { impression: 5, risk: -5 },
            hidden: { orgScore: 5, network: 5, mentality: -5 },
            statExplanations: {
              impression: '领导认可你的谈判能力，记住了你',
            },
          },
          failureEffects: {
            stats: { impression: -10, risk: 8 },
            hidden: { orgScore: -5, mentality: -8 },
            statExplanations: {
              impression: '领导认为你在要挟，非常不满',
              risk: '情况被传出去，你被贴上了"不好管"的标签',
            },
          },
          successText: '领导沉默了片刻，说："下次调整，优先考虑你。"你明白这是体制内的口头契约——不完全可信，但也不是没有分量。',
          failureText: '领导脸色变了，说："你这是在威胁我？"你意识到，火候没把握好，谈判彻底破裂了。',
        },
        consequence: '你选择了用利益换利益，结果取决于你对这位领导的判断。',
        narrativeTags: ['scapegoat_negotiated'],
      },
    ],
  },

  // P10: 劝退式安排
  {
    id: 'daily_power_retire_offer',
    title: '关于干部退出机制及后续安排的研究',
    category: 'daily',
    description: '一位老同事约你喝茶，绕了一大圈后，说出了真正的话："上面有些想法，觉得你在这个位置已经很久了，考虑让你换个地方，一个清闲的单位，正处待遇不变，压力会小很多。"你听明白了，这是一次有礼貌的"劝退"。你今年五十三，还有七年才到退休年龄。如果接受，这七年就基本和实权无缘了；如果拒绝，接下来可能面对各种压力——或者有一个微小可能，上面只是在试探。',
    triggerCondition: { minRankLevel: 6 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    choices: [
      {
        id: 'dp_retire_accept',
        text: '接受，好聚好散',
        label: 'A',
        effects: {
          stats: { health: 10, impression: 5, achievement: -10 },
          hidden: { family: 15, burnout: -20, mentality: 5 },
          statExplanations: {
            health: '压力减小，身体开始恢复',
            achievement: '离开核心岗位，政绩产出大幅下降',
          },
        },
        consequence: '你点了点头，说"服从组织安排"。去了一个挂名的参事室，有独立办公室，没有实际工作。第一个月，你睡得很好。',
        narrativeTags: ['retire_accepted'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { mentality: -5, family: 10 } },
          description: '半年后，你开始感到一种新的空虚。曾经的同事遇到你，问候还是热情的，但不再就重要事务征求你的意见。你想起年轻时的抱负，只是淡淡地笑了。',
        },
      },
      {
        id: 'dp_retire_resist',
        text: '拒绝，表示还想在一线继续干',
        label: 'B',
        roll: {
          successRate: 0.35,
          relevantStat: 'political',
          successEffects: {
            stats: { impression: 8, achievement: 5, risk: 3 },
            hidden: { orgScore: 5, mentality: 8 },
            statExplanations: {
              impression: '上面看到你还有干劲，重新考量',
              risk: '不服从安排本身就是一种风险',
            },
          },
          failureEffects: {
            stats: { impression: -12, risk: 10 },
            hidden: { orgScore: -8, burnout: 10, mentality: -10 },
            statExplanations: {
              impression: '上面认为你不识时务，开始边缘化你',
              risk: '明着对抗组织意图，风险显著上升',
            },
          },
          successText: '你表达了想继续在一线工作的意愿，并提交了一份详细的下一步工作规划。上面重新讨论了一次，结果是：暂时留任。',
          failureText: '你的拒绝让上面感到意外。一周后，你分管的几项工作被悄悄移交给了别人，没有人告知你原因。',
        },
        consequence: '你选择了抗争，结果取决于上面对你还有多少耐心。',
        narrativeTags: ['retire_resisted'],
      },
      {
        id: 'dp_retire_counter',
        text: '提出自己想去的位置，主动谈判',
        label: 'C',
        effects: {
          stats: { impression: 3, achievement: -3, risk: 5 },
          hidden: { network: 8, burnout: 5, mentality: 3 },
          statExplanations: {
            impression: '上面觉得你有想法，但也不那么好打发',
            risk: '主动要职位本身就是有风险的行为',
          },
        },
        consequence: '你说出了一个具体的位置，解释了自己去那里能做什么。老同事沉默了一下，说："我帮你传话。"结果如何，要等一段时间。',
        narrativeTags: ['retire_negotiated'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { impression: 5 }, hidden: { network: 5, orgScore: 3 } },
          description: '三个月后有了回音：你提出的那个位置没有，但有一个相近的，问你要不要。你想了想，接了。至少是你自己选择的。',
        },
      },
    ],
  },

  // ==========================================
  // 季节性/节日事件（每月一个）
  // ==========================================

  // S1: 1月 — 春节前年终收尾和拜年安排
  {
    id: 'season_spring_festival',
    title: '关于春节前年度工作收尾的统筹安排',
    category: 'daily',
    description: '离春节还有两周，单位里的气氛开始浮动起来。年终材料还差几份，各路拜年短信已经在打草稿。科长催着大家"把手头的活收个尾"，同时悄悄问你：今年怎么给上面拜年？',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { month: 1 },
    choices: [
      {
        id: 's1_write',
        text: '认真写年终总结，节前交清',
        label: 'A',
        effects: {
          stats: { impression: 6, achievement: 4, health: -3 },
          hidden: { burnout: 10, family: -5 },
          statExplanations: { impression: '材料交得又快又好，领导满意', achievement: '年终总结体现了一年的工作成果' },
        },
        consequence: '你熬了两个晚上，节前顺利把材料交清。领导说了声"辛苦了"，然后让你过个好年。',
        narrativeTags: ['year_end_diligent'],
      },
      {
        id: 's1_greet',
        text: '先拟好拜年短信，再收尾工作',
        label: 'B',
        effects: {
          stats: { impression: 4, popularity: 3 },
          hidden: { network: 3, burnout: 5 },
        },
        consequence: '你花了一个上午研究拜年措辞，对不同级别的领导各用了不同句式。工作也收尾了，人缘也维护了。',
        narrativeTags: ['guanxi_maintained'],
      },
      {
        id: 's1_holiday',
        text: '先把年货买了，工作节后再说',
        label: 'C',
        effects: {
          stats: { impression: -4, health: 5 },
          hidden: { family: 8, mentality: 5 },
        },
        consequence: '你提前请了两天假处理家事。领导皱了皱眉，没说什么。同事帮你压着一些材料到节后。',
        isEasiestChoice: true,
        narrativeTags: ['family_first'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
  },

  // S2: 2月 — 春节假期回来，同事们分享年味
  {
    id: 'season_new_year_back',
    title: '关于节后上班第一天的工作衔接',
    category: 'daily',
    description: '春节假期结束，大家拖着行李陆续回来。茶水间里人声鼎沸，同事们互问"年过得怎么样"。有人晒了红包，有人带了家乡特产，还有人在聊相亲的故事。你刚落座，就收到了一堆节后积压的邮件。',
    triggerCondition: { month: 2 },
    choices: [
      {
        id: 's2_socialize',
        text: '先和同事叙叙旧再处理工作',
        label: 'A',
        effects: {
          stats: { popularity: 4, teamwork: 3, health: -2 },
          hidden: { burnout: 3, mentality: 5 },
        },
        consequence: '你跟着大家聊了一个上午，收获了几颗糖和一个土特产。下午才打开电脑，发现邮件比昨天又多了几十封。',
        narrativeTags: ['social_connected'],
      },
      {
        id: 's2_work',
        text: '直接开始处理节后积压工作',
        label: 'B',
        effects: {
          stats: { impression: 5, achievement: 3, ability: 2 },
          hidden: { burnout: 8 },
          statExplanations: { impression: '节后第一个进入状态的人是你' },
        },
        consequence: '你把积压邮件一封封处理完，领导经过时看了你一眼，说了句"不错"。',
        narrativeTags: ['work_first'],
      },
      {
        id: 's2_share',
        text: '带上家乡特产，分享年味',
        label: 'C',
        effects: {
          stats: { popularity: 6, teamwork: 4 },
          hidden: { family: 3, network: 2 },
        },
        consequence: '你拎来了一袋家乡特产，同事们都来抢。办公室里弥漫着节日的余温，大家今天都心情不错。',
        isEasiestChoice: true,
        narrativeTags: ['gift_culture'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
  },

  // S3: 3月 — 两会期间的政治学习和表态
  {
    id: 'season_two_sessions',
    title: '关于认真学习贯彻两会精神的通知',
    category: 'daily',
    description: '全国两会正在召开，单位下发了学习通知。科室要求每人写一份学习体会，科长还说要在周会上"谈感想"。同事们私下嘀咕："又要写一堆没用的东西。"',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { month: 3 },
    choices: [
      {
        id: 's3_genuine',
        text: '认真写，结合工作实际谈体会',
        label: 'A',
        effects: {
          stats: { political: 6, impression: 4, ability: 2 },
          hidden: { orgScore: 3, burnout: 5 },
          statExplanations: { political: '把两会精神和岗位结合，显示政治素养' },
        },
        consequence: '你写了三页纸，把政策热词和本部门工作结合起来。领导在全科表扬了你的学习态度。',
        narrativeTags: ['political_active'],
      },
      {
        id: 's3_copy',
        text: '参考网上模板，凑合交差',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { burnout: 2 },
        },
        consequence: '你找了篇范文改了改名字交上去，领导没细看，就这么过了。',
        isEasiestChoice: true,
        narrativeTags: ['going_through_motions'],
      },
      {
        id: 's3_speak',
        text: '在周会上积极发言表态',
        label: 'C',
        effects: {
          stats: { political: 5, impression: 5, popularity: -2 },
          hidden: { orgScore: 5, mentality: -3 },
          statExplanations: { popularity: '同事觉得你太爱表现', impression: '领导喜欢积极发言的' },
        },
        consequence: '你在周会上滔滔不绝讲了十分钟，领导频频点头。会后有同事对你翻了个白眼。',
        narrativeTags: ['political_performative'],
      },
    ],
    triggerWeight: 8,
    maxTriggerCount: 1,
  },

  // S4: 4月 — 单位春游/团建的组织难题
  {
    id: 'season_spring_trip',
    title: '关于组织春季团建活动的工作方案',
    category: 'daily',
    description: '轮到你们科室负责组织今年的单位春游。预算有限，时间也紧，但大家的期望值不低。有人要去周边景区，有人要搞烧烤，有人说去年的团建太无聊了"今年必须整点新花样"。',
    triggerCondition: { month: 4 },
    choices: [
      {
        id: 's4_creative',
        text: '策划一个有创意的主题团建',
        label: 'A',
        effects: {
          stats: { popularity: 6, teamwork: 5, impression: 3, health: -3 },
          hidden: { burnout: 10, network: 3 },
          statExplanations: { popularity: '活动搞得好，大家都说你有才' },
        },
        consequence: '你花了两周策划了一个"闯关竞赛+露营"的团建。活动当天大家都玩嗨了，领导特意表扬了组织工作。',
        narrativeTags: ['team_organizer'],
      },
      {
        id: 's4_safe',
        text: '选个大家都能接受的常规方案',
        label: 'B',
        effects: {
          stats: { teamwork: 3, impression: 2 },
          hidden: { burnout: 5 },
        },
        consequence: '你订了郊区农家乐，烧烤+采摘。没人说好，但也没人说不好。活动顺顺当当结束了。',
        isEasiestChoice: true,
      },
      {
        id: 's4_push',
        text: '把任务分配给其他同事',
        label: 'C',
        effects: {
          stats: { popularity: -3, teamwork: -3, impression: -2 },
          hidden: { burnout: -5 },
        },
        consequence: '你以"最近太忙"为由，把大部分策划工作推给了同事。团建那天有人问"这是谁组织的"，没人提你的名字。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },

  // S5: 5月 — 五一假期值班安排争夺战
  {
    id: 'season_labor_day',
    title: '关于五一劳动节假期值班安排的通知',
    category: 'daily',
    description: '五一五天长假，单位需要安排值班，科室里的气氛顿时微妙起来。有人已经提前订好了机票，有人说家里有老人要照顾，有人悄悄找科长说"我这几年都值班了"。科长把目光投向了你。',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { month: 5 },
    choices: [
      {
        id: 's5_volunteer',
        text: '主动报名值班',
        label: 'A',
        effects: {
          stats: { impression: 7, teamwork: 4 },
          hidden: { family: -8, mentality: -3, burnout: 5 },
          statExplanations: { impression: '主动承担，领导觉得你识大体' },
        },
        consequence: '你主动说"我来吧"。科长如释重负，其他同事投来感激的目光。假期里你在空荡荡的办公室里刷了五天手机。',
        narrativeTags: ['duty_volunteered'],
      },
      {
        id: 's5_negotiate',
        text: '提出轮流值班方案',
        label: 'B',
        effects: {
          stats: { ability: 3, teamwork: 3, popularity: 2 },
        },
        consequence: '你建议每人值一天，照样过节。科长觉得合理，其他人也觉得公平。你只值了一天，剩下四天溜了。',
      },
      {
        id: 's5_excuse',
        text: '找理由推掉值班',
        label: 'C',
        effects: {
          stats: { impression: -4, teamwork: -3 },
          hidden: { family: 5, mentality: 5 },
        },
        consequence: '你说家里有事。科长皱了皱眉，没有追问。假期你去了一趟亲戚家，心里有些过意不去。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
  },

  // S6: 6月 — 年中工作总结和半年考核
  {
    id: 'season_mid_year',
    title: '关于上半年工作总结和半年度考核的通知',
    category: 'daily',
    description: '六月底，单位启动半年考核。每个人要提交工作总结，并接受科室内部评议。今年上半年你的成绩单如何，此刻将被放大审视。科长私下说："这次考核结果影响年底评优。"',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { month: 6 },
    choices: [
      {
        id: 's6_detail',
        text: '仔细梳理，写份有料的总结',
        label: 'A',
        effects: {
          stats: { impression: 5, ability: 3, achievement: 4 },
          hidden: { burnout: 8, orgScore: 3 },
          statExplanations: { impression: '总结写得详实，领导对你刮目相看', achievement: '把上半年的成果系统整理了一遍' },
        },
        consequence: '你花了三天写了一份图文并茂的总结，把每个项目都梳理得清清楚楚。科长在会上专门表扬了你的认真态度。',
        narrativeTags: ['self_review_diligent'],
      },
      {
        id: 's6_modest',
        text: '如实填写，不夸大也不缩水',
        label: 'B',
        effects: {
          stats: { impression: 3, political: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '你按实际情况写了总结，简洁明了。同事们的总结都夸大了不少，你的显得朴实无华。',
      },
      {
        id: 's6_rush',
        text: '草草应付，总结交个差',
        label: 'C',
        effects: {
          stats: { impression: -3, achievement: -2 },
          hidden: { orgScore: -2 },
        },
        consequence: '你用了半天拼凑了一份，提交的时候发现格式都不对。科长让你重新做，你硬着头皮又改了一版。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
  },

  // S7: 7月 — 防汛抗灾紧急动员
  {
    id: 'season_flood',
    title: '关于做好防汛抗灾工作的紧急通知',
    category: 'daily',
    description: '连日暴雨，上级发来防汛动员令，要求各单位立即成立工作专班。科长点名："你去驻守防汛一线，至少七天。"家里孩子刚放暑假，你刚订好的家庭旅行计划一下子打了水漂。',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { month: 7 },
    choices: [
      {
        id: 's7_frontline',
        text: '服从安排，立即奔赴一线',
        label: 'A',
        effects: {
          stats: { impression: 8, political: 5, achievement: 5, health: -5 },
          hidden: { burnout: 15, family: -10, orgScore: 5 },
          statExplanations: { impression: '一线经历加分，领导认可你的奉献精神', political: '关键时刻冲上去，政治分数高' },
        },
        consequence: '你收拾行囊去了一线，七天七夜在抢险现场。回来之后又黑又瘦，但单位给你报了个先进。',
        narrativeTags: ['disaster_relief', 'sacrifice_family'],
        delayedConsequence: {
          monthsLater: 2,
          effects: { hidden: { orgScore: 5 } },
          description: '两个月后，防汛工作总结表彰会上，你的名字出现在通报表扬的名单里。',
        },
      },
      {
        id: 's7_coordinate',
        text: '在后方做好协调和保障工作',
        label: 'B',
        effects: {
          stats: { impression: 4, ability: 3, achievement: 3 },
          hidden: { burnout: 5 },
        },
        consequence: '你留在机关做协调，负责物资调度和信息上报。虽然没到一线，但工作也很关键。',
      },
      {
        id: 's7_sick',
        text: '以身体不适为由申请留守',
        label: 'C',
        effects: {
          stats: { impression: -6, political: -4 },
          hidden: { orgScore: -5, family: 5 },
        },
        consequence: '你说最近身体不太好，科长皱着眉头让别人顶上去了。这件事被同事们记住了很久。',
        narrativeTags: ['duty_evaded'],
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
  },

  // S8: 8月 — 高温慰问和酷暑中的工作
  {
    id: 'season_heat',
    title: '关于做好高温天气期间工作的通知',
    category: 'daily',
    description: '连续多日高温预警，气温突破40度。领导让你去下属街道送慰问品，还要顺带"了解一下基层实际情况"。一箱绿豆汤和几条毛巾，跑七个点，下午三点出发。',
    triggerCondition: { month: 8 },
    choices: [
      {
        id: 's8_careful',
        text: '认真走访，记录基层实际情况',
        label: 'A',
        effects: {
          stats: { popularity: 6, achievement: 4, ability: 3, health: -4 },
          hidden: { network: 4, burnout: 8 },
          statExplanations: { popularity: '深入基层，群众感受到诚意' },
        },
        consequence: '你顶着烈日走完了全部七个点，拍了照片，记了笔记。回来后写了一份两千字的调研报告，领导说"有心了"。',
        narrativeTags: ['grassroots_contact'],
      },
      {
        id: 's8_quick',
        text: '走走过场，完成任务就好',
        label: 'B',
        effects: {
          stats: { popularity: 2, achievement: 1 },
          hidden: { burnout: 3 },
        },
        consequence: '你开着车快速跑完了各点，拍了几张照片，两小时搞定。回来喝了杯冷饮，通知领导"走访完了"。',
        isEasiestChoice: true,
      },
      {
        id: 's8_delegate',
        text: '让司机和助手去，自己协调',
        label: 'C',
        effects: {
          stats: { impression: -3, popularity: -3 },
          hidden: { mentality: 5 },
        },
        consequence: '你留在办公室吹空调，让人代劳。事后基层反映"来的人不认识，问啥都不清楚"，领导那里有些意见。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },

  // S9: 9月 — 国庆前的维稳和庆祝准备
  {
    id: 'season_national_day',
    title: '关于做好国庆节前维稳及庆祝活动筹备工作',
    category: 'daily',
    description: '国庆节前夕，上面下来了两项任务：一是做好维稳排查，二是组织单位参加庆祝活动。两件事都要在同一天完成，你需要决定先把精力放在哪边。',
    triggerCondition: { month: 9 },
    choices: [
      {
        id: 's9_security',
        text: '优先做好维稳排查工作',
        label: 'A',
        effects: {
          stats: { political: 6, impression: 4, risk: -3 },
          hidden: { orgScore: 4, discipline: -3 },
          statExplanations: { political: '政治任务完成扎实，体现纪律意识' },
        },
        consequence: '你把维稳工作做得滴水不漏，提交了详细的排查报告。庆祝活动那边稍微仓促了点，但政治任务过关了。',
        narrativeTags: ['political_vigilant'],
      },
      {
        id: 's9_celebrate',
        text: '认真组织庆祝活动',
        label: 'B',
        effects: {
          stats: { popularity: 5, teamwork: 4, impression: 3 },
          hidden: { network: 3 },
        },
        consequence: '你把庆祝活动办得热热闹闹，单位在活动上出镜率很高。维稳那边交了份简单报告，没出什么事。',
        narrativeTags: ['celebration_organized'],
      },
      {
        id: 's9_both',
        text: '两头兼顾，各干各的',
        label: 'C',
        effects: {
          stats: { impression: 2, health: -3, achievement: 2 },
          hidden: { burnout: 12 },
        },
        consequence: '你同时跑两条线，忙到头晕。两件事都完成了，但哪件都没做到最好。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
  },

  // S10: 10月 — 国庆假期的值班和出游
  {
    id: 'season_golden_week',
    title: '关于国庆黄金周期间工作安排的说明',
    category: 'daily',
    description: '黄金周第一天，朋友圈里全是旅游照片。你的手机却响了——是单位群通知"假期保持联系，随时准备回来"。你本来计划带家人出去玩，机票已经订好了。',
    triggerCondition: { month: 10 },
    choices: [
      {
        id: 's10_go',
        text: '带家人出发，随时保持联系',
        label: 'A',
        effects: {
          stats: { health: 5, popularity: 1 },
          hidden: { family: 10, mentality: 8, burnout: -5 },
        },
        consequence: '你出发了，把手机调成静音，该看的还是看了。五天后回来整个人精神多了，领导也没有打电话过来。',
        isEasiestChoice: true,
        narrativeTags: ['family_first'],
      },
      {
        id: 's10_stay',
        text: '放弃出行，在城里待命',
        label: 'B',
        effects: {
          stats: { impression: 5 },
          hidden: { family: -8, mentality: -5 },
          statExplanations: { impression: '假期随时在线，领导放心' },
        },
        consequence: '你没有出门，窝在家里刷剧。单位确实来了两次任务，你第一时间处理了。孩子问"为什么不去玩"，你不知道怎么回答。',
        narrativeTags: ['duty_prioritized'],
        delayedConsequence: {
          monthsLater: 1,
          effects: { hidden: { family: -3 } },
          description: '节后孩子跟外公外婆抱怨：我们家从来不旅游。',
        },
      },
      {
        id: 's10_cancel',
        text: '退了机票，提前安排好工作',
        label: 'C',
        effects: {
          stats: { impression: 4, ability: 2 },
          hidden: { family: -5, network: 2 },
        },
        consequence: '你退了机票，把可能的工作都提前布置好了。假期里单位没找你，但家人有些失望。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },

  // S11: 11月 — 年底冲刺，各项指标要达标
  {
    id: 'season_year_end_push',
    title: '关于年度工作指标冲刺完成的工作部署',
    category: 'daily',
    description: '距离年底还有两个月，科室的几项核心指标完成率还差得远。科长召集会议，要求大家"全力以赴冲刺"。看着那张红绿相间的指标完成进度表，你盘算着自己负责的那一块能怎么推进。',
    speaker: '科长',
    speakerTitle: '直属领导',
    triggerCondition: { month: 11 },
    choices: [
      {
        id: 's11_push',
        text: '超常加班，全力冲刺指标',
        label: 'A',
        effects: {
          stats: { achievement: 8, impression: 5, health: -5 },
          hidden: { burnout: 15, family: -8 },
          statExplanations: { achievement: '年底冲刺到位，指标亮眼' },
        },
        consequence: '你连续三周每天工作到深夜。指标完成了，科室年终考核排了前列。但你瘦了五斤，黑眼圈加深了不少。',
        narrativeTags: ['year_end_sprint', 'overtime_accepted'],
      },
      {
        id: 's11_smart',
        text: '找准突破口，重点突破关键指标',
        label: 'B',
        effects: {
          stats: { achievement: 6, ability: 4, impression: 3 },
          hidden: { burnout: 8 },
          statExplanations: { ability: '聪明地选择最有效的突破路径' },
        },
        consequence: '你分析了各项指标的难易程度，优先攻克了分值最高的几个。整体完成率提升明显，科长说你"有脑子"。',
        narrativeTags: ['strategic_thinking'],
      },
      {
        id: 's11_excuse',
        text: '汇报困难，争取降低指标要求',
        label: 'C',
        effects: {
          stats: { impression: -4, achievement: -2 },
          hidden: { mentality: 3 },
        },
        consequence: '你向科长汇报了各种客观困难，希望调整指标。科长沉默了一会儿，说："困难大家都有。"',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 7,
    maxTriggerCount: 1,
  },

  // S12: 12月 — 年终总结、述职报告和互评
  {
    id: 'season_annual_review',
    title: '关于开展年度述职测评工作的通知',
    category: 'daily',
    description: '一年的最后一个月，单位进入年终考核模式。每个人要写述职报告，参加互评打分，还要接受领导谈话。办公室里弥漫着一股既焦虑又期待的气氛——年终奖和评优名额就要揭晓了。',
    triggerCondition: { month: 12 },
    choices: [
      {
        id: 's12_report',
        text: '认真写述职，大方展示成果',
        label: 'A',
        effects: {
          stats: { impression: 6, achievement: 5, political: 3 },
          hidden: { orgScore: 4, burnout: 6 },
          statExplanations: { impression: '述职材料扎实，领导看到了你的价值', achievement: '把一年的成果梳理清楚了' },
        },
        consequence: '你把一年的工作梳理成图文并茂的述职PPT，在述职会上讲了十五分钟。领导评语是"成绩突出，有担当"。',
        narrativeTags: ['year_end_review_excellent'],
      },
      {
        id: 's12_mutual',
        text: '在互评中策略性地给同事打分',
        label: 'B',
        effects: {
          stats: { teamwork: -2, popularity: 2, impression: 2 },
          hidden: { network: 3, faction: 5 },
          statExplanations: { teamwork: '互评打分带有主观性，关系变微妙' },
        },
        consequence: '你仔细研究了互评策略，对关系好的多给几分，对竞争关系的少给几分。结果你的综合排名不错，但有人察觉了。',
        narrativeTags: ['office_politics'],
      },
      {
        id: 's12_humble',
        text: '低调述职，实事求是',
        label: 'C',
        effects: {
          stats: { political: 2, popularity: 3 },
          hidden: { mentality: 5 },
        },
        consequence: '你的述职报告简短朴实，没有夸大也没有修饰。同事们私下说"这人实在"，但在竞争评优中你有些吃亏。',
        isEasiestChoice: true,
        narrativeTags: ['honest_report'],
      },
    ],
    triggerWeight: 8,
    maxTriggerCount: 1,
  },
]
