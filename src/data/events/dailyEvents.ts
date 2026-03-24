// ==========================================
// A类事件：日常困境（12个）
// ==========================================

import type { GameEvent } from '../../types/events'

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

  // A2: 标点符号之战
  {
    id: 'a_punctuation_war',
    title: '关于文件校对意见的批复',
    category: 'daily',
    description: '你花了三天写的汇报材料，领导看了八遍，每次都改几个字。第八次，领导把文件扔回来："第三段第二行，这个逗号应该是顿号。改了重新印。"你深吸一口气。',
    speaker: '科长',
    speakerTitle: '直属领导',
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
  },

  // A6: 饭局邀约
  {
    id: 'a_dinner_invite',
    title: '关于外单位交流活动的请示',
    category: 'daily',
    description: '外单位的老处长打电话请你吃饭，说是"几个朋友聚聚"。你到了才发现，饭桌上还有一位做工程的企业老板，正在跟你们单位有业务往来。',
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
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // A10: 公车私用的诱惑
  {
    id: 'a_car_temptation',
    title: '关于公务用车管理的补充规定',
    category: 'daily',
    description: '暴雨之夜，孩子突然发高烧，急需去医院。打车软件显示等待时间45分钟，外面瓢泼大雨。你想起单位的公车钥匙就在你手边——你是公车管理员。',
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
    choices: [
      { id: 'a36_alert', text: '保持警醒，认真值守', label: 'A', effects: { stats: { political: 2, health: -2 }, hidden: { burnout: 5 } }, consequence: '你强撑着没睡，每小时巡视一遍。凌晨三点电话响了一次，是打错的。天亮后你像行尸走肉一样回家，但值班记录写得很完整。' },
      { id: 'a36_nap', text: '在沙发上打个盹', label: 'B', effects: { stats: { health: 1 }, hidden: { mentality: 2 } }, consequence: '你在沙发上迷迷糊糊睡了几个小时。还好什么事都没发生。第二天精神还行，但总觉得有点心虚。', isEasiestChoice: true },
      { id: 'a36_study', text: '趁机学习充电', label: 'C', effects: { stats: { ability: 3 }, hidden: { burnout: 3 } }, consequence: '你打开了一直想看但没时间看的业务资料。安静的夜晚反而效率很高。天亮的时候，你觉得这个夜班比白天上班收获更大。' },
    ],
    triggerWeight: 3,
    seasonalMonth: undefined,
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
      data: {
        phrases: [
          '高质量发展', '统筹推进', '从严从实', '守牢底线',
          '党建引领', '以人民为中心', '问题导向', '系统思维',
          '担当作为', '深化改革', '攻坚克难', '久久为功',
          '提质增效', '协调联动', '落实落细', '精准施策',
        ],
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
]
