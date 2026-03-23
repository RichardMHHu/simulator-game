import type { GameState } from '../types/game'
import type { PlaythroughRecord, KeyMoment } from '../types/archive'

const ARCHIVE_KEY = 'gov_sim_archive'

/** 从游戏最终状态生成周目记录 */
export function createPlaythroughRecord(state: GameState): PlaythroughRecord {
  const endings = state.unlockedEndings
  const endingType = endings.length > 0 ? endings[endings.length - 1] : 'safe_landing'

  return {
    id: state.playthrough,
    timestamp: Date.now(),
    playerName: state.player.name,
    gender: state.player.gender,
    origin: state.player.origin,
    specialty: state.player.specialty,
    avatarId: state.player.avatarId,
    finalRankId: state.player.rankId,
    totalMonths: state.player.totalMonths,
    endingType,
    totalAssets: state.player.totalAssets,
    yearlyRatings: [...state.yearlyRatings],
    honors: [...state.player.honors],
    tags: [...state.player.hidden.tags],
    finalStats: { ...state.player.stats },
    keyMoments: extractKeyMoments(state),
  }
}

/** 提取最关键的5个时刻（stat变化最大的事件） */
function extractKeyMoments(state: GameState): KeyMoment[] {
  const scored = state.eventLog.map(entry => {
    const totalImpact = entry.changes.reduce((sum, c) => sum + Math.abs(c.delta), 0)
    return { entry, totalImpact }
  })

  scored.sort((a, b) => b.totalImpact - a.totalImpact)

  return scored.slice(0, 5).map(({ entry }) => ({
    month: entry.month,
    title: entry.title,
    choiceText: entry.choiceText,
  }))
}

/** 保存到档案馆 */
export function saveToArchive(record: PlaythroughRecord): void {
  const archive = loadArchive()
  archive.push(record)
  try {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(archive))
  } catch {
    // localStorage满了，移除最旧的记录
    if (archive.length > 1) {
      archive.shift()
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(archive))
    }
  }
}

/** 读取档案 */
export function loadArchive(): PlaythroughRecord[] {
  try {
    const raw = localStorage.getItem(ARCHIVE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as PlaythroughRecord[]
  } catch {
    return []
  }
}

/** 是否有档案 */
export function hasArchive(): boolean {
  return loadArchive().length > 0
}
