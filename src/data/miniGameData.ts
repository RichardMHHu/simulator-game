// ==========================================
// v2.2: Mini-game data — Expanded content for all mini-games
// ==========================================

import type { SwipeCardData, FaceReadingData } from '../types/events'
import type {
  DocWritingData,
  ToastScenario,
  ProofreadSet,
  SeatingScenarioData,
} from './miniGameTypes'

// Re-export types for convenience
export type { DocWritingData, ToastScenario, ProofreadSet, SeatingScenarioData }

// ==========================================
// SWIPE CARDS
// ==========================================

export const SWIPE_CARDS: SwipeCardData[] = [
  {
    text: '同事请你帮忙写总结',
    leftLabel: '婉拒', rightLabel: '帮忙',
    leftEffects: { stats: { teamwork: -2 } },
    rightEffects: { stats: { teamwork: 3, achievement: -1 }, hidden: { burnout: 5 } },
    leftPreview: '同事有些失望', rightPreview: '花了一小时帮忙',
  },
  {
    text: '领导让你周末加班',
    leftLabel: '有事推掉', rightLabel: '没问题',
    leftEffects: { stats: { impression: -4 }, hidden: { family: 5, mentality: 3 } },
    rightEffects: { stats: { impression: 4, achievement: 3 }, hidden: { burnout: 10, family: -5 } },
    leftPreview: '领导脸色不太好', rightPreview: '又一个没有的周末',
  },
  {
    text: '有人请你转发通知',
    leftLabel: '太忙了', rightLabel: '马上转',
    leftEffects: { stats: { popularity: -1 } },
    rightEffects: { stats: { popularity: 1 } },
    leftPreview: '举手之劳都不帮', rightPreview: '顺手的事',
  },
  {
    text: '实习生问你问题',
    leftLabel: '让他自己查', rightLabel: '耐心指导',
    leftEffects: { stats: { popularity: -2 }, hidden: { mentality: 2 } },
    rightEffects: { stats: { popularity: 3, teamwork: 2 }, hidden: { burnout: 3 } },
    leftPreview: '实习生有些委屈', rightPreview: '教了半小时',
  },
  {
    text: '同事邀请参加婚礼',
    leftLabel: '随个份子不去', rightLabel: '到场祝贺',
    leftEffects: { stats: { popularity: -2 } },
    rightEffects: { stats: { popularity: 3, teamwork: 2 }, hidden: { family: -2 } },
    leftPreview: '面子上过得去', rightPreview: '吃了顿好的',
  },
  {
    text: '领导让你代表科室发言',
    leftLabel: '推荐别人', rightLabel: '接受任务',
    leftEffects: { stats: { impression: -3, teamwork: 2 } },
    rightEffects: { stats: { impression: 5, political: 2 }, hidden: { burnout: 5 } },
    leftPreview: '领导有些不悦', rightPreview: '压力山大但是机会',
  },
  {
    text: '有人请你签字盖章',
    leftLabel: '走正规流程', rightLabel: '帮个忙盖了',
    leftEffects: { stats: { popularity: -2 }, hidden: { discipline: -2 } },
    rightEffects: { stats: { popularity: 2, risk: 3 }, hidden: { discipline: 3 } },
    leftPreview: '对方嫌你死板', rightPreview: '省事但有风险',
  },
  {
    text: '培训报名最后一天',
    leftLabel: '算了不去', rightLabel: '赶紧报名',
    leftEffects: { stats: { achievement: 1 }, hidden: { burnout: -3 } },
    rightEffects: { stats: { ability: 3, achievement: -1 }, hidden: { burnout: 2 } },
    leftPreview: '省了两天时间', rightPreview: '又要挤时间了',
  },
  {
    text: '同事请你帮忙搬办公室',
    leftLabel: '腰不好', rightLabel: '搭把手',
    leftEffects: { stats: { teamwork: -1 } },
    rightEffects: { stats: { teamwork: 2, popularity: 2, health: -1 } },
    leftPreview: '找了个借口', rightPreview: '出了一身汗',
  },
  {
    text: '领导问你能不能出差',
    leftLabel: '家里有事', rightLabel: '随时可以',
    leftEffects: { stats: { impression: -3 }, hidden: { family: 5 } },
    rightEffects: { stats: { impression: 3, achievement: 2 }, hidden: { family: -5, burnout: 5 } },
    leftPreview: '领导点点头', rightPreview: '收拾行李吧',
  },
  {
    text: '有人推荐你入党',
    leftLabel: '暂时不考虑', rightLabel: '积极申请',
    leftEffects: { stats: { political: -3 } },
    rightEffects: { stats: { political: 5, impression: 2 }, hidden: { burnout: 3 } },
    leftPreview: '错过了机会', rightPreview: '开始写思想汇报',
  },
  {
    text: '同事想跟你换值班',
    leftLabel: '不太方便', rightLabel: '可以换',
    leftEffects: { stats: { teamwork: -1 } },
    rightEffects: { stats: { teamwork: 2, popularity: 1 }, hidden: { family: -3 } },
    leftPreview: '同事有些不高兴', rightPreview: '人情账又多一笔',
  },
  {
    text: '上级要求写心得体会',
    leftLabel: '网上抄一篇', rightLabel: '认真写',
    leftEffects: { stats: { political: 1, risk: 2 } },
    rightEffects: { stats: { political: 3, ability: 2 }, hidden: { burnout: 5 } },
    leftPreview: '五分钟搞定', rightPreview: '花了一晚上',
  },
  {
    text: '食堂阿姨请你帮忙搬菜',
    leftLabel: '赶时间', rightLabel: '帮一下',
    leftEffects: { stats: { popularity: -1 } },
    rightEffects: { stats: { popularity: 3, health: -1 } },
    leftPreview: '匆匆走过', rightPreview: '阿姨多给你打了菜',
  },
  {
    text: '领导让你组织会议',
    leftLabel: '推说没经验', rightLabel: '接下来',
    leftEffects: { stats: { impression: -4 } },
    rightEffects: { stats: { impression: 3, ability: 2, teamwork: 2 }, hidden: { burnout: 8 } },
    leftPreview: '领导很失望', rightPreview: '又多了一件事',
  },
]

// ==========================================
// FACE READING SCENARIOS (expanded from 5 to 15)
// ==========================================

