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

  // ============================================
  // NPC PROACTIVE EVENTS (v2.1)
  // NPCs actively seek out the player
  // ============================================

  // P1: 钱进求你帮忙（还人情）
  {
    id: 'npc_proactive_qian_favor',
    title: '关于请求协助处理工作事务的口头申请',
    category: 'fate',
    description: '钱进今天凑到你旁边，压低声音："哥/姐，有件事我要请你帮个忙。"他平时从不说"请"字——你记得清楚。原来是他需要你在一个重要评审会上为他的项目说几句话。"不是要你说假话，就是……在合适的时候提一下就行。"他笑着说，"你放心，这人情我记着。"',
    requiresNPC: 'qian_jin',
    choices: [
      {
        id: 'pq_favor_help',
        text: '答应他，在评审会上顺带一提',
        label: 'A',
        effects: {
          stats: { teamwork: 3, risk: 3 },
          hidden: { network: 8, discipline: 3 },
          statExplanations: {
            teamwork: '钱进的人情网是一种资源',
            risk: '帮他说话让你和他绑定得更深',
          },
        },
        consequence: '你在评审会上给了他的项目一句客观评价——没有夸大，但恰好在关键节点。钱进的项目通过了。散会后他给你发消息："你办的事漂亮。"你知道他账上记了一笔——只是不知道哪天他会来还，以什么方式还。',
        narrativeTags: ['qian_favor_done'],
      },
      {
        id: 'pq_favor_condition',
        text: '答应，但要他先帮你一件事',
        label: 'B',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { network: 5, mentality: 3 },
          statExplanations: {
            political: '等价交换是体制内最清晰的关系逻辑',
          },
        },
        consequence: '"先帮我把这件事搞定，我再说话。"你提出了条件。钱进愣了一下，然后笑了："成交。"你意识到这是你第一次用体制内的逻辑和他平等交涉——有点像他，但又不完全是他。',
        narrativeTags: ['qian_favor_condition'],
        isEasiestChoice: true,
      },
      {
        id: 'pq_favor_refuse',
        text: '婉拒：评审会我说话要对事不对人',
        label: 'C',
        effects: {
          stats: { political: 3, risk: -3 },
          hidden: { mentality: 3, discipline: -3 },
          statExplanations: {
            political: '守住原则是最好的政治保险',
          },
        },
        consequence: '"钱哥，评审会我只说项目本身，不方便提倾向性意见。"钱进笑容微僵，但很快恢复："理解理解。"他心里怎么算这笔账你不知道，但你清楚：有些人情，欠着比还着更安全。',
        narrativeTags: ['qian_favor_refused'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // P2: 李婉清私下提醒你注意某事
  {
    id: 'npc_proactive_li_warning',
    title: '关于个人工作状态的善意提示',
    category: 'emotional',
    description: '李婉清在下班后等在你工位旁边，周围已经没什么人了。"我说一句你可能不爱听的话。"她说，"最近有人在领导那边说你的一些事……不是大问题，但如果你不知道，可能越积越深。"她压低声音，把她知道的细节一点一点告诉你。',
    requiresNPC: 'li_wanqing',
    choices: [
      {
        id: 'pl_warning_act',
        text: '感谢她，立刻找机会澄清',
        label: 'A',
        effects: {
          stats: { political: 5, impression: 5 },
          hidden: { network: 5, mentality: 3 },
          statExplanations: {
            political: '及时澄清比事后解释效果好十倍',
            impression: '你的主动态度让领导对你的评价回升',
          },
        },
        consequence: '你第二天找了一个合适的场合，用实际工作成果化解了那个隐性的印象问题。领导似乎什么都没说，但你感觉气氛松了。李婉清在走廊碰到你，只是点了点头——你们之间不需要说谢谢，这个点头已经说明了一切。',
        narrativeTags: ['li_warning_acted'],
      },
      {
        id: 'pl_warning_ask',
        text: '多问她一些细节，摸清来源',
        label: 'B',
        effects: {
          stats: { political: 8, ability: 5 },
          hidden: { network: 3, mentality: 3 },
          statExplanations: {
            political: '知道谁在说你，才能有针对性地处理',
          },
        },
        consequence: '你多问了几个问题，逐渐拼出了一个轮廓——说闲话的人，动机，以及领导的真实态度。这是一张你此前看不到的地图。李婉清说："问到这个程度就差不多了，别追太深，知道得太多也有风险。"你把这句话也记下来了。',
        narrativeTags: ['li_warning_investigated'],
        isEasiestChoice: true,
      },
      {
        id: 'pl_warning_calm',
        text: '谢谢提醒，但决定顺其自然',
        label: 'C',
        effects: {
          stats: { political: -2 },
          hidden: { mentality: 3, discipline: -3 },
        },
        consequence: '"谢了婉清，我知道了。"你平静地说。她叹了口气："你啊……"她没说完，走了。那件事慢慢淡化了——也许是因为时间，也许是因为那个人找到了别的目标。但你始终不确定，那颗钉子是真的拔了，还是只是埋得更深了。',
        narrativeTags: ['li_warning_ignored'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // P3: 赵鹏飞请你吃饭（有目的）
  {
    id: 'npc_proactive_zhao_invite',
    title: '关于接受同事私人宴请的考量',
    category: 'daily',
    description: '赵鹏飞发来消息："今晚有个饭局，就我们几个，你来不来？"地点是一个不便宜的私房菜馆。你知道赵鹏飞请人吃饭从来不是为了单纯叙旧——他的每一顿饭背后都有目的，只是大家一般都装作不知道。',
    requiresNPC: 'zhao_pengfei',
    choices: [
      {
        id: 'pz_invite_go',
        text: '去，看看他打什么算盘',
        label: 'A',
        effects: {
          stats: { political: 5 },
          hidden: { network: 5, mentality: -3 },
          statExplanations: {
            political: '赵鹏飞的饭局，每次都能认识关键的人',
          },
        },
        consequence: '饭局上除了你，还有一个你不认识的人——仔细一打听，是某个重要部门的新主任，刚上任。赵鹏飞在中途找机会向他推荐了你，说了三句很到位的话。你意识到这顿饭不是你帮他，是他帮你——只是他的帮法让你欠了个人情。',
        narrativeTags: ['zhao_invite_went'],
      },
      {
        id: 'pz_invite_ask',
        text: '先问清楚什么饭局',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: 3 },
        },
        consequence: '"什么人的饭局？"你回复。赵鹏飞沉默了一会儿，发来一个名字。你考虑了一下，决定去了——消息问清楚再行动，这是最低成本的决策方式。',
        narrativeTags: ['zhao_invite_questioned'],
        isEasiestChoice: true,
      },
      {
        id: 'pz_invite_refuse',
        text: '推掉，不想卷进他的局',
        label: 'C',
        effects: {
          stats: { risk: -3 },
          hidden: { mentality: 3, network: -3 },
        },
        consequence: '"最近身体不太好，下次吧。"你回复。赵鹏飞说"好嘞"，没有追问。你后来听说那顿饭的主角是个很有资源的人，你本来有机会搭上线的。但你也不后悔——不知道的事，不算失去的事。',
        narrativeTags: ['zhao_invite_refused'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // P4: 张明远暗中和你较劲
  {
    id: 'npc_proactive_zhang_compete',
    title: '关于重点工作完成情况的比较分析',
    category: 'daily',
    description: '你从科室群的通报里看到，张明远的某个项目数据比你高出了12%。这本来是正常的工作数据，但在发出去的那一刻，他特意@了你一下："向你学习。"你盯着那个@看了三秒，明白了——这是一种软性的挑战，温和，但意图清晰。',
    requiresNPC: 'zhang_mingyuan',
    choices: [
      {
        id: 'pzm_compete_respond',
        text: '在群里回应，展示自己的优势',
        label: 'A',
        effects: {
          stats: { achievement: 5, impression: 3, teamwork: -2 },
          hidden: { mentality: 5 },
          statExplanations: {
            achievement: '公开展示实力让领导有直观印象',
            impression: '竞争感让领导知道你不甘人后',
            teamwork: '竞争意味浓的互动影响团队氛围',
          },
        },
        consequence: '你在群里回了一句话，附上了你自己另一个维度的数据——恰好是他的弱项。大家看得出来你们在较劲，但都没说破。领导在群里发了一个拇指向上的表情，没指定给谁。你们的竞争，走到了一个更有意思的层次。',
        narrativeTags: ['zhang_compete_responded'],
      },
      {
        id: 'pzm_compete_private',
        text: '私下找他说：明着来，别搞这些',
        label: 'B',
        effects: {
          stats: { teamwork: 3, ability: 3 },
          hidden: { mentality: 5, network: 3 },
          statExplanations: {
            ability: '直接沟通比暗战更有效率',
          },
        },
        consequence: '你私信他："有心思的话咱们正面比，别搞这些小动作。"沉默了几分钟，他回了一个字："好。"之后你们的竞争明显更直接了——有时候，坦白说出来，反而少了很多内耗。',
        narrativeTags: ['zhang_compete_direct'],
        isEasiestChoice: true,
      },
      {
        id: 'pzm_compete_ignore',
        text: '当作没看到，继续做自己的',
        label: 'C',
        effects: {
          hidden: { mentality: 3 },
        },
        consequence: '你没有回应。沉默是最高形式的淡定。张明远随后把那个@静悄悄地删除了。有些时候，不接招就是最好的出招。',
        narrativeTags: ['zhang_compete_ignored'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // P5: 王建国主动找你谈心
  {
    id: 'npc_proactive_wang_advice',
    title: '关于老同志关心青年干部成长的记录',
    category: 'emotional',
    description: '王建国把你叫到他的角落，给你倒了一杯茶，慢悠悠地问："最近压力大吧？"你还没说话，他就接着说："不用解释，我看出来了。年轻的时候我也这样，恨不得一下子把什么都做好。"他的语气里带着某种父辈的平静。',
    requiresNPC: 'wang_jianguo',
    choices: [
      {
        id: 'pw_advice_open',
        text: '敞开心扉说说近况',
        label: 'A',
        effects: {
          stats: { ability: 3 },
          hidden: { mentality: 10, network: 5, burnout: -8 },
          statExplanations: {
            ability: '倾诉和整理思路让你下一步更清晰',
          },
        },
        consequence: '你说了很多——工作的压力、对前途的迷茫、某几件处理得不好的事。王建国听着，偶尔插一句，从不评判。最后他说："年轻人，你现在犯的那些错，我当年一样犯过。区别是你还有时间改，我改到一半退休了。"你出去的时候，心里轻了很多。',
        narrativeTags: ['wang_advice_opened'],
      },
      {
        id: 'pw_advice_ask',
        text: '请他说说他的经验',
        label: 'B',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { mentality: 5, network: 3 },
          statExplanations: {
            political: '有意识地向老同志学习是稀缺的习惯',
          },
        },
        consequence: '"王哥，那你说说你的经验？"他沉默了一会儿，说了几句话——不是大道理，是具体的故事：一次他没说话结果吃了亏，一次他说多了差点翻船，一次他做了一件没人知道的好事却意外被记住了。每个故事你都记住了。',
        narrativeTags: ['wang_advice_listened'],
        isEasiestChoice: true,
      },
      {
        id: 'pw_advice_deflect',
        text: '说没事，随便聊聊',
        label: 'C',
        effects: {
          hidden: { mentality: 3 },
        },
        consequence: '"没什么，最近正常。"你说。他"哦"了一声，不再追问，给你讲了个关于某任领导的八卦，你笑着听完走了。有时候，不倾诉也是一种应对方式——但也许你错过了一次真正被理解的机会。',
        narrativeTags: ['wang_advice_deflected'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // P6: 孙晓梅请你在领导面前帮她说话
  {
    id: 'npc_proactive_sun_help',
    title: '关于个人发展机会的私下沟通',
    category: 'life_choice',
    description: '孙晓梅找到你，说话声音比平时更小："我知道这样开口有点不太好……有个培训名额，需要领导推荐，我想去但不太好意思自己说，你和领导比较熟……"她没说完，但你懂她的意思。以她的文字功底，那个培训对她是真正有价值的机会。',
    requiresNPC: 'sun_xiaomei',
    choices: [
      {
        id: 'ps_help_advocate',
        text: '帮她在领导面前推荐',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3, impression: 3 },
          hidden: { network: 5, burnout: 3 },
          statExplanations: {
            popularity: '帮沉默的人说话是很少见的善举',
            impression: '领导对你的人情味有了新的认知',
          },
        },
        consequence: '你找了个合适的时机在领导面前提到了孙晓梅的具体优势，没有拍胸脯，只是讲事实。领导说："那就她去吧。"孙晓梅知道后发了一段话给你，很长，最后一句是："我一直觉得自己不重要，谢谢你告诉我我值得。"你看了很久。',
        narrativeTags: ['sun_help_advocated'],
      },
      {
        id: 'ps_help_coach',
        text: '教她怎么自己去争取',
        label: 'B',
        effects: {
          stats: { teamwork: 3, ability: 3 },
          hidden: { network: 3, mentality: 5 },
          statExplanations: {
            ability: '授人以渔比授人以鱼更有价值',
          },
        },
        consequence: '"晓梅，你不是不会说，你是没练过。"你陪她模拟了三遍，怎么措辞、什么时机、说到什么程度停。两天后她自己去找了领导，结果是她去了培训。她发消息说："比我想象的容易。"你知道不是容易，是她准备好了。',
        narrativeTags: ['sun_help_coached'],
        isEasiestChoice: true,
      },
      {
        id: 'ps_help_honest',
        text: '坦诚说自己不方便代为开口',
        label: 'C',
        effects: {
          stats: { teamwork: -3 },
          hidden: { mentality: -3 },
        },
        consequence: '"晓梅，我自己跟领导的关系也很一般，帮不上什么忙……"你说。她点点头："没事，我就是问问。"你说的是实话，但你也知道你有点避事。那个培训名额最后给了别人——也许对她来说，她需要的只是一句话的机会。',
        narrativeTags: ['sun_help_refused'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // P7: 周慧敏来核实一件事（纪检相关）
  {
    id: 'npc_proactive_zhou_question',
    title: '关于配合纪检监察工作的个人情况说明',
    category: 'fate',
    description: '周慧敏出现在你工位旁边，拿着一个本子——这是她做纪检时的标志性姿态。"你有空吗？有件事想跟你核实一下。"她说。不是走廊里聊，是正式的约谈。你知道这意味着什么：她来问的事，不是小事。',
    requiresNPC: 'zhou_huimin',
    choices: [
      {
        id: 'pzh_question_cooperate',
        text: '如实说，配合她的工作',
        label: 'A',
        effects: {
          stats: { political: 8, risk: -5 },
          hidden: { orgScore: 5, discipline: -8 },
          statExplanations: {
            political: '纪检面前坦诚是最优策略，隐瞒才是最大风险',
            risk: '如实配合让你彻底置身事外',
          },
        },
        consequence: '你把自己知道的，原原本本说了。她记录，偶尔追问细节，全程没有任何情绪波动。结束后她说了一句话："谢谢你，你说的内容对厘清情况有帮助。"——这对她来说，已经是最高规格的感谢了。',
        narrativeTags: ['zhou_question_cooperated'],
      },
      {
        id: 'pzh_question_careful',
        text: '说我所知道的，但谨慎措辞',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -3 },
        },
        consequence: '你回答了她的每一个问题，但每句话都在心里过了一遍才说出口。她似乎注意到了你的谨慎，没有追问，但你能感觉到她对你的表述有保留。你不确定这是对的——有时候，太谨慎反而看起来不坦率。',
        narrativeTags: ['zhou_question_careful'],
        isEasiestChoice: true,
      },
      {
        id: 'pzh_question_ask_scope',
        text: '先问她这件事的范围',
        label: 'C',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { mentality: 3 },
          statExplanations: {
            ability: '在纪检约谈中先了解问题边界是正当权利',
          },
        },
        consequence: '"慧敏，这件事涉及的范围是什么？我想先了解一下再配合。"她看了你一眼，略微停顿："是关于XX事项的常规核查。"你点点头，然后配合了全部流程。她事后对同事说："他问了范围再配合，这是职业素养。"你后来听说了这句评价，心里踏实了很多。',
        narrativeTags: ['zhou_question_scope_asked'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // P8: 陈大志突然做了一件让所有人震惊的事
  {
    id: 'npc_proactive_chen_surprise',
    title: '关于陈大志同志主动请缨承担急难险重任务的表扬',
    category: 'emotional',
    description: '科室微信群里，陈大志发了一条消息："下周那个去偏远地区督导的差事，我去。"全群沉默了三分钟——那是个没人抢、路程远、条件差、又没什么加分的差事。你知道陈大志一向"佛系"，这条消息出来，大家都以为看错了。你专门去找他问为什么。',
    requiresNPC: 'chen_dazhi',
    choices: [
      {
        id: 'pc_surprise_understand',
        text: '听他说完原因，真心理解他',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { mentality: 10, network: 5 },
          statExplanations: {
            teamwork: '真正理解别人的选择，是建立深度信任的开始',
          },
        },
        consequence: '"因为那里真的需要有人去。"他平静地说，"不是表演，不是算计，就是……有用。"你突然明白了陈大志的佛系不是冷漠，而是因为他把"有没有用"看得比"有没有好处"更重。你跟他说："等你回来，我请你吃饭。"他笑了："行。"',
        narrativeTags: ['chen_surprise_understood'],
      },
      {
        id: 'pc_surprise_join',
        text: '问他能不能带上你',
        label: 'B',
        effects: {
          stats: { achievement: 5, impression: 5, teamwork: 5 },
          hidden: { mentality: 8, burnout: 8 },
          statExplanations: {
            achievement: '主动参与难啃的任务，领导会牢记你的名字',
            impression: '和陈大志一起去，显示了你的担当',
          },
        },
        consequence: '"我跟你去。"你说。他愣了一秒，然后说："好。"那次督导确实很辛苦，条件简陋，当地问题也复杂。但你们回来的时候，提交的报告是全年最扎实的一份。领导在会上点名表扬了你们，用了"勇于担当"四个字。陈大志说："没想到你也这样。"你说："学你的。"',
        narrativeTags: ['chen_surprise_joined'],
        isEasiestChoice: true,
      },
      {
        id: 'pc_surprise_praise',
        text: '佩服他，但不问原因',
        label: 'C',
        effects: {
          stats: { teamwork: 2 },
          hidden: { mentality: 3 },
        },
        consequence: '"陈大志，你真的挺厉害的。"你说完就走了，没有追问。他点点头，你们都没说更多。有些人的选择，不需要解释——而你也不需要理解，只需要看到就够了。',
        narrativeTags: ['chen_surprise_praised'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ============================================
  // NPC PROACTIVE EVENTS — BATCH 2 (v2.2)
  // Each NPC has a purpose when they come to find you
  // ============================================

  // Q1: 钱进请你传话递材料（看似无害的小忙）
  {
    id: 'npc_qian_favor',
    title: '关于钱进同志请求协助传递工作材料的说明',
    category: 'fate',
    description: '钱进端着两杯咖啡走到你面前，把其中一杯放在你桌上。"给你带了一杯，你爱喝美式对吧？"他记得你的口味——这本身就是一个信号。"有个小事，就是帮我把这份材料顺手交给赵处，说是我让转的，顺便替我说两句好话就行。"他笑容温暖，语气轻描淡写，就像在请你帮他带个外卖。但你注意到那份材料的封面：是一份关于内部人事调整的建议稿，上面没有他的名字。',
    requiresNPC: 'qian_jin',
    choices: [
      {
        id: 'npc_qian_favor_help',
        text: '帮他传，只转交材料不多说',
        label: 'A',
        effects: {
          stats: { teamwork: 2, risk: 4 },
          hidden: { network: 3, discipline: 5 },
          statExplanations: {
            teamwork: '钱进记了你这份情',
            risk: '你不知道这份材料背后的水有多深',
          },
        },
        consequence: '你把材料转交了，只说了"钱进让我转的"，没有多说什么。赵处接过去，看了一眼，神情有些微妙。三天后，你听说那份建议稿引发了一些争议——你不知道自己算不算参与其中，但你的名字已经在这件事的边缘出现过了。',
        narrativeTags: ['qian_favor_done', 'risk_taken'],
        delayedConsequence: {
          monthsLater: 3,
          description: '你帮钱进传材料的事悄悄传开了，有人开始对你产生了"跟钱进一伙"的印象。',
          effects: {
            stats: { impression: -3 },
            hidden: { faction: -5 },
          },
        },
      },
      {
        id: 'npc_qian_favor_ask',
        text: '先问他这份材料是什么内容',
        label: 'B',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { mentality: 3 },
          statExplanations: {
            political: '在体制内，搞清楚再动手是最基本的自我保护',
          },
        },
        consequence: '你拿起那份材料，翻了翻，平静地问："这是什么性质的材料？"钱进笑容微微一顿，然后说："哎，你这人，帮个忙还要搞这么复杂……"他把材料收了回去，说改天再说。你喝完了那杯咖啡，心里清楚：这次你挡住了一个你不完全明白的局。',
        narrativeTags: ['qian_favor_questioned'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_qian_favor_decline',
        text: '说这种事不方便，让他自己去',
        label: 'C',
        effects: {
          stats: { risk: -3 },
          hidden: { mentality: 5, network: -3 },
          statExplanations: {
            risk: '不碰不清楚的事，就是在保护自己',
          },
        },
        consequence: '"钱哥，这种材料还是你亲自送比较合适，我帮你转反而说不清楚。"钱进笑了笑："那行，没事。"他拿着咖啡离开，没有表现出任何不满——但从那以后，他对你的态度多了一分说不清楚的疏离。你说不清这是对的还是错的，只知道那份材料最终没有到赵处手里。',
        narrativeTags: ['qian_favor_refused'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Q2: 钱进突然认真地警告你
  {
    id: 'npc_qian_warning',
    title: '关于同事善意提示的情况说明',
    category: 'fate',
    description: '你去打水，在走廊遇到钱进。他四下看了看，然后走近，脸上难得没有那种标志性的笑容。"我说一句，你要不要听。"他的声音压得很低，"最近有个项目，你被点名参与了，但里面的水——"他停了一下，"你自己当心。"说完他就走了，没有解释，没有细节，像个一闪而过的预言。你站在走廊里，手里的水杯还是热的，脑子里转着一个问题：他是真的在帮你，还是在用这种方式制造焦虑让你乱了阵脚？',
    requiresNPC: 'qian_jin',
    choices: [
      {
        id: 'npc_qian_warning_investigate',
        text: '认真调查那个项目的背景',
        label: 'A',
        effects: {
          stats: { political: 6, ability: 4 },
          hidden: { network: 5, mentality: -3 },
          statExplanations: {
            political: '提前掌握情况，在任何局势下都比别人多一步',
          },
        },
        consequence: '你用了几天时间侧面了解那个项目——找了三个不同的人，拼出了一个大概的轮廓。确实有些东西不太干净，但也没到不可触碰的程度。你重新看待钱进的那句话：他没说假话，但他说的时机和方式，是他的选择。你提前做了准备，无论他的动机是什么，你都不再是无防备的那一个。',
        narrativeTags: ['qian_warning_investigated'],
        delayedConsequence: {
          monthsLater: 2,
          description: '你提前调查的信息在关键时刻派上了用场，你的判断比同事早了一步。',
          effects: {
            stats: { political: 5, impression: 3 },
          },
        },
      },
      {
        id: 'npc_qian_warning_direct',
        text: '找他问清楚，他既然说了就得说完',
        label: 'B',
        effects: {
          stats: { ability: 3 },
          hidden: { network: 3, mentality: 3 },
        },
        consequence: '你追上他，说："钱哥，你既然提了，就得说清楚，半句话比没说还让人难受。"他看了你一眼，考虑了几秒，然后把知道的细节说了一部分——不是全部，但够你用了。他说完最后一句话："知道到这个程度就够了，别往深了查。"你不知道他为什么要帮你，也许是投资，也许是真心，但你记住了那几个细节。',
        narrativeTags: ['qian_warning_pressured'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_qian_warning_ignore',
        text: '当作什么都没听到，观察再说',
        label: 'C',
        effects: {
          hidden: { mentality: -5, luck: -5 },
        },
        consequence: '你决定什么都不做，静观其变。毕竟钱进的话，向来需要打折扣。但那个项目后来确实出了一些问题——你没有陷进去，但也错过了一个提前站位的机会。更让你在意的是：钱进主动提醒你这件事，他到底想要什么，你始终没弄明白。',
        narrativeTags: ['qian_warning_ignored'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // L1: 李婉清神秘兮兮告诉你大消息
  {
    id: 'npc_li_gossip_share',
    title: '关于同事非正式沟通内容的保密声明',
    category: 'emotional',
    description: '李婉清用眼神示意你跟她走，把你拉到茶水间最里面的角落，连门都带上了。"我跟你说啊，你可别跟别人说。"她声音压到最低，眼睛里全是兴奋，"刚才我接了个电话，听到局里有个大消息——"她停了一下，像电视剧里的谍战演员，"王副局要调走了。"顿了顿，又补了一句："而且……是平调。"这两个字意味着什么，在这个地方任何人都懂。',
    requiresNPC: 'li_wanqing',
    choices: [
      {
        id: 'npc_li_gossip_absorb',
        text: '认真消化这个信息，思考对自己的影响',
        label: 'A',
        effects: {
          stats: { political: 6 },
          hidden: { network: 5, mentality: 3 },
          statExplanations: {
            political: '人事变动是体制内最重要的信号，第一时间解读就是竞争力',
          },
        },
        consequence: '你没有急着评论，而是在脑子里迅速梳理：王副局的调走意味着他主管的那块业务要重新分配，你手里有一个项目恰好在他的管辖范围内……你思考了整整一个下午，勾出了几条可能的走向。李婉清以为你不感兴趣，但你这次比她想得更远。',
        narrativeTags: ['li_gossip_analyzed'],
        delayedConsequence: {
          monthsLater: 3,
          description: '你提前预判了王副局调走后的权力重组，在新的分工中占据了有利位置。',
          effects: {
            stats: { political: 5, impression: 3 },
          },
        },
      },
      {
        id: 'npc_li_gossip_engage',
        text: '和她一起分析，问她有没有更多细节',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { network: 8, mentality: 3 },
          statExplanations: {
            political: '李婉清的消息网络是无价的，好好利用',
          },
        },
        consequence: '你们在茶水间聊了二十分钟，她把知道的全说了。平调的原因、接任人选的猜测、几个人受到的连带影响。你不确定这些消息有多少是真的，但你建立了一张地图。临走前李婉清说："你还挺会聊的，不像别人听了就走。"你意识到：信息本身有价值，但让提供信息的人感受到被重视，价值更大。',
        narrativeTags: ['li_gossip_engaged'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_li_gossip_cautious',
        text: '听完就算了，不传也不问',
        label: 'C',
        effects: {
          hidden: { mentality: 3, discipline: -2 },
        },
        consequence: '"知道了，谢谢你告诉我。"你说完就出去了。李婉清有点失望——她期待的是一场分析，不是这么简短的回应。你觉得八卦人事的事风险大，但你也错过了一次提前布局的机会。那条消息后来证明是真的。',
        narrativeTags: ['li_gossip_cautious'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // L2: 李婉清第一次向你示弱
  {
    id: 'npc_li_help_request',
    title: '关于协助同事完成业务材料的工作协调',
    category: 'emotional',
    description: '李婉清找到你，这次没有神神秘秘，也没有低声告密的姿态。她把一份文件推到你面前，表情有些不自然："我……这个，我不太会写。"那是一份政策解读报告，需要用规范的公文格式分析一个比较复杂的法规条文。她平时什么都拿得起放得下，这次罕见地露出了短板。"我知道这不是你的事，但科里就你写这个最厉害。"她停了一下，"求你了。"你第一次听到她说"求"字。',
    requiresNPC: 'li_wanqing',
    choices: [
      {
        id: 'npc_li_help_teach',
        text: '帮她，但边做边教她方法',
        label: 'A',
        effects: {
          stats: { ability: 3, teamwork: 5, popularity: 3 },
          hidden: { network: 8, burnout: 5 },
          statExplanations: {
            ability: '给别人讲解也是巩固自己的过程',
            teamwork: '帮别人补短板是稀缺的温柔',
          },
        },
        consequence: '你花了两个小时，一段一段地讲解给她听——逻辑结构是什么、关键措辞怎么选、哪里要硬，哪里要软。她认真地记着，偶尔追问细节。报告写完了，质量不错。临走时她说了一句话，声音很轻："谢谢你，我不常让人看见自己不会的地方。"你突然理解了她——那句话，比她平时所有的消息都更贵。',
        narrativeTags: ['li_help_taught'],
        delayedConsequence: {
          monthsLater: 1,
          description: '李婉清学到了新技能，开始在领导面前展示。她没有忘记告诉别人是你教她的。',
          effects: {
            stats: { impression: 3, popularity: 5 },
            hidden: { network: 5 },
          },
        },
      },
      {
        id: 'npc_li_help_write',
        text: '直接帮她写完',
        label: 'B',
        effects: {
          stats: { teamwork: 3 },
          hidden: { network: 5, burnout: 8 },
        },
        consequence: '你没有废话，直接上手写完了。她收到成品，脸上先是如释重负，然后有点不好意思："我欠你的。"你说没事。后来你发现她把这份报告提交上去时，把自己写成了第一作者，你的贡献在备注里。你心里不是没有感觉，但你没说——因为你本来就没指望署名。',
        narrativeTags: ['li_help_written'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_li_help_decline',
        text: '说自己也很忙，让她多学学',
        label: 'C',
        effects: {
          stats: { teamwork: -3 },
          hidden: { network: -5, mentality: 2 },
        },
        consequence: '"婉清，这个我也要做自己的事，你试着自己写写看？"她"哦"了一声，没有再说什么。那份报告最后让另一个人帮了她。你知道你没有义务帮忙，但李婉清平时积攒的所有八卦资本，从那天起就对你关上了一道门。',
        narrativeTags: ['li_help_declined'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Z1: 赵鹏飞邀请你参加私人饭局
  {
    id: 'npc_zhao_invitation',
    title: '关于参加非公务性质私人聚会的情况说明',
    category: 'life_choice',
    description: '赵鹏飞发消息给你，语气大大咧咧："周五晚上有个饭局，不是普通吃饭，有个我舅那边的人，一直想认识你。"你有点意外——赵鹏飞很少说"想认识你"，通常是他想认识别人。他补了一句："不用带什么，就来就行。地点我来定。"私房菜还是包间，这个档次你心里有数。你不确定那个"一直想认识你"的人是什么来路，但赵鹏飞能联络上的人，从来不简单。',
    requiresNPC: 'zhao_pengfei',
    choices: [
      {
        id: 'npc_zhao_invitation_go',
        text: '去，提前了解一下那个人是谁',
        label: 'A',
        effects: {
          stats: { political: 5, impression: 3 },
          hidden: { network: 10, mentality: -3 },
          statExplanations: {
            political: '主动打开新的关系层，机会永远在你不熟悉的人那里',
          },
        },
        consequence: '饭局上的那个人是某个上级单位负责人才评估的干部，他见你的第一句话是："鹏飞说你有点意思，我来验证一下。"三道菜之后，他说："你比他描述的还有意思。"你不知道赵鹏飞怎么描述你的，但你知道这一晚上建立的关系，可能在某个你看不见的时间节点发生作用。',
        narrativeTags: ['zhao_invitation_attended'],
        delayedConsequence: {
          monthsLater: 6,
          description: '那次饭局上认识的干部在年度考核时提到了你，你的组织部档案里多了一条正面评价。',
          effects: {
            hidden: { orgScore: 10, network: 8 },
          },
        },
      },
      {
        id: 'npc_zhao_invitation_info',
        text: '先问清楚是什么人，再决定',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { network: 5, mentality: 3 },
          statExplanations: {
            political: '知道是什么场合再出现，是成熟的体制内社交',
          },
        },
        consequence: '你回了一句："鹏飞，这个人是什么背景？"他想了想，说了个名字和单位。你查了一下，是个管过人事工作的人，已经离开核心岗位但还有影响力。你衡量了一下，去了。饭局上你表现得刚刚好——不卑不亢，不急着展示，只是平静地交谈。那个人说："这小伙不错，沉得住气。"',
        narrativeTags: ['zhao_invitation_checked'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_zhao_invitation_skip',
        text: '推掉，不想参与他的关系网',
        label: 'C',
        effects: {
          stats: { risk: -3 },
          hidden: { network: -5, mentality: 3 },
        },
        consequence: '"鹏飞，最近家里有点事，这次就算了。"你礼貌地推掉了。赵鹏飞没有追问，只说了句"那行，下次"。你后来零星听到了那个饭局的一些事，觉得去了也无妨，但你没有后悔——有些关系网你不想进，不进就不欠，这也是一种选择。',
        narrativeTags: ['zhao_invitation_skipped'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // Z2: 赵鹏飞的关系出了问题，急需你帮忙
  {
    id: 'npc_zhao_crisis',
    title: '关于协助处理突发情况的紧急请示',
    category: 'fate',
    description: '赵鹏飞发来消息，只有一句话："你有空吗，我需要你帮我。"没有"我舅"，没有大咧咧的语气，这对他来说非常不寻常。你找到他，他脸色不太好："我帮了一个人，现在那人出事了，有些东西需要有个旁证说清楚，但我没法自证。"他看着你，很少有这样放低姿态的时候，"你认识李处吧，你在他面前说一句话就够——就说你见过那件事的经过。"你意识到：他让你说的，是一句对你没什么风险但对他非常重要的话。',
    requiresNPC: 'zhao_pengfei',
    choices: [
      {
        id: 'npc_zhao_crisis_help',
        text: '帮他，如实说你看到的',
        label: 'A',
        effects: {
          stats: { teamwork: 5, risk: 3 },
          hidden: { network: 10, discipline: 4 },
          statExplanations: {
            teamwork: '关键时刻站出来，是真正的情义',
            risk: '涉及正在进行中的问题，有一定的连带风险',
          },
        },
        consequence: '你找到李处，平静地描述了你见过的情况——没有添油加醋，就是陈述事实。李处点了点头，记了笔记。事情后来得到了澄清。赵鹏飞给你发了一条消息："我记着这个情。不是那种随便说说的记着。"你相信他说的是真的——因为他从来不轻易开口说谢谢。',
        narrativeTags: ['zhao_crisis_helped'],
        delayedConsequence: {
          monthsLater: 3,
          description: '赵鹏飞记住了你的恩情，在你需要的时候主动动用了他的关系。',
          effects: {
            hidden: { network: 8, faction: 5 },
          },
        },
      },
      {
        id: 'npc_zhao_crisis_assess',
        text: '先搞清楚是什么事，再决定说不说',
        label: 'B',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { mentality: 3 },
          statExplanations: {
            political: '在不了解全貌的情况下开口，比沉默的风险更大',
          },
        },
        consequence: '你问他把前因后果说清楚。他讲了，你听完，判断这件事本身不涉及什么大的是非问题，只是需要有人还原一个过程。你帮了他。事后你想，问清楚再动手，是你应该坚持的原则——不管对方是谁，不管情况多紧急。',
        narrativeTags: ['zhao_crisis_assessed'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_zhao_crisis_refuse',
        text: '婉拒，这种事不好卷进去',
        label: 'C',
        effects: {
          stats: { risk: -5 },
          hidden: { network: -8, mentality: 3 },
          statExplanations: {
            risk: '不卷进别人的麻烦，是最稳妥的自保',
          },
        },
        consequence: '"鹏飞，这种事情我不太方便出面，说出来的话也不一定有用。"你说。他沉默了一会儿，说："没事，我自己想想办法。"你感觉他走的时候背影有点沉。那件事后来也化解了——他有别的办法。但你们之间的关系，从那次开始多了一道无声的裂痕。',
        narrativeTags: ['zhao_crisis_refused'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ZM1: 张明远提议一起搞项目
  {
    id: 'npc_zhang_team_up',
    title: '关于跨部门合作项目的立项意向说明',
    category: 'daily',
    description: '张明远来找你，拿着一张写满字的A4纸，说话直接进入主题："我想做一个项目，但我一个人缺点东西——你有资源，我有执行力，我们合作。"他把纸推到你面前，上面密密麻麻是他的方案框架，逻辑清晰，只差"把人拉进来"这一块。"我需要的不是你出力，是你帮我打通几个部门的关系，剩下的我来干。"他一字一顿，没有客套话，"你觉得值不值得做？"',
    requiresNPC: 'zhang_mingyuan',
    choices: [
      {
        id: 'npc_zhang_team_up_join',
        text: '加入，这个项目有价值',
        label: 'A',
        effects: {
          stats: { achievement: 8, ability: 5, teamwork: 3 },
          hidden: { network: 5, burnout: 10 },
          statExplanations: {
            achievement: '和张明远合作，执行力不会是短板',
            teamwork: '两个人的合作关系比单打独斗扎实',
          },
        },
        consequence: '你们分工明确：他负责拼命干，你负责打通关节。项目推进中有摩擦，因为你们处理问题的方式很不一样，你倾向于迂回，他倾向于直球。但最终项目完成了，是科里近一年来质量最好的一个。领导问是谁的想法时，张明远说："方向是我想的，但跑起来是他帮的。"这句话，比你自己说任何话都更有分量。',
        narrativeTags: ['zhang_team_up_joined'],
        delayedConsequence: {
          monthsLater: 2,
          description: '你们的合作项目被评为优秀，领导开始把你和张明远视为同等分量的干将。',
          effects: {
            stats: { impression: 8, achievement: 5 },
            hidden: { orgScore: 5 },
          },
        },
      },
      {
        id: 'npc_zhang_team_up_negotiate',
        text: '感兴趣，但先谈清楚分工和署名',
        label: 'B',
        effects: {
          stats: { ability: 5, achievement: 5 },
          hidden: { network: 3, mentality: 5 },
          statExplanations: {
            ability: '合作前把边界说清楚，是处事成熟的表现',
          },
        },
        consequence: '你提出了几个问题：项目挂谁的名、出了问题怎么分担、成果算谁的绩效。张明远有点意外，但答了每一个问题，而且答得还挺公平。你发现他不是一个小气的人，只是不习惯绕弯子。谈清楚之后，你加入了，合作顺利。',
        narrativeTags: ['zhang_team_up_negotiated'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_zhang_team_up_decline',
        text: '谢谢他的信任，但最近实在抽不出身',
        label: 'C',
        effects: {
          stats: { teamwork: -2 },
          hidden: { burnout: -5, mentality: 3 },
        },
        consequence: '"明远，你的方案很扎实，但我最近真的没有余力。"他直接说："好，我找别人。"没有纠缠，也没有多话。你欣赏他的干脆，但也知道这次你们的合作机会错过了。张明远去找了另一个人，项目最后做出来了，不算顶好，但够用。你有时会想，如果是你参与，结果会不会不一样。',
        narrativeTags: ['zhang_team_up_declined'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ZM2: 张明远在办公室情绪崩溃
  {
    id: 'npc_zhang_breakdown',
    title: '关于同事个人状态异常的关怀处置记录',
    category: 'emotional',
    description: '已经晚上八点了，办公室只剩你们两个人。你听到一声很轻的声音，回头看，张明远把脸埋在手里。他没有哭出声，但他的肩膀在动。你有点不知所措——这个从来都是"问题解决者"的人，此刻变成了另一个人。等他抬起头，他平静得出奇："不好意思，让你看见了。"你知道他今天刚被领导当众批评了一个花了三个月的项目方案，说"思路有问题，重做"。',
    requiresNPC: 'zhang_mingyuan',
    choices: [
      {
        id: 'npc_zhang_breakdown_stay',
        text: '留下来，陪他说说话',
        label: 'A',
        effects: {
          stats: { teamwork: 8, popularity: 5 },
          hidden: { network: 10, mentality: 5 },
          statExplanations: {
            teamwork: '在人最脆弱的时候陪着他，建立的是真正的信任',
          },
        },
        consequence: '你把椅子拖过去，坐在他旁边，什么都没说，只是待着。过了一会儿，他开口了——说了很多，关于那个项目，关于他为什么那么拼，关于他越来越不确定自己做的这一切值不值得。你没有给建议，只是听着。临走时他说："谢谢你没有假装没看见。"你们从那以后，多了一种不需要说出来的默契。',
        narrativeTags: ['zhang_breakdown_stayed'],
        delayedConsequence: {
          monthsLater: 1,
          description: '张明远恢复后重新投入工作，他在重要会议上主动为你说话，措辞很有分量。',
          effects: {
            stats: { impression: 5, teamwork: 5 },
            hidden: { network: 8 },
          },
        },
      },
      {
        id: 'npc_zhang_breakdown_comfort',
        text: '安慰他，说方案可以改',
        label: 'B',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { network: 5, mentality: 3 },
        },
        consequence: '"明远，方案可以改的，你之前做的那些工作也没白费，只是方向调一调。"他点点头，把脸擦了擦，说："你说的对，我过一会儿就好了。"你给他买了瓶水，他接了，说了谢谢。这段话很普通，但在那个时间节点，它刚好够用。',
        narrativeTags: ['zhang_breakdown_comforted'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_zhang_breakdown_leave',
        text: '当作没看到，默默离开',
        label: 'C',
        effects: {
          hidden: { mentality: -5 },
        },
        consequence: '你收拾东西，轻手轻脚地走了。你觉得他可能需要一个人待着。第二天他照常来了，什么都没说，你也什么都没说。你们都假装那个晚上没发生过。但你偶尔想起来，会觉得有点遗憾——那是一个你本可以成为更好的人的夜晚。',
        narrativeTags: ['zhang_breakdown_avoided'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // W1: 老王趁退休前约你喝茶
  {
    id: 'npc_wang_life_advice',
    title: '关于老同志退休前与青年干部座谈的情况记录',
    category: 'emotional',
    description: '王建国找到你，说话慢悠悠的："最近有空吗，我想请你喝个茶。"你知道他这句"有空吗"不是真的在问你有没有空——这是他的方式，用一个问句，给你留面子地邀请你。下午茶馆的角落，他把茶壶推到你面前，叹了口气说："年轻人啊，有些话趁我还没退休跟你说说，等退了，我就变成没话语权的人了。"',
    requiresNPC: 'wang_jianguo',
    choices: [
      {
        id: 'npc_wang_life_advice_listen',
        text: '洗耳恭听，这种机会不多',
        label: 'A',
        effects: {
          stats: { political: 8, ability: 5 },
          hidden: { network: 5, mentality: 8 },
          statExplanations: {
            political: '二十年的经验，没有书本能教给你这些',
          },
        },
        consequence: '他说了很多，不是大道理，是一件一件具体的事：有一次他明明是对的，但他没说话，结果事后被记成了他的失误；有一次他开口说了，虽然丢了个人情，但自己睡得着觉；有一次他保护了一个年轻人，那个人现在在上面，逢年过节还发消息。"不是所有善意都有回报，但都没白费。"你把这句话记了下来，知道这不是鸡汤，是他用二十年换来的。',
        narrativeTags: ['wang_life_advice_absorbed'],
        delayedConsequence: {
          monthsLater: 6,
          description: '王建国退休前在组织谈话中提到了你，说了一句分量很重的话。',
          effects: {
            hidden: { orgScore: 8, network: 5 },
          },
        },
      },
      {
        id: 'npc_wang_life_advice_ask',
        text: '问他：王哥，你这辈子后悔什么',
        label: 'B',
        effects: {
          stats: { political: 5 },
          hidden: { mentality: 10, network: 3 },
          statExplanations: {
            political: '听人说后悔，往往比听人说成功更有价值',
          },
        },
        consequence: '他愣了一下，然后笑了："你这小子，问得好。"他想了很久，说了三件事：有一次没站出来、有一次站出来了但站错了方向、有一次什么都做对了但就是没人看见。"你说后不后悔？"他反问你。你没有答案，但你意识到——他今天来，是想让你少走弯路，也是想让自己说出来，让这些经历变得有意义。',
        narrativeTags: ['wang_life_advice_questioned'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_wang_life_advice_casual',
        text: '就当普通聊天，轻松聊一聊',
        label: 'C',
        effects: {
          hidden: { mentality: 5, burnout: -5 },
        },
        consequence: '你们聊了一下午，内容很杂——茶、以前单位的八卦、他老家的风俗。你没有刻意追问大道理，他也没有特别说。分别时他说："你这人不急，好。"你不确定他是在夸你还是在惋惜，但那个下午很舒服，就像在时间停下来之前偷到的一段间隙。',
        narrativeTags: ['wang_life_advice_casual'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // W2: 老王偷偷告诉你领导对你有意见
  {
    id: 'npc_wang_protect',
    title: '关于个人工作中存在问题的友情提示',
    category: 'fate',
    description: '王建国把你叫到走廊，瞄了一眼四周，声音压低："我说了你别往外传，最近领导对你有点意见。"他顿了顿，"不是大事，但不处理就会变大。"他把情况说了：是一件你以为已经过去的事，其实在领导心里还留着一根刺。王建国说这些话的时候，眼神平静，不带评价，就像在陈述天气预报。"我跟你说，你自己决定怎么办。"',
    requiresNPC: 'wang_jianguo',
    choices: [
      {
        id: 'npc_wang_protect_act',
        text: '感谢他，立刻想办法消除那根刺',
        label: 'A',
        effects: {
          stats: { political: 8, impression: 6 },
          hidden: { network: 5, mentality: -3 },
          statExplanations: {
            political: '及时消除领导心里的疙瘩，比等它发酵要好得多',
            impression: '你的主动表态让领导感受到了你的态度',
          },
        },
        consequence: '你仔细回想了那件事，找到了一个合适的机会主动提起，用行动而不是解释来化解。领导没有明说，但你感觉到那根刺慢慢松动了。过了两周，领导在一次会上点了你的名，语气和之前明显不同——少了一层疏远。你找到王建国，什么都没说，只是请他喝了杯茶。他点点头："值了。"',
        narrativeTags: ['wang_protect_acted'],
        delayedConsequence: {
          monthsLater: 3,
          description: '你主动化解了领导的印象问题，在这次评估中避免了一个本可能出现的负面评分。',
          effects: {
            stats: { impression: 8, political: 5 },
          },
        },
      },
      {
        id: 'npc_wang_protect_ask',
        text: '请他指点：怎么处理最合适',
        label: 'B',
        effects: {
          stats: { political: 6, ability: 3 },
          hidden: { network: 8, mentality: 3 },
          statExplanations: {
            ability: '听有经验的人说具体方法，比自己琢磨有效率得多',
          },
        },
        consequence: '他想了一会儿，说出了三步：第一步，不要急着解释；第二步，找一件领导在意的事做好；第三步，让领导在公开场合有机会看见你。你按着他的思路执行了，花了一个月。那根刺没有彻底消失，但不再是刺了，变成了一段已经结痂的旧事。',
        narrativeTags: ['wang_protect_guided'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_wang_protect_calm',
        text: '谢谢他，但决定不刻意处理',
        label: 'C',
        effects: {
          stats: { political: -3 },
          hidden: { mentality: 5 },
        },
        consequence: '"王哥，我觉得问心无愧的事就不必刻意去解释，时间长了自然会清楚的。"他沉默了一下，说："随你。"你能感觉到他的保留意见，但没有再说什么。那件事后来一直悬在那里，没有变更大，但也没有消失——像一块浮冰，你不知道它什么时候会再次靠近。',
        narrativeTags: ['wang_protect_waited'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S1: 孙晓梅想和你合写调研报告
  {
    id: 'npc_sun_collaboration',
    title: '关于联合撰写调研报告的合作意向',
    category: 'life_choice',
    description: '孙晓梅发了一份文档给你，是一个还没完成的调研报告框架，题目是关于基层治理某个具体问题的分析。她在消息里说："这个题目我一个人写，角度太单一。你在实务这块比我懂，我的文字你应该放心——我想我们合作，有可能被上面的期刊看上。"你看了看那个框架，确实有想法，语言也扎实。这不是她求你帮忙，是在邀请你做平等的合作者。',
    requiresNPC: 'sun_xiaomei',
    choices: [
      {
        id: 'npc_sun_collab_join',
        text: '加入，这篇报告值得做',
        label: 'A',
        effects: {
          stats: { ability: 8, achievement: 5, impression: 5 },
          hidden: { network: 5, burnout: 8 },
          statExplanations: {
            ability: '和孙晓梅共事，你的文字水平会被带着提升',
            impression: '发表调研报告是在领导视野内树立形象的有效途径',
          },
        },
        consequence: '你们分了工：你提供案例和数据，她负责框架和语言打磨。中间有几次意见分歧，她非常坚持用词的准确性，你则更在意表述的落地感。磨合之后的版本，两个人都很满意。报告被推荐到了上级内刊，发表时两个名字排在一起。孙晓梅发消息说："这可能是我在单位做过最有意义的事。"你相信她说的是真的。',
        narrativeTags: ['sun_collab_joined'],
        delayedConsequence: {
          monthsLater: 3,
          description: '那篇调研报告在系统内小范围传阅，你的名字被一个你不认识的处级干部注意到了。',
          effects: {
            stats: { impression: 5, achievement: 5 },
            hidden: { orgScore: 8 },
          },
        },
      },
      {
        id: 'npc_sun_collab_contribute',
        text: '提供素材和案例，但署名按贡献来',
        label: 'B',
        effects: {
          stats: { ability: 5, achievement: 3 },
          hidden: { network: 3, mentality: 5 },
          statExplanations: {
            ability: '即使只是贡献素材，过程中的思考也有价值',
          },
        },
        consequence: '你说："我可以提供实务这块的素材，但我没有时间深度参与，署名按实际贡献比例来。"孙晓梅说好。你整理了大量第一手案例发给她，她写成了文章。最后她说："这次算你第二作者，不是客气。"报告后来发出去了，你的名字在上面，分量轻但也有。',
        narrativeTags: ['sun_collab_partial'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_sun_collab_decline',
        text: '婉拒，近期精力不允许',
        label: 'C',
        effects: {
          stats: { teamwork: -2 },
          hidden: { burnout: -5, mentality: 3 },
        },
        consequence: '"晓梅，这个方向很好，但我最近实在没时间深度参与，怕耽误你的进度。"她停了一下，说："好，我知道了。"她找了别人，报告最终还是写出来了。你后来看到那篇报告，觉得不错，但也觉得，如果当时你加进去，结果可能会更好一点——或者不会。你无法确定，只能继续往前走。',
        narrativeTags: ['sun_collab_declined'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S2: 孙晓梅深夜倾诉考虑辞职
  {
    id: 'npc_sun_confide',
    title: '关于同事个人职业规划问题的非正式交流',
    category: 'emotional',
    description: '已经晚上十一点，单位里几乎没人了。孙晓梅还在，你们都在赶材料。她突然停下来，盯着屏幕，说了一句话，不是对着你，像是对着空气："你有没有想过，这辈子如果不在这里，你会在哪里？"你没有立刻回答。她继续说："我最近在认真考虑辞职，去写东西。不是因为这里不好，是因为我觉得时间在过，但我在写的东西不是我的。"',
    requiresNPC: 'sun_xiaomei',
    choices: [
      {
        id: 'npc_sun_confide_listen',
        text: '认真听她说，不急着给建议',
        label: 'A',
        effects: {
          stats: { popularity: 5, teamwork: 5 },
          hidden: { network: 8, mentality: 8 },
          statExplanations: {
            popularity: '能接住别人的倾诉，是很少见的能力',
          },
        },
        consequence: '你关掉了手头的文档，转过椅子，对她说："说说看。"她说了很久——关于她写的那些材料、关于那些她写了没有人知道是她写的领导发言、关于她有一本写了一半的书稿放在抽屉里。你没有劝她，没有反驳，只是在她说完后问了一句："那本书现在写到哪了？"她愣了一下，然后笑了——不是礼貌的笑，是真的笑。那一晚你们谈到了凌晨一点。',
        narrativeTags: ['sun_confide_listened'],
        delayedConsequence: {
          monthsLater: 1,
          description: '孙晓梅决定暂时留下，但开始在业余时间认真写作。她把你当作少数知道这件事的人。',
          effects: {
            hidden: { network: 10, mentality: 5 },
          },
        },
      },
      {
        id: 'npc_sun_confide_advise',
        text: '说说你的看法，辞职要慎重',
        label: 'B',
        effects: {
          stats: { teamwork: 3 },
          hidden: { mentality: 3, network: 3 },
        },
        consequence: '"晓梅，辞职这个事要想清楚，稳定工作很难得的，写作作为副业也可以……"你说了一些理性的判断。她听着，点头，但你感觉她有点失望——不是失望于你的建议本身，而是失望于你把它当成了一道题来解，而不是一个人在跟你说她的心。"你说得对，"她说，"我再想想。"',
        narrativeTags: ['sun_confide_advised'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_sun_confide_share',
        text: '也说说你自己的困惑，我们互相聊',
        label: 'C',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { mentality: 10, burnout: -5, network: 5 },
          statExplanations: {
            teamwork: '真实的相互倾诉，胜过单方面的开导',
          },
        },
        consequence: '"其实我也想过——如果换一条路，会怎样。"你说。她有点意外，然后放松了下来，说："你也有这种时候？"你们从她的困惑聊到你的迷茫，再到这份工作里那些真正有意义的瞬间。最后没有任何结论，但你们都好了一些。她说："谢谢你没有只说应该怎样，而是说了你自己。"',
        narrativeTags: ['sun_confide_mutual'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ZH1: 周慧敏以公事名义"了解情况"
  {
    id: 'npc_zhou_inquiry',
    title: '关于配合例行了解工作情况的说明',
    category: 'fate',
    description: '周慧敏出现在你面前，拿着本子，语气一板一眼："有点工作上的事想跟你了解一下，方便吗？"她没有说是什么事，你不确定这是她的日常例行，还是你身边发生了什么引起了她的注意。她的表情一贯地平静，不给你任何提示。在她面前，每个人都会不自觉地回忆自己最近有没有什么疏漏——哪怕什么都没做，这种压力也会出现。',
    requiresNPC: 'zhou_huimin',
    choices: [
      {
        id: 'npc_zhou_inquiry_open',
        text: '坦然配合，如实回答',
        label: 'A',
        effects: {
          stats: { political: 6, risk: -5 },
          hidden: { orgScore: 5, discipline: -5 },
          statExplanations: {
            political: '纪检面前的坦诚，比任何技巧都管用',
            risk: '配合彻底意味着你没什么可被利用的把柄',
          },
        },
        consequence: '你直接回答了她的每一个问题，没有多加掩饰，也没有刻意解释。她记录，偶尔追问，全程表情平静。结束时她说了一句："谢谢你配合。"你后来问了一个知情的人，知道这次是例行核查，和你没有直接关系——但你的配合态度被记录了，是正面的。',
        narrativeTags: ['zhou_inquiry_cooperated'],
        delayedConsequence: {
          monthsLater: 3,
          description: '周慧敏在相关程序中对你的配合态度给出了正面评价，进入了你的廉洁档案。',
          effects: {
            stats: { political: 3 },
            hidden: { orgScore: 5, discipline: -8 },
          },
        },
      },
      {
        id: 'npc_zhou_inquiry_ask',
        text: '先问她这次了解的具体范围',
        label: 'B',
        effects: {
          stats: { political: 5, ability: 3 },
          hidden: { mentality: 3 },
          statExplanations: {
            ability: '了解问题边界是正当权利，不是逃避',
          },
        },
        consequence: '"慧敏，这次了解的是什么方向的事？"她顿了一下，说出了大致范围。你点头，然后配合了全部问题。后来她对一个人说："这个人配合时先问了范围，这是职业素养。"这句评价通过复杂的渠道传回了你耳朵里，你心里踏实了。',
        narrativeTags: ['zhou_inquiry_scoped'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_zhou_inquiry_nervous',
        text: '配合，但说话过于谨慎',
        label: 'C',
        effects: {
          stats: { risk: 3 },
          hidden: { mentality: -5 },
          statExplanations: {
            risk: '太刻意的谨慎有时候会让人产生"有什么隐瞒"的印象',
          },
        },
        consequence: '你回答了每个问题，但每句话都在心里绕了一圈才说出口。她注意到了你的犹豫，在几处细节上多追问了几次。你没有说假话，但你的紧张本身制造了一种不必要的气氛。事后你回想，如果当时更坦然一点，可能更快就结束了。周慧敏是能分辨紧张和隐瞒的区别的人，但那条线，有时候真的很细。',
        narrativeTags: ['zhou_inquiry_nervous'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ZH2: 周慧敏私下问你一个道德困境
  {
    id: 'npc_zhou_moral_dilemma',
    title: '关于向同事征询道德判断建议的情况',
    category: 'emotional',
    description: '周慧敏把你叫到楼梯间，这次没有本子，没有公事的姿态——这本身就很反常。她直接说："我想问你一件私人的事。"停了一下，"我发现一个朋友在工作上有违规行为。不是什么大事，但按规定我应该上报。如果我不上报，我觉得自己也成了问题的一部分；如果我上报，我可能失去这个朋友。"她看着你，"你怎么看？"你意识到她不是在请示，是在问一个真实的人，要一个真实的答案。',
    requiresNPC: 'zhou_huimin',
    choices: [
      {
        id: 'npc_zhou_dilemma_principle',
        text: '说：你已经知道答案了，你只是在找勇气',
        label: 'A',
        effects: {
          stats: { political: 5 },
          hidden: { network: 8, mentality: 5 },
          statExplanations: {
            political: '给出有深度的回答，让对方真正看见你的思考',
          },
        },
        consequence: '她沉默了很长时间，然后轻轻点了点头。"你说得对。"她说了这三个字，然后走了。你不知道她最终怎么做了，但你知道那天你说了一句有用的话——不是帮她选择，是帮她看清楚自己。后来你们的关系多了一层东西，不是友情，但比同事关系更近了一档。',
        narrativeTags: ['zhou_dilemma_direct'],
        delayedConsequence: {
          monthsLater: 1,
          description: '周慧敏做了她认为对的事，她没有忘记你那天说的话。在某件涉及你的程序中，她的立场对你有利。',
          effects: {
            stats: { political: 5, risk: -5 },
            hidden: { orgScore: 5 },
          },
        },
      },
      {
        id: 'npc_zhou_dilemma_both_sides',
        text: '帮她分析两边的权衡',
        label: 'B',
        effects: {
          stats: { ability: 3, teamwork: 3 },
          hidden: { network: 5, mentality: 5 },
          statExplanations: {
            ability: '帮人理清复杂情况，是一种被低估的能力',
          },
        },
        consequence: '你把两边的后果都分析了一遍——上报的代价、不上报的代价、中间有没有别的方式处理。她听着，偶尔打断追问。最后她说："我需要想想。"过了几天你没再听她提起这件事，但她对你的态度有了变化——多了一种平时看不见的信任感。',
        narrativeTags: ['zhou_dilemma_analyzed'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_zhou_dilemma_retreat',
        text: '说这是她的事，你不好置评',
        label: 'C',
        effects: {
          hidden: { mentality: 3 },
        },
        consequence: '"慧敏，这个事挺复杂的，我说了也是一家之言，你自己判断吧。"她点点头："好。"她转身就走，你感觉到她有点失望——她不需要你替她决定，但她需要一个认真的回应，而不是被推回去。那次之后，你们的关系继续维持在普通同事的距离，没有变近，也没有变远。',
        narrativeTags: ['zhou_dilemma_avoided'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C1: 佛系陈大志突然很积极地找你帮忙
  {
    id: 'npc_chen_surprise',
    title: '关于陈大志同志积极参与工作汇报的动机说明',
    category: 'emotional',
    description: '陈大志难得地来找你，而且神情有一种说不清楚的认真："你能不能帮我一个忙？"——这句话从他嘴里说出来，你有一种时空错乱的感觉，他从来不主动请人帮忙。他解释说他需要把下周的汇报稿做得"好一点，认真一点"，不是为了领导，而是因为参加汇报的人里，有一个他不想在她面前"太差"。他脸上有一种让他整个人都不一样的东西——那是在意。',
    requiresNPC: 'chen_dazhi',
    choices: [
      {
        id: 'npc_chen_surprise_help',
        text: '帮他认真打磨那份材料',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 5 },
          hidden: { network: 8, mentality: 8 },
          statExplanations: {
            teamwork: '在别人在乎的事上帮忙，比在不在乎的事上帮一百次都更重要',
          },
        },
        consequence: '你帮他把汇报稿改了三遍，从结构到措辞，连字体大小都统一了。他认真地记了你说的每一条建议，一条一条改。汇报那天下午他发消息："我说话的时候她在看我。"过了一会儿又发："谢谢你帮我，这次不一样。"你不知道后来怎么样了，但你帮了一个人在一个重要时刻尽了力，这本身就够了。',
        narrativeTags: ['chen_surprise_helped'],
        delayedConsequence: {
          monthsLater: 1,
          description: '陈大志因为那次汇报留下了好印象，他以一种低调但真实的方式对你表示了感谢。',
          effects: {
            stats: { popularity: 3 },
            hidden: { network: 5, mentality: 5 },
          },
        },
      },
      {
        id: 'npc_chen_surprise_tease',
        text: '帮他，顺便打趣他两句',
        label: 'B',
        effects: {
          stats: { teamwork: 3, popularity: 5 },
          hidden: { network: 5, mentality: 8 },
          statExplanations: {
            popularity: '能开他玩笑还帮他，说明你们关系够近',
          },
        },
        consequence: '"陈大志，你个佛系的人，现在开始卷了？"他耳朵红了一点，说："不许说。"你笑着帮他改完了材料，顺便说了一句："加油，别搞砸了。"他没说话，但你能看出他有点感激。你们的关系从那次开始，不一样了——你是极少数几个知道陈大志也有在乎的东西的人。',
        narrativeTags: ['chen_surprise_teased'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_chen_surprise_ask',
        text: '先问问是谁，八卦一下',
        label: 'C',
        effects: {
          stats: { popularity: 2 },
          hidden: { network: 3, mentality: 5 },
        },
        consequence: '"是谁啊？"你问。他把你的问题挡了回来："不重要，你帮不帮？"你看他那副要说不说的样子，觉得好笑，还是帮了。材料改得不错。那个问题你没得到答案，但这件事让你知道了：陈大志看起来什么都不在乎，但他心里是有人的。有些人的在乎，只是不给不相关的人看。',
        narrativeTags: ['chen_surprise_curious'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C2: 陈大志在天台跟你聊"这份工作有没有意义"
  {
    id: 'npc_chen_philosophy',
    title: '关于工作意义与个人价值的非正式讨论记录',
    category: 'emotional',
    description: '你去天台透气，发现陈大志一个人站在那里，点着烟，看着远处。他听到脚步声，回头看了你一眼，没有说"你也在"，只是说了一句："你觉得这份工作有意义吗？"不是抱怨，也不是引导，就是一个真实的问题，像他在等一个真实的回答。风吹过来，他把烟夹在指间，继续看着远处。你知道他这个问题不是随便问的。',
    requiresNPC: 'chen_dazhi',
    choices: [
      {
        id: 'npc_chen_philosophy_honest',
        text: '认真回答：有些时候有，有些时候没有',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { mentality: 10, network: 8, burnout: -5 },
          statExplanations: {
            teamwork: '真实的回答胜过一切正确的答案',
          },
        },
        consequence: '"有些时候有，有些时候真的没有。"你说。他点了点头，没说话。过了一会儿他说："我觉得有意义的那几次，都是因为做了一件确实有用的事——不是因为被表扬，不是因为升职，就是有用。"你们在天台站了半个小时，没有结论，只有两个人在傍晚的光里各自想着什么。那种时刻，比任何团建都更像真正的同事。',
        narrativeTags: ['chen_philosophy_honest'],
        delayedConsequence: {
          monthsLater: 2,
          description: '你在陈大志身上学到了一种看问题的方式，在你自己感到迷茫时，那个对话重新浮现。',
          effects: {
            hidden: { mentality: 8, burnout: -8 },
          },
        },
      },
      {
        id: 'npc_chen_philosophy_yes',
        text: '说：有意义，你找到过那些时刻',
        label: 'B',
        effects: {
          stats: { teamwork: 3 },
          hidden: { mentality: 8, network: 5 },
        },
        consequence: '你说了两三个具体的时刻——某次帮到了一个真实的人，某次做出来的东西确实有效，某次被信任了。他听着，抽了口烟，说："嗯，你这样想挺好的。"他没有说他自己的，但你感觉他的问题得到了某种回应——不是答案，是陪伴。',
        narrativeTags: ['chen_philosophy_positive'],
        isEasiestChoice: true,
      },
      {
        id: 'npc_chen_philosophy_question',
        text: '反问他：你为什么这么问',
        label: 'C',
        effects: {
          stats: { ability: 3 },
          hidden: { network: 8, mentality: 5 },
          statExplanations: {
            ability: '好奇心和追问，有时候比答案更有价值',
          },
        },
        consequence: '"你为什么这么问？"你说。他沉默了一会儿，然后说了一件事：他有个同学，在互联网公司，薪资是他三倍，前几天忽然跟他说"我不知道自己每天在做什么"。"他那么赚钱，他都觉得没意义。我这样的，应该更没意义才对。但我不知道为什么……"他停下来，没说完。你们谁也没有答案，但你们各自想了很久。',
        narrativeTags: ['chen_philosophy_questioned'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
