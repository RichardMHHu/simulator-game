// ==========================================
// v2.0: Procedural Event Generator
// Replaces the static fallback event with dynamically generated content
// ==========================================

import type { GameState } from '../types/game'
import type { GameEvent, EventChoice } from '../types/events'

interface EventFramework {
  titleTemplate: string
  descriptionTemplate: string
  choiceTemplates: Array<{
    text: string
    effects: { stats?: Record<string, number>; hidden?: Record<string, number> }
    consequence: string
  }>
}

// Helper to create typed choice templates (avoids TS inferring optional keys as undefined)
function fc(text: string, stats: Record<string, number>, consequence: string, hidden?: Record<string, number>) {
  return { text, effects: { stats, hidden }, consequence }
}

// Word banks for slot filling
const TASK_TYPES = ['写一份调研报告', '整理档案材料', '准备汇报PPT', '起草工作方案', '做一个数据统计', '编写会议纪要', '撰写信息简报', '整理政策汇编']
const INCIDENTS = ['打印机坏了', '系统崩溃了', '文件找不到了', '空调漏水了', '网络断了', '电梯停了']
const LOCATIONS = ['办公室', '会议室', '走廊', '食堂', '停车场', '大厅']
const TOPICS = ['最近的工作安排', '上面的新政策', '单位里的人事变动', '下个月的计划', '培训的事情']
const NOTIFICATIONS = ['上级来文', '会议通知', '培训安排', '考核通报', '表彰决定']
const SOURCES = ['办公室', '组织部', '纪检组', '上级单位', '兄弟单位']

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function getNpcName(state: GameState): string {
  const active = state.npcs.filter(n => n.isActive)
  if (active.length === 0) return '同事'
  return pickRandom(active).name
}