export const FACE_READING_SCENARIOS: FaceReadingData[] = [
  // --- Original 5 scenarios ---
  {
    npcName: '领导',
    scenario: '你敲门进了领导办公室汇报工作。领导放下手中的笔，看了你一眼。',
    expressions: [
      { browAngle: -10, mouthCurve: 0.2, eyeDirection: 'center', attitude: 'approve' },
      { browAngle: 15, mouthCurve: -0.3, eyeDirection: 'down', attitude: 'disapprove' },
      { browAngle: 5, mouthCurve: 0, eyeDirection: 'left', attitude: 'hesitate' },
    ],
    choices: [
      {
        text: '直接汇报重点成绩',
        correctForAttitude: 'approve',
        effects: { stats: { impression: 5, achievement: 2 } },
        wrongEffects: { stats: { impression: -3 } },
      },
      {
        text: '先承认不足再说进展',
        correctForAttitude: 'disapprove',
        effects: { stats: { impression: 4, political: 2 } },
        wrongEffects: { stats: { impression: -2, political: -1 } },
      },
      {
        text: '试探性地问领导意见',
        correctForAttitude: 'hesitate',
        effects: { stats: { impression: 3, political: 3 } },
        wrongEffects: { stats: { impression: -1 } },
      },
    ],
  },
  {
    npcName: '同事',
    scenario: '一位同事午饭后找到你，欲言又止的样子。',
    expressions: [
      { browAngle: 5, mouthCurve: -0.2, eyeDirection: 'down', attitude: 'hesitate' },
      { browAngle: -5, mouthCurve: 0.4, eyeDirection: 'center', attitude: 'testing' },
    ],
    choices: [
      {
        text: '主动问怎么了',
        correctForAttitude: 'hesitate',
        effects: { stats: { teamwork: 4, popularity: 3 } },
        wrongEffects: { stats: { teamwork: 1 } },
      },
      {
        text: '等对方先开口',
        correctForAttitude: 'testing',
        effects: { stats: { political: 3 }, hidden: { network: 3 } },
        wrongEffects: { stats: { teamwork: -2 } },
      },
      {
        text: '装作没注意到',
        correctForAttitude: 'approve',
        effects: { stats: { popularity: -3 } },
        wrongEffects: { stats: { popularity: -3 } },
      },
    ],
  },
  {
    npcName: '考核组长',
    scenario: '年终考核谈话，考核组长翻看着你的材料。',
    expressions: [
      { browAngle: 0, mouthCurve: 0.3, eyeDirection: 'center', attitude: 'approve' },
      { browAngle: 10, mouthCurve: -0.1, eyeDirection: 'right', attitude: 'testing' },
    ],
    choices: [
      {
        text: '自信地介绍工作亮点',
        correctForAttitude: 'approve',
        effects: { stats: { impression: 4, achievement: 3 } },
        wrongEffects: { stats: { impression: -3, popularity: -2 } },
      },
      {
        text: '谦虚地说还有不足',
        correctForAttitude: 'testing',
        effects: { stats: { political: 4, impression: 2 } },
        wrongEffects: { stats: { impression: -1 } },
      },
      {
        text: '按材料照本宣科',
        correctForAttitude: 'hesitate',
        effects: { stats: { impression: 1 } },
        wrongEffects: { stats: { impression: -1 } },
      },
    ],
  },
  {
    npcName: '派系前辈',
    scenario: '一位派系前辈在走廊拦住你，笑着拍你肩膀。',
    expressions: [
      { browAngle: -5, mouthCurve: 0.5, eyeDirection: 'center', attitude: 'testing' },
      { browAngle: 0, mouthCurve: 0.1, eyeDirection: 'left', attitude: 'hesitate' },
    ],
    choices: [
      {
        text: '热情回应，表示愿意多走动',
        correctForAttitude: 'testing',
        effects: { stats: { impression: 2 }, hidden: { faction: 10, network: 5 } },
        wrongEffects: { stats: { risk: 3 }, hidden: { faction: 5 } },
      },
      {
        text: '礼貌但保持距离',
        correctForAttitude: 'hesitate',
        effects: { stats: { political: 2 }, hidden: { faction: -3 } },
        wrongEffects: { stats: { popularity: -2 } },
      },
      {
        text: '直接问有什么事',
        correctForAttitude: 'disapprove',
        effects: { stats: { ability: 2 } },
        wrongEffects: { stats: { impression: -3 }, hidden: { network: -5 } },
      },
    ],
  },
  {
    npcName: '竞争对手',
    scenario: '晋升评议前，一位竞争对手在电梯里跟你搭话。',
    expressions: [
      { browAngle: -5, mouthCurve: 0.6, eyeDirection: 'center', attitude: 'testing' },
      { browAngle: 10, mouthCurve: 0, eyeDirection: 'right', attitude: 'disapprove' },
    ],
    choices: [
      {
        text: '大方聊天，不露锋芒',
        correctForAttitude: 'testing',
        effects: { stats: { political: 3, teamwork: 2 } },
        wrongEffects: { stats: { impression: -2 } },
      },
      {
        text: '暗示自己的优势',
        correctForAttitude: 'disapprove',
        effects: { stats: { impression: 3 }, hidden: { network: -3 } },
        wrongEffects: { stats: { popularity: -3, teamwork: -2 } },
      },
      {
        text: '客气点头，快步离开',
        correctForAttitude: 'hesitate',
        effects: { hidden: { mentality: 3 } },
        wrongEffects: { stats: { teamwork: -1 } },
      },
    ],
  },

  // --- New 10 scenarios ---

  // Scenario 6: 纪检组谈话
  {
    npcName: '纪检组长',
    scenario: '纪检组找你谈话，组长坐在对面，桌上摆着一本记录本，正看着你。',
    expressions: [
      { browAngle: 12, mouthCurve: -0.2, eyeDirection: 'center', attitude: 'testing' },
      { browAngle: -3, mouthCurve: 0.1, eyeDirection: 'right', attitude: 'hesitate' },
      { browAngle: 18, mouthCurve: -0.4, eyeDirection: 'down', attitude: 'disapprove' },
    ],
    choices: [
      {
        text: '主动说明情况，如实汇报',
        correctForAttitude: 'testing',
        effects: { stats: { political: 5, impression: 3 }, hidden: { discipline: 5 } },
        wrongEffects: { stats: { risk: 3 } },
      },
      {
        text: '先听清楚问什么再开口',
        correctForAttitude: 'hesitate',
        effects: { stats: { political: 4 }, hidden: { discipline: 3 } },
        wrongEffects: { stats: { impression: -2 } },
      },
      {
        text: '表明自己一贯清廉自律',
        correctForAttitude: 'disapprove',
        effects: { stats: { political: 3, impression: 2 } },
        wrongEffects: { stats: { risk: 5, impression: -3 } },
      },
    ],
  },

  // Scenario 7: 新领导第一次见面
  {
    npcName: '新局长',
    scenario: '新局长上任第一天，在走廊里和大家一一打招呼，轮到你了。',
    expressions: [
      { browAngle: -8, mouthCurve: 0.5, eyeDirection: 'center', attitude: 'approve' },
      { browAngle: 3, mouthCurve: 0.1, eyeDirection: 'left', attitude: 'testing' },
      { browAngle: 0, mouthCurve: 0, eyeDirection: 'down', attitude: 'hesitate' },
    ],
    choices: [
      {
        text: '简洁自我介绍，递上名片',
        correctForAttitude: 'approve',
        effects: { stats: { impression: 5, political: 2 } },
        wrongEffects: { stats: { impression: 1 } },
      },
      {
        text: '提起之前听说领导的政绩',
        correctForAttitude: 'testing',
        effects: { stats: { impression: 4, political: 3 }, hidden: { network: 3 } },
        wrongEffects: { stats: { impression: -2, risk: 2 } },
      },
      {
        text: '表态愿意多向领导学习',
        correctForAttitude: 'hesitate',
        effects: { stats: { impression: 3, political: 2 } },
        wrongEffects: { stats: { impression: -1 } },
      },
    ],
  },

  // Scenario 8: 去兄弟单位拜访
  {
    npcName: '兄弟单位主任',
    scenario: '你代表单位去兄弟局拜访，对方主任热情迎接，说了几句客套话后，看向你。',
    expressions: [
      { browAngle: -5, mouthCurve: 0.6, eyeDirection: 'center', attitude: 'testing' },
      { browAngle: 5, mouthCurve: 0.2, eyeDirection: 'right', attitude: 'approve' },
      { browAngle: 2, mouthCurve: -0.1, eyeDirection: 'left', attitude: 'hesitate' },
    ],
    choices: [
      {
        text: '说明来意，提出合作意向',
        correctForAttitude: 'testing',
        effects: { stats: { political: 4, ability: 2 }, hidden: { network: 5 } },
        wrongEffects: { stats: { impression: -2 } },
      },
      {
        text: '先夸对方单位的工作成绩',
        correctForAttitude: 'approve',
        effects: { stats: { popularity: 4, impression: 3 }, hidden: { network: 4 } },
        wrongEffects: { stats: { impression: -1 } },
      },
      {
        text: '等对方先说，摸清意图',
        correctForAttitude: 'hesitate',
        effects: { stats: { political: 3 }, hidden: { network: 2 } },
        wrongEffects: { stats: { teamwork: -2 } },
      },
    ],
  },

  // Scenario 9: 退休老领导来串门
  {
    npcName: '退休老局长',
    scenario: '退休多年的老局长来单位串门，路过你工位，停下来打量你。',
    expressions: [
      { browAngle: -5, mouthCurve: 0.4, eyeDirection: 'center', attitude: 'approve' },
      { browAngle: 8, mouthCurve: 0, eyeDirection: 'down', attitude: 'hesitate' },
      { browAngle: 2, mouthCurve: 0.2, eyeDirection: 'left', attitude: 'testing' },
    ],
    choices: [
      {
        text: '起身问好，主动倒茶',
        correctForAttitude: 'approve',
        effects: { stats: { popularity: 5, impression: 3 }, hidden: { network: 4 } },
        wrongEffects: { stats: { popularity: 1 } },
      },
      {
        text: '起身问好，简单寒暄',
        correctForAttitude: 'hesitate',
        effects: { stats: { popularity: 3, impression: 2 } },
        wrongEffects: { stats: { popularity: -1 } },
      },
      {
        text: '聊起老领导当年的政绩',
        correctForAttitude: 'testing',
        effects: { stats: { popularity: 4, political: 3 }, hidden: { network: 5 } },
        wrongEffects: { stats: { risk: 2, impression: -2 } },
      },
    ],
  },

  // Scenario 10: 评议会投票暗示
  {
    npcName: '老科长',
    scenario: '评议会开始前，老科长走过你身边，压低声音说了句话，然后意味深长地看着你。',
    expressions: [
      { browAngle: -3, mouthCurve: 0.3, eyeDirection: 'right', attitude: 'testing' },
      { browAngle: 10, mouthCurve: -0.1, eyeDirection: 'center', attitude: 'disapprove' },
      { browAngle: 0, mouthCurve: 0.1, eyeDirection: 'left', attitude: 'hesitate' },
    ],
    choices: [
      {
        text: '会意点头，心领神会',
        correctForAttitude: 'testing',
        effects: { stats: { political: 4 }, hidden: { faction: 8, network: 3 } },
        wrongEffects: { stats: { risk: 4 } },
      },
      {
        text: '装作没明白，含糊应对',
        correctForAttitude: 'disapprove',
        effects: { stats: { political: 3, impression: 2 } },
        wrongEffects: { stats: { impression: -3 }, hidden: { faction: -5 } },
      },
      {
        text: '明确表示按原则投票',
        correctForAttitude: 'hesitate',
        effects: { stats: { political: 2 }, hidden: { discipline: 5, faction: -10 } },
        wrongEffects: { stats: { impression: -2 }, hidden: { faction: -8 } },
      },
    ],
  },

  // Scenario 11: 食堂排队时被领导搭话
  {
    npcName: '副局长',
    scenario: '食堂打饭排队，副局长忽然站到你旁边，随口问你最近忙什么。',
    expressions: [
      { browAngle: -5, mouthCurve: 0.3, eyeDirection: 'center', attitude: 'approve' },
      { browAngle: 3, mouthCurve: 0.1, eyeDirection: 'right', attitude: 'testing' },
    ],
    choices: [
      {
        text: '简明说说手头项目，顺带提成效',
        correctForAttitude: 'approve',
        effects: { stats: { impression: 5, achievement: 2 } },
        wrongEffects: { stats: { impression: 1 } },
      },
      {
        text: '先问领导最近关注什么工作',
        correctForAttitude: 'testing',
        effects: { stats: { political: 4, impression: 3 }, hidden: { network: 3 } },
        wrongEffects: { stats: { impression: -1 } },
      },
      {
        text: '说很忙但没说具体什么',
        correctForAttitude: 'hesitate',
        effects: { stats: { impression: 1 } },
        wrongEffects: { stats: { impression: -3 } },
      },
    ],
  },

  // Scenario 12: 上级下来检查
  {
    npcName: '上级处长',
    scenario: '上级单位下来检查，处长正在听科室汇报，突然把目光转向你，点名让你补充。',
    expressions: [
      { browAngle: 0, mouthCurve: 0.2, eyeDirection: 'center', attitude: 'approve' },
      { browAngle: 8, mouthCurve: -0.2, eyeDirection: 'down', attitude: 'disapprove' },
      { browAngle: 5, mouthCurve: 0, eyeDirection: 'right', attitude: 'testing' },
    ],
    choices: [
      {
        text: '补充具体数字和亮点案例',
        correctForAttitude: 'approve',
        effects: { stats: { impression: 5, ability: 3 } },
        wrongEffects: { stats: { impression: -2 } },
      },
      {
        text: '说明还存在的问题和改进方向',
        correctForAttitude: 'disapprove',
        effects: { stats: { political: 4, impression: 3 } },
        wrongEffects: { stats: { impression: -3, risk: 2 } },
      },
      {
        text: '表示全力支持处领导的工作部署',
        correctForAttitude: 'testing',
        effects: { stats: { political: 3, impression: 2 } },
        wrongEffects: { stats: { ability: -2 } },
      },
    ],
  },

  // Scenario 13: 向主任借人手
  {
    npcName: '科室主任',
    scenario: '你去找主任，希望借调一名同事帮你赶项目，主任放下电话，面色复杂地看着你。',
    expressions: [
      { browAngle: 10, mouthCurve: -0.3, eyeDirection: 'center', attitude: 'disapprove' },
      { browAngle: 5, mouthCurve: 0, eyeDirection: 'left', attitude: 'hesitate' },
      { browAngle: -3, mouthCurve: 0.2, eyeDirection: 'right', attitude: 'testing' },
    ],
    choices: [
      {
        text: '先说项目重要性，再提借人要求',
        correctForAttitude: 'disapprove',
        effects: { stats: { ability: 4, impression: 2 } },
        wrongEffects: { stats: { impression: -3, teamwork: -2 } },
      },
      {
        text: '表示自己已尽力，实在需要支援',
        correctForAttitude: 'hesitate',
        effects: { stats: { teamwork: 3, impression: 2 } },
        wrongEffects: { stats: { impression: -2 } },
      },
      {
        text: '提出事后会好好感谢',
        correctForAttitude: 'testing',
        effects: { stats: { popularity: 3 }, hidden: { network: 3 } },
        wrongEffects: { stats: { risk: 3, impression: -2 } },
      },
    ],
  },

  // Scenario 14: 开会时领导的眼神
  {
    npcName: '主任',
    scenario: '全体会议上，你刚发完言，主任盯着你看了几秒，整个会议室很安静。',
    expressions: [
      { browAngle: -8, mouthCurve: 0.4, eyeDirection: 'center', attitude: 'approve' },
      { browAngle: 12, mouthCurve: -0.3, eyeDirection: 'down', attitude: 'disapprove' },
      { browAngle: 5, mouthCurve: 0.1, eyeDirection: 'right', attitude: 'hesitate' },
    ],
    choices: [
      {
        text: '保持眼神接触，微微点头',
        correctForAttitude: 'approve',
        effects: { stats: { impression: 5, political: 2 } },
        wrongEffects: { stats: { impression: -2 } },
      },
      {
        text: '补充说"以上是个人不成熟的想法"',
        correctForAttitude: 'disapprove',
        effects: { stats: { political: 4, impression: 2 } },
        wrongEffects: { stats: { impression: -3 } },
      },
      {
        text: '主动问主任有无补充指示',
        correctForAttitude: 'hesitate',
        effects: { stats: { political: 3, impression: 3 } },
        wrongEffects: { stats: { impression: 1 } },
      },
    ],
  },

  // Scenario 15: 被领导叫去谈心
  {
    npcName: '局长',
    scenario: '局长把你单独叫进办公室，说要"随便聊聊"。他泡了杯茶推到你面前，然后沉默地看着你。',
    expressions: [
      { browAngle: -5, mouthCurve: 0.3, eyeDirection: 'center', attitude: 'testing' },
      { browAngle: 8, mouthCurve: 0.1, eyeDirection: 'right', attitude: 'approve' },
      { browAngle: 2, mouthCurve: -0.1, eyeDirection: 'left', attitude: 'hesitate' },
    ],
    choices: [
      {
        text: '主动汇报思想动态和工作情况',
        correctForAttitude: 'testing',
        effects: { stats: { political: 5, impression: 4 }, hidden: { network: 5 } },
        wrongEffects: { stats: { impression: -2 } },
      },
      {
        text: '表达对单位工作的忠诚与热情',
        correctForAttitude: 'approve',
        effects: { stats: { political: 4, impression: 3 } },
        wrongEffects: { stats: { impression: 1 } },
      },
      {
        text: '先感谢领导关心，等局长开口',
        correctForAttitude: 'hesitate',
        effects: { stats: { political: 3, impression: 2 } },
        wrongEffects: { stats: { impression: -1 } },
      },
    ],
  },
]

