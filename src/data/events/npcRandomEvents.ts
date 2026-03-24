// ==========================================
// v2.0-beta: NPC random interaction events
// Events triggered by NPCs proactively finding the player
// ==========================================

import type { GameEvent } from '../../types/events'

export const NPC_RANDOM_EVENTS: GameEvent[] = [
  // N1: 同事求助
  {
    id: 'n_colleague_help',
    title: '关于协助同事处理工作的请示',
    category: 'daily',
    description: '李婉清敲了敲你的桌子："能帮我个忙吗？领导让我明天前交一份材料，但我今天得去接孩子。你写材料比我好……"她的眼神里带着歉意和期待。',
    requiresNPC: 'li_wanqing',
    choices: [
      {
        id: 'n1_help',
        text: '二话不说帮忙',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3, health: -2 },
          hidden: { network: 5, burnout: 5 },
          statExplanations: { teamwork: '同事间互帮互助', popularity: '大家都说你人好' },
        },
        consequence: '你加班到晚上八点帮她写完了材料。第二天她带了你最爱喝的奶茶放在你桌上，附了一张便签："欠你一个大人情。"',
        narrativeTags: ['helped_colleague'],
      },
      {
        id: 'n1_half',
        text: '帮忙搭个框架，细节她自己填',
        label: 'B',
        effects: {
          stats: { teamwork: 2, ability: 2 },
          hidden: { network: 2 },
        },
        consequence: '你花了半小时帮她列了提纲和要点。"够了够了，剩下的我能搞定！"她感激地笑了。这是最高效的帮忙方式。',
        isEasiestChoice: true,
      },
      {
        id: 'n1_refuse',
        text: '抱歉，今天自己也忙',
        label: 'C',
        effects: {
          stats: { teamwork: -3 },
          hidden: { mentality: 3 },
        },
        consequence: '"没关系没关系，我再想想办法。"她笑着走了，但你看到她回到座位后发了好一会儿呆。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // N2: 老前辈传授经验
  {
    id: 'n_mentor_wisdom',
    title: '关于退休老干部座谈会的通知',
    category: 'emotional',
    description: '快退休的孙处长叫你去喝茶。"年轻人，我跟你说几句掏心窝子的话。"他从抽屉里拿出一包好茶，慢慢泡上。"在这个地方，有三种人走得远。你猜猜看？"',
    requiresNPC: 'sun_chuzhang',
    choices: [
      {
        id: 'n2_listen',
        text: '洗耳恭听',
        label: 'A',
        effects: {
          stats: { political: 5 },
          hidden: { network: 8, mentality: 5 },
          statExplanations: { political: '前辈的智慧让你对体制有了更深理解' },
        },
        consequence: '"第一种，会做事的。第二种，会做人的。第三种，会做人又会做事的——但这种人最危险，因为所有人都在盯着。"你若有所思。',
        narrativeTags: ['elder_wisdom'],
      },
      {
        id: 'n2_ask',
        text: '请教具体建议',
        label: 'B',
        effects: {
          stats: { ability: 3, political: 3 },
          hidden: { network: 5 },
        },
        consequence: '"别急着表现，别急着站队，别急着发表意见。"孙处长一字一顿。"记住这三个别急，你就能活到退休。"',
      },
      {
        id: 'n2_joke',
        text: '开玩笑说"我就想混到退休"',
        label: 'C',
        effects: {
          hidden: { mentality: 3 },
        },
        consequence: '孙处长笑了："别以为混日子容易，混到退休也是一种能力。"他喝了口茶："不过你还年轻，别学我。"',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // N3: 竞争对手的挑衅
  {
    id: 'n_rival_provoke',
    title: '关于工作协调会议的通知',
    category: 'fate',
    description: '在科室协调会上，钱进当着所有人的面说了一句："这个项目如果还是按某些人的老套路来做，恐怕又要返工。"虽然没点名，但所有人都知道他在说你。会议室的空气凝固了。',
    requiresNPC: 'qian_jin',
    choices: [
      {
        id: 'n3_counter',
        text: '当场用数据反驳',
        label: 'A',
        effects: {
          stats: { ability: 5, impression: 3, teamwork: -3 },
          hidden: { mentality: 5 },
          statExplanations: {
            ability: '据理力争展现了专业素养',
            impression: '有理有据让领导高看你一眼',
            teamwork: '和钱进的关系更差了',
          },
        },
        consequence: '你打开电脑调出数据："我这里有去年的对比报告，效果提升了23%。如果有更好的方案，欢迎分享。"钱进脸色一变，没有接话。',
        narrativeTags: ['stood_ground'],
      },
      {
        id: 'n3_ignore',
        text: '不接话，会后找他谈',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -3 },
        },
        consequence: '你面不改色继续开会。散会后你拦住钱进："有意见可以私下提，会上这样说不太好。"钱进笑了笑："别那么敏感嘛。"',
        isEasiestChoice: true,
      },
      {
        id: 'n3_agree',
        text: '大度地说"那请你提出新方案"',
        label: 'C',
        effects: {
          stats: { popularity: 5, impression: 2 },
          hidden: { network: 3 },
          statExplanations: {
            popularity: '大家对你的大度印象深刻',
            impression: '领导觉得你格局大',
          },
        },
        consequence: '"钱进说得对，如果有更好的方案我完全支持。"全场意外。钱进被架在那里，反而不知道说什么了。散会后好几个人偷偷给你竖拇指。',
        narrativeTags: ['graceful_response'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // N4: 同事请你当证婚人
  {
    id: 'n_wedding_witness',
    title: '关于参加同事婚礼的邀请',
    category: 'emotional',
    description: '张明远满脸喜色地走过来："我下个月结婚，想请你当伴郎/伴娘。"你有些意外——你们平时只是普通同事关系，算不上多亲近。但你知道，在单位里，这种邀请代表着一种信任。',
    requiresNPC: 'zhang_mingyuan',
    choices: [
      {
        id: 'n4_accept',
        text: '欣然接受',
        label: 'A',
        effects: {
          stats: { popularity: 5, teamwork: 3 },
          hidden: { network: 5, family: -3 },
          statExplanations: {
            popularity: '这份面子给足了',
            teamwork: '同事关系更近了一步',
          },
        },
        consequence: '婚礼那天你忙前忙后，敬酒、挡酒、搞气氛。新郎新娘都很高兴，你也认识了不少人。只是那天你爱人独自在家带孩子，事后念叨了好几天。',
      },
      {
        id: 'n4_attend',
        text: '去参加但不当伴郎/伴娘',
        label: 'B',
        effects: {
          stats: { popularity: 2, teamwork: 1 },
          hidden: { mentality: 2 },
        },
        consequence: '"太荣幸了，但那天我可能有家里的事……到场一定到场！"你委婉地调整了角色。张明远有些失望但表示理解。',
        isEasiestChoice: true,
      },
      {
        id: 'n4_refuse',
        text: '婉拒，随个大份子',
        label: 'C',
        effects: {
          stats: { popularity: -3, teamwork: -2 },
          hidden: { family: 3 },
        },
        consequence: '你找了个理由推掉了，但随了一个较大的份子。张明远脸上闪过一丝失望。从那以后，你们之间多了一层微妙的疏离。',
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // N5: 下属的小报告
  {
    id: 'n_subordinate_report',
    title: '关于部门内部管理问题的反映',
    category: 'daily',
    description: '一个年轻的下属偷偷找你："主任，有件事我不知道该不该说……"原来是你科室的另一个人上班时间长期摸鱼，还用公家电脑做私活。"我不是要告状，就是觉得这样对认真干活的人不公平。"',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'n5_investigate',
        text: '私下核实情况',
        label: 'A',
        effects: {
          stats: { ability: 3, teamwork: 2 },
          hidden: { discipline: -3 },
          statExplanations: {
            ability: '处理问题有方法',
            teamwork: '公正处理赢得尊重',
          },
        },
        consequence: '你找了个机会核实了情况，确实存在问题。你把当事人叫来谈了一次话，对方脸色煞白。之后科室的工作效率明显提升了。',
      },
      {
        id: 'n5_ignore',
        text: '让他别管闲事',
        label: 'B',
        effects: {
          stats: { teamwork: -3 },
          hidden: { mentality: -3 },
        },
        consequence: '"工作上的事我会注意的，你做好自己的就行。"年轻人失望地走了。那个摸鱼的人还是照常，科室的氛围越来越差。',
        isEasiestChoice: true,
      },
      {
        id: 'n5_escalate',
        text: '向上级汇报',
        label: 'C',
        effects: {
          stats: { political: 3, popularity: -5 },
          hidden: { discipline: -5, orgScore: 3 },
          statExplanations: {
            political: '按程序办事体现觉悟',
            popularity: '同事们觉得你"不近人情"',
          },
        },
        consequence: '你如实向领导汇报了。当事人被约谈了。但从此以后，科室里的人说话都变得小心翼翼，没人愿意跟你说心里话了。',
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 2,
  },

  // N6: 同事突然辞职
  {
    id: 'n_colleague_resign',
    title: '关于人员调动情况的内部通报',
    category: 'emotional',
    description: '午饭时候，一个平时最稳重的同事突然宣布："我辞职了，下周就走。"全桌人愣住了。他去了一家互联网公司，薪资翻了三倍。"想了很久了，再不走就来不及了。"饭桌上每个人都沉默着，各怀心事。',
    choices: [
      {
        id: 'n6_wish',
        text: '真心祝福，互留联系方式',
        label: 'A',
        effects: {
          stats: { popularity: 3 },
          hidden: { network: 5, mentality: -5 },
          statExplanations: {
            popularity: '你的真诚让人感动',
          },
        },
        consequence: '"祝你前程似锦。"你端起杯子敬了他一杯。他红了眼眶："谢谢你，以后保持联系。"回去的路上你在想：如果是你，有这个勇气吗？',
        narrativeTags: ['questioned_career'],
      },
      {
        id: 'n6_pragmatic',
        text: '问问他空出来的工作谁接',
        label: 'B',
        effects: {
          stats: { ability: 2, achievement: 2 },
          hidden: { mentality: 2 },
        },
        consequence: '他走了之后空出来一大堆活。你主动接了一部分，虽然辛苦但也多了一个被领导看到的机会。危机中总藏着机遇。',
      },
      {
        id: 'n6_envy',
        text: '暗自羡慕，考虑自己的出路',
        label: 'C',
        effects: {
          hidden: { mentality: -10 },
        },
        consequence: '那天晚上你翻了翻招聘网站，然后关掉了。你有房贷，有孩子，有编制——这些加在一起，就是你走不出去的理由。你叹了口气，继续了第二天的工作。',
        isEasiestChoice: true,
        narrativeTags: ['career_doubt'],
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // N7: 同事找你借钱
  {
    id: 'n_borrow_money',
    title: '关于个人事务的口头请求',
    category: 'daily',
    description: '一个同事拉你到楼梯间，吞吞吐吐地开口："能不能借我两万块？家里出了点事……月底就还。"你知道他最近确实不太顺，但两万块不是小数目。',
    choices: [
      {
        id: 'n7_lend',
        text: '借，同事一场',
        label: 'A',
        effects: {
          stats: { popularity: 5, teamwork: 5 },
          hidden: { network: 8 },
          statExplanations: {
            popularity: '雪中送炭的人大家都记得',
            teamwork: '患难见真情',
          },
        },
        consequence: '你转了钱。他红着眼说"记你一辈子"。一个月后他还了钱，还多塞给你两瓶好酒。从此你在单位多了一个铁杆。',
        narrativeTags: ['generous_colleague'],
      },
      {
        id: 'n7_less',
        text: '借五千，量力而行',
        label: 'B',
        effects: {
          stats: { popularity: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '"两万我也有点紧张，先借你五千应急？"他有些失望但还是收了。你心里松了口气——适度的帮助比超出能力的承诺更明智。',
        isEasiestChoice: true,
      },
      {
        id: 'n7_refuse',
        text: '抱歉，最近手头也紧',
        label: 'C',
        effects: {
          stats: { popularity: -3, teamwork: -2 },
          hidden: { mentality: -3 },
        },
        consequence: '"没关系没关系……"他匆匆走了。你知道他急需用钱，但你也有自己的考量。之后你们见面都有些尴尬。在体制内，借钱是人情，不借是道理。',
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // N8: 新来的年轻人
  {
    id: 'n_new_recruit',
    title: '关于新入职人员报到的通知',
    category: 'daily',
    description: '科室来了一个新人，刚考上的公务员，满脸都写着"我要好好干"。领导安排你带他。看着他的样子，你想起了自己刚来的时候。',
    choices: [
      {
        id: 'n8_mentor',
        text: '认真带教，传授经验',
        label: 'A',
        effects: {
          stats: { popularity: 3, teamwork: 3 },
          hidden: { network: 3, burnout: 3 },
          statExplanations: {
            popularity: '新人和老同事都看在眼里',
            teamwork: '科室有了新鲜血液',
          },
        },
        consequence: '你带他熟悉了工作流程、各科室的关系、食堂哪个窗口好吃。他很感激，逢人就说"我师父人特别好"。在这个地方，多一个"学生"就多一条路。',
        narrativeTags: ['mentor_role'],
      },
      {
        id: 'n8_basic',
        text: '教基本的就行，其他自己悟',
        label: 'B',
        effects: {
          stats: { ability: 1 },
          hidden: { mentality: 2 },
        },
        consequence: '你把该说的说了，不该说的一句没提。新人有些迷茫，但也只能自己摸索。你想：当年也没人教你，不都过来了吗。',
        isEasiestChoice: true,
      },
      {
        id: 'n8_warn',
        text: '给他讲讲"潜规则"',
        label: 'C',
        effects: {
          stats: { popularity: 2 },
          hidden: { network: 5 },
        },
        consequence: '"有些事情你慢慢就知道了——谁的话能听，谁的话要打折扣，开会坐哪个位置。"新人瞪大了眼睛。你突然觉得自己也变成了当年那个老同志。',
        narrativeTags: ['passed_wisdom'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },
]
