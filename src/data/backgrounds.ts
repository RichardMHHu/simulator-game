// ==========================================
// 背景生成系统 — 院校/专业/单位数据
// ==========================================

import type { CharacterOrigin } from '../types/game'

/** 学历等级 */
export type EducationLevel = 'college' | 'bachelor' | 'master' | 'phd'

export const EDUCATION_LABELS: Record<EducationLevel, string> = {
  college: '大专',
  bachelor: '本科',
  master: '硕士研究生',
  phd: '博士研究生',
}

/** 专业分类 */
export type MajorCategory = 'law' | 'economics' | 'management' | 'literature' | 'engineering' | 'agriculture' | 'computer'

/** 院校层级 */
export type UniversityTier = 'top' | 'good' | 'normal' | 'average'

export interface University {
  name: string
  tier: UniversityTier
}

export interface Major {
  name: string
  category: MajorCategory
}

export interface GovernmentUnit {
  name: string
  level: 'elite' | 'good' | 'normal' | 'basic'
  matchMajors: MajorCategory[]
  description: string
}

export interface GeneratedBackground {
  age: number
  education: EducationLevel
  university: University
  major: Major
  examScore: number
  examRank: number
}

// === 院校数据 ===
export const UNIVERSITIES: University[] = [
  // top
  { name: '清华大学', tier: 'top' },
  { name: '北京大学', tier: 'top' },
  { name: '复旦大学', tier: 'top' },
  { name: '浙江大学', tier: 'top' },
  // good
  { name: '南京大学', tier: 'good' },
  { name: '武汉大学', tier: 'good' },
  { name: '中山大学', tier: 'good' },
  { name: '中国政法大学', tier: 'good' },
  { name: '中央财经大学', tier: 'good' },
  { name: '华中科技大学', tier: 'good' },
  // normal
  { name: '四川大学', tier: 'normal' },
  { name: '厦门大学', tier: 'normal' },
  { name: '华东师范大学', tier: 'normal' },
  { name: '郑州大学', tier: 'normal' },
  { name: '南昌大学', tier: 'normal' },
  // average
  { name: '河南大学', tier: 'average' },
  { name: '河北大学', tier: 'average' },
  { name: '广西大学', tier: 'average' },
  { name: '贵州大学', tier: 'average' },
  { name: '青海大学', tier: 'average' },
  { name: '西藏大学', tier: 'average' },
  { name: '安徽大学', tier: 'average' },
]

// === 专业数据 ===
export const MAJORS: Major[] = [
  { name: '法学', category: 'law' },
  { name: '政治学与行政学', category: 'law' },
  { name: '经济学', category: 'economics' },
  { name: '财政学', category: 'economics' },
  { name: '会计学', category: 'economics' },
  { name: '行政管理', category: 'management' },
  { name: '公共管理', category: 'management' },
  { name: '中国语言文学', category: 'literature' },
  { name: '新闻学', category: 'literature' },
  { name: '社会学', category: 'literature' },
  { name: '计算机科学与技术', category: 'computer' },
  { name: '土木工程', category: 'engineering' },
  { name: '环境科学', category: 'engineering' },
  { name: '农学', category: 'agriculture' },
]