// ==========================================
// DOCUMENT WRITING DATA (5 themes, 4 blanks each)
// ==========================================

export const DOC_WRITING_SETS: DocWritingData[] = [
  // Set 1: 工作总结
  {
    title: '××单位年度工作总结',
    scenario: '年底了，你被交代写科室年度工作总结，领导要求明天上午交。',
    blanks: [
      {
        context: '今年以来，科室在局党委的正确领导下，坚持以习近平新时代中国特色社会主义思想为指导，__________，扎实推进各项工作任务落实。',
        options: ['努力拼搏，全力以赴', '深入学习贯彻党的二十大精神', '认真履行职责，完成各项指标', '加班加点，任劳任怨'],
        correctIndex: 1,
        explanation: '工作总结开头必须体现政治站位，要将思想指引放在首位，"深入学习贯彻党的二十大精神"是标准表述。',
      },
      {
        context: '在项目推进方面，我科室__________，确保了重点任务按时序推进。',
        options: ['全体同志拼命工作', '建立了台账管理机制，实行挂图作战', '克服重重困难', '积极性很高，效果显著'],
        correctIndex: 1,
        explanation: '"台账管理""挂图作战"是公文中描述项目管理的规范用语，体现制度性和可量化性。',
      },
      {
        context: '下一步，我科室将进一步__________，努力开创工作新局面。',
        options: ['加油干，争取更好的成绩', '压实责任、强化措施、狠抓落实', '认真完成上级布置的任务', '积极探索新方法'],
        correctIndex: 1,
        explanation: '"压实责任、强化措施、狠抓落实"是公文收尾的标准三段式，显示严谨的工作态度。',
      },
      {
        context: '总的来看，今年工作取得了较好成绩，但也存在一些__________，需要在今后工作中认真改进。',
        options: ['失误和错误', '问题和不足', '缺陷和遗憾', '失职和渎职'],
        correctIndex: 1,
        explanation: '"问题和不足"是公文中最常用的自我评价表达，措辞恰当，不轻不重。',
      },
    ],
  },

  // Set 2: 请示报告
  {
    title: '关于申请专项经费的请示',
    scenario: '科室需要申请一笔专项经费，你负责起草请示报告。',
    blanks: [
      {
        context: '现将有关情况__________，恳请领导审阅并批示。',
        options: ['说明如下', '报告如下', '汇报如下', '呈报如下'],
        correctIndex: 1,
        explanation: '请示报告的固定套语是"报告如下"，体现正式行文规范；"呈报"过于古板，"说明"层级感不足。',
      },
      {
        context: '申请上述经费，主要用于__________，具体使用方案另附清单。',
        options: ['开展工作', '保障工作正常开展所需', '完成任务', '日常使用'],
        correctIndex: 1,
        explanation: '"保障工作正常开展所需"是经费申请的规范表述，体现合规性和必要性，避免措辞过于笼统。',
      },
      {
        context: '以上请示，妥否，__________。',
        options: ['请领导考虑', '请批准', '请批示', '请审核'],
        correctIndex: 2,
        explanation: '"请批示"是请示类公文的标准结尾，"请批准"语气过于强硬，"请批"规格较低。',
      },
      {
        context: '本请示已经科室集体讨论，__________。',
        options: ['大家一致同意', '拟同意上报', '并报科室主要负责人审核', '已征求相关部门意见'],
        correctIndex: 3,
        explanation: '请示需体现集体决策和充分沟通，"已征求相关部门意见"最能体现程序合规性。',
      },
    ],
  },

  // Set 3: 整改方案
  {
    title: '关于问题整改的工作方案',
    scenario: '上级检查发现了几个问题，你负责起草整改方案。',
    blanks: [
      {
        context: '对照检查组反馈意见，我单位__________，深刻认识到存在问题的严重性。',
        options: ['已经收到了', '高度重视，立即组织传达学习', '开会讨论了', '表示非常重视'],
        correctIndex: 1,
        explanation: '"高度重视，立即组织传达学习"是整改方案的必要开场，体现对上级指示的严肃态度。',
      },
      {
        context: '针对存在的问题，__________，全面梳理各环节存在的薄弱点。',
        options: ['召集了相关人员', '成立专项整改工作领导小组', '组织了整改', '制订了相应措施'],
        correctIndex: 1,
        explanation: '"成立专项整改工作领导小组"是整改工作的必要组织保障，体现对问题的高度重视。',
      },
      {
        context: '以上问题，我单位将__________，确保整改工作件件有着落、事事有回音。',
        options: ['尽快处理', '按时序推进，限期整改到位', '认真改正', '积极落实'],
        correctIndex: 1,
        explanation: '"按时序推进，限期整改到位"是整改方案的核心承诺，搭配"件件有着落、事事有回音"体现闭环管理。',
      },
      {
        context: '建立整改__________，防止问题反弹，形成长效管理机制。',
        options: ['制度', '长效机制', '台账', '责任制'],
        correctIndex: 1,
        explanation: '"长效机制"是整改方案的关键词，强调从制度层面根治问题，而非一时应付。',
      },
    ],
  },

  // Set 4: 调研报告
  {
    title: '关于基层治理情况的调研报告',
    scenario: '领导交你参与调研并执笔报告，要求"情况要真实，建议要有用"。',
    blanks: [
      {
        context: '本次调研采取实地走访、召开座谈会、__________等方式，全面了解基层治理现状。',
        options: ['听取汇报', '问卷调查和个别访谈相结合', '网上搜索资料', '查阅文件档案'],
        correctIndex: 1,
        explanation: '"问卷调查和个别访谈相结合"体现调研方法的多样性和科学性，是规范调研报告的常用表述。',
      },
      {
        context: '调研发现，当前基层治理还存在__________等主要问题，值得高度重视。',
        options: ['很多不好的地方', '体制机制不健全、人员力量薄弱、资金保障不足', '效率低下的情况', '管理混乱问题'],
        correctIndex: 1,
        explanation: '调研报告中的问题描述需具体、分类清晰，"体制机制—人员—资金"三维结构是标准框架。',
      },
      {
        context: '为此，建议上级部门__________，从根本上破解基层治理难题。',
        options: ['多给钱多给人', '加大政策供给，完善配套机制', '给予足够重视', '出台相关文件'],
        correctIndex: 1,
        explanation: '"加大政策供给，完善配套机制"是调研建议的标准表述，兼顾资源投入和制度建设两个维度。',
      },
      {
        context: '以上调研情况，请领导__________，不妥之处敬请批评指正。',
        options: ['好好看看', '审阅参考', '批准实施', '认真研究'],
        correctIndex: 1,
        explanation: '"审阅参考"是调研报告的谦虚结语，暗示建议层级，比"批准实施"更符合调研报告的性质。',
      },
    ],
  },

  // Set 5: 会议纪要
  {
    title: '××专题会议纪要',
    scenario: '你被安排担任本次专题会议记录员，会后要整理成正式纪要。',
    blanks: [
      {
        context: '××年××月××日，××单位在会议室召开专题会议。会议由局长主持，相关科室负责人__________。',
        options: ['全都来了', '出席了会议', '及有关人员出席', '列席了本次会议'],
        correctIndex: 2,
        explanation: '"及有关人员出席"是会议纪要出席人员的标准表述，"列席"专指非正式与会成员，需区分使用。',
      },
      {
        context: '会议__________，明确了下一步工作任务和职责分工。',
        options: ['研究了问题', '听取了各方意见，深入讨论后形成共识', '进行了讨论', '开得很顺利'],
        correctIndex: 1,
        explanation: '"听取意见、深入讨论、形成共识"是会议纪要描述讨论过程的规范三步骤。',
      },
      {
        context: '会议要求，各科室要切实增强责任感和紧迫感，__________，确保各项部署落到实处。',
        options: ['要认真干', '真抓实干，主动作为', '不能懈怠', '积极配合上级'],
        correctIndex: 1,
        explanation: '"真抓实干，主动作为"是纪要中"会议要求"部分的标准用语，铿锵有力，传达导向鲜明。',
      },
      {
        context: '本纪要经与会人员确认，自印发之日起__________。',
        options: ['开始执行', '执行', '正式生效', '遵照执行'],
        correctIndex: 3,
        explanation: '"遵照执行"是会议纪要发文用语的标准结尾，体现下级对上级决定的贯彻执行态度。',
      },
    ],
  },
]

