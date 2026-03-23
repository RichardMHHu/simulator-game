import type { EraType } from '../types/game'

export interface EraDefinition {
  type: EraType
  label: string
  description: string
  monthRange: [number, number]       // 起止月份
  riskSensitivity: number          // 风险敏感度系数
  achievementBonus: number         // 政绩加成系数
  promotionCompetition: number     // 晋升竞争度系数
  disciplineGrowth: number         // 纪委关注度增长系数
  hiddenExposureRate: number       // 隐藏变量暴露概率系数
  specialEvents: string[]          // 该时代专属事件ID
  policyHotwords: string[]         // 政策热词库
}

export const ERAS: Record<EraType, EraDefinition> = {
  development: {
    type: 'development',
    label: '发展优先期',
    description: 'GDP为纲，大搞建设，灰色空间大',
    monthRange: [1, 60],
    riskSensitivity: 0.5,
    achievementBonus: 1.5,
    promotionCompetition: 0.8,
    disciplineGrowth: 0.5,
    hiddenExposureRate: 0.5,
    specialEvents: ['era_investment', 'era_development_zone', 'era_land_acquisition'],
    policyHotwords: ['招商引资', '经济开发区', '城镇化建设', 'GDP增长', '基础设施'],
  },
  transition: {
    type: 'transition',
    label: '转型阵痛期',
    description: '机构改革，人心浮动',
    monthRange: [61, 120],
    riskSensitivity: 1.0,
    achievementBonus: 1.0,
    promotionCompetition: 1.2,
    disciplineGrowth: 1.0,
    hiddenExposureRate: 0.8,
    specialEvents: ['era_restructure', 'era_recompete', 'era_divert'],
    policyHotwords: ['深化改革', '转型升级', '简政放权', '服务型政府', '创新驱动'],
  },
  anti_corruption: {
    type: 'anti_corruption',
    label: '反腐高压期',
    description: '八项规定、巡视组常态化',
    monthRange: [121, 180],
    riskSensitivity: 2.0,
    achievementBonus: 0.9,
    promotionCompetition: 1.0,
    disciplineGrowth: 2.0,
    hiddenExposureRate: 1.5,
    specialEvents: ['era_inspection', 'era_eight_rules', 'era_leader_investigated'],
    policyHotwords: ['从严治党', '八项规定', '巡视整改', '政治生态', '廉洁自律'],
  },
  new_normal: {
    type: 'new_normal',
    label: '新常态期',
    description: '规范化运转，上升通道收窄',
    monthRange: [181, 240],
    riskSensitivity: 1.2,
    achievementBonus: 1.0,
    promotionCompetition: 1.5,
    disciplineGrowth: 1.2,
    hiddenExposureRate: 1.0,
    specialEvents: ['era_poverty', 'era_environmental', 'era_safety_check'],
    policyHotwords: ['高质量发展', '乡村振兴', '共同富裕', '绿色低碳', '精准施策'],
  },
  digital: {
    type: 'digital',
    label: '数字治理期',
    description: '留痕管理、数字化考核',
    monthRange: [241, 300],
    riskSensitivity: 1.3,
    achievementBonus: 1.1,
    promotionCompetition: 1.3,
    disciplineGrowth: 1.5,
    hiddenExposureRate: 1.8,
    specialEvents: ['era_new_media', 'era_data_fraud', 'era_digital_archive'],
    policyHotwords: ['数字政府', '智慧城市', '数据治理', '新质生产力', '人工智能'],
  },
}

export function getEraByMonth(totalMonth: number): EraType {
  for (const era of Object.values(ERAS)) {
    if (totalMonth >= era.monthRange[0] && totalMonth <= era.monthRange[1]) {
      return era.type
    }
  }
  return 'digital' // 超过300月默认数字治理期
}

export function getRandomHotword(era: EraType): string {
  const words = ERAS[era].policyHotwords
  return words[Math.floor(Math.random() * words.length)]
}
