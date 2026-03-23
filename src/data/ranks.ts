import type { RankLevel } from '../types/game'

export const RANKS: RankLevel[] = [
  {
    id: 'clerk_1',
    name: '一级科员',
    shortName: '科员',
    level: 1,
    salaryBase: 8,
    minYearsInRank: 2,
    promotionReqs: { ability: 50, achievement: 60, impression: 55, political: 40, popularity: 40 },
  },
  {
    id: 'deputy_section_4',
    name: '四级主任科员',
    shortName: '副科级',
    level: 2,
    salaryBase: 10,
    minYearsInRank: 2,
    promotionReqs: { ability: 55, achievement: 80, impression: 60, political: 45, popularity: 45, orgScore: 50 },
  },
  {
    id: 'section_chief',
    name: '副科长',
    shortName: '副科长',
    level: 3,
    salaryBase: 12,
    minYearsInRank: 3,
    promotionReqs: { ability: 60, achievement: 55, impression: 65, political: 50, popularity: 50, orgScore: 55 },
  },
  {
    id: 'full_section',
    name: '科长',
    shortName: '科长',
    level: 4,
    salaryBase: 15,
    minYearsInRank: 3,
    promotionReqs: { ability: 65, achievement: 65, impression: 70, political: 55, popularity: 55, orgScore: 60, network: 40 },
  },
  {
    id: 'deputy_division',
    name: '副处长',
    shortName: '副处长',
    level: 5,
    salaryBase: 20,
    minYearsInRank: 4,
    promotionReqs: { ability: 70, achievement: 75, impression: 75, political: 60, popularity: 55, orgScore: 65, network: 50 },
  },
  {
    id: 'full_division',
    name: '处长',
    shortName: '处长',
    level: 6,
    salaryBase: 25,
    minYearsInRank: 4,
    promotionReqs: { ability: 75, achievement: 85, impression: 80, political: 70, popularity: 60, orgScore: 70, network: 60 },
  },
  {
    id: 'deputy_bureau',
    name: '副厅长',
    shortName: '副厅长',
    level: 7,
    salaryBase: 32,
    minYearsInRank: 5,
    promotionReqs: {}, // 终极目标，无更高晋升
  },
]

export function getRankById(id: string): RankLevel {
  return RANKS.find(r => r.id === id) ?? RANKS[0]
}

export function getNextRank(currentId: string): RankLevel | null {
  const idx = RANKS.findIndex(r => r.id === currentId)
  return idx >= 0 && idx < RANKS.length - 1 ? RANKS[idx + 1] : null
}

export function getRankByLevel(level: number): RankLevel | undefined {
  return RANKS.find(r => r.level === level)
}