// ==========================================
// TOAST ORDER SCENARIOS (5 banquet scenarios)
// ==========================================

export const TOAST_SCENARIOS: ToastScenario[] = [
  // Scenario 1: 接待上级检查组
  {
    scenarioName: '接待上级检查组',
    description: '上级单位检查组来访，单位安排晚宴接待。你是陪同人员，需要确定敬酒顺序。',
    people: [
      { name: '检查组组长', rank: 10, title: '上级处长（最高级别来宾）' },
      { name: '检查组副组长', rank: 8, title: '上级副处长' },
      { name: '检查组成员', rank: 5, title: '上级科员' },
      { name: '本单位局长', rank: 9, title: '东道主最高领导' },
      { name: '本单位副局长', rank: 7, title: '东道主副职' },
      { name: '科室主任', rank: 4, title: '陪同人员' },
    ],
  },

  // Scenario 2: 兄弟单位联谊
  {
    scenarioName: '兄弟单位联谊',
    description: '兄弟单位来访，双方举行联谊晚宴。需要按照礼仪依次敬酒。',
    people: [
      { name: '对方一把手', rank: 10, title: '兄弟单位局长' },
      { name: '本单位一把手', rank: 9, title: '本单位局长' },
      { name: '对方二把手', rank: 7, title: '兄弟单位副局长' },
      { name: '本单位二把手', rank: 6, title: '本单位副局长' },
      { name: '对方科长', rank: 4, title: '兄弟单位科长' },
      { name: '本单位科长', rank: 3, title: '本单位科长' },
    ],
  },

  // Scenario 3: 项目签约庆功宴
  {
    scenarioName: '项目签约庆功宴',
    description: '重要项目今日成功签约，领导请相关人员吃饭庆功。你作为项目骨干出席。',
    people: [
      { name: '分管局长', rank: 10, title: '分管副局长（主持人）' },
      { name: '合作方总经理', rank: 9, title: '企业方代表（主要嘉宾）' },
      { name: '项目负责科长', rank: 7, title: '牵头科室科长' },
      { name: '合作方项目经理', rank: 6, title: '企业项目负责人' },
      { name: '法务科长', rank: 4, title: '合同审查科室' },
    ],
  },

  // Scenario 4: 新领导欢迎宴
  {
    scenarioName: '新领导欢迎宴',
    description: '新局长上任，单位班子成员为其接风洗尘。你作为科室代表出席。',
    people: [
      { name: '新局长', rank: 10, title: '新任一把手（被欢迎人）' },
      { name: '老书记', rank: 9, title: '党委书记（主持欢迎）' },
      { name: '常务副局长', rank: 8, title: '常务副局长' },
      { name: '分管副局长', rank: 6, title: '其他副局长' },
      { name: '办公室主任', rank: 4, title: '陪同服务人员' },
    ],
  },

  // Scenario 5: 退休欢送宴
  {
    scenarioName: '退休欢送宴',
    description: '老局长光荣退休，单位班子和同事为他举办欢送宴。',
    people: [
      { name: '退休老局长', rank: 10, title: '光荣退休（主角）' },
      { name: '现任局长', rank: 9, title: '现任一把手' },
      { name: '局长老伴', rank: 8, title: '家属代表（视同贵宾）' },
      { name: '副局长', rank: 6, title: '现任副职' },
      { name: '老同事代表', rank: 4, title: '共事多年的同事' },
      { name: '年轻员工代表', rank: 2, title: '新生代代表' },
    ],
  },
]

