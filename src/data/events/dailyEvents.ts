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
]
