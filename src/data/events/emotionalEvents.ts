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
        delayedConsequence: {
          monthsLater: 9,
          effects: { hidden: { network: 8, mentality: 5 } },
          description: '你在一次棘手的跨科室协调中，悄悄翻出了笔记本——某个关键人物的脾气和忌讳都写得清清楚楚。那次协调出奇地顺利。你突然理解了老王为什么把这本子传给你。',
        },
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
      {
        // Gray path: accept but never actually open it
        id: 'c1_keep_but_not_open',
        text: '收下，但心里知道自己可能不会看',
        label: 'C',
        effects: {
          stats: { political: 1 },
          hidden: { mentality: 2, network: 5 },
        },
        consequence: '你郑重地收下了本子，装进了包里。两周后，本子还在包底，被一堆材料压着。你知道你该翻，但又觉得——那里面写的，是另一个时代的规则。',
        delayedConsequence: {
          monthsLater: 8,
          effects: { hidden: { network: 8, mentality: 5 } },
          description: '某天科室协调出了难题，你在包里翻东西时，本子掉出来了。你鬼使神差地打开，翻到了一个人的名字——正是今天最难搞定的那位。老王当年写的几行字，让这件事峰回路转。有些东西，压在包底的时候，已经在生根。',
        },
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
        delayedConsequence: {
          monthsLater: 5,
          effects: { stats: { teamwork: 5 }, hidden: { network: 5 } },
          description: '那个深夜聊天的同事，在一次你被孤立的科室风波里，是唯一主动站出来帮你说话的人。你后来想，那半小时的茶，值了。',
        },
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
      {
        // Gray path: start chatting, then feel guilty and return to work early
        id: 'c2_short_chat',
        text: '聊了几句，说"咱们都赶紧忙吧"',
        label: 'C',
        effects: {
          stats: { teamwork: 2 },
          hidden: { burnout: -3, mentality: 5 },
        },
        consequence: '"你也在加班啊。""对，材料明天要。"沉默了两秒，你们心照不宣地都说了句"行，你先忙"。各自回去了。没什么深刻的对话，但那一刻的对视，比任何语言都更懂彼此。',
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
        delayedConsequence: {
          monthsLater: 10,
          effects: { stats: { ability: 5 }, hidden: { mentality: 8 } },
          description: '两年后你再次写调研报告，动笔前脑子里先过一遍"上面想看什么"。三天就写完了，领导直接批示"可用"。你不确定这是成长，还是另一种意义上的丢失。',
        },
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
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { political: 3 }, hidden: { mentality: 5 } },
          description: '那份被否定的报告里提到的一个问题，一年后在另一个县爆发成了群体事件。没有人提起你当年的报告，但你把那份被否的稿子翻出来看了很久。',
        },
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
      {
        // Gray path: accept the rejection but secretly keep the original draft
        id: 'c4_keep_original',
        text: '说好的重写，但把原稿存在了硬盘深处',
        label: 'D',
        effects: {
          stats: { ability: 2 },
          hidden: { mentality: 3, burnout: 8 },
        },
        consequence: '你新建了一个文件夹，路径很深，名字很普通。把那份两万字的初稿放了进去，关掉窗口，打开新文档，重新开始。你没有和任何人说起这件事。那份稿子就那样在硬盘里待着——既不发表，也不删除。',
        narrativeTags: ['preserved_authentic_voice'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { hidden: { mentality: 10 } },
          description: '一年半后，你找到了当时的那份初稿，重新读了一遍。里面写的几个问题，后来都发生了。你没有给任何人看，但你知道了：有些东西写出来，不是为了被看见，而是为了证明你曾经真的想过。',
        },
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
        delayedConsequence: {
          monthsLater: 7,
          effects: { hidden: { family: 10, mentality: 10 } },
          description: '孩子这次的作文题目还是《我的爸爸/妈妈》。班主任特意发给你看——孩子写道："我的爸爸/妈妈开始每天来接我了，我觉得他/她变了，变好了。"你在车里读完，哭了很久。',
        },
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
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { family: -5, mentality: -5 } },
          description: '孩子开始对礼物越来越不在乎了，但也越来越少主动找你讲学校的事。你问他/她今天发生了什么，孩子说"没什么"，然后回屋关门。那扇门，什么时候变得这么重？',
        },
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
      {
        // Gray path: change nothing, but feel terrible about it for months
        id: 'c5_guilt_linger',
        text: '什么都没改，但把那篇作文拍了下来',
        label: 'D',
        effects: {
          hidden: { family: -3, mentality: -8, burnout: 5 },
        },
        consequence: '你用手机拍下了那篇作文，保存在相册里。你没有告诉任何人，也没有改变任何事。那张照片你偶尔翻出来看，每次都觉得心里像压着什么，又不知道该怎么解决。有时候，最难受的不是问题，而是你清楚地看见了问题，却还是没有解决它。',
        narrativeTags: ['aware_but_stuck', 'family_guilt'],
        delayedConsequence: {
          monthsLater: 9,
          effects: { hidden: { family: -8, mentality: -5 } },
          description: '九个月后，你整理手机，翻到了那张照片。孩子这次作文题目是《我的愿望》，班主任没有特别联系你。你不知道那篇作文写了什么，你也没有问。',
        },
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
      {
        // Gray path: accept but feel the bureaucratic distance acutely
        id: 'c6_accept_conflicted',
        text: '收下花生，但回家路上一直在想这份礼物的重量',
        label: 'D',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 8, burnout: -3 },
        },
        consequence: '你收了花生，简单道了谢。开车回家的路上，你一直没有说话。那袋花生放在副驾驶，你想起老张家地里的泥、他来的路上坐了多少站车、这袋花生他可能攒了多久才舍得带来。你的工作做到了制度允许的最好，但你不确定，这对他来说够不够。',
        narrativeTags: ['empathy_burden', 'systemic_reflection'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { mentality: 8, burnout: -5 } },
          description: '六个月后，老张家的花生丰收了，他又送来了一袋，比上次更多。你接过来，说了句"今年收成好啊"。老张笑得眼睛眯起来。这次回家路上，你没有那么沉默了。',
        },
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
        delayedConsequence: {
          monthsLater: 8,
          effects: { stats: { teamwork: 5, popularity: 3 }, hidden: { network: 8 } },
          description: '她/他回来后一直记着这件事。年底单位分配一个额外福利名额，她/他第一个推荐了你的名字，"这个应该给他/她，之前我生病的时候，他/她撑起了整个科室"。',
        },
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
      {
        // Gray path: just drink, feel the numbness, and go home
        id: 'c8_just_drink',
        text: '什么都没想，只是把酒喝完',
        label: 'D',
        effects: {
          stats: { health: -2 },
          hidden: { mentality: -3, burnout: -5 },
        },
        consequence: '你笑着举杯，应和着所有人的话，多喝了几杯。散场的时候你也不知道说了什么，乘着微醺回了家，把鞋踢在门口，倒在床上。那种不想比较、不想反思、什么都不想的状态，有时候也是一种自我保护。',
        narrativeTags: ['emotional_avoidance'],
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
        delayedConsequence: {
          monthsLater: 14,
          effects: { stats: { risk: 10 }, hidden: { discipline: 8 } },
          description: '那个"通过了面试"的侄子，后来在工作中出了事故。纪委调查招聘程序时，你的名字出现在了报告里。领导依然安然无恙，但当年那份手被你填进去的简历，成了你档案里永久的注脚。',
        },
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
        delayedConsequence: {
          monthsLater: 11,
          effects: { stats: { political: 5 }, hidden: { orgScore: 8 } },
          description: '那次招聘的违规问题后来被举报，领导受到了处分。巡视组找你了解情况时，你坦然地说"当时没有执行"。对方点点头，在本子上写了什么，对你的态度明显温和了几分。',
        },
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
        delayedConsequence: {
          monthsLater: 4,
          effects: { hidden: { family: -5, mentality: 8 } },
          description: '那次抢险里你转移的群众中，有一位老奶奶后来专程找到单位，送来了一袋自家种的枣。她握着你的手说了很久，你一句话也没说出口。爱人知道后，沉默了一会儿，说："你做的那些，是值得的。"',
        },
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
      {
        // Gray path: moved but already thinking about the backlog
        id: 'c12_touched_but_worried',
        text: '很感动，但脑子里还在想没处理完的工作',
        label: 'C',
        effects: {
          stats: { health: 2 },
          hidden: { mentality: 3, burnout: 5 },
        },
        consequence: '花束的香气混着消毒水的味道，你拿着那张卡片，鼻子酸了。然后你拿出手机——昨天有三条工作消息没回。你攥着手机犹豫了一下，把它翻面扣在被子上。这一次，先让自己好好休息。',
        narrativeTags: ['workaholism_awareness'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { hidden: { burnout: -10, mentality: 5 } },
          description: '出院后你请了一周假。同事们说你气色好了很多，有人悄悄说"你终于像个人了"。你当时笑了，后来想了很久——原来之前那种状态，在别人眼里不像个人。',
        },
      },
    ],
    triggerWeight: 6,
    maxTriggerCount: 1,
  },

  // C13: 老同事退休告别
  {
    id: 'c_farewell_old_colleague',
    title: '关于欢送退休同志的通知',
    category: 'emotional',
    description: '跟了你十年的搭档老刘要退休了。他把你拉到走廊尽头，递给你一盒茶叶："这盒龙井，是我当年第一次跑省厅时人家给的。我一直没舍得喝。给你吧，你以后的路还长。"',
    choices: [
      {
        id: 'c13_toast',
        text: '请老刘吃顿饭，好好聊聊',
        label: 'A',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { mentality: 10, network: 5 },
        },
        consequence: '饭桌上老刘喝多了，絮絮叨叨说了很多"当年的事"。有些你知道，有些你第一次听到。末了他拍着你说："以后没人罩你了，自己小心点。"',
        narrativeTags: ['farewell_mentor'],
      },
      {
        id: 'c13_gift',
        text: '回赠一支好钢笔',
        label: 'B',
        effects: {
          stats: { teamwork: 3 },
          hidden: { mentality: 5 },
        },
        consequence: '老刘愣了一下，然后笑了："你这孩子。"他把钢笔别在胸口的口袋里，拍了拍。',
        isEasiestChoice: true,
      },
      {
        id: 'c13_learn',
        text: '趁最后几天请教工作经验',
        label: 'C',
        effects: {
          stats: { ability: 5 },
          hidden: { network: 8 },
        },
        consequence: '老刘把他的"通讯录"——一个写满电话号码的笔记本——复印了一份给你。"这些人，关键时刻能救命。"',
        narrativeTags: ['inherited_network'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
    triggerCondition: { minRankLevel: 2 },
  },

  // C14: 收到群众感谢信
  {
    id: 'c_thank_you_letter',
    title: '关于转发群众来信的通知',
    category: 'emotional',
    description: '收发室送来一封手写信。歪歪扭扭的字迹，是你半年前帮助过的一位老农民写的。信上说他家的低保批下来了，女儿也上了大学。末尾写着："X同志是好人，我们一家都记着您的恩。"你盯着信，眼眶发热。',
    choices: [
      {
        id: 'c14_keep',
        text: '把信仔细收好',
        label: 'A',
        effects: {
          stats: { popularity: 5 },
          hidden: { mentality: 15, burnout: -10 },
        },
        consequence: '你把信夹在了工作日志的第一页。以后每次觉得累了、没意思了，就翻开看看。',
        narrativeTags: ['peoples_gratitude'],
      },
      {
        id: 'c14_share',
        text: '在科室分享这封信',
        label: 'B',
        effects: {
          stats: { popularity: 3, teamwork: 5, impression: 3 },
          hidden: { mentality: 8 },
        },
        consequence: '同事们传阅了这封信。平时嬉皮笑脸的陈大志安静了一会儿，说："有时候觉得，我们做的事也不是没有意义。"',
      },
      {
        id: 'c14_humble',
        text: '回信说这是应该做的',
        label: 'C',
        effects: {
          stats: { popularity: 8, political: 3 },
          hidden: { mentality: 10 },
        },
        consequence: '你认真回了一封信。后来听说老人把你的回信裱起来挂在了堂屋里。你不知道该笑还是该哭。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    triggerCondition: { minStat: { popularity: 50 } },
  },

  // C15: 深夜加班同事送夜宵
  {
    id: 'c_midnight_snack',
    title: '关于规范加班管理的通知',
    category: 'emotional',
    description: '深夜十一点，你一个人在办公室赶材料。门突然被推开，孙晓梅端着一碗热面条进来："我看你灯还亮着。别拿身体不当回事。"面条上卧着一个荷包蛋。',
    requiresNPC: 'sun_xiaomei',
    choices: [
      {
        id: 'c15_touched',
        text: '感动，放下笔先吃面',
        label: 'A',
        effects: {
          stats: { health: 3, teamwork: 5 },
          hidden: { burnout: -10, mentality: 8 },
        },
        consequence: '面条很普通，但你吃出了家里的味道。吃完继续写，不知怎的，思路顺畅了很多。',
        isEasiestChoice: true,
      },
      {
        id: 'c15_work_first',
        text: '"等我写完这段再吃"',
        label: 'B',
        effects: {
          stats: { achievement: 3, teamwork: -2 },
          hidden: { burnout: 5 },
        },
        consequence: '孙晓梅叹了口气走了。面条凉了，你也没吃几口。但材料确实赶出来了。',
      },
      {
        id: 'c15_chat',
        text: '拉她坐下聊几句',
        label: 'C',
        effects: {
          stats: { teamwork: 8 },
          hidden: { mentality: 10, network: 5 },
        },
        consequence: '你们聊了半小时。她说起自己当年也是这么熬过来的。"后来想通了，不值得。但你们年轻人不信。"你笑了。',
        narrativeTags: ['colleague_bonding'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
    triggerCondition: { maxStat: { health: 50 } },
  },

  // C16: 孩子考试考砸了
  {
    id: 'c_child_exam_fail',
    title: '关于注重家庭教育的倡议',
    category: 'emotional',
    description: '班主任打来电话：你家孩子这次期末考试倒数第五。"家长是不是太忙了？孩子作业经常不做。"挂了电话你翻开日历——上次辅导孩子功课是什么时候？你已经想不起来了。',
    choices: [
      {
        id: 'c16_adjust',
        text: '调整工作节奏，每晚辅导孩子',
        label: 'A',
        effects: {
          stats: { achievement: -5, health: -2 },
          hidden: { family: 20, burnout: 8, mentality: 5 },
          statExplanations: {
            achievement: '精力分散，工作效率下降',
            health: '白天上班晚上带娃，更累了',
          },
        },
        consequence: '你开始每晚八点准时回家。孩子的成绩慢慢有了起色，领导的脸色慢慢有了变化。人生就是这么难。',
        narrativeTags: ['chose_family'],
      },
      {
        id: 'c16_tutor',
        text: '给孩子报个补习班',
        label: 'B',
        effects: {
          hidden: { family: 5, mentality: -5 },
        },
        consequence: '花钱解决问题，最省事的办法。孩子不太开心，但成绩确实提上去了。只是每次接送的时候，你发现别人家都是父母亲自来。',
        isEasiestChoice: true,
      },
      {
        id: 'c16_talk',
        text: '和孩子认真谈一次心',
        label: 'C',
        effects: {
          hidden: { family: 15, mentality: 10 },
        },
        consequence: '你们坐在阳台上聊了很久。孩子说："爸爸/妈妈，你是不是不喜欢我了？"那一刻，你觉得所有的晋升都不重要了。',
        narrativeTags: ['family_reflection'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 1,
  },

  // C17: 单位门口老上访户
  {
    id: 'c_persistent_petitioner',
    title: '关于做好信访维稳工作的通知',
    category: 'emotional',
    description: '单位门口又来了那个老张头。这已经是他第37次来了——因为十年前的一块宅基地。保安不让他进，他就坐在门口台阶上，身边放着一个编织袋。下着小雨，他没有伞。',
    choices: [
      {
        id: 'c17_help',
        text: '给他倒杯热茶，认真听他说',
        label: 'A',
        effects: {
          stats: { popularity: 8, achievement: -3 },
          hidden: { mentality: 10 },
          statExplanations: {
            popularity: '群众看到了你的诚意',
            achievement: '花时间在信访上，其他工作耽误了',
          },
        },
        consequence: '老张头说了两个小时。说到儿子不让他来的时候哭了。你能做的不多，但至少，这是十年来第一次有人认真听他说完。',
        narrativeTags: ['helped_petitioner', 'peoples_voice'],
      },
      {
        id: 'c17_procedure',
        text: '按程序登记，转交信访科',
        label: 'B',
        effects: {
          stats: { political: 2 },
          hidden: { mentality: -3 },
        },
        consequence: '你帮他填了表格，交给信访科。信访科的人看了看说："又是他啊。"表格大概率会被归档，然后再也没人翻开。',
        isEasiestChoice: true,
      },
      {
        id: 'c17_umbrella',
        text: '先给他一把伞，改天再来',
        label: 'C',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 3 },
        },
        consequence: '你递过去一把伞。老张头抬头看了你一眼，"小同志，你是好人。"然后慢慢站起来走了。伞三天后被放回了门卫室。',
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // C18: 同事家里出事
  {
    id: 'c_colleague_family_crisis',
    title: '关于开展互助关爱活动的通知',
    category: 'emotional',
    description: '周慧敏请了紧急假——她妈妈确诊了肺癌。整个科室的气氛都沉了下来。她手头还有一个下周必须交的报告。',
    requiresNPC: 'zhou_huimin',
    choices: [
      {
        id: 'c18_take_over',
        text: '主动接过她的报告',
        label: 'A',
        effects: {
          stats: { teamwork: 8, achievement: 3, health: -3 },
          hidden: { burnout: 8, network: 5 },
          statExplanations: {
            teamwork: '危难时刻的帮助最打动人',
            achievement: '额外完成了一份高质量报告',
            health: '加班赶两份材料太累了',
          },
        },
        consequence: '你花了三个晚上赶完了报告。周慧敏回来后在你桌上放了一张卡片："我记住了。"简简单单四个字。',
        narrativeTags: ['helped_colleague_crisis'],
      },
      {
        id: 'c18_organize',
        text: '组织同事凑钱慰问',
        label: 'B',
        effects: {
          stats: { teamwork: 5, popularity: 5 },
          hidden: { mentality: 5 },
        },
        consequence: '大家凑了五千块钱。你代表科室去医院看望。周慧敏妈妈拉着你的手说："孩子，谢谢你们。"',
        isEasiestChoice: true,
      },
      {
        id: 'c18_visit',
        text: '下班后去医院看望',
        label: 'C',
        effects: {
          stats: { teamwork: 3 },
          hidden: { mentality: 8, network: 3 },
        },
        consequence: '你买了一篮水果去医院。周慧敏在走廊里靠着墙，眼圈红红的。你什么都没说，陪她坐了半个小时。',
        narrativeTags: ['colleague_support'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C19: 年终考核后的心酸
  {
    id: 'c_review_aftermath',
    title: '关于公布年度考核结果的通知',
    category: 'emotional',
    description: '年终考核结果出来了。你的综合分排第四——差一名就是"优秀"。更让你难受的是，第三名是你帮着写材料的赵鹏飞。领导在走廊上拍着你的肩说："明年继续努力。"',
    triggerCondition: { minRankLevel: 1 },
    seasonalMonth: 1,
    choices: [
      {
        id: 'c19_accept',
        text: '微笑着说"好的领导"',
        label: 'A',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -8, burnout: 5 },
        },
        consequence: '你笑着点头。回到工位打开电脑，对着屏幕发了十分钟呆。然后继续工作。这就是成年人的崩溃——无声无息。',
      },
      {
        id: 'c19_analyze',
        text: '找领导了解具体扣分项',
        label: 'B',
        effects: {
          stats: { impression: -2, ability: 3 },
          hidden: { mentality: 5 },
          statExplanations: {
            impression: '领导觉得你有点计较',
            ability: '了解了差距在哪里',
          },
        },
        consequence: '领导说："你的业务能力没问题，就是……有些场合要多露露脸。"你懂了——这不是能力的问题。',
        narrativeTags: ['career_reflection'],
      },
      {
        id: 'c19_vent',
        text: '找好朋友喝一杯',
        label: 'C',
        effects: {
          hidden: { mentality: 8, burnout: -5, family: -3 },
        },
        consequence: '你约了老朋友喝了几杯。他说："你这算好的了，我们单位更黑。"不知道为什么，你居然觉得好受了一点。',
        isEasiestChoice: true,
      },
      {
        // Gray path: smile and continue but start building a private record of contributions
        id: 'c19_silent_record',
        text: '表面接受，私下开始记录自己做的每一件事',
        label: 'D',
        effects: {
          stats: { ability: 2 },
          hidden: { mentality: 3, burnout: 3 },
        },
        consequence: '你回到工位打开一个新文档，命名为"工作日志.docx"，开始记录：今天、完成了、什么事、耗时多少。这个文档你不会给任何人看，但你知道，下次考核的时候，你不会再只靠记忆据理力争，而是会有一份让事实说话的记录。',
        narrativeTags: ['career_reflection', 'self_protection'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { achievement: 5, impression: 3 }, hidden: { mentality: 5 } },
          description: '一年后的考核，你在与领导谈话时不紧不慢地翻出了日志："这件事我跟进了三个月，沟通了十一次……"领导停了一下，表情改变了。那份沉默说明了一切。',
        },
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // C20: 陪领导视察基层
  {
    id: 'c_grassroots_inspection',
    title: '关于组织基层调研活动的通知',
    category: 'emotional',
    description: '你陪领导去乡镇视察。走了一圈"盆景点"，看了几个"样板户"。回程的车上领导很满意。但你偷偷绕到村子后面看到了没被安排参观的地方——坑洼的土路，掉了漆的墙壁，一个光脚的孩子在玩泥巴。',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'c20_report_truth',
        text: '找机会向领导反映真实情况',
        label: 'A',
        effects: {
          stats: { impression: -5, political: 5, popularity: 8 },
          hidden: { mentality: 10, orgScore: 5 },
          statExplanations: {
            impression: '领导觉得你扫了兴',
            political: '敢说真话是难得的品质',
            popularity: '基层干部私下对你竖了大拇指',
          },
        },
        consequence: '你委婉地提了几句。领导沉默了一会儿说："我知道了。"回去后有没有改变，你不确定。但至少，你说了。',
        narrativeTags: ['spoke_truth', 'grassroots_empathy'],
      },
      {
        id: 'c20_stay_silent',
        text: '在总结报告里如实写',
        label: 'B',
        effects: {
          stats: { ability: 3, political: 3 },
          hidden: { mentality: 5 },
        },
        consequence: '报告里你用了"部分区域仍需加强"的措辞。不痛不痒，但留了个尾巴。也许有人会注意到。',
      },
      {
        id: 'c20_pretend',
        text: '配合完成调研，不多说',
        label: 'C',
        effects: {
          stats: { impression: 3 },
          hidden: { mentality: -8 },
        },
        consequence: '你在报告里写了"成绩显著、群众满意"八个字。笔尖停了一下，然后继续。',
        isEasiestChoice: true,
      },
      {
        id: 'c20_return',
        text: '私下再来一次，带上物资',
        label: 'D',
        condition: { minStat: { popularity: 50 } },
        effects: {
          stats: { popularity: 10, health: -2 },
          hidden: { mentality: 15, family: -3 },
          addTag: '靠得住',
        },
        consequence: '周末你自己开车来了。带了文具和衣服。那个光脚的孩子收到新鞋时，笑得露出豁了的门牙。你拍了张照片，没发朋友圈。',
        narrativeTags: ['grassroots_care', 'peoples_servant'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C21: 入职第一天的回忆
  {
    id: 'c_first_day_memory',
    title: '关于单位档案整理工作的通知',
    category: 'emotional',
    description: '清理档案室时，你翻出了一张泛黄的照片——是你入职第一天，穿着最正式的衬衫，站在单位门口，笑容拘谨而真诚。那时候你觉得一切都还有可能。',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'c21_reflect',
        text: '把照片带回办公桌，摆在那里',
        label: 'A',
        effects: {
          hidden: { mentality: 8, burnout: -5 },
        },
        consequence: '照片就放在台历旁边。有时候抬头看一眼，那个拘谨的年轻人提醒你：你来这里，当初是为了什么。',
        narrativeTags: ['self_reflection', 'original_aspiration'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { mentality: 5, burnout: -3 } },
          description: '一次你情绪最低落的下午，无意间看到了那张照片。那个年轻人笑得那么认真，仿佛在说：这点事算什么。你深呼吸了一下，把手头的材料重新打开。',
        },
      },
      {
        id: 'c21_compare',
        text: '想想现在的自己，苦笑着放下',
        label: 'B',
        effects: {
          hidden: { mentality: -5, burnout: 3 },
        },
        consequence: '你对比了两个你——那个踌躇满志的年轻人，和现在满眼疲倦的你。中间隔着好多年，好多妥协。照片被你夹进文件堆里。',
        isEasiestChoice: true,
      },
      {
        id: 'c21_share',
        text: '发到科室群，配文"向当年的自己致敬"',
        label: 'C',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 3, network: 2 },
        },
        consequence: '同事们纷纷发了笑脸。有人说"你当年也太嫩了"，有人说"还是那么帅"。那条消息底下，你看到了好几张别人入职第一天的照片。原来大家都有那样一个时刻。',
        narrativeTags: ['team_bonding', 'shared_memory'],
      },
      {
        id: 'c21_write',
        text: '悄悄翻出当年的入职感言，重新读了一遍',
        label: 'D',
        effects: {
          hidden: { mentality: 10, discipline: 3 },
        },
        consequence: '那篇感言你写了整整三页，全是理想和抱负，有些现在读来幼稚，有些却让你觉得惭愧。不是因为没做到，而是因为你已经忘了当初写过这些。',
        narrativeTags: ['self_reflection', 'original_aspiration'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { hidden: { mentality: 8, discipline: 5 } },
          description: '一年后，科里来了一个刚入职的新人，兴冲冲地来找你请教。你突然想起了那篇感言，想起了曾经的自己。你给他讲了很多实话，也讲了很多当年没人告诉你的事。',
        },
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C22: 同事婚礼
  {
    id: 'c_colleague_wedding',
    title: '关于同事婚礼的邀请函',
    category: 'emotional',
    description: '同事刘晓芳要结婚了，邀请科室所有人参加。婚礼上，她穿着婚纱哭得稀里哗啦，说"终于等到这一天了"。你端着香槟，莫名地想了很多。',
    choices: [
      {
        id: 'c22_toast',
        text: '举杯真心祝福，为她高兴',
        label: 'A',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 5, family: 3 },
        },
        consequence: '你站起来为她说了一段话。你不擅长当众讲话，但那天说的都是真的。她后来专门发消息谢你，说你是唯一一个说到点子上的人。',
      },
      {
        id: 'c22_envy',
        text: '有些羡慕，也有些说不清的感慨',
        label: 'B',
        effects: {
          hidden: { mentality: -3, family: -2 },
        },
        consequence: '你不知道自己羡慕的是什么——是婚礼本身，还是她脸上那种确定的表情。人生有些时刻，你不知道自己选对了没有。',
        isEasiestChoice: true,
      },
      {
        id: 'c22_reflect',
        text: '想到了自己的人生规划，中途去外面吹了吹风',
        label: 'C',
        effects: {
          hidden: { mentality: -5, burnout: 3 },
        },
        consequence: '你站在酒店门廊的柱子旁边，抽了根烟（或者喝了口水）。婚礼厅里传来主持人的声音，音乐响起来。你在外面站了很久，不知道在等什么。',
        delayedConsequence: {
          monthsLater: 5,
          effects: { hidden: { mentality: -3, family: -3 } },
          description: '五个月后，你意识到你那天在外面想的问题，至今没有答案。有些问题，不逼自己，就真的一直拖下去了。',
        },
      },
      {
        id: 'c22_talk_honest',
        text: '和刘晓芳私聊，问她后不后悔放弃那次出国机会',
        label: 'D',
        condition: { minStat: { popularity: 40 } },
        effects: {
          stats: { popularity: 2 },
          hidden: { mentality: 5, network: 3 },
        },
        consequence: '她想了很久才回答："后悔过，但现在不后悔了。"你不知道这是真想清楚了，还是说给自己听的。但你们从那天起，多了一种只有说过这种话的人才有的默契。',
        narrativeTags: ['honest_conversation', 'life_choice'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C23: 带你入门的师傅要退休了
  {
    id: 'c_mentor_retirement',
    title: '关于老陈同志光荣退休的通知',
    category: 'emotional',
    description: '带你入门的老陈要退休了。最后一次科室开会，他说了很多话，说完后默默坐下来，盯着桌面看了很久。你突然意识到，那双教过你怎么写请示、怎么和领导说话的手，要从这里消失了。',
    triggerCondition: { minRankLevel: 2 },
    choices: [
      {
        id: 'c23_thank',
        text: '单独请他吃顿饭，好好道谢',
        label: 'A',
        effects: {
          stats: { popularity: 3 },
          hidden: { network: 8, mentality: 8 },
        },
        consequence: '饭桌上，老陈喝了两杯，跟你说了很多平时不说的话。包括他年轻时错过了什么，哪些事他至今没想明白。你听得很认真，因为你知道，这些话他可能一辈子只会说这一次。',
        narrativeTags: ['mentor_bond', 'life_wisdom'],
        delayedConsequence: {
          monthsLater: 8,
          effects: { hidden: { network: 5, mentality: 5 } },
          description: '老陈退休后偶尔还发消息问你过得怎么样。有一次你在单位遇到了一个棘手的人事问题，发消息问他，他回了一句话。就那一句，让你豁然开朗。有些老师，退休了还是老师。',
        },
      },
      {
        id: 'c23_gift',
        text: '送一份礼，在离别时说谢谢',
        label: 'B',
        effects: {
          hidden: { network: 4, mentality: 4 },
        },
        consequence: '老陈接过礼物，笑着说："你这孩子，用不着这样。"但你看到他把那盒茶叶小心地放进了包里，不是随手扔进行李箱的那种放法。',
        isEasiestChoice: true,
      },
      {
        id: 'c23_inherit',
        text: '请求继承他手上的几项重要工作',
        label: 'C',
        effects: {
          stats: { impression: 5, ability: 3 },
          hidden: { network: 5, burnout: 8 },
          addTag: '靠得住',
        },
        consequence: '老陈把那几项工作的背景、注意事项和"雷区"都仔细交代了给你。你拿着那个接班的本子，突然明白了什么叫"责任"——不是规章里写的那种，是真实的，压手的那种。',
        narrativeTags: ['responsibility_transition', 'mentor_bond'],
      },
      {
        id: 'c23_write',
        text: '给他写了一封信，放在他桌上',
        label: 'D',
        effects: {
          hidden: { mentality: 10, network: 6 },
        },
        consequence: '你写了两页纸，列了你入职以来他帮过你的每一件事，大的小的都有。他离开那天，你在会议室碰到他，他什么也没说，只是拍了拍你的肩膀。那个力道，你记了很久。',
        narrativeTags: ['mentor_bond', 'gratitude'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { hidden: { mentality: 8, network: 8 } },
          description: '一年半后，老陈在一次老干部聚会上遇到了和你同一个系统的一位重要人物，主动说起了你。那人后来对你另眼相看，你一直不知道是怎么回事，直到老陈打电话说起。他说："我就是希望你过得好一点。"',
        },
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C24: 孩子的问题
  {
    id: 'c_child_asks',
    title: '关于家庭关系与工作平衡的个人反思',
    category: 'emotional',
    description: '吃饭时，孩子突然放下筷子问你："爸爸/妈妈，你每天在单位到底在忙什么？"你一时语塞——你不知道怎么把那些报告、会议、人际关系，解释给一个孩子听。',
    triggerCondition: { minHidden: { family: 1 } },
    choices: [
      {
        id: 'c24_honest_simple',
        text: '用孩子能懂的话，认真解释了一遍',
        label: 'A',
        effects: {
          hidden: { family: 10, mentality: 8 },
        },
        consequence: '你说你在帮很多人解决问题，有时候很难，有时候很慢，但一直在努力。孩子若有所思地点点头，说："那你很辛苦的。"你不知道他/她懂了多少，但那句话让你红了眼眶。',
        narrativeTags: ['family_connection', 'genuine_communication'],
        delayedConsequence: {
          monthsLater: 9,
          effects: { hidden: { family: 8, mentality: 5 } },
          description: '后来孩子在学校写了一篇作文，题目是《我的家人》。老师发消息说，孩子写了一句话："我爸爸/妈妈每天在帮别人，我长大也要这样。"你把那段话截图存了下来。',
        },
      },
      {
        id: 'c24_deflect',
        text: '说"大人的事，等你长大就明白了"',
        label: 'B',
        effects: {
          hidden: { family: -5, mentality: -3 },
        },
        consequence: '孩子沉默地夹了口菜，没再问。那顿饭，桌上只剩下筷子碰碗的声音。',
        isEasiestChoice: true,
      },
      {
        id: 'c24_promise',
        text: '承诺周末带他/她去单位参观一次',
        label: 'C',
        effects: {
          hidden: { family: 6, mentality: 3 },
        },
        consequence: '孩子眼睛亮了。你在心里默默记下这个承诺，希望这次不要被下周的临时任务淹没。',
        delayedConsequence: {
          monthsLater: 3,
          effects: { hidden: { family: 8 } },
          description: '你真的带孩子去了。他/她好奇地摸了摸你的工位，翻了翻你的本子，问"这是什么"，问"那个人是谁"。你破天荒地觉得那天下午单位格外可爱——因为它被一双陌生的眼睛重新看见了。',
        },
      },
      {
        id: 'c24_ask_back',
        text: '反问他/她：你长大想做什么？',
        label: 'D',
        effects: {
          stats: { popularity: 1 },
          hidden: { family: 5, mentality: 5 },
        },
        consequence: '孩子想了一下，说了一个答案。可能是宇航员，可能是厨师，可能是画家。不管是什么，那个答案让你笑了，也让你想了很久。',
        narrativeTags: ['family_connection', 'life_perspective'],
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C25: 偶遇大学同学
  {
    id: 'c_old_classmate',
    title: '关于大学同学聚会的感想',
    category: 'emotional',
    description: '在一家咖啡馆偶遇大学同班同学陈铭。他已经是一家科技公司的合伙人，刚刚完成B轮融资。你们在同一个班待了四年，当初你的成绩比他好。他说："你现在在哪儿？"',
    choices: [
      {
        id: 'c25_confident',
        text: '坦然告诉他，也对自己的选择感到踏实',
        label: 'A',
        effects: {
          hidden: { mentality: 5, discipline: 3 },
          addTag: '看得开',
        },
        consequence: '你说了你在哪儿，做什么。他微微点头，聊了一会儿，你们各自回到自己的轨道。不同的路，没有高下。你这么告诉自己，也真的相信了。',
        narrativeTags: ['self_acceptance', 'life_choice'],
      },
      {
        id: 'c25_hollow',
        text: '心里有点空，但面子上不动声色',
        label: 'B',
        effects: {
          hidden: { mentality: -8, burnout: 5 },
        },
        consequence: '你笑着聊了半小时，说了很多什么都没说的话。回家的路上，你坐在车里，发动机嗡嗡响，你没有立刻开车。',
        isEasiestChoice: true,
        delayedConsequence: {
          monthsLater: 4,
          effects: { hidden: { mentality: -5, burnout: 3 } },
          description: '那次见面之后，你有一段时间会莫名其妙刷开他的朋友圈。他去了日本，拿了奖，融了新一轮资。你刷了一会儿，把手机扣下来，发现自己不知道在等什么。',
        },
      },
      {
        id: 'c25_ask',
        text: '真诚地问他这些年怎么走过来的',
        label: 'C',
        effects: {
          stats: { ability: 2 },
          hidden: { network: 5, mentality: 3 },
        },
        consequence: '他讲了很多，包括几次差点失败的时刻。你发现，外面看起来光鲜的路，走起来也都是泥泞。只是泥泞的形状不同。',
        narrativeTags: ['honest_conversation', 'life_perspective'],
      },
      {
        id: 'c25_reconnect',
        text: '约了下次聚聚，保持联系',
        label: 'D',
        effects: {
          hidden: { network: 8, mentality: 2 },
        },
        consequence: '你们加了微信。过了几周他真的发来消息，问你在负责什么领域，说他公司在做的一个项目可能和你们单位有合作空间。人脉这东西，有时候绕了一圈，还是绕回来了。',
        narrativeTags: ['networking', 'unexpected_opportunity'],
        delayedConsequence: {
          monthsLater: 8,
          effects: { hidden: { network: 10 }, stats: { achievement: 3 } },
          description: '八个月后，那个合作真的推进起来了，经你牵线。单位领导问是从哪儿找到这个资源的，你说是大学同学介绍的。领导点了点头，意味深长地说了句："人脉要维护。"你想起了那天在咖啡馆的偶遇。',
        },
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // C26: 深夜打车
  {
    id: 'c_midnight_taxi',
    title: '关于深夜出行安全的温馨提示',
    category: 'emotional',
    description: '快十一点，你打了个车回家。司机是个五十多岁的大叔，看了你一眼说："这么晚还下班？"你说是，他叹了口气，"我以前也是单位的人，后来……"接下来，他跟你说了很多。',
    choices: [
      {
        id: 'c26_listen',
        text: '认真听他说，一路没打断',
        label: 'A',
        effects: {
          hidden: { mentality: 8, burnout: -5 },
        },
        consequence: '他讲了他当年被裁员、然后开出租的故事。没有埋怨，就是平静地说。下车时你多给了几块钱，他摆摆手说不用，但你还是放下了。有些话，陌生人说，反而比熟人说更容易听进去。',
        narrativeTags: ['life_perspective', 'emotional_release'],
      },
      {
        id: 'c26_talk',
        text: '也跟他说了说自己的烦恼',
        label: 'B',
        effects: {
          hidden: { burnout: -10, mentality: 10 },
        },
        consequence: '那二十分钟的车程，你说了很多平时绝对不会说出口的话——对单位的憋屈，对未来的迷茫，对自己的怀疑。司机没有给建议，只是说："我那时候也这样。后来就习惯了，或者说，就看开了。"你不确定你想不想习惯，但说出来了，心里轻了一些。',
        narrativeTags: ['emotional_release', 'self_reflection'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { hidden: { burnout: -5, mentality: 5 } },
          description: '三个月后又是一个深夜加班的夜晚。你打开打车软件，突然想起了那个司机。你希望他过得还好。那种毫无来由的牵挂，让你有点鼻酸，但也没那么孤单了。',
        },
      },
      {
        id: 'c26_quiet',
        text: '只是望着窗外，没有说什么',
        label: 'C',
        effects: {
          hidden: { mentality: 3, burnout: -3 },
        },
        consequence: '你看着窗外夜里的城市，路灯一盏一盏往后退。那辆车，那条路，那个深夜，有某种奇怪的平静。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // C27: 假期值班
  {
    id: 'c_empty_office',
    title: '关于国庆假期值班安排的通知',
    category: 'emotional',
    description: '国庆七天，你排到了假期第一天的值班。整个楼层只有你一个人。走廊里空荡荡的，椅子都被推进桌子里，显示屏全黑着。窗外传来远处广场的音乐。',
    choices: [
      {
        id: 'c27_work',
        text: '把积压的活全部干完，当成充电时间',
        label: 'A',
        effects: {
          stats: { ability: 3, achievement: 2 },
          hidden: { burnout: 5, mentality: 3 },
        },
        consequence: '你把那摞积压了两个月的报告全部清完，还顺手整理了一遍档案。下班时看了眼时钟，六点。整个楼里只有你一个人知道这一天做了多少事。',
        narrativeTags: ['diligence', 'quiet_dedication'],
      },
      {
        id: 'c27_wander',
        text: '在空楼里逛了逛，去了很多平时不去的地方',
        label: 'B',
        effects: {
          hidden: { mentality: 5, burnout: -3 },
        },
        consequence: '你去了领导办公室外面站了站，去了小会议室坐了坐，去顶楼看了看城市。空楼有一种奇怪的魔力，像是一个地方在你不注意的时候，把另一张脸给你看。',
        narrativeTags: ['self_reflection', 'quiet_observation'],
      },
      {
        id: 'c27_call',
        text: '给家里打了个电话，聊了很久',
        label: 'C',
        effects: {
          hidden: { family: 8, mentality: 8, burnout: -5 },
        },
        consequence: '你坐在空荡荡的办公室里，听着家里传来的声音——孩子跑步的声音，锅铲炒菜的声音，电视的声音。你突然觉得，那边才是真实的。',
        narrativeTags: ['family_connection', 'emotional_grounding'],
        delayedConsequence: {
          monthsLater: 2,
          effects: { hidden: { family: 5, mentality: 3 } },
          description: '两个月后，家里人说起那个国庆，说你那天打电话时声音听起来特别不一样，"好像放松了"。你想了想，那大概是整栋楼只剩你一个人时，你不需要是任何人的那一刻。',
        },
      },
      {
        id: 'c27_think',
        text: '泡了杯茶，坐着发了一下午的呆',
        label: 'D',
        effects: {
          hidden: { burnout: -8, mentality: 10 },
        },
        consequence: '你什么都没做，就坐着，看窗外云彩慢慢移动，听走廊偶尔传来的声音。那是你近两年来最长的一段"什么都不想"的时间。结束时，你觉得自己好像充了点电。',
        isEasiestChoice: true,
        narrativeTags: ['mental_rest', 'quiet_dedication'],
      },
    ],
    triggerWeight: 3,
    maxTriggerCount: 2,
  },

  // C28: 感谢信
  {
    id: 'c_thank_you_letter',
    title: '关于一封群众来信的登记处理',
    category: 'emotional',
    description: '信访办转来一封手写的信。是一个农村老人写来的，信封皱皱的，字迹歪歪斜斜。他说去年你帮他解决的那件事，让他儿子能回家过年了，"谢谢你这个好官"。你不记得那件事了——那对你来说只是一个普通工作日。',
    choices: [
      {
        id: 'c28_moved',
        text: '把信认真读了好几遍，留了下来',
        label: 'A',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: 15, discipline: 5 },
          addTag: '靠得住',
        },
        consequence: '你找出了当时的办理记录，想起来了那件事。在你这里，那不过是一张表、几个电话、一次协调——但对他们那家人，那是整个年。你把那封信放进了抽屉里。',
        narrativeTags: ['peoples_servant', 'genuine_dedication'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { mentality: 8, discipline: 3 } },
          description: '半年后，你在一次非常低落的工作周里，打开抽屉，看到了那封信。你只是看了一眼，没有重新读。但就那一眼，够了。',
        },
      },
      {
        id: 'c28_reply',
        text: '给老人回了一封信',
        label: 'B',
        effects: {
          stats: { popularity: 5 },
          hidden: { mentality: 12, discipline: 8, orgScore: 3 },
          addTag: '百姓口碑',
        },
        consequence: '你想了很久，不知道写什么，最后只写了一段：做好这份工作是应该的，希望您和家人都好。字不多，但你写了三遍才写出满意的。',
        narrativeTags: ['peoples_servant', 'genuine_dedication'],
      },
      {
        id: 'c28_file',
        text: '按程序登记归档，当做普通信件处理',
        label: 'C',
        effects: {
          stats: { impression: 1 },
          hidden: { mentality: 3 },
        },
        consequence: '你按流程处理了这封信。工作就是工作。但有那么一秒，你手停了一下。',
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 2,
  },

  // C29: 发现白发
  {
    id: 'c_gray_hair',
    title: '关于职工健康档案更新的通知',
    category: 'emotional',
    description: '早上刷牙，你无意间低头，看到镜子里的自己——太阳穴旁边，明显多了好几根白发。你顿了一下，凑近看了看。你还没到那个年纪，但它们就在那里。',
    choices: [
      {
        id: 'c29_accept',
        text: '无所谓，继续刷牙',
        label: 'A',
        effects: {
          hidden: { mentality: 2 },
          addTag: '看得开',
        },
        consequence: '你想：白头发有什么，干点事自然就会有。然后漱口，换衣服，出门上班。但那天在单位，你不知为何比平时专注了一些。',
        isEasiestChoice: true,
      },
      {
        id: 'c29_sad',
        text: '站在镜子前待了很久',
        label: 'B',
        effects: {
          hidden: { mentality: -5, burnout: 3 },
        },
        consequence: '你算了算你来这里多少年了，做了多少事，又有多少事没来得及做。白发不说话，但它是一种计时器，无声地记录着什么。',
        delayedConsequence: {
          monthsLater: 3,
          effects: { hidden: { burnout: 3, mentality: -3 } },
          description: '那之后你有时候会比以前更快注意到自己的状态——是累了，还是烦了，还是只是在重复。白发是一个触发器，不让你在惯性里走太远。',
        },
      },
      {
        id: 'c29_health',
        text: '决定重新开始锻炼身体',
        label: 'C',
        effects: {
          stats: { health: 5 },
          hidden: { burnout: -8, mentality: 5 },
        },
        consequence: '你当天下班去了小区旁边的操场跑了三圈。很久没跑，肺都疼了，但跑完之后，那几根白发突然没那么严重了。',
        narrativeTags: ['self_care', 'health_awareness'],
        delayedConsequence: {
          monthsLater: 4,
          effects: { stats: { health: 5 }, hidden: { burnout: -5 } },
          description: '你坚持锻炼了四个月，没有每天，但也没有放弃。同事说你气色好了很多。你没说那是因为几根白头发逼的。',
        },
      },
      {
        id: 'c29_call_parent',
        text: '打电话给父母，聊了很久',
        label: 'D',
        effects: {
          hidden: { mentality: 8, family: 8 },
        },
        consequence: '你妈问："有什么事吗？"你说没事，就是想聊聊。她说"那就好"，然后你们聊了一个多小时，聊了你小时候的事，聊了她年轻时的事。那通电话挂完，你觉得某种东西松动了一点。',
        narrativeTags: ['family_connection', 'emotional_grounding'],
      },
    ],
    triggerWeight: 5,
    maxTriggerCount: 2,
  },

  // C30: 年度合照
  {
    id: 'c_annual_photo',
    title: '关于单位年度工作总结留念照的通知',
    category: 'emotional',
    description: '又到了年底，全单位大合照。摄影师安排站位，你被叫到了第二排靠中间的位置——去年你还在角落里。站定之后，你突然意识到，你站的位置变了。',
    choices: [
      {
        id: 'c30_proud',
        text: '心里有点小骄傲，但没说出来',
        label: 'A',
        effects: {
          hidden: { mentality: 5, orgScore: 3 },
        },
        consequence: '闪光灯亮起的那一刻，你想到了来这里第一年的合照，你在最边上，半个脑袋被人挡住了。现在这个位置，是一年一年站出来的。',
        narrativeTags: ['growth_awareness', 'quiet_pride'],
      },
      {
        id: 'c30_remember',
        text: '想起了曾经在这里消失的人',
        label: 'B',
        effects: {
          hidden: { mentality: -3, burnout: 3 },
        },
        consequence: '你想到了上一个站在这个位置的人——他已经离开了，去了另一个单位，或者离了职，或者调走了。位置还在，人换了。你想：有一天，也会有人站在你的位置上，想起你。',
        delayedConsequence: {
          monthsLater: 6,
          effects: { hidden: { mentality: 3, discipline: 3 } },
          description: '六个月后，你们科室来了个新人，第一天站在走廊里有些茫然。你想起了那张合照，走过去跟他说：「跟我来，我带你熟悉一下。」那一刻，你在链条上找到了自己的位置。',
        },
      },
      {
        id: 'c30_invite',
        text: '拉着旁边的老同志，说"咱们再拍张单独的"',
        label: 'C',
        effects: {
          stats: { popularity: 5 },
          hidden: { network: 5, mentality: 5 },
        },
        consequence: '老同志笑了，说"你这孩子，行"。那张单独的照片拍得很随意，两个人都没摆什么姿势，但那是那一年的合照里最真实的一张。',
        narrativeTags: ['team_bonding', 'genuine_connection'],
      },
      {
        id: 'c30_reflect',
        text: '站在那里，脑子里突然过了这几年的事',
        label: 'D',
        effects: {
          hidden: { mentality: 5, discipline: 5 },
        },
        consequence: '闪光灯亮起的一秒前，你想到了很多事。那些做对了的，做错了的，后悔的，庆幸的。然后快门一响，定格了这一刻。你，站在第二排靠中间，面带微笑，若无其事。',
        narrativeTags: ['growth_awareness', 'self_reflection'],
        isEasiestChoice: true,
      },
    ],
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