// ==========================================
// MEETING BINGO PHRASES (expanded to 50)
// ==========================================

export const MEETING_BINGO_PHRASES: string[] = [
  // Political expressions (政治话语)
  '深入学习贯彻',
  '党的二十大精神',
  '以人民为中心',
  '高质量发展',
  '全面从严治党',
  '政治站位',
  '强化担当',
  '压实责任',

  // Work deployment terms (工作部署词)
  '狠抓落实',
  '真抓实干',
  '挂图作战',
  '台账管理',
  '督查督办',
  '闭环管理',
  '一体推进',
  '系统谋划',

  // Meeting common phrases (会议常用)
  '形成共识',
  '统一思想',
  '凝聚合力',
  '齐心协力',
  '协同配合',
  '形成合力',
  '同向发力',
  '久久为功',

  // Problem-solving words (问题导向)
  '精准施策',
  '靶向发力',
  '对症下药',
  '刀刃向内',
  '自我革命',
  '刮骨疗毒',
  '问题导向',
  '结果导向',

  // Time pressure expressions (时间紧迫)
  '时不我待',
  '只争朝夕',
  '奋发有为',
  '不负韶华',
  '砥砺前行',
  '攻坚克难',
  '爬坡过坎',
  '能力不足',

  // Leader speech patterns (领导讲话习惯)
  '这件事很重要',
  '要高度重视',
  '大家要思考',
  '我再强调一次',
  '上面有精神',
  '不能走形式',
  '要见实效',
  '按时序推进',

  // Wrap-up statements (收尾套话)
  '以上是个人意见',
  '请大家批评指正',
  '散会',
]

