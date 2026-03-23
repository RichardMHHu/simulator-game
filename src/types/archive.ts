import type {
  Gender, CharacterOrigin, Specialty, EndingType,
  PlayerStats, ReputationTag, AnnualRating,
} from './game'

/** 单次周目记录 */
export interface PlaythroughRecord {
  id: number
  timestamp: number
  playerName: string
  gender: Gender
  origin: CharacterOrigin
  specialty: Specialty
  avatarId: string
  finalRankId: string
  totalMonths: number
  endingType: EndingType
  totalAssets: number
  yearlyRatings: AnnualRating[]
  honors: string[]
  tags: ReputationTag[]
  finalStats: PlayerStats
  keyMoments: KeyMoment[]
}

export interface KeyMoment {
  month: number
  title: string
  choiceText: string
}
