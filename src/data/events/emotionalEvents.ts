// ==========================================
// C类事件：心酸/温暖（12个）
// ==========================================

import type { GameEvent } from '../../types/events'

export const EMOTIONAL_EVENTS: GameEvent[] = [
  // C1: 老同志退休
  {
    id: 'c_veteran_retire',
    title: '关于欢送退休同志的活动通知',
    category: 'emotional',
    description: '老王退休了。最后一天，他把你叫到茶水间，从抽屉里掏出一个泛黄的笔记本。"这是我二十年的心得，谁和谁是什么关系，哪些事能做哪些不能碰。你留着。"',
    requiresNPC: 'wang_jianguo',
    choices: [
      {
        id: 'c1_accept',
        text: '郑重收下笔记本',
        label: 'A',
        effects: {
          hidden: { network: 15, mentality: 5 },
        },
        consequence: '你翻开笔记本，里面密密麻麻记着各种人脉关系和"潜规则"。这些东西，没人会教你。',
      },
      {
        id: 'c1_decline',
        text: '婉拒："您留着做个纪念"',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: 3 },
        },
        consequence: '老王笑了笑："也好，有些东西不知道也是福气。"他把笔记本装进了退休的行李箱。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C2: 深夜办公室
  {
    id: 'c_midnight_office',
    title: '关于加班补助申报的说明',
    category: 'emotional',
    description: '凌晨两点，你从厕所回来，发现隔壁办公室的灯也亮着。推门一看，同事正趴在桌上，旁边放着半杯冷掉的咖啡和一碗泡面。你们对视了一眼，都笑了。',
    choices: [
      {
        id: 'c2_chat',
        text: '泡两杯茶，聊聊天',
        label: 'A',
        effects: {
          stats: { health: -1, teamwork: 3 },
          hidden: { burnout: -5, mentality: 5 },
          statExplanations: {
            health: '熬夜聊天身体还是有些吃不消',
            teamwork: '深夜交心让彼此更加信任',
          },
        },
        consequence: '你们聊了半小时，从工作聊到人生。"其实有时候觉得，这份工作唯一的好处就是——有人陪你加班。"',
      },
      {
        id: 'c2_nod',
        text: '相视一笑，各自继续',
        label: 'B',
        effects: {
          hidden: { mentality: 3 },
        },
        consequence: '有些默契不需要言语。你回到座位上，突然觉得没那么累了。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 3,
  },

  // C3: 群众的锦旗
  {
    id: 'c_pennant',
    title: '关于群众表扬的情况记录',
    category: 'emotional',
    description: '门卫说有人找你。下楼一看，一位中年妇女带着孩子，手里捧着一面锦旗。原来是你之前帮过的低保户——你花了三周帮她跑通了审批流程。她眼睛红红的："谢谢你，真的谢谢你。"',
    choices: [
      {
        id: 'c3_humble',
        text: '谦虚接受，记录在案',
        label: 'A',
        effects: {
          stats: { popularity: 8, achievement: 3, teamwork: 2 },
          hidden: { mentality: 10 },
          statExplanations: {
            popularity: '群众的认可让你口碑更好',
            achievement: '帮助群众解决实际问题是实绩',
            teamwork: '科室同事为共同荣誉感到自豪',
          },
        },
        consequence: '你把锦旗挂在科室的墙上。偶尔抬头看见，会想起这份工作的意义。',
        easterEggFlag: 'helpedCitizen_lowIncome',
      },
      {
        id: 'c3_photo',
        text: '拍照发领导看看',
        label: 'B',
        effects: {
          stats: { impression: 5, popularity: 3, achievement: 5, teamwork: -2 },
          statExplanations: {
            impression: '领导看到了你的工作成果',
            popularity: '群众表扬被广泛传播',
            achievement: '锦旗成了科室的亮点',
            teamwork: '有同事觉得你在"作秀邀功"',
          },
        },
        consequence: '领导在群里点了赞，还转发到了局务会上。同事们有的真心佩服，有的觉得你在"作秀"。',
      },
      {
        id: 'c3_private',
        text: '低调收下，不声张',
        label: 'C',
        effects: {
          stats: { popularity: 10, impression: -2 },
          hidden: { mentality: 15 },
          statExplanations: {
            popularity: '低调反而让群众更信任你',
            impression: '领导不知道你做了好事，少了一次表现机会',
          },
        },
        consequence: '你把锦旗收在柜子里。这份温暖，你想自己留着。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // C4: 被否定的三个月
  {
    id: 'c_rejected_report',
    title: '关于调研报告审核意见的反馈',
    category: 'emotional',
    description: '你用了三个月，跑了十几个乡镇，写了两万字的调研报告。满怀期待地交给领导。领导翻了五分钟，合上了："方向不对，重写。"你感觉天塌了。',
    choices: [
      {
        id: 'c4_rewrite',
        text: '调整方向，重新来过',
        label: 'A',
        effects: {
          stats: { ability: 5, health: -3 },
          hidden: { burnout: 15, mentality: -10 },
        },
        consequence: '你含着泪重新开始。又花了两个月，新报告终于通过了。但你知道，第一版里那些真实的声音，永远不会有人看到了。',
      },
      {
        id: 'c4_argue',
        text: '据理力争，解释调研发现',
        label: 'B',
        effects: {
          stats: { impression: -8, ability: 3 },
          hidden: { mentality: 5 },
        },
        consequence: '领导听了十分钟，摇头："你说的都对，但这不是上面想看的。"你终于明白了某些"调研"的真正目的。',
      },
      {
        id: 'c4_cry',
        text: '默默接受，回家大哭一场',
        label: 'C',
        effects: {
          stats: { health: -2 },
          hidden: { mentality: -15, burnout: 5 },
        },
        consequence: '你在车里坐了很久。三个月的心血，五分钟否决。你不知道自己在干什么。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 2,
  },

  // C5: 孩子家长会
  {
    id: 'c_parents_meeting',
    title: '关于子女教育的个人反思',
    category: 'emotional',
    description: '孩子学校开家长会，老师单独找你谈话。"XX最近写了篇作文，题目是《我的爸爸/妈妈》，里面写的是——『爸爸/妈妈从来没有来接过我，他/她总是很忙很忙。『孩子在课堂上哭了。"',
    choices: [
      {
        id: 'c5_promise',
        text: '下决心多陪孩子',
        label: 'A',
        effects: {
          stats: { impression: -3 },
          hidden: { family: 15, mentality: -5, burnout: -5 },
        },
        consequence: '你开始按时下班接孩子。同事们有点不习惯你这么"准时"了。但孩子的笑容让你觉得值得。',
      },
      {
        id: 'c5_guilty',
        text: '买个礼物补偿一下',
        label: 'B',
        effects: {
          hidden: { family: 3, mentality: -8 },
        },
        consequence: '孩子拆开礼物时很开心，但你心里清楚，这不是她/他真正需要的。',
        isEasiestChoice: true,
      },
      {
        id: 'c5_rationalize',
        text: '告诉孩子爸妈在做重要的事',
        label: 'C',
        effects: {
          hidden: { family: -5, mentality: -3 },
        },
        consequence: '孩子似懂非懂地点点头。但那篇作文，你反复看了好几遍。',
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // C6: 扶贫路上
  {
    id: 'c_poverty_alleviation',
    title: '关于结对帮扶工作的阶段性总结',
    category: 'emotional',
    description: '你对口帮扶的贫困户老张，年底了送来一袋自家种的花生。他憨厚地笑着："没啥好东西，就是自家地里的，你尝尝。"你知道这一袋花生对他意味着什么——这是他最好的收成。',
    choices: [
      {
        id: 'c6_accept',
        text: '收下花生，回送一些生活用品',
        label: 'A',
        effects: {
          stats: { popularity: 5 },
          hidden: { mentality: 10, family: 3 },
        },
        consequence: '你收了花生，第二天买了米面油送去。老张红了眼眶："你是个好人。"晚上你把花生煮了，很香，是小时候的味道。',
        easterEggFlag: 'helpedCitizen_peanut',
      },
      {
        id: 'c6_refuse',
        text: '坚决不收，按纪律来',
        label: 'B',
        effects: {
          stats: { political: 3, popularity: -3 },
        },
        consequence: '老张尴尬地站在那里，手足无措。你解释说是纪律不允许。他走的时候低着头，你觉得自己做对了，但心里不舒服。',
      },
      {
        id: 'c6_share',
        text: '收下花生，分给同事们尝尝',
        label: 'C',
        effects: {
          stats: { popularity: 3, teamwork: 3 },
          hidden: { mentality: 5 },
          statExplanations: {
            popularity: '分享帮扶故事传递了正能量',
            teamwork: '和同事分享让大家感情更近了',
          },
        },
        consequence: '同事们吃着花生，听你讲帮扶的故事。有人沉默了。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // C7: 同事的诊断书
  {
    id: 'c_colleague_diagnosis',
    title: '关于关爱职工健康的倡议',
    category: 'emotional',
    description: '你最好的搭档从体检中心回来，脸色很不好。你追问了半天，她/他才掏出诊断书——甲状腺结节，需要进一步检查，疑似恶性。她/他是科里的骨干，上有老下有小。',
    choices: [
      {
        id: 'c7_help',
        text: '主动分担她/他的工作',
        label: 'A',
        effects: {
          stats: { health: -3, popularity: 5, teamwork: 5 },
          hidden: { burnout: 10, mentality: -5, family: -3 },
          statExplanations: {
            health: '额外的工作量让身体吃不消',
            popularity: '你的义举赢得了大家的尊重',
            teamwork: '患难见真情，同事关系更加牢固',
          },
        },
        consequence: '你默默接过了她/他的工作。每天多干两三个小时，但你不想让她/他操心。最后复查是良性，你们都松了一口气。',
        narrativeTags: ['helped_colleague', 'self_sacrifice'],
      },
      {
        id: 'c7_report',
        text: '建议她/他向领导请假治疗',
        label: 'B',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: -3 },
        },
        consequence: '她/他犹豫了很久，怕影响年终考评。最后还是去了。空出来的工作被分摊到所有人身上。',
        isEasiestChoice: true,
      },
      {
        id: 'c7_donate',
        text: '发起同事众筹',
        label: 'C',
        effects: {
          stats: { popularity: 8, impression: -2, teamwork: 5 },
          hidden: { network: 5 },
          statExplanations: {
            popularity: '组织众筹让大家都很感动',
            impression: '领导觉得你搞这些影响了正常工作',
            teamwork: '共同帮助同事让科室凝聚力大增',
          },
        },
        consequence: '科室里每个人都捐了钱。她/他住院那天，你们全科去看望。她/他笑着说："有你们这些同事，什么都值了。"',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C8: 十年聚会
  {
    id: 'c_reunion',
    title: '关于同届入职十周年聚会的随想',
    category: 'emotional',
    description: '十年前一起入职的八个人，聚在了一起。老赵已经是副处了，小刘辞职去了企业年薪百万，小陈还是科员但家庭幸福美满。席间有人敬酒时感慨："当年谁能想到，我们会走出这么不同的路。"',
    choices: [
      {
        id: 'c8_toast',
        text: '举杯祝福，真心为大家高兴',
        label: 'A',
        effects: {
          stats: { teamwork: 2 },
          hidden: { mentality: 10 },
          statExplanations: {
            teamwork: '真心祝福的态度让老同事们更亲近你',
          },
        },
        consequence: '你由衷地为每个人高兴。虽然路不同，但当年的友谊还在。回家路上你很平静。',
        isEasiestChoice: true,
      },
      {
        id: 'c8_compare',
        text: '暗自比较，心里不是滋味',
        label: 'B',
        effects: {
          hidden: { mentality: -10 },
        },
        consequence: '你笑着敬酒，但脑子里一直在算：他们的房子多大，车什么牌子，孩子上什么学校……回家后你失眠了。',
      },
      {
        id: 'c8_reflect',
        text: '认真反思自己这十年',
        label: 'C',
        effects: {
          hidden: { mentality: 5 },
        },
        consequence: '你在笔记本上列了一份十年清单。有遗憾，也有收获。你决定后面的路，要走得更明白一些。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    triggerCondition: { minRankLevel: 2 },
  },

  // C9: 领导的"小忙"
  {
    id: 'c_leader_favor',
    title: '关于人事工作纪律的补充说明',
    category: 'emotional',
    description: '领导找你喝茶，闲聊了半小时，最后"不经意"地说："我有个侄子今年毕业，简历你看看，放进招聘材料里。"你知道，这不是"看看"，这是指令。',
    choices: [
      {
        id: 'c9_obey',
        text: '照办，把简历放进去',
        label: 'A',
        effects: {
          stats: { impression: 10, risk: 10, teamwork: -3 },
          hidden: { discipline: 8 },
          addStain: true,
          statExplanations: {
            impression: '帮了领导的忙，关系更近了',
            risk: '违规操作留下了把柄',
            teamwork: '知情同事对你的做法心存不满',
          },
        },
        consequence: '你默默地把简历加了进去。领导的侄子后来确实通过了面试——他的能力还行，但你知道这个"还行"是建立在什么基础上的。',
        narrativeTags: ['obeyed_improper_order', 'compromised_integrity'],
      },
      {
        id: 'c9_refuse',
        text: '委婉拒绝，说流程不允许',
        label: 'B',
        effects: {
          stats: { impression: -15, political: 5, risk: -3, teamwork: 2 },
          hidden: { mentality: 5, discipline: -5 },
          statExplanations: {
            impression: '拒绝领导的"请求"，关系降到冰点',
            political: '坚守原则体现了政治素养',
            risk: '没有留下违规把柄',
            teamwork: '同事暗暗佩服你的勇气',
          },
        },
        consequence: '领导脸上的笑容僵了一秒。"好吧，你说了算。"之后三个月，他没有单独找你说过一句话。',
        narrativeTags: ['refused_improper_order', 'high_integrity'],
      },
      {
        id: 'c9_deflect',
        text: '建议走正规渠道报名',
        label: 'C',
        effects: {
          stats: { impression: -5, political: 3, teamwork: 1 },
          statExplanations: {
            impression: '没有直接帮忙，领导有些不悦',
            political: '建议走正规渠道体现了规矩意识',
            teamwork: '同事觉得你处事圆滑但有底线',
          },
        },
        consequence: '你说"让他走正规流程报名，能力够的话肯定没问题。"领导似笑非笑地看了你一眼。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
  },

  // C10: 暴雨中的抢险
  {
    id: 'c_flood_rescue',
    title: '关于防汛抢险工作的紧急通报',
    category: 'emotional',
    description: '台风天，全员紧急到岗。你负责的片区有积水需要转移群众。你家也在低洼地段——刚才爱人打电话说地下室进水了。你看了看手里的任务分配表和手机上的未接来电。',
    choices: [
      {
        id: 'c10_duty',
        text: '坚守岗位，先完成救援',
        label: 'A',
        effects: {
          stats: { popularity: 10, achievement: 8, health: -5 },
          hidden: { family: -10, burnout: 10, mentality: 5 },
          addHonor: '防汛抢险先进个人',
        },
        consequence: '你在暴雨里干了一夜。转移了三十多户群众，却顾不上自己的家。回到家时，爱人红着眼，但没有说一句责备的话。',
      },
      {
        id: 'c10_home_first',
        text: '先回家处理，再赶回来',
        label: 'B',
        effects: {
          stats: { impression: -5, popularity: -3 },
          hidden: { family: 10 },
        },
        consequence: '你偷偷溜回家安顿好，又赶了回来。没人发现，但你心里有愧——那一个小时里，少了一个人在前线。',
      },
      {
        id: 'c10_arrange',
        text: '让邻居帮忙照应家里',
        label: 'C',
        effects: {
          stats: { popularity: 5, health: -3 },
          hidden: { family: -3, burnout: 5 },
        },
        consequence: '你打了几个电话安排好家里，然后全力投入抢险。两头牵挂，但至少都顾到了。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    seasonalMonth: 9,
  },

  // C11: 退休倒计时
  {
    id: 'c_retirement_countdown',
    title: '关于退休人员欢送安排的通知',
    category: 'emotional',
    description: '一位即将退休的老同志请你帮忙搬东西。收拾办公室时，他看着窗外说："小X啊，我干了三十年，你说最重要的是什么？"',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'c11_listen',
        text: '"您说，我听着。"',
        label: 'A',
        effects: {
          hidden: { mentality: 10 },
        },
        consequence: '老同志说了很多。关于遗憾、关于家人、关于那些没能做到的事。最后他说："别走我的老路。"你沉默了很久。',
      },
      {
        id: 'c11_health',
        text: '"身体最重要吧？"',
        label: 'B',
        effects: {
          hidden: { mentality: 5 },
        },
        consequence: '老同志笑了："对，也不全对。身体是前面的1，其他都是后面的0。但光有1，也不是人生啊。"',
        isEasiestChoice: true,
      },
      {
        id: 'c11_meta',
        text: '"有时候我觉得，一切好像都在重复……"',
        label: 'C',
        effects: {
          hidden: { mentality: 15 },
        },
        consequence: '老同志愣住了。他看着你，眼神很深："你说得对。我有时候也觉得……我们都活在一个游戏里。"',
        condition: { minPlaythrough: 2 },
        easterEggFlag: 'fourthWall',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C12: 组织的温暖
  {
    id: 'c_organization_warmth',
    title: '关于慰问生病职工的通知',
    category: 'emotional',
    description: '你生病住院了。第二天一早，工会主席来了，带着慰问金和水果。同事们凑钱买了花，在花束里夹了一张卡片，上面写满了祝福的话。你翻着卡片，鼻子酸了。',
    triggerCondition: { maxStat: { health: 30 } },
    choices: [
      {
        id: 'c12_grateful',
        text: '认真感谢每一个人',
        label: 'A',
        effects: {
          stats: { health: 5, popularity: 5 },
          hidden: { mentality: 15, family: 5 },
        },
        consequence: '你给每个同事回了信息。有人说"赶紧养好了回来，活都堆着呢"——你知道这是他们的方式说"我们想你了"。',
        isEasiestChoice: true,
      },
      {
        id: 'c12_reflect',
        text: '躺在病床上反思工作方式',
        label: 'B',
        effects: {
          stats: { health: 3 },
          hidden: { mentality: 10, burnout: -20 },
        },
        consequence: '你决定出院后要改变节奏。身体是1，其他都是0——老同志说的话，你终于真的听进去了。',
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },
]