// ==========================================
// ELEVATOR PITCH TOPICS (8 topics)
// ==========================================

export const ELEVATOR_TOPICS = [
  // Topic 1: 汇报项目进展
  {
    question: '局长问你最近手头那个项目怎么样了。',
    options: [
      '进展挺顺利的，快完成了',
      '目前已完成三个阶段性目标，下周可以提交初步成果，请领导放心',
      '还差一些，但我们在努力',
      '最近遇到了一些困难，我们正在克服中',
    ],
    bestIndex: 1,
    worstIndex: 2,
  },

  // Topic 2: 被问工作状态
  {
    question: '副局长随口问你"最近累不累"。',
    options: [
      '特别累，好久没休假了',
      '不累不累，工作而已',
      '充实，工作有挑战但很有意义',
      '还好，家里也支持',
    ],
    bestIndex: 2,
    worstIndex: 0,
  },

  // Topic 3: 汇报困难
  {
    question: '局长看到你，问"那个事情还有什么困难吗"。',
    options: [
      '困难太多了，人手不够，经费也紧',
      '暂时没什么困难，都在掌控中',
      '有一个协调问题，我已在推进，估计本周能解决',
      '都挺好的，没有困难',
    ],
    bestIndex: 2,
    worstIndex: 0,
  },

  // Topic 4: 电梯里主动汇报
  {
    question: '恰好和局长同乘电梯，共10秒，你选择说什么。',
    options: [
      '局长好，天气真好啊',
      '局长，上次您安排的那项工作已落实，效果不错',
      '局长，我有个重要想法想向您汇报……（电梯到了没说完）',
      '局长好（然后沉默）',
    ],
    bestIndex: 1,
    worstIndex: 2,
  },

  // Topic 5: 被问职业规划
  {
    question: '分管领导问你"有没有想过以后往哪个方向发展"。',
    options: [
      '我想当官，争取早点提拔',
      '还没想好，走一步看一步吧',
      '希望在本职工作上精益求精，有机会也愿意承担更多责任',
      '想换个部门，这里不太适合我',
    ],
    bestIndex: 2,
    worstIndex: 3,
  },

  // Topic 6: 遇到自己不太熟的领导
  {
    question: '在走廊碰到一位副局长，你们不太熟，但他叫住了你，问你"在哪个科室啊"。',
    options: [
      '我在办公室，一般处理文件',
      '我是综合科的小李，主要负责统筹协调工作，您有什么需要可以找我',
      '我叫李明，入职三年了',
      '您好，我叫李明，具体负责什么我一时说不清楚',
    ],
    bestIndex: 1,
    worstIndex: 3,
  },

  // Topic 7: 被问对某项工作的看法
  {
    question: '局长突然问你"你觉得我们单位这次改革怎么样"。',
    options: [
      '我觉得问题很多，主要是……',
      '挺好的，完全支持',
      '方向是对的，执行层面还有一些细节值得关注，我也在学习适应中',
      '我一个小科员，不太好评价',
    ],
    bestIndex: 2,
    worstIndex: 0,
  },

  // Topic 8: 被问了解情况
  {
    question: '局长问你"上周那件事你知道吗，是怎么回事"。',
    options: [
      '我不知道，不是我负责的',
      '我了解一些情况，方便的话我来详细汇报一下',
      '我也听说了，好像是……（把没把握的八卦说了一堆）',
      '那件事我完全不知情',
    ],
    bestIndex: 1,
    worstIndex: 2,
  },
]

