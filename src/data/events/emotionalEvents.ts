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
]
