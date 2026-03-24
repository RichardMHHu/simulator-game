// ==========================================
// v2.0: Mini-game data — Swipe cards + Face reading scenarios
// ==========================================

import type { SwipeCardData, FaceReadingData } from '../types/events'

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

export const FACE_READING_SCENARIOS: FaceReadingData[] = [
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
]