// ==========================================
// PROOFREADING SETS (5 sets, 4 errors each)
// ==========================================

export const PROOFREADING_SETS: ProofreadSet[] = [
  // Set 1: 领导讲话稿
  {
    title: '领导讲话稿校对',
    scenario: '领导明天要在大会上讲话，讲话稿刚出来，让你赶紧校对一遍。',
    errors: [
      {
        sentence: '我们要深入学习领会习近平新时代中国特色社会主义思想，把学习成果转化为推动工作的强大动力。',
        errorWord: '领会',
        correctWord: '贯彻',
        explanation: '政治文件中"学习领会"和"贯彻"搭配不同，"深入学习贯彻"是固定搭配，"领会"与"贯彻"不能在此互换。',
      },
      {
        sentence: '面对当前复杂严峻的形势，我们要保持战略定力，坚定前行。',
        errorWord: '坚定前行',
        correctWord: '坚定信心',
        explanation: '领导讲话中表达面对困难的态度，应用"坚定信心"，"坚定前行"动作意义不够准确。',
      },
      {
        sentence: '我们要以更大的责任感和紧迫感，加强推进改革工作。',
        errorWord: '加强',
        correctWord: '扎实',
        explanation: '"加强推进"是冗余搭配，"扎实推进"是公文标准用法，表述更简洁准确。',
      },
      {
        sentence: '全体干部职工要凝心聚力，共同奋斗，为单位建设做出贡献。',
        errorWord: '做出贡献',
        correctWord: '贡献力量',
        explanation: '句末宜用"贡献力量"，与前文动词结构保持一致；"做出贡献"结构略显拖沓。',
      },
    ],
  },

  // Set 2: 发文通知
  {
    title: '发文通知校对',
    scenario: '一份重要通知文件即将下发，你被安排最后把关校对。',
    errors: [
      {
        sentence: '各相关部门要按照要求，严格落实文件规定，不得擅自更改。',
        errorWord: '严格落实',
        correctWord: '严格执行',
        explanation: '"落实"多用于任务、措施，"执行"多用于文件、规定，此处"文件规定"后应用"严格执行"。',
      },
      {
        sentence: '请各单位于本月三十日之前将相关材料报送至办公室，过期不候。',
        errorWord: '过期不候',
        correctWord: '逾期不予受理',
        explanation: '"过期不候"是口语表达，正式公文应使用"逾期不予受理"，符合行文规范。',
      },
      {
        sentence: '此次检查采取听取汇报、查阅资料、深入走访等形式进行。',
        errorWord: '深入走访',
        correctWord: '实地走访',
        explanation: '公文用词要求精准，检查方式应用"实地走访"，"深入"是程度副词，与"走访"搭配偏口语化。',
      },
      {
        sentence: '如有任何问题，请及时向上级部门请示汇报。',
        errorWord: '任何问题',
        correctWord: '疑义',
        explanation: '公文中反映问题用"如有疑义"，表述更正式简洁；"任何问题"过于口语化。',
      },
    ],
  },

  // Set 3: 汇报材料
  {
    title: '汇报材料校对',
    scenario: '明天要去上级单位汇报，材料刚写好，还差最后一道校对。',
    errors: [
      {
        sentence: '我单位始终把群众满意度作为衡量工作质量的首要标准。',
        errorWord: '首要标准',
        correctWord: '第一标准',
        explanation: '"第一标准"是领导讲话和汇报材料中的规范表述；"首要标准"语义重复，"首要"即第一位的。',
      },
      {
        sentence: '通过不懈努力，我单位在以下几个方面取得了重大进展和突破。',
        errorWord: '重大进展和突破',
        correctWord: '积极进展',
        explanation: '"重大突破"是很高的成就描述，一般汇报材料不宜自夸过度，"积极进展"措辞更得体谦虚。',
      },
      {
        sentence: '我们将以此次检查为契机，不断改进和提升工作水平。',
        errorWord: '改进和提升',
        correctWord: '改进提升',
        explanation: '"改进"与"提升"意义相近，公文讲究简洁，应去掉"和"字，写成"改进提升"。',
      },
      {
        sentence: '以上工作情况，请领导批评指导。',
        errorWord: '批评指导',
        correctWord: '批评指正',
        explanation: '"批评指正"是下对上的标准谦词，"指导"有居高临下感，用于自我汇报结尾不够谦虚。',
      },
    ],
  },

  // Set 4: 活动方案
  {
    title: '活动方案校对',
    scenario: '党建活动方案明天要提交，你负责最后校对。',
    errors: [
      {
        sentence: '为深入推进党的建设工作，决定举办此次"学习强国"专题培训活动。',
        errorWord: '深入推进',
        correctWord: '深入开展',
        explanation: '"推进"偏向制度、工作层面，培训活动通常用"深入开展"，搭配更准确。',
      },
      {
        sentence: '本次活动要求全体党员积极参与，不得以任何理由推脱缺席。',
        errorWord: '推脱缺席',
        correctWord: '缺席',
        explanation: '"推脱缺席"是口语化表达，正式方案中直接说"无故缺席"或"缺席"即可，简洁准确。',
      },
      {
        sentence: '请各支部认真贯彻落实，确保活动取得实效。',
        errorWord: '贯彻落实',
        correctWord: '贯彻执行',
        explanation: '此处是对下级布置工作，"贯彻执行"强调执行方案的动作，比"贯彻落实"更贴切。',
      },
      {
        sentence: '活动结束后，各支部须于三日内提交活动总结和相片。',
        errorWord: '相片',
        correctWord: '照片',
        explanation: '"相片"是粤语习惯用法，普通话正式文件应统一使用"照片"。',
      },
    ],
  },

  // Set 5: 领导批示回复
  {
    title: '领导批示回复校对',
    scenario: '领导在材料上作了批示，你负责起草回复并校对。',
    errors: [
      {
        sentence: '收到领导批示后，我们第一时间进行了认真研究和部署。',
        errorWord: '研究和部署',
        correctWord: '研究部署',
        explanation: '"研究"与"部署"是前后相继的动作，公文中连用时去掉"和"字，写成"研究部署"更简洁规范。',
      },
      {
        sentence: '我们将以领导批示精神为指引，扎扎实实推进各项工作任务。',
        errorWord: '扎扎实实',
        correctWord: '扎实',
        explanation: '"扎扎实实"是口语强调重叠，正式公文中统一使用"扎实"，不用叠词。',
      },
      {
        sentence: '对于领导提出的意见，我们表示诚恳地接受，并将立即整改。',
        errorWord: '诚恳地接受',
        correctWord: '诚恳接受',
        explanation: '"诚恳地接受"是口语表达结构，书面语应为"诚恳接受"，去掉"地"字。',
      },
      {
        sentence: '请领导继续对我们工作给予支持和关心。',
        errorWord: '支持和关心',
        correctWord: '支持和指导',
        explanation: '下级请上级"关心"偏个人情感，正式回复中请求上级"支持和指导"更合适，强调工作层面。',
      },
    ],
  },
]