// === 政府单位数据 ===
export const GOVERNMENT_UNITS: GovernmentUnit[] = [
  // elite
  { name: '市委办公室', level: 'elite', matchMajors: ['management', 'literature', 'law'], description: '市委核心枢纽，综合协调全市工作' },
  { name: '市委组织部', level: 'elite', matchMajors: ['management', 'law', 'literature'], description: '管干部、管人才、管党建' },
  { name: '市政府办公室', level: 'elite', matchMajors: ['management', 'literature', 'economics'], description: '政府运转中枢，上传下达' },
  { name: '市发展和改革委员会', level: 'elite', matchMajors: ['economics', 'management', 'engineering'], description: '综合研究经济社会发展政策' },
  { name: '市纪委监委', level: 'elite', matchMajors: ['law', 'management'], description: '党风廉政建设和反腐败工作' },
  // good
  { name: '市财政局', level: 'good', matchMajors: ['economics', 'management'], description: '管钱袋子，财政预算和资金管理' },
  { name: '市人力资源和社会保障局', level: 'good', matchMajors: ['management', 'law', 'economics'], description: '人事管理、社会保障' },
  { name: '市住房和城乡建设局', level: 'good', matchMajors: ['engineering', 'management'], description: '城市建设和住房保障' },
  { name: '市自然资源和规划局', level: 'good', matchMajors: ['engineering', 'management', 'law'], description: '土地资源和城市规划管理' },
  { name: '市生态环境局', level: 'good', matchMajors: ['engineering', 'law', 'agriculture'], description: '环境保护和生态建设' },
  { name: '市公安局', level: 'good', matchMajors: ['law', 'computer'], description: '维护社会治安和公共安全' },
  // normal
  { name: '市教育局', level: 'normal', matchMajors: ['management', 'literature'], description: '全市教育事业管理' },
  { name: '市卫生健康委员会', level: 'normal', matchMajors: ['management', 'law'], description: '卫生健康事业管理' },
  { name: '市交通运输局', level: 'normal', matchMajors: ['engineering', 'management'], description: '交通运输行业管理' },
  { name: '市水利局', level: 'normal', matchMajors: ['engineering', 'agriculture'], description: '水利工程和水资源管理' },
  { name: '市商务局', level: 'normal', matchMajors: ['economics', 'management'], description: '内外贸易和招商引资' },
  { name: '市司法局', level: 'normal', matchMajors: ['law'], description: '法治建设和公共法律服务' },
  { name: '市大数据管理局', level: 'normal', matchMajors: ['computer', 'management'], description: '数字政府和信息化建设' },
  // basic
  { name: '市农业农村局', level: 'basic', matchMajors: ['agriculture', 'management', 'economics'], description: '三农工作，乡村振兴' },
  { name: '市林业局', level: 'basic', matchMajors: ['agriculture', 'engineering'], description: '林业和草原管理' },
  { name: '市文化广电和旅游局', level: 'basic', matchMajors: ['literature', 'management'], description: '文化事业和旅游产业管理' },
  { name: '市体育局', level: 'basic', matchMajors: ['management'], description: '全民健身和竞技体育' },
  { name: '市供销合作社', level: 'basic', matchMajors: ['economics', 'agriculture', 'management'], description: '为农服务和农村流通体系' },
  { name: '市档案馆', level: 'basic', matchMajors: ['literature', 'management', 'computer'], description: '档案收集保管和利用' },
  { name: '市地方志编纂办公室', level: 'basic', matchMajors: ['literature'], description: '地方志书编纂和地情研究' },
]

/** 随机选一个 */
function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