const FRAMEWORKS: ((state: GameState) => EventFramework)[] = [
  // Framework 1: NPC asks for help
  (state) => ({
    titleTemplate: '关于协助同事完成工作的请示',
    descriptionTemplate: `${getNpcName(state)}找到你，一脸为难地说："能不能帮个忙？我这边有个急活——${pickRandom(TASK_TYPES)}，今天就要交。"`,
    choiceTemplates: [
      fc('二话不说帮忙', { teamwork: 4, achievement: -2 }, '你放下手头的工作帮了他，虽然自己的进度受影响，但同事很感激。', { burnout: 8 }),
      fc('婉拒，推荐别人', { teamwork: -2 }, '你找了个理由推辞了，推荐了另一个同事帮忙。', { network: 2 }),
      fc('帮忙但提条件', { teamwork: 1 }, '你答应帮忙，但暗示以后也需要对方帮忙。人情债就是这么欠下的。', { network: 5 }),
    ],
  }),

  // Framework 2: Leader assigns urgent task
  (state) => ({
    titleTemplate: `关于${pickRandom(TASK_TYPES)}的紧急通知`,
    descriptionTemplate: `${state.leader.name}把你叫到办公室："有个急活，${pickRandom(TASK_TYPES)}，后天之前给我。"说完就低头看文件了，显然没有商量的余地。`,
    choiceTemplates: [
      fc('加班赶出来', { impression: 4, achievement: 3, health: -3 }, '你连夜加班完成了任务，领导翻了翻点点头："还行。"', { burnout: 10 }),
      fc('合理安排进度', { impression: 1, achievement: 2 }, '你调整了工作计划，按时完成了任务，质量中规中矩。', { burnout: 3 }),
      fc('找同事分担', { teamwork: 3, impression: -1 }, '你拉了两个同事一起做，效率提高了但领导觉得你一个人搞不定。', { network: 3 }),
    ],
  }),

  // Framework 3: Random incident
  (_state) => ({
    titleTemplate: `关于处理突发情况的报告`,
    descriptionTemplate: `办公室里${pickRandom(INCIDENTS)}，大家都看着你，似乎在等你拿主意。`,
    choiceTemplates: [
      fc('主动站出来解决', { ability: 3, popularity: 3 }, '你果断处理了问题，同事们纷纷点赞。', { burnout: 5 }),
      fc('打电话找后勤', { ability: 1 }, '你联系了后勤部门，问题交给专业的人处理了。'),
      fc('当没看见', { popularity: -3 }, '你假装在忙别的事情，最后还是有人处理了。', { mentality: 3 }),
    ],
  }),

  // Framework 4: Notification/news
  (_state) => ({
    titleTemplate: `${pickRandom(SOURCES)}关于${pickRandom(NOTIFICATIONS)}`,
    descriptionTemplate: `收到一份${pickRandom(SOURCES)}转来的${pickRandom(NOTIFICATIONS)}。内容和你的工作有一定关联，需要你做出回应。`,
    choiceTemplates: [
      fc('认真学习传达', { political: 3, impression: 2 }, '你仔细研读了文件，并在科室会上做了传达，展现了政治敏锐性。'),
      fc('简单浏览存档', { political: 1 }, '你草草看了一遍就放进文件柜了。'),
      fc('结合工作写心得', { political: 4, ability: 2, achievement: 2 }, '你写了一篇学习心得，被领导看到后表示赞赏。', { burnout: 5 }),
    ],
  }),

  // Framework 5: Casual NPC encounter
  (state) => ({
    titleTemplate: '关于同事交流的记录',
    descriptionTemplate: `在${pickRandom(LOCATIONS)}遇到了${getNpcName(state)}。对方跟你聊起了${pickRandom(TOPICS)}。`,
    choiceTemplates: [
      fc('认真交流意见', { teamwork: 3, popularity: 2 }, '你们聊了一会儿，增进了彼此的了解和信任。'),
      fc('敷衍几句走人', { teamwork: -1 }, '你随便应了几句就走了，对方脸上闪过一丝失望。', { mentality: 2 }),
      fc('趁机打听消息', { popularity: -1 }, '你借着聊天的机会打听了一些有用的信息。', { network: 4 }),
    ],
  }),

  // Framework 6: Meeting scenario
  (_state) => ({
    titleTemplate: '关于科室工作会议的纪要',
    descriptionTemplate: '科室开会讨论下阶段工作。领导环顾了一圈："大家都说说自己的想法。"轮到你了。',
    choiceTemplates: [
      fc('积极建言献策', { ability: 3, impression: 3, political: 1 }, '你提出了一些有建设性的意见，领导频频点头。', { burnout: 3 }),
      fc('附和领导意见', { impression: 2, political: 1, popularity: -1 }, '你表示完全赞同领导的部署，补充了几点细节。中规中矩。'),
      fc('少说多听', { political: 1 }, '你说了几句场面话就没再多说。有时候沉默也是一种智慧。', { mentality: 3 }),
      fc('提出不同看法', { ability: 4, impression: -2, popularity: 3 }, '你提出了一些不同意见。领导脸色有些不太好看，但几个同事向你投来赞许的目光。'),
    ],
  }),

  // Framework 7: Personal dilemma
  (_state) => ({
    titleTemplate: '关于工作与生活平衡的思考',
    descriptionTemplate: '又是一个加班的晚上。看着窗外的夜色，手机上有家人发来的消息："今天又不回来吃饭了？"你叹了口气。',
    choiceTemplates: [
      fc('收拾东西回家', { achievement: -2, health: 2 }, '你关上电脑回了家。家人很开心，你也觉得心里踏实了不少。', { family: 8, burnout: -10, mentality: 5 }),
      fc('再干一会儿', { achievement: 3, health: -2 }, '你回了句"快了"，然后继续埋头工作。等你抬头看时间，已经十点多了。', { family: -5, burnout: 8 }),
      fc('叫家人来单位附近吃饭', { achievement: -1, health: 1 }, '你叫家人来附近的餐厅，匆匆吃了顿饭。虽然时间不长，但聊胜于无。', { family: 5, mentality: 5 }),
    ],
  }),

  // Framework 8: Training opportunity
  (_state) => ({
    titleTemplate: '关于参加业务培训的通知',
    descriptionTemplate: '单位组织了一个为期两天的业务培训，名额有限。你看了看手头积压的工作，有些犹豫。',
    choiceTemplates: [
      fc('报名参加', { ability: 5, political: 2, achievement: -2 }, '培训收获不少，虽然落下了两天的工作。', { burnout: -5 }),
      fc('放弃，专心工作', { achievement: 3 }, '你选择了埋头苦干，把机会让给了别人。', { burnout: 3 }),
      fc('只去听感兴趣的部分', { ability: 2, achievement: -1 }, '你挑了几个感兴趣的课程听了听，剩下时间回来干活。'),
    ],
  }),

  // Framework 9: Peer competition
  (state) => ({
    titleTemplate: '关于工作评比的情况通报',
    descriptionTemplate: `科室搞了个季度工作评比，${getNpcName(state)}的成绩排在你前面。领导在会上特别表扬了几个人，但没提到你。`,
    choiceTemplates: [
      fc('暗暗较劲', { achievement: 2 }, '你心里不服气，决定下个季度一定要超过他。', { mentality: -5, burnout: 5 }),
      fc('真诚祝贺', { teamwork: 3, popularity: 2 }, '你主动恭喜了他，对方有些意外，但显然很高兴。', { mentality: 5 }),
      fc('找领导了解差距', { impression: 2, ability: 2 }, '你私下找领导请教自己的不足，领导给了一些中肯的建议。'),
    ],
  }),

  // Framework 10: External visitor
  (state) => ({
    titleTemplate: '关于接待来访事项的安排',
    descriptionTemplate: `${pickRandom(SOURCES)}的人来${state.player.department}调研，领导安排你负责接待。这是个展示的机会，但也可能出错。`,
    choiceTemplates: [
      fc('精心准备，全力接待', { impression: 4, achievement: 3, health: -2 }, '接待工作安排得井井有条，来访者赞不绝口，领导也很满意。', { burnout: 8, network: 5 }),
      fc('按流程走，不出错就行', { impression: 1, achievement: 1 }, '接待中规中矩，没出什么差错，但也没什么亮点。'),
      fc('拉上同事一起', { teamwork: 3, impression: 1 }, '你叫了几个同事帮忙，任务分担了但领导觉得你协调能力不错。', { network: 3 }),
    ],
  }),
]

const LABELS = ['A', 'B', 'C', 'D']

/**
 * Generate a procedural event based on current game state.
 * Replaces the static fallback event with varied, contextual content.
 */
export function generateProceduralEvent(state: GameState): GameEvent {
  const framework = pickRandom(FRAMEWORKS)(state)

  const choices: EventChoice[] = framework.choiceTemplates.map((ct, i) => ({
    id: `proc_choice_${Date.now()}_${i}`,
    text: ct.text,
    label: LABELS[i] || String(i + 1),
    effects: {
      stats: ct.effects.stats,
      hidden: ct.effects.hidden,
    },
    consequence: ct.consequence,
  }))

  return {
    id: `proc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: framework.titleTemplate,
    category: 'daily',
    description: framework.descriptionTemplate,
    triggerWeight: 1,
    choices,
  }
}