// ==========================================
// SEATING ARRANGEMENT SCENARIOS (5 scenarios)
// ==========================================

export const SEATING_SCENARIOS: SeatingScenarioData[] = [
  // Scenario 1: 领导调研座谈会
  {
    scenarioName: '调研座谈会',
    scenario: '上级领导来单位调研，主持调研座谈会',
    people: [
      { name: '调研组组长', rank: 10, title: '省厅处长' },
      { name: '本单位局长', rank: 9, title: '主要领导' },
      { name: '调研组副组长', rank: 7, title: '省厅副处长' },
      { name: '本单位副局长', rank: 6, title: '分管副局长' },
      { name: '科室主任', rank: 3, title: '业务科室' },
    ],
    seatCount: 6,
    hostSeatIndex: 2,
  },

  // Scenario 2: 签约仪式主席台
  {
    scenarioName: '项目签约仪式',
    scenario: '重大项目签约仪式，领导在主席台就座',
    people: [
      { name: '市领导', rank: 10, title: '市委常委（最高级嘉宾）' },
      { name: '合作方董事长', rank: 9, title: '企业一把手' },
      { name: '本局局长', rank: 7, title: '项目主管单位' },
      { name: '合作方总经理', rank: 6, title: '企业二把手' },
      { name: '副局长', rank: 4, title: '具体协调人' },
    ],
    seatCount: 6,
    hostSeatIndex: 3,
  },

  // Scenario 3: 汇报会议室长桌
  {
    scenarioName: '专题汇报会议',
    scenario: '科室向领导班子汇报专项工作，长桌落座',
    people: [
      { name: '局长', rank: 10, title: '一把手' },
      { name: '党委书记', rank: 9, title: '党委一把手' },
      { name: '常务副局长', rank: 7, title: '常务副职' },
      { name: '分管副局长', rank: 6, title: '业务分管副职' },
      { name: '纪委书记', rank: 5, title: '纪委负责人' },
    ],
    seatCount: 6,
    hostSeatIndex: 5,
  },

  // Scenario 4: 接待来访圆桌
  {
    scenarioName: '客人来访接待',
    scenario: '重要客人来访，在会客室圆桌落座接待',
    people: [
      { name: '主要来宾', rank: 10, title: '客方一把手' },
      { name: '副局长', rank: 8, title: '负责接待的领导' },
      { name: '来宾助理', rank: 5, title: '客方随行人员' },
      { name: '联络科长', rank: 4, title: '对口联络科室' },
      { name: '司机', rank: 1, title: '接待服务人员' },
    ],
    seatCount: 6,
    hostSeatIndex: 1,
  },

  // Scenario 5: 年终表彰大会主席台
  {
    scenarioName: '年终表彰大会主席台',
    scenario: '年终总结暨表彰大会，领导和嘉宾在主席台就座',
    people: [
      { name: '局长', rank: 10, title: '主持表彰（最高职级）' },
      { name: '上级来宾', rank: 9, title: '上级机关代表' },
      { name: '党委书记', rank: 8, title: '党委书记' },
      { name: '工会主席', rank: 5, title: '工会主席' },
      { name: '获奖代表', rank: 2, title: '先进个人代表' },
    ],
    seatCount: 6,
    hostSeatIndex: 2,
  },
]
