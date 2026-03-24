// ==========================================
// v2.0-release: Project templates (6 projects)
// ==========================================

import type { ProjectDef } from '../types/projects'

export const PROJECTS: ProjectDef[] = [
  {
    id: 'proj_poverty',
    name: '精准扶贫档案整理',
    description: '上级要求对辖区内所有贫困户档案进行核查整理，确保"一户一档"准确无误。工作量大、时间紧。',
    era: 'new_normal',
    durationMonths: 4,
    requiredEffort: 100,
    effortPerAction: 15,
    relevantStat: 'ability',
    rewards: {
      stats: { achievement: 12, political: 5, impression: 5 },
      hidden: { orgScore: 8 },
      addTag: '实干家',
    },
    failurePenalty: {
      stats: { impression: -10, achievement: -5 },
      hidden: { orgScore: -5 },
    },
    milestones: [
      { effortThreshold: 0.3, description: '完成入户调查', reward: { stats: { ability: 2 } } },
      { effortThreshold: 0.7, description: '档案初审通过', reward: { stats: { achievement: 3 } } },
    ],
  },
  {
    id: 'proj_investment',
    name: '招商引资攻坚',
    description: '领导亲自点将让你负责一个重点招商项目。需要跑企业、谈条件、写方案，三个月内必须有结果。',
    era: 'development',
    durationMonths: 3,
    requiredEffort: 80,
    effortPerAction: 12,
    relevantStat: 'ability',
    rewards: {
      stats: { achievement: 15, impression: 8 },
      hidden: { network: 10 },
    },
    failurePenalty: {
      stats: { impression: -8, achievement: -3 },
    },
    milestones: [
      { effortThreshold: 0.4, description: '初步接触意向企业', reward: { stats: { ability: 2 } } },
      { effortThreshold: 0.8, description: '框架协议达成', reward: { stats: { achievement: 5 } } },
    ],
  },
  {
    id: 'proj_digital',
    name: '政务数字化改造',
    description: '单位要上线新的数字政务系统，你被任命为项目组长。需要协调IT公司、培训同事、推动流程改造。',
    era: 'digital',
    durationMonths: 5,
    requiredEffort: 120,
    effortPerAction: 14,
    relevantStat: 'ability',
    rewards: {
      stats: { achievement: 10, ability: 8, impression: 5 },
      hidden: { orgScore: 5 },
      addTag: '学习型干部',
    },
    failurePenalty: {
      stats: { impression: -5, ability: -3 },
    },
    milestones: [
      { effortThreshold: 0.25, description: '需求调研完成', reward: { stats: { ability: 2 } } },
      { effortThreshold: 0.5, description: '系统上线测试', reward: { stats: { achievement: 3 } } },
      { effortThreshold: 0.8, description: '全员培训完成', reward: { stats: { teamwork: 3 } } },
    ],
  },
  {
    id: 'proj_inspection',
    name: '迎接巡视检查',
    description: '省委巡视组下月来。领导要求你牵头准备所有迎检材料，确保"零问题通过"。',
    era: 'anti_corruption',
    durationMonths: 2,
    requiredEffort: 60,
    effortPerAction: 12,
    relevantStat: 'political',
    rewards: {
      stats: { political: 10, impression: 8 },
      hidden: { discipline: -10 },
    },
    failurePenalty: {
      stats: { political: -5, impression: -10, risk: 10 },
      hidden: { discipline: 10 },
    },
    milestones: [
      { effortThreshold: 0.5, description: '材料初稿完成', reward: { stats: { ability: 2 } } },
    ],
  },
  {
    id: 'proj_reform',
    name: '机构改革方案落地',
    description: '机构改革方案已定，你负责本科室的改革过渡工作。人员分流、职能调整、档案移交——每一步都是雷区。',
    era: 'transition',
    durationMonths: 4,
    requiredEffort: 90,
    effortPerAction: 13,
    relevantStat: 'teamwork',
    rewards: {
      stats: { teamwork: 8, political: 5, impression: 8 },
      hidden: { orgScore: 8 },
      addTag: '有魄力',
    },
    failurePenalty: {
      stats: { teamwork: -8, impression: -5 },
    },
    milestones: [
      { effortThreshold: 0.3, description: '人员分流方案确定', reward: { stats: { teamwork: 2 } } },
      { effortThreshold: 0.7, description: '职能交接完成', reward: { stats: { ability: 3 } } },
    ],
  },
  {
    id: 'proj_community',
    name: '社区综合治理',
    description: '上级交办了一个社区综合治理试点任务。你需要协调多个部门、对接社区居民、解决实际问题。',
    durationMonths: 3,
    requiredEffort: 75,
    effortPerAction: 12,
    relevantStat: 'popularity',
    rewards: {
      stats: { popularity: 10, achievement: 8 },
      hidden: { network: 5 },
    },
    failurePenalty: {
      stats: { popularity: -5, achievement: -3 },
    },
    milestones: [
      { effortThreshold: 0.4, description: '入户走访完成', reward: { stats: { popularity: 3 } } },
      { effortThreshold: 0.8, description: '重点问题解决', reward: { stats: { achievement: 3 } } },
    ],
  },
]

export const PROJECT_MAP: Record<string, ProjectDef> = Object.fromEntries(
  PROJECTS.map(p => [p.id, p])
)
