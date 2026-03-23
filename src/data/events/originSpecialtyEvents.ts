// ==========================================
// 出身/特长专属事件（14个）
// ==========================================

import type { GameEvent } from '../../types/events'

export const originSpecialtyEvents: GameEvent[] = [
  // ── 出身事件 ────────────────────────────────────────────────

  // O1: 国考出身 — 同期晋升感慨
  {
    id: 'origin_exam_grind',
    title: '关于同期人事变动的感慨',
    category: 'emotional',
    description: '你发现同期进来的选调生已经被提拔为副科长，而你还在原来的岗位上。走廊里碰到他时，他客气地拍了拍你的肩膀说"慢慢来"。',
    choices: [
      {
        id: 'oeg_work_harder',
        text: '咬牙加倍努力',
        label: 'A',
        effects: {
          stats: { ability: 5, achievement: 3 },
          hidden: { burnout: 10 },
        },
        consequence: '你暗下决心，把所有精力都压在业务上。连续熬了好几个夜晚，工作成效有所提升。',
      },
      {
        id: 'oeg_peace_of_mind',
        text: '保持平常心',
        label: 'B',
        effects: {
          hidden: { mentality: 5 },
        },
        consequence: '你告诉自己各有各的路，踏踏实实做好本职工作才是正道。心里反而轻松了不少。',
        isEasiestChoice: true,
      },
      {
        id: 'oeg_talk_to_leader',
        text: '找领导表态',
        label: 'C',
        effects: {
          stats: { impression: 3, risk: 3 },
        },
        consequence: '你找了个机会在领导面前表了态，说自己想继续努力。领导点点头，但话里话外的意思你一时看不准。',
      },
    ],
    triggerCondition: { origin: 'exam' },
    triggerWeight: 3,
  },

  // O2: 国考出身 — 退休老领导认可
  {
    id: 'origin_exam_recognition',
    title: '关于群众认可的暖心瞬间',
    category: 'emotional',
    description: '一个退休老领导在食堂遇到你，拉着你的手说："别看那些关系户选调生，真正有本事的都是考上来的。你好好干，我看好你。"',
    choices: [
      {
        id: 'oer_inspired',
        text: '深受鼓舞，全力以赴',
        label: 'A',
        effects: {
          stats: { ability: 3 },
          hidden: { mentality: 10, burnout: 5 },
        },
        consequence: '老领导的话让你心里暖烘烘的，工作劲头足了许多。当然，话不能说出去，否则显得小肚鸡肠。',
      },
      {
        id: 'oer_humble',
        text: '感谢但保持低调',
        label: 'B',
        effects: {
          stats: { popularity: 5 },
          hidden: { mentality: 5 },
        },
        consequence: '你谦虚地谢了老领导，没在同事面前提起这件事。低调做人，这点道理你还是懂的。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { origin: 'exam' },
    triggerWeight: 2,
  },

  // O3: 选调生 — 组织部考察带来的副作用
  {
    id: 'origin_selection_pressure',
    title: '关于组织部考察的通知',
    category: 'fate',
    description: '组织部来人考察，领导暗示你是重点培养对象。会后同事们的眼神让你不太舒服——有人羡慕，有人不屑，还有人开始刻意疏远你。',
    choices: [
      {
        id: 'osp_accept',
        text: '坦然接受培养',
        label: 'A',
        effects: {
          stats: { impression: 3, teamwork: -5, popularity: -3 },
          hidden: { orgScore: 5 },
        },
        consequence: '你没什么可说的，组织的安排你照单全收。同事关系有些微妙，但这是你目前无法顾及的事。',
      },
      {
        id: 'osp_communicate',
        text: '主动和同事沟通',
        label: 'B',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
          hidden: { orgScore: -2 },
        },
        consequence: '你主动和几个关系较近的同事解释，说自己只是做好本职，不搞特殊。气氛慢慢缓和了一些。',
        isEasiestChoice: true,
      },
      {
        id: 'osp_low_profile',
        text: '低调行事，不露锋芒',
        label: 'C',
        effects: {
          stats: { teamwork: 3, impression: -2 },
        },
        consequence: '你刻意降低存在感，开会少说话，多做事。领导觉得你有点缩手缩脚，但同事关系确实好了些。',
      },
    ],
    triggerCondition: { origin: 'selection' },
    triggerWeight: 3,
  },

  // O4: 选调生 — 导师提供挂职机会
  {
    id: 'origin_selection_mentor',
    title: '关于挂职锻炼机会的征求意见函',
    category: 'life_choice',
    description: '省委组织部的导师约你谈话，问了问基层工作感受，然后说："有个到贫困县挂职副县长的机会，锻炼一两年，回来可以考虑提拔。但条件艰苦，你考虑一下。"',
    choices: [
      {
        id: 'osm_accept',
        text: '接受挂职',
        label: 'A',
        effects: {
          stats: { achievement: 8, health: -5 },
          hidden: { family: -10, orgScore: 10 },
        },
        consequence: '你踏上了艰苦但充满可能的挂职之路。',
      },
      {
        id: 'osm_decline',
        text: '婉拒，留在原单位',
        label: 'B',
        effects: {
          hidden: { orgScore: -5, family: 5 },
        },
        consequence: '导师有些失望，但尊重你的选择。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { origin: 'selection', minRankLevel: 2 },
    triggerWeight: 2,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O5: 军转干部 — 工作习惯差异
  {
    id: 'origin_military_adapt',
    title: '关于工作习惯差异的小插曲',
    category: 'daily',
    description: '开会时你习惯性地站起来立正汇报工作，领导笑了笑说"这不是部队，随意点"。散会后几个同事在背后小声议论你的"军人范儿"。',
    choices: [
      {
        id: 'oma_adapt',
        text: '改变习惯，融入环境',
        label: 'A',
        effects: {
          stats: { teamwork: 3, ability: 2 },
          hidden: { mentality: -3 },
        },
        consequence: '你有意识地调整自己，虽然一时间有些别扭，但同事们渐渐觉得你没那么"特立独行"了。',
      },
      {
        id: 'oma_insist',
        text: '坚持军人作风',
        label: 'B',
        effects: {
          stats: { impression: 2, teamwork: -2, popularity: 3 },
          addTag: '靠得住',
        },
        consequence: '你觉得军人作风没什么好改的——守时、执行力强、雷厉风行。时间长了，不少同事反而觉得你"靠得住"。',
      },
      {
        id: 'oma_self_deprecate',
        text: '自嘲化解尴尬',
        label: 'C',
        effects: {
          stats: { teamwork: 5, popularity: 3 },
        },
        consequence: '你笑着说"老毛病，改不掉"，大家哄堂一笑，气氛顿时轻松了很多。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { origin: 'military' },
    triggerWeight: 3,
  },

  // O6: 军转干部 — 战友请托
  {
    id: 'origin_military_comrade',
    title: '关于战友来电请求协助的记录',
    category: 'life_choice',
    description: '以前的战友打电话来："老哥，我们那边有个项目需要和你们单位协调，能不能帮忙牵个线？放心，正规渠道，就是想找个熟人先沟通一下。"',
    choices: [
      {
        id: 'omc_help',
        text: '帮忙牵线',
        label: 'A',
        effects: {
          stats: { achievement: 3 },
          hidden: { network: 10 },
        },
        consequence: '你帮战友引荐了相关负责人。事情顺利推进，战友很感激，这条关系线也更牢固了。',
        narrativeTags: ['helped_comrade_network'],
      },
      {
        id: 'omc_decline',
        text: '委婉拒绝',
        label: 'B',
        effects: {
          stats: { risk: -2 },
          hidden: { network: -5, mentality: -3 },
        },
        consequence: '你以不方便为由推辞了。战友沉默了一会儿，说"理解"，但语气有些生硬。',
        isEasiestChoice: true,
      },
      {
        id: 'omc_info_only',
        text: '只提供信息，不出面',
        label: 'C',
        effects: {
          stats: { risk: 2 },
          hidden: { network: 3 },
        },
        consequence: '你把相关部门的公开联系方式发给战友，说"正规渠道走就行"。这样保了自己，也算给了面子。',
      },
    ],
    triggerCondition: { origin: 'military' },
    triggerWeight: 2,
  },

  // O7: 关系户 — 被人议论背景
  {
    id: 'origin_connection_rumor',
    title: '关于人事背景调查的传闻',
    category: 'fate',
    description: '茶水间传来窃窃私语："他能进来还不是靠关系……"你端着杯子走进去，声音戛然而止，几个同事尴尬地笑笑，各自散开。',
    choices: [
      {
        id: 'ocr_prove_self',
        text: '用实力证明自己',
        label: 'A',
        effects: {
          stats: { ability: 3, achievement: 5, popularity: 2 },
          hidden: { burnout: 8 },
        },
        consequence: '你把委屈压在心底，拼了命地做出成绩。时间长了，部分同事的态度慢慢转变了。',
        narrativeTags: ['proved_by_work'],
      },
      {
        id: 'ocr_ignore',
        text: '装作没听到',
        label: 'B',
        effects: {
          stats: { popularity: -3 },
          hidden: { mentality: -5 },
        },
        consequence: '你端着杯子回到座位，什么都没说。这顿气憋着不好受，但也不知道怎么发泄。',
        isEasiestChoice: true,
      },
      {
        id: 'ocr_report_leader',
        text: '找领导反映',
        label: 'C',
        effects: {
          stats: { impression: 3, teamwork: -8, risk: 3 },
        },
        consequence: '领导说了句"不要在意"，但你把事捅出去之后，同事关系更僵了。',
      },
      {
        id: 'ocr_talk_private',
        text: '私下和传话人谈',
        label: 'D',
        effects: {
          stats: { teamwork: 5, popularity: 3, risk: 2 },
        },
        consequence: '你找到传话最多的那个同事，平静地谈了一次。对方有些尴尬，但气氛比你预想的要好。',
      },
    ],
    triggerCondition: { origin: 'connection' },
    triggerWeight: 4,
  },

  // O8: 关系户 — 亲属请托安排工作
  {
    id: 'origin_connection_favor',
    title: '关于亲属工作安排请托的来电记录',
    category: 'life_choice',
    description: '家里长辈打电话来："有个亲戚家的孩子想考你们单位的公务员，你帮忙打听打听内部消息，看能不能照顾一下。"',
    choices: [
      {
        id: 'ocf_help',
        text: '答应帮忙',
        label: 'A',
        effects: {
          stats: { risk: 10, impression: -3 },
          hidden: { network: 5, family: 5, discipline: 5 },
        },
        consequence: '你答应了长辈。事情不大，但走了些灰色地带。如果将来被查起来，这也是一笔账。',
        narrativeTags: ['helped_relative_recruit'],
      },
      {
        id: 'ocf_refuse',
        text: '明确拒绝',
        label: 'B',
        effects: {
          stats: { risk: -3 },
          hidden: { family: -10, mentality: 5 },
        },
        consequence: '长辈沉默了好一会儿，说了句"行吧"就挂了电话。家里气氛有些微妙，但你心里踏实。',
      },
      {
        id: 'ocf_public_info',
        text: '只提供公开信息',
        label: 'C',
        effects: {
          stats: { risk: 2 },
          hidden: { family: -3, network: 2 },
        },
        consequence: '你把官方报名流程和考试时间发给长辈，说"就这些我能说的"。长辈觉得你太过死板，但也没说什么。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { origin: 'connection' },
    triggerWeight: 3,
  },

  // ── 特长事件 ────────────────────────────────────────────────

  // S1: 写材料特长 — 领导要写讲话稿
  {
    id: 'spec_writing_ghostwriter',
    title: '关于领导讲话稿撰写任务的批示',
    category: 'life_choice',
    description: '领导私下找你："下周全市大会要做主题发言，你文笔好，帮我写个讲话稿。写好了记你一大功。"',
    choices: [
      {
        id: 'swg_craft',
        text: '精心撰写',
        label: 'A',
        effects: {
          stats: { ability: 5, impression: 8, achievement: 5, health: -3 },
          hidden: { burnout: 15 },
          addTag: '笔杆子',
        },
        consequence: '你熬了两个通宵，打磨出一篇有分量的讲话稿。领导大会上发言效果很好，对你赞不绝口。',
      },
      {
        id: 'swg_halfhearted',
        text: '应付了事',
        label: 'B',
        effects: {
          stats: { impression: -3 },
          hidden: { burnout: 3 },
        },
        consequence: '稿子交上去，领导皱了皱眉，自己改了大半。事后没再提，但你知道印象分跌了。',
      },
      {
        id: 'swg_recommend',
        text: '推荐别的同事',
        label: 'C',
        effects: {
          stats: { teamwork: 5, impression: -5 },
        },
        consequence: '你说有个同事也很擅长写材料。领导有些不高兴，觉得你推脱，但那个同事倒是挺感谢你的。',
      },
    ],
    triggerCondition: { specialty: 'writing' },
    triggerWeight: 3,
  },

  // S2: 办事特长 — 紧急方案两小时
  {
    id: 'spec_execution_crisis',
    title: '关于突发应急处置的情况汇报',
    category: 'daily',
    description: '办公室突然接到上级紧急通知，要求两小时内报送一份专项整治方案。所有人都慌了，但你凭经验迅速理清思路，列出了可行的执行方案。',
    choices: [
      {
        id: 'sec_lead',
        text: '主动挑大梁',
        label: 'A',
        effects: {
          stats: { achievement: 8, impression: 5, ability: 3, health: -2 },
          hidden: { burnout: 10 },
          addTag: '实干家',
        },
        consequence: '你接过来，两个小时内交出了一份有条有理的方案。领导扫了一眼，直接用了。',
      },
      {
        id: 'sec_cooperate',
        text: '按部就班配合',
        label: 'B',
        effects: {
          stats: { achievement: 3, teamwork: 3 },
        },
        consequence: '你参与其中出了不少力，方案勉强按时报出。没有太多出彩，但也踏实。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { specialty: 'execution' },
    triggerWeight: 3,
  },

  // S3: 社交特长 — 调解同事矛盾
  {
    id: 'spec_social_mediator',
    title: '关于调解同事矛盾的情况说明',
    category: 'daily',
    description: '两个同事因为工作分工问题闹了矛盾，科长让你去调解。一个觉得自己干得多，另一个觉得自己被甩锅。',
    choices: [
      {
        id: 'ssm_patient',
        text: '耐心分别谈话',
        label: 'A',
        effects: {
          stats: { teamwork: 8, popularity: 5 },
          hidden: { burnout: 5 },
          addTag: '会来事',
        },
        consequence: '你分别找两人聊了聊，让各自说出心里话，再各退一步。矛盾化解了，两人还向你道了谢。',
      },
      {
        id: 'ssm_judge',
        text: '直接判定对错',
        label: 'B',
        effects: {
          stats: { impression: 3, teamwork: -3, popularity: -2 },
        },
        consequence: '你给了个明确判断，"错的"不太服气，闹得更僵了。领导觉得你够果断，但科室气氛变差了。',
      },
      {
        id: 'ssm_escalate',
        text: '上报领导处理',
        label: 'C',
        effects: {
          stats: { impression: 2, teamwork: -2 },
        },
        consequence: '领导把两人叫去训了一顿，矛盾表面上平息了，但两人心里的疙瘩还在。',
      },
    ],
    triggerCondition: { specialty: 'social' },
    triggerWeight: 3,
  },

  // S4: 技术特长 — 数字化转型牵头
  {
    id: 'spec_technical_digital',
    title: '关于数字化转型项目组的组建方案',
    category: 'life_choice',
    description: '单位要搞数字化转型，领导想起了你的技术背景："你来牵头搞个信息化平台吧，预算有限，但搞好了是大功一件。"',
    choices: [
      {
        id: 'std_full_push',
        text: '全力推进',
        label: 'A',
        effects: {
          stats: { achievement: 10, ability: 5, impression: 5, health: -3, risk: 3 },
          hidden: { burnout: 15 },
          addTag: '技术流',
        },
        consequence: '你带着团队玩命干，最终系统上线。领导在全局大会上点名表扬，但你也累到去了一趟医院。',
      },
      {
        id: 'std_cautious',
        text: '谨慎推进，控制风险',
        label: 'B',
        effects: {
          stats: { achievement: 5, ability: 3 },
          hidden: { burnout: 5 },
        },
        consequence: '进度稍慢，但项目质量稳定，没有出大纰漏。领导基本满意。',
        isEasiestChoice: true,
      },
      {
        id: 'std_outsource',
        text: '建议外包',
        label: 'C',
        effects: {
          stats: { impression: -3, risk: -2 },
        },
        consequence: '领导皱眉："你不是搞技术的吗？这点事还要外包？"你解释了一番，领导勉强接受，但心里有些不满。',
      },
    ],
    triggerCondition: { specialty: 'technical', era: 'digital' },
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // S5: 拍马屁特长 — 聚餐被人揭穿
  {
    id: 'spec_flattery_exposed',
    title: '关于社交场合不当言论的备忘',
    category: 'fate',
    description: '部门聚餐，新来的同事不知深浅，酒过三巡后当众说："听说你特别会来事，以前那个领导就是你拍上去的？"全桌安静了。',
    choices: [
      {
        id: 'sfe_defuse',
        text: '笑着化解',
        label: 'A',
        effects: {
          stats: { popularity: 3, teamwork: 3, impression: -2 },
          hidden: { mentality: -3 },
        },
        consequence: '你端起酒杯，笑着说"哪有的事，喝酒喝酒"。气氛慢慢缓和，但这句话今晚没法真正翻篇。',
        isEasiestChoice: true,
      },
      {
        id: 'sfe_confront',
        text: '翻脸怼回去',
        label: 'B',
        effects: {
          stats: { teamwork: -8, popularity: -5, impression: 2 },
        },
        consequence: '你脸色一变，冷冷地说了几句。那同事没了声音，桌上气氛降到冰点。领导在旁边皱了眉。',
      },
      {
        id: 'sfe_redirect',
        text: '不动声色，转移话题',
        label: 'C',
        effects: {
          stats: { popularity: 2 },
          hidden: { mentality: -5 },
        },
        consequence: '你当作没听到，转头问旁边的人最近怎么样。话题跑了，但那句话的刺还扎在心里。',
      },
    ],
    triggerCondition: { specialty: 'flattery' },
    triggerWeight: 3,
  },

  // S6: 技术特长 — 公文思维碰壁
  {
    id: 'spec_technical_obsolete',
    title: '关于调研报告格式规范的修改意见',
    category: 'daily',
    description: '领导把你写的调研报告退回来，批注："你这写的像产品说明书，不像公文。去学学材料怎么写。"你的技术思维在公文写作上碰了壁。',
    choices: [
      {
        id: 'sto_learn',
        text: '虚心学习公文写作',
        label: 'A',
        effects: {
          stats: { ability: 3, political: 2, impression: 2 },
          hidden: { burnout: 5 },
        },
        consequence: '你借来几本公文写作参考书，下了功夫研究格式和套路。下次交上去，领导终于没再退稿。',
      },
      {
        id: 'sto_insist',
        text: '坚持数据驱动风格',
        label: 'B',
        effects: {
          stats: { ability: 5, impression: -5, popularity: 3 },
        },
        consequence: '你认为数据和逻辑才是报告的灵魂，坚持自己的风格。领导摇摇头，但几个懂行的同事觉得你说的有道理。',
      },
    ],
    triggerCondition: { specialty: 'technical' },
    triggerWeight: 2,
  },
]