/** 随机整数 [min, max] */
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/** 生成随机背景 */
export function generateBackground(origin: CharacterOrigin): GeneratedBackground {
  let uniPool: University[]
  let education: EducationLevel
  let scoreBase: number

  switch (origin) {
    case 'selection': // 选调生：好学校、高分
      uniPool = UNIVERSITIES.filter(u => u.tier === 'top' || u.tier === 'good')
      education = Math.random() < 0.6 ? 'master' : 'bachelor'
      scoreBase = randInt(155, 180)
      break
    case 'exam': // 国考：中等
      uniPool = UNIVERSITIES.filter(u => u.tier !== 'top' || Math.random() < 0.2)
      education = Math.random() < 0.3 ? 'master' : 'bachelor'
      scoreBase = randInt(135, 165)
      break
    case 'connection': // 关系户：分不高但无所谓
      uniPool = UNIVERSITIES.filter(u => u.tier === 'normal' || u.tier === 'average' || Math.random() < 0.2)
      education = Math.random() < 0.2 ? 'master' : 'bachelor'
      scoreBase = randInt(120, 150)
      break
    case 'military': // 部队转业：无考试，随机院校
      uniPool = UNIVERSITIES
      education = Math.random() < 0.1 ? 'master' : (Math.random() < 0.3 ? 'college' : 'bachelor')
      scoreBase = 0 // 转业无笔试
      break
    case 'transfer': // 借调干部：背景多样，中等院校为主
      uniPool = UNIVERSITIES.filter(u => u.tier !== 'top' || Math.random() < 0.15)
      education = Math.random() < 0.25 ? 'master' : 'bachelor'
      scoreBase = randInt(130, 158)
      break
    case 'grassroots': // 基层出身：一般院校，部分大专
      uniPool = UNIVERSITIES.filter(u => u.tier === 'normal' || u.tier === 'average')
      education = Math.random() < 0.3 ? 'college' : 'bachelor'
      scoreBase = randInt(115, 145)
      break
    default: // 默认：通用处理
      uniPool = UNIVERSITIES
      education = 'bachelor'
      scoreBase = randInt(120, 150)
      break
  }

  const university = pickRandom(uniPool)
  const major = pickRandom(MAJORS)

  // 年龄：大专22，本科23，硕士25，博士28 ± 随机
  const ageBase = education === 'college' ? 22 : education === 'bachelor' ? 23 : education === 'master' ? 25 : 28
  const age = ageBase + randInt(0, 2)

  // 排名
  const examRank = scoreBase > 0 ? randInt(1, Math.max(1, Math.floor((200 - scoreBase) / 5))) : 0

  return { age, education, university, major, examScore: scoreBase, examRank }
}

/** 根据背景选两个匹配的单位 */
export function selectMatchingUnits(bg: GeneratedBackground, origin: CharacterOrigin): GovernmentUnit[] {
  const majorCat = bg.major.category

  // 按专业对口过滤
  const matched = GOVERNMENT_UNITS.filter(u => u.matchMajors.includes(majorCat))
  // 补充：如果匹配太少，加入管理类通用单位
  const pool = matched.length >= 4 ? matched : [...matched, ...GOVERNMENT_UNITS.filter(u => u.matchMajors.includes('management') && !matched.includes(u))]

  // 根据背景决定单位档次
  let allowedLevels: GovernmentUnit['level'][]

  if (origin === 'selection' || (bg.university.tier === 'top' && bg.examScore >= 160)) {
    allowedLevels = ['elite', 'good']
  } else if (origin === 'connection') {
    // 关系户：一个好单位 + 一个普通单位
    const goodOnes = pool.filter(u => u.level === 'elite' || u.level === 'good')
    const normalOnes = pool.filter(u => u.level === 'normal' || u.level === 'basic')
    const unit1 = goodOnes.length > 0 ? pickRandom(goodOnes) : pickRandom(pool)
    let unit2 = normalOnes.length > 0 ? pickRandom(normalOnes) : pickRandom(pool)
    if (unit2.name === unit1.name) {
      unit2 = pool.find(u => u.name !== unit1.name) ?? unit2
    }
    return [unit1, unit2]
  } else if (bg.examScore >= 145 || bg.university.tier === 'good') {
    allowedLevels = ['good', 'normal']
  } else {
    allowedLevels = ['normal', 'basic']
  }

  const filtered = pool.filter(u => allowedLevels.includes(u.level))
  const finalPool = filtered.length >= 2 ? filtered : pool

  // 选两个不同的
  const unit1 = pickRandom(finalPool)
  let unit2 = pickRandom(finalPool)
  let attempts = 0
  while (unit2.name === unit1.name && attempts < 20) {
    unit2 = pickRandom(finalPool)
    attempts++
  }
  if (unit2.name === unit1.name) {
    unit2 = pool.find(u => u.name !== unit1.name) ?? unit2
  }

  return [unit1, unit2]
}
