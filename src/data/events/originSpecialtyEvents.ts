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
  // ── 出身专属扩展事件 ────────────────────────────────────────────

  // O-E1: 国考出身 — 理论强但实操被嫌弃
  {
    id: 'origin_exam_theory_vs_practice',
    title: '关于书面能力与实操能力的争议',
    category: 'daily',
    description: '科里来了个紧急任务，需要现场处理一起突发投诉。科长把活指给你，但当你操作时，旁边经验丰富的老同事插话了："考试分高有什么用，这种事书上没讲的。"众目睽睽下，你有些难堪。',
    choices: [
      {
        id: 'oet_p1_prove',
        text: '沉默应对，用结果说话',
        label: 'A',
        effects: {
          stats: { ability: 4, achievement: 3, teamwork: -2 },
          hidden: { mentality: -5, burnout: 8 },
        },
        consequence: '你咬牙把事情处理完了。结果还不错，但那种被当众嘲弄的感觉久久不散。',
        narrativeTags: ['proved_by_work'],
      },
      {
        id: 'oet_p1_ask',
        text: '主动请教那位老同事',
        label: 'B',
        effects: {
          stats: { ability: 5, teamwork: 5, popularity: 3 },
          hidden: { mentality: 3, burnout: 3 },
        },
        consequence: '你放下面子，请老同事指点。他受宠若惊，手把手教了你。之后两人关系反而好多了。',
        isEasiestChoice: true,
      },
      {
        id: 'oet_p1_deflect',
        text: '幽默一句，化解尴尬',
        label: 'C',
        effects: {
          stats: { popularity: 4, teamwork: 3 },
          hidden: { mentality: 2 },
        },
        consequence: '"您说得对，所以我特地来现场学的！"你笑着说。气氛松动了，老同事也没再刁难。',
      },
    ],
    triggerCondition: { origin: 'exam', maxRankLevel: 3 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-E2: 国考出身 — 因"没背景"被默认加班
  {
    id: 'origin_exam_overtime_king',
    title: '关于加班分配公平性的自我反思',
    category: 'emotional',
    description: '你发现一个规律：每次有加班任务，科长第一个叫到的都是你。那些有本地关系的同事总能早走，而你——那个从外地考上来、举目无亲的"外乡人"——成了不成文的"默认加班人选"。',
    choices: [
      {
        id: 'oeo_accept',
        text: '默默接受，积累资历',
        label: 'A',
        effects: {
          stats: { impression: 5, achievement: 4 },
          hidden: { burnout: 15, mentality: -8, family: -5 },
          addTag: '老黄牛',
        },
        consequence: '你告诉自己，吃苦是积累，有天领导会看到的。只是那些早走的同事的背影，让你想到了很多。',
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { impression: 5, achievement: 3 }, hidden: { orgScore: 5 } },
          description: '一年下来，你的工作量有目共睹。领导在年底谈话时提到"你很踏实"。',
        },
      },
      {
        id: 'oeo_negotiate',
        text: '找适当机会跟科长沟通',
        label: 'B',
        effects: {
          stats: { impression: -3, ability: 2 },
          hidden: { mentality: 5, burnout: -5 },
        },
        consequence: '科长有些诧异，支吾了几句说"下次注意"。之后加班分配稍微均衡了一点，但你感觉科长看你的眼神变了。',
      },
      {
        id: 'oeo_excel',
        text: '把加班变成超越的机会',
        label: 'C',
        effects: {
          stats: { ability: 6, achievement: 5, impression: 4 },
          hidden: { burnout: 12, mentality: 3 },
        },
        consequence: '你开始主动利用加班时间做最难的事，接手那些别人不愿碰的项目。慢慢地，"能干"的名声传出去了。',
        narrativeTags: ['overtime_accepted'],
      },
    ],
    triggerCondition: { origin: 'exam' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-E3: 国考出身 — 大器晚成的转机
  {
    id: 'origin_exam_late_bloom',
    title: '关于职业发展的意外转机',
    category: 'fate',
    description: '你在这个岗位上已经踏踏实实干了几年，看着同期的选调生一个个被提拔，你已经习惯了被忽略。但这天，新来的分管领导找你单独谈话，说他看过你历年的工作档案，认为你"被低估了"。',
    choices: [
      {
        id: 'oelb_confident',
        text: '大方谈自己的想法和抱负',
        label: 'A',
        effects: {
          stats: { impression: 8, political: 3 },
          hidden: { orgScore: 10, mentality: 10, burnout: -5 },
        },
        consequence: '你第一次被人真正倾听，说了很多平时没机会说的话。新领导频频点头。这次谈话，像一扇久未开启的窗。',
        narrativeTags: ['recognized_by_leader'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { impression: 5, achievement: 5 }, hidden: { orgScore: 8 } },
          description: '半年后，这位领导在一次会上公开表扬了你的工作，并推荐你参与一个重点项目。',
        },
      },
      {
        id: 'oelb_cautious',
        text: '谦虚应对，观望再说',
        label: 'B',
        effects: {
          stats: { impression: 3 },
          hidden: { mentality: 5 },
        },
        consequence: '你没说太多，礼貌地道谢。领导有些意外，若有所思地点了点头。机会可能还在，但你不确定自己是否错过了什么。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { origin: 'exam', minRankLevel: 2 },
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-S1: 选调出身 — 选调生标签带来的期望压力
  {
    id: 'origin_selection_expectation',
    title: '关于高期望与现实落差的内心独白',
    category: 'emotional',
    description: '单位举办了一次内部讲座，让你作为"优秀青年干部代表"上台发言。你站在台上，看着台下几十双眼睛，脑子里只有一个念头：他们期望你成为的那个人，和你自己认知里的自己，差距好大。',
    choices: [
      {
        id: 'oslp_perform',
        text: '扮演他们期待的形象',
        label: 'A',
        effects: {
          stats: { impression: 6, political: 3 },
          hidden: { mentality: -8, orgScore: 5 },
        },
        consequence: '你说了一套有激情的话，讲梦想，讲担当。掌声热烈。走下台的时候，你感觉自己像是演了一出戏。',
      },
      {
        id: 'oslp_honest',
        text: '说一些真实但得体的困惑',
        label: 'B',
        effects: {
          stats: { popularity: 5, teamwork: 4, impression: 3 },
          hidden: { mentality: 8 },
          addTag: '学习型干部',
        },
        consequence: '你说自己还在摸索，还有很多不足，但在认真学。台下有几个同事悄悄点头——原来选调生也是人。',
        isEasiestChoice: true,
      },
      {
        id: 'oslp_deflect',
        text: '重点讲团队，淡化个人光环',
        label: 'C',
        effects: {
          stats: { teamwork: 6, popularity: 4, impression: 2 },
          hidden: { mentality: 5 },
        },
        consequence: '你把功劳给了科室集体，把自己说成是"和大家一起学"。领导有些意外，同事们则明显对你好感大增。',
      },
    ],
    triggerCondition: { origin: 'selection' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-S2: 选调出身 — 被老员工排挤的暗流
  {
    id: 'origin_selection_jealousy',
    title: '关于非正式小团体的观察报告',
    category: 'fate',
    description: '你发现科室有个不成文的"老人局"——几个老员工总在茶水间私下议论，但只要你靠近，声音就低下去了。最近一次分工，你被安排了几项最杂的事务性工作，而几个新来的关系户则拿到了含金量更高的业务。',
    choices: [
      {
        id: 'osj_ignore',
        text: '不在意，做好分内事',
        label: 'A',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: -5, burnout: 5 },
        },
        consequence: '你告诉自己"路遥知马力"，埋头把杂活做得漂亮。老人们依然不冷不热，但你的活干得没人能挑剔。',
        isEasiestChoice: true,
      },
      {
        id: 'osj_befriend',
        text: '主动融入，低姿态破冰',
        label: 'B',
        effects: {
          stats: { teamwork: 6, popularity: 5, impression: -2 },
          hidden: { mentality: 5, network: 5 },
        },
        consequence: '你买了些零食放在公共区域，主动找他们聊聊家常。慢慢地，有人开始和你说话了。放下"选调生"的架子，其实挺容易的。',
      },
      {
        id: 'osj_report',
        text: '向分管领导反映分工不合理',
        label: 'C',
        effects: {
          stats: { impression: 3, teamwork: -6, risk: 3 },
          hidden: { orgScore: 3, mentality: 3 },
        },
        consequence: '领导听了听，说"会注意调整"。分工后来稍有改善，但老员工们知道是你"打了小报告"，关系彻底僵了。',
      },
    ],
    triggerCondition: { origin: 'selection' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-S3: 选调出身 — 被派去最苦的岗位检验
  {
    id: 'origin_selection_grassroots_test',
    title: '关于下沉基层锻炼的组织决定',
    category: 'life_choice',
    description: '组织部下文，要求所有选调生必须有基层工作经历，才能继续晋升通道。你被安排去一个偏远乡镇驻村一年。那里没有网络信号，冬天取暖靠煤炉。你的同学去了省委办公厅的核心部门。',
    choices: [
      {
        id: 'osgt_embrace',
        text: '把驻村当成最好的学校',
        label: 'A',
        effects: {
          stats: { ability: 6, popularity: 8, political: 5, health: -5 },
          hidden: { orgScore: 12, mentality: 5, family: -8, burnout: 10 },
          addTag: '实干家',
        },
        consequence: '你在村里帮助解决了几件实事。村民叫你"小X同志"，眼里有真诚的谢意。一年后回来，你觉得自己变了——少了一些傲气，多了一些真实的东西。',
        narrativeTags: ['grassroots_experience'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { political: 3, popularity: 5 }, hidden: { orgScore: 8 } },
          description: '驻村经历成为你简历上最独特的一笔。一次重要评选中，这段经历让你脱颖而出。',
        },
      },
      {
        id: 'osgt_endure',
        text: '熬过去，等着回来',
        label: 'B',
        effects: {
          stats: { health: -3 },
          hidden: { burnout: 15, mentality: -10, orgScore: 3 },
        },
        consequence: '你数着日历，机械地完成任务。一年下来身体变差了，心里也结了一层茧子。回来后，你很少主动提起那段日子。',
        isEasiestChoice: true,
      },
      {
        id: 'osgt_innovate',
        text: '在驻村岗位上做出特色成果',
        label: 'C',
        effects: {
          stats: { achievement: 8, ability: 5, popularity: 6, political: 4 },
          hidden: { orgScore: 15, burnout: 12, family: -5 },
          addTag: '有魄力',
        },
        consequence: '你联系了几家企业，在村里搭建了一个农产品直播平台，销售额翻了三倍。省级媒体来采访，领导专门在会上点名表扬了你。这一年，比许多人一辈子都走得远。',
        narrativeTags: ['grassroots_experience', 'stood_ground'],
      },
    ],
    triggerCondition: { origin: 'selection', minRankLevel: 2 },
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-T1: 借调出身 — 原单位和新单位都要你站队
  {
    id: 'origin_transfer_loyalty_test',
    title: '关于跨部门协调的两难困境',
    category: 'life_choice',
    description: '一次跨部门联席会上，原单位领导和现单位领导在一个政策执行方向上出现了明显分歧，双方都打电话给你，暗示你"在会上表态支持我们的方案"。你必须选一边，或者找第三条路。',
    choices: [
      {
        id: 'otlt_original',
        text: '支持原单位',
        label: 'A',
        effects: {
          stats: { impression: -5, teamwork: -3 },
          hidden: { network: 5, mentality: -5 },
        },
        consequence: '现单位领导会后表情凝重，找你谈了话。你在这里的处境微妙了起来。原单位那边倒是很感激你"没忘本"。',
      },
      {
        id: 'otlt_current',
        text: '支持现单位',
        label: 'B',
        effects: {
          stats: { impression: 5, teamwork: 3 },
          hidden: { network: -5, mentality: -5 },
        },
        consequence: '原单位领导听说后有些冷淡。你知道，这笔账他记下了。但现单位的立场更重要——毕竟你每天在这里工作。',
        isEasiestChoice: true,
      },
      {
        id: 'otlt_bridge',
        text: '提出一个折中方案，不明确站队',
        label: 'C',
        effects: {
          stats: { ability: 5, teamwork: 4, impression: 3, political: 3 },
          hidden: { mentality: 5, network: 3 },
          addTag: '会来事',
        },
        consequence: '你提出了一个兼顾双方核心关切的折中方案，让两边都能接受。两位领导对你刮目相看，也有人私下说你"太圆滑"。',
        narrativeTags: ['proactive_coordination'],
      },
    ],
    triggerCondition: { origin: 'transfer' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-T2: 借调出身 — 两边都不算自己人
  {
    id: 'origin_transfer_no_home',
    title: '关于归属感缺失的深夜碎想',
    category: 'emotional',
    description: '单位组织团建，原单位那桌有说有笑，你走过去，气氛微微一顿。现单位这桌在聊本地的熟人圈，你插不上话。你端着杯饮料，站在两桌中间，突然感到一阵无从言说的疲惫。',
    choices: [
      {
        id: 'otnh_blend',
        text: '主动融入，打破隔阂',
        label: 'A',
        effects: {
          stats: { popularity: 5, teamwork: 4 },
          hidden: { mentality: 3, burnout: 5 },
        },
        consequence: '你加入了现单位那桌，主动找话题。几杯酒下去，气氛好多了。你意识到：归属感不是等来的，是聊出来的。',
        isEasiestChoice: true,
      },
      {
        id: 'otnh_accept',
        text: '接受这种边缘感，把孤独变成清醒',
        label: 'B',
        effects: {
          stats: { political: 3 },
          hidden: { mentality: 5, burnout: -5 },
          addTag: '独行侠',
        },
        consequence: '你回到角落里，慢慢喝完了那杯饮料。不属于任何一边，也挺好的。你能看清所有人，而不必在意任何一边的眼色。',
      },
      {
        id: 'otnh_connect',
        text: '和两桌都聊聊，做串联的人',
        label: 'C',
        effects: {
          stats: { popularity: 6, teamwork: 5, ability: 2 },
          hidden: { network: 8, mentality: 5 },
          addTag: '会来事',
        },
        consequence: '你带着酒杯，把两桌的几个人拉到了一起，找到了共同感兴趣的话题。团建结束后，好几个人加了你微信。',
        narrativeTags: ['proactive_coordination'],
      },
    ],
    triggerCondition: { origin: 'transfer' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-T3: 借调出身 — 发挥桥梁作用
  {
    id: 'origin_transfer_bridge',
    title: '关于跨部门沟通的独特优势',
    category: 'daily',
    description: '两个部门因为职责划分问题卡住了一个重要项目，双方互不退让，眼看着要向上级汇报——这在体制内是不体面的事。有人提议，让你这个"两边都认识人"的借调干部去沟通一下。',
    choices: [
      {
        id: 'otb_mediator',
        text: '利用双边关系居中协调',
        label: 'A',
        effects: {
          stats: { ability: 6, teamwork: 6, achievement: 5, impression: 4 },
          hidden: { network: 8, burnout: 8, orgScore: 5 },
          addTag: '会来事',
        },
        consequence: '你用在两个单位积累的信任，分别做了工作。项目顺利推进，两边领导都称赞你"处事稳妥"。你第一次感到，夹缝里的位置，也有它独特的价值。',
        narrativeTags: ['proactive_coordination'],
      },
      {
        id: 'otb_decline',
        text: '婉拒，说不方便参与',
        label: 'B',
        effects: {
          stats: { impression: -3, ability: -1 },
          hidden: { mentality: 3 },
        },
        consequence: '你说自己资历浅，怕坏事。别人有些失望，项目继续僵着。机会错过了，但你也没惹麻烦。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { origin: 'transfer', minRankLevel: 2 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-G1: 基层出身 — 基层经验在关键时刻救场
  {
    id: 'origin_grassroots_real_skill',
    title: '关于基层实战经验的意外价值',
    category: 'fate',
    description: '单位承接了一项农村土地确权工作，省里来的专家讲了一大堆理论，到了现场全都卡住了——村民不配合，地界认定出了争议，眼看工作无法推进。你虽然职级不高，但曾经在村里工作过三年。',
    choices: [
      {
        id: 'ogrs_lead',
        text: '主动站出来，用土办法解决',
        label: 'A',
        effects: {
          stats: { ability: 5, achievement: 6, popularity: 8, impression: 5 },
          hidden: { network: 5, orgScore: 5, burnout: 8 },
          addTag: '实干家',
        },
        consequence: '你用当地方言，用村民能接受的方式，一户一户解释，一个争议一个争议地化解。工作两天内完成，省里专家感叹："你比我们强。"',
        narrativeTags: ['grassroots_experience', 'proactive_coordination'],
      },
      {
        id: 'ogrs_advise',
        text: '私下给领导提建议',
        label: 'B',
        effects: {
          stats: { ability: 3, achievement: 3, impression: 3 },
          hidden: { network: 3 },
        },
        consequence: '你悄悄把方法告诉了领导，由领导组织执行。项目推进顺了，但你的功劳被稀释了一些。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { origin: 'grassroots' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-G2: 基层出身 — 学历门槛挡住晋升路
  {
    id: 'origin_grassroots_ceiling',
    title: '关于职务晋升条件的学历门槛',
    category: 'life_choice',
    description: '提拔名单公示后，你的名字不在其中。人事科的老李私下告诉你：不是业绩问题，是你的学历——单位最新的晋升文件要求全日制本科，而你当年是函授。那一张纸，把你挡在了外面。',
    choices: [
      {
        id: 'ogc_study',
        text: '报考在职研究生，补学历短板',
        label: 'A',
        effects: {
          stats: { ability: 5, health: -3 },
          hidden: { burnout: 15, family: -8, mentality: 3 },
        },
        consequence: '你一边上班一边备考，两年后拿到了学位证。再次站在晋升机会面前时，你已经没了那块短板。',
        delayedConsequence: {
          monthsLater: 24,
          effects: { stats: { impression: 5, achievement: 3 }, hidden: { orgScore: 8 } },
          description: '研究生学位拿下后，你终于符合了晋升条件，重新进入组织考察视野。',
        },
      },
      {
        id: 'ogc_accept',
        text: '接受现实，换个赛道努力',
        label: 'B',
        effects: {
          stats: { popularity: 3 },
          hidden: { mentality: -8, burnout: -5 },
        },
        consequence: '你告诉自己，晋升不是唯一的路。把精力转向群众工作，口碑越来越好。只是夜深的时候，还是会想起那份公示名单。',
        isEasiestChoice: true,
      },
      {
        id: 'ogc_challenge',
        text: '向上级反映政策不合理',
        label: 'C',
        effects: {
          stats: { political: 3, risk: 4, impression: -3 },
          hidden: { mentality: 5 },
        },
        consequence: '你写了一份建议书，认为全日制硬性门槛忽视了实践经验的价值。上面没有明确回应，但你隐约觉得自己被记了一笔。',
        narrativeTags: ['stood_ground'],
      },
    ],
    triggerCondition: { origin: 'grassroots', minRankLevel: 2 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // O-G3: 基层出身 — 赢得群众真心认可
  {
    id: 'origin_grassroots_respect',
    title: '关于群众基础与官场资本的关系',
    category: 'emotional',
    description: '你在基层工作多年，和周围的群众混得很熟。这次全县信访满意度测评，你负责的片区得了最高分，连续三年第一。领导在会上点名表扬，但事后你发现，领导提拔的人选和群众评分并不相关。',
    choices: [
      {
        id: 'ogrp_continue',
        text: '继续做群众满意的事',
        label: 'A',
        effects: {
          stats: { popularity: 8, political: 4 },
          hidden: { mentality: 8, orgScore: 3 },
          addTag: '老实人',
        },
        consequence: '你告诉自己，群众认可就是最好的成绩单。领导不一定看到，但老百姓记得你。',
        isEasiestChoice: true,
      },
      {
        id: 'ogrp_leverage',
        text: '把群众口碑转化为向上的资本',
        label: 'B',
        effects: {
          stats: { popularity: 5, impression: 5, achievement: 4 },
          hidden: { orgScore: 6, mentality: 3 },
        },
        consequence: '你主动整理了工作材料，找机会向分管领导汇报，把群众认可数字化为"可见的政绩"。领导对你刮目相看了几分。',
        narrativeTags: ['helped_citizen'],
      },
      {
        id: 'ogrp_ask',
        text: '直接问领导如何才能被晋升考虑',
        label: 'C',
        effects: {
          stats: { impression: -2, political: 2 },
          hidden: { mentality: -3 },
        },
        consequence: '领导说了些场面话，又说"时机到了自然会考虑"。你从他的眼神里读出了答案——群众满意度，不是唯一的筹码。',
      },
    ],
    triggerCondition: { origin: 'grassroots' },
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // ── 特长专属扩展事件 ────────────────────────────────────────────

  // SP-W1: 笔杆子 — 给更高领导代笔的机会与风险
  {
    id: 'spec_writing_ghostwriter_senior',
    title: '关于高规格讲话稿代笔的任务委托',
    category: 'life_choice',
    description: '科长找你谈话，压低声音说："局长要在省级大会上发言，他自己点名让你写稿子。这是好机会，但要求极高——必须在三天内完成，不能有任何信息泄露，写完不能在任何场合提起。"',
    choices: [
      {
        id: 'swgs_accept',
        text: '接下来，全力以赴',
        label: 'A',
        effects: {
          stats: { impression: 10, ability: 5, achievement: 6, health: -5 },
          hidden: { burnout: 20, orgScore: 8 },
          addTag: '笔杆子',
        },
        consequence: '你三天两夜没睡，查资料、打磨措辞、反复修改。发言当天，你坐在台下，听到局长念出你写的那些话，心里有种难以言说的复杂感受——是自豪，也是某种无名的空洞。',
        narrativeTags: ['ghostwriter_senior'],
        delayedConsequence: {
          monthsLater: 3,
          effects: { stats: { impression: 5 }, hidden: { orgScore: 5 } },
          description: '局长在一次内部场合专程感谢了你的"幕后工作"，虽然没有直说，但在场的人都明白了什么。',
        },
      },
      {
        id: 'swgs_negotiate',
        text: '接下，但提出一些合理条件',
        label: 'B',
        effects: {
          stats: { impression: 5, ability: 3 },
          hidden: { burnout: 12, mentality: 3 },
        },
        consequence: '你提出需要多两天时间，并希望能得到一定的指导。科长略显意外，但还是答应了。稿子写完质量很好，关系也更稳固了一分。',
        isEasiestChoice: true,
      },
      {
        id: 'swgs_decline',
        text: '委婉推辞，说自己能力不够',
        label: 'C',
        effects: {
          stats: { impression: -5, ability: -2 },
          hidden: { orgScore: -5, mentality: 5 },
        },
        consequence: '科长怔了一下，有些失望地离开了。这个机会就这样溜走了，你不知道是否会有下一次。',
      },
    ],
    triggerCondition: { specialty: 'writing', minRankLevel: 2 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // SP-W2: 笔杆子 — 你写的文章意外走红
  {
    id: 'spec_writing_viral',
    title: '关于工作感悟文章意外传播的后续',
    category: 'fate',
    description: '你私下写了一篇关于基层工作的感悟文章，发在了单位内网。没想到被人转到了微信公众号，两天内阅读量破了十万。评论区里，有人说你说出了心声；领导办公室也传来消息，让你去一趟。',
    choices: [
      {
        id: 'swv_embrace',
        text: '坦然面对，接受正面影响',
        label: 'A',
        effects: {
          stats: { popularity: 8, impression: 5, achievement: 5, political: 3 },
          hidden: { orgScore: 5, mentality: 5 },
          addTag: '有魄力',
        },
        consequence: '领导表情复杂但基本肯定，说文章"引起了社会共鸣"。你成了网红基层干部，各种邀约接踵而来。这是你没有预料到的人生转折。',
        narrativeTags: ['media_exposure'],
      },
      {
        id: 'swv_apologize',
        text: '主动去领导那里解释道歉',
        label: 'B',
        effects: {
          stats: { impression: 3, political: 2, popularity: -2 },
          hidden: { mentality: -5 },
        },
        consequence: '你先发制人，表示这只是个人感悟，没想到传播那么广。领导点点头没追究。但粉丝们有些失望地说"体制把你变了"。',
        isEasiestChoice: true,
      },
      {
        id: 'swv_channel',
        text: '请示领导，把流量转化为宣传资源',
        label: 'C',
        effects: {
          stats: { impression: 6, achievement: 6, ability: 3 },
          hidden: { orgScore: 8, mentality: 3, burnout: 8 },
          addTag: '笔杆子',
        },
        consequence: '你建议借势做一个系列内容，宣传单位工作。领导眼前一亮，让你牵头。几期内容下来，单位官方账号粉丝暴涨，领导直接对你刮目相看。',
        narrativeTags: ['media_exposure', 'proved_by_work'],
      },
    ],
    triggerCondition: { specialty: 'writing' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // SP-C1: 协调特长 — 不可能完成的协调任务
  {
    id: 'spec_coord_impossible',
    title: '关于多部门联合执法的协调困局',
    category: 'life_choice',
    description: '领导交给你一个任务：在两周内协调七个部门签署一份联合执法方案。每个部门都有理由不配合——有的怕担责，有的嫌麻烦，有的要维护本部门利益。上一个负责这件事的人被这个任务搞得精疲力竭后调走了。',
    choices: [
      {
        id: 'sci_persist',
        text: '逐一攻关，一个一个啃',
        label: 'A',
        effects: {
          stats: { ability: 6, achievement: 8, teamwork: 5, impression: 5, health: -4 },
          hidden: { burnout: 18, network: 8, orgScore: 6 },
          addTag: '实干家',
        },
        consequence: '你花了整整十八天，分析每个部门的关切，找到各自的利益结合点，一对一做工作。最后一个部门签字的那一刻，你感觉虚脱了，但也莫名感到了一种踏实的满足。',
        narrativeTags: ['proactive_coordination'],
        delayedConsequence: {
          monthsLater: 6,
          effects: { stats: { impression: 5, achievement: 4 }, hidden: { orgScore: 5 } },
          description: '这次协调任务成为你的"代表作"，被上级作为典型经验在全市推广。',
        },
      },
      {
        id: 'sci_escalate',
        text: '请领导出面，借力推动',
        label: 'B',
        effects: {
          stats: { achievement: 5, impression: 3, teamwork: 3 },
          hidden: { burnout: 8, network: 3 },
        },
        consequence: '你梳理了难点，请领导出面协调了两个最难搞的部门。剩下几个顺水推舟签了。任务完成，领导也展示了权威，双赢。',
        isEasiestChoice: true,
      },
      {
        id: 'sci_reframe',
        text: '重新设计方案，降低协调难度',
        label: 'C',
        effects: {
          stats: { ability: 6, achievement: 6, impression: 4 },
          hidden: { burnout: 10, mentality: 5 },
        },
        consequence: '你把"联合执法"改成了"信息共享+各自执法"的模式，既保留了效果，又让每个部门都能接受。领导说你"有脑子"。',
        narrativeTags: ['proactive_coordination', 'proved_by_work'],
      },
    ],
    triggerCondition: { specialty: 'coordination' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // SP-C2: 协调特长 — 两个处室闹矛盾请你调解
  {
    id: 'spec_coord_mediator',
    title: '关于处室矛盾调解的情况报告',
    category: 'daily',
    description: '综合处和业务处因为一份材料的权责问题闹了大矛盾，两个处长互不搭理已经半个月了。单位正常运转受到影响。局长找你谈话："你人缘好，帮忙摆平一下吧。"',
    choices: [
      {
        id: 'scm_mediate',
        text: '分别走访，找到各自的症结',
        label: 'A',
        effects: {
          stats: { teamwork: 8, popularity: 6, ability: 4, impression: 5 },
          hidden: { network: 8, burnout: 10, orgScore: 5 },
          addTag: '会来事',
        },
        consequence: '你用了一周时间，分别和两位处长深谈，让他们各自说出心里的委屈。第二周，你安排了一次"偶遇式"见面，两人握手言和。局长说："以后这种事就找你。"',
        narrativeTags: ['proactive_coordination'],
      },
      {
        id: 'scm_convene',
        text: '召集一次三方协调会',
        label: 'B',
        effects: {
          stats: { teamwork: 5, ability: 3, impression: 3 },
          hidden: { burnout: 6, network: 4 },
        },
        consequence: '你主持了一次会议，明确了责任划分。两位处长在纸上签了字，但私下还是有些嫌隙。规则订了，人心没完全修好。',
        isEasiestChoice: true,
      },
      {
        id: 'scm_boundaries',
        text: '推动修订权责清单，从制度上解决',
        label: 'C',
        effects: {
          stats: { ability: 5, achievement: 4, political: 3 },
          hidden: { burnout: 8, orgScore: 4 },
          addTag: '学习型干部',
        },
        consequence: '你的方案治标也治本——重新梳理了两个部门的职责边界，报局长批准后下发。从此类似纠纷少了很多，两个处长都服气了。',
        narrativeTags: ['proactive_coordination', 'proved_by_work'],
      },
    ],
    triggerCondition: { specialty: 'coordination', minRankLevel: 2 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // SP-R1: 调研特长 — 调研结果和领导想要的不一样
  {
    id: 'spec_research_truth',
    title: '关于调研报告结论与预期不符的处理',
    category: 'life_choice',
    description: '领导让你牵头做一项调研，隐约暗示"结论最好能支持推进这个项目"。你认真调研了三个月，数据却清楚地说明：这个项目在本地缺乏可行性，强行推进风险极大。报告就摆在你面前，怎么写？',
    choices: [
      {
        id: 'srrt_honest',
        text: '如实呈现数据，坚持客观结论',
        label: 'A',
        effects: {
          stats: { impression: -8, political: 6, ability: 5 },
          hidden: { discipline: -5, mentality: 8, orgScore: 3 },
          addTag: '学习型干部',
        },
        consequence: '领导看完脸色不好看，把报告压了下来。但你知道，你的数据是经得起检验的。半年后，另一个城市推了类似项目，出了问题，有人翻出你的报告说"早就预警了"。',
        narrativeTags: ['honest_report', 'stood_ground'],
        delayedConsequence: {
          monthsLater: 18,
          effects: { stats: { impression: 8, political: 5 }, hidden: { orgScore: 10 } },
          description: '你当初坚持的客观结论，在一次重要论证会上被上级专家引用，你由此受到关注。',
        },
      },
      {
        id: 'srrt_soften',
        text: '保留数据，但弱化负面结论',
        label: 'B',
        effects: {
          stats: { impression: 3, political: 2 },
          hidden: { discipline: 3, mentality: -5 },
        },
        consequence: '你在结论部分措辞模糊，把风险写得轻描淡写。领导满意了，但你知道那份报告是有水分的。',
        isEasiestChoice: true,
      },
      {
        id: 'srrt_present',
        text: '一对一向领导详细解释调研发现',
        label: 'C',
        effects: {
          stats: { impression: 2, ability: 5, political: 4 },
          hidden: { mentality: 5, network: 3 },
        },
        consequence: '你不通过报告，而是找机会给领导讲了一遍数据逻辑，给他时间接受。领导沉默了许久，最后说："再研究研究。"项目暂缓了，你们的关系也没有破裂。',
        narrativeTags: ['honest_report'],
      },
    ],
    triggerCondition: { specialty: 'research' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // SP-R2: 调研特长 — 调研报告推动政策改变
  {
    id: 'spec_research_policy',
    title: '关于调研报告产生政策影响的后续',
    category: 'fate',
    description: '你去年写的那份调研报告，被一位关注基层问题的上级领导偶然看到了，在一次内部讨论会上被引用。报告里你提出的政策建议，如今被纳入了正式的文件草案。单位主任来找你："你能不能参与到政策起草工作组里来？"',
    choices: [
      {
        id: 'srp_join',
        text: '欣然加入，全力投入',
        label: 'A',
        effects: {
          stats: { ability: 6, achievement: 8, political: 6, impression: 6 },
          hidden: { orgScore: 12, burnout: 15, family: -8 },
          addTag: '有魄力',
        },
        consequence: '你加入了工作组，研究资料、起草条文、参与讨论。文件最终印发的时候，你的名字出现在了起草团队名单里。那一刻，你第一次感到，文字可以真实地改变一些东西。',
        narrativeTags: ['policy_influence'],
        delayedConsequence: {
          monthsLater: 12,
          effects: { stats: { impression: 8, achievement: 6 }, hidden: { orgScore: 10 } },
          description: '这份政策文件取得了良好效果，参与起草的人员都受到了表彰。你的名字被上级主管部门记录在案。',
        },
      },
      {
        id: 'srp_support',
        text: '提供支持，不直接参与起草',
        label: 'B',
        effects: {
          stats: { ability: 3, achievement: 4, impression: 3 },
          hidden: { orgScore: 5, burnout: 6 },
        },
        consequence: '你提供了补充数据和背景材料，没有加入核心起草组。参与度不够深，但也轻松了许多。文件出来后，你算是有份但不在最前排。',
        isEasiestChoice: true,
      },
    ],
    triggerCondition: { specialty: 'research', minRankLevel: 2 },
    triggerWeight: 3,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // SP-SO1: 社交特长 — 成为关键人物之间的信息中枢
  {
    id: 'spec_social_broker',
    title: '关于信息流通与人脉经营的深层思考',
    category: 'fate',
    description: '你慢慢发现自己成了一个"消息节点"：局长找你了解基层动态，基层同事找你打听上面的风向，外单位的人托你传话协调。几乎所有人都来找你聊，你知道的事也越来越多——这让你有些不安，也有些享受。',
    choices: [
      {
        id: 'ssb_leverage',
        text: '善用信息优势，精准交换价值',
        label: 'A',
        effects: {
          stats: { impression: 5, ability: 4, achievement: 4 },
          hidden: { network: 12, mentality: 3, discipline: 3 },
          addTag: '会来事',
        },
        consequence: '你把信息变成了资源，恰当的时候分享给恰当的人。你的存在感越来越强，很多人开始觉得——有你在场，事情更容易推动。',
        narrativeTags: ['proactive_coordination'],
      },
      {
        id: 'ssb_careful',
        text: '保持中立，只做信使不表态',
        label: 'B',
        effects: {
          stats: { teamwork: 4, popularity: 5 },
          hidden: { network: 6, mentality: 5, discipline: -3 },
        },
        consequence: '你小心维持着各方关系，传递信息但不加个人立场。安全，但有时也累——谁都觉得你是自己人，你却无法真正属于任何一边。',
        isEasiestChoice: true,
      },
      {
        id: 'ssb_withdraw',
        text: '刻意降低信息曝光度',
        label: 'C',
        effects: {
          stats: { political: 3 },
          hidden: { network: -5, mentality: 8, discipline: -5 },
          addTag: '佛系',
        },
        consequence: '你开始有意控制"知道太多"的节奏，某些信息不再主动接收，不再参与某些"场外讨论"。圈子小了，但心里踏实了很多。',
      },
    ],
    triggerCondition: { specialty: 'social', minRankLevel: 2 },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },

  // SP-SO2: 社交特长 — 知道太多秘密的烦恼
  {
    id: 'spec_social_gossip',
    title: '关于知情者困境的内心挣扎',
    category: 'emotional',
    description: '你不经意间得知了一件单位里的隐秘之事：两位领导之间的内部矛盾已经激化，一方正在秘密收集另一方的问题，而恰好把你当做可以信任的倾诉对象。你意识到，你掌握了一枚随时可能爆炸的信息。',
    choices: [
      {
        id: 'ssg_stay_out',
        text: '佯装不知，远离这场风波',
        label: 'A',
        effects: {
          stats: { political: 4, risk: -3 },
          hidden: { mentality: -5, discipline: -3 },
          addTag: '佛系',
        },
        consequence: '你把听到的话深深压在心里，在双方面前表现如常。这是最安全的选择，但你会很久无法睡一个好觉。',
        isEasiestChoice: true,
      },
      {
        id: 'ssg_protect_self',
        text: '向信任的同事透露一二，留条后路',
        label: 'B',
        effects: {
          stats: { risk: 5 },
          hidden: { network: 5, discipline: 5, mentality: -8 },
        },
        consequence: '你悄悄告知了一位平时很铁的同事。话一出口你就后悔了——这种事，消化掉才是本事，说出去是双刃剑。',
        narrativeTags: ['gossip_risk'],
      },
      {
        id: 'ssg_report',
        text: '向纪委或上级如实反映',
        label: 'C',
        effects: {
          stats: { political: 5, risk: 6, impression: -5 },
          hidden: { discipline: -8, mentality: -5, orgScore: 8 },
          addTag: '靠得住',
        },
        consequence: '你向上级说了实情。事情的走向超出了你的预料——一系列连锁反应开始了，而你被永久贴上了"告状者"的标签，不论你当初的动机有多正。',
        narrativeTags: ['reported_dinner'],
      },
    ],
    triggerCondition: { specialty: 'social' },
    triggerWeight: 4,
    maxTriggerCount: 1,
    isUnique: true,
  },
]
