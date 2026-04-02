import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  GameState, GamePhase, StatKey, HiddenStats,
  CharacterOrigin, Gender, Specialty, Month,
  GameOverReason, DelayedEffect, StatChange, EventLogEntry,
  NewGamePlusUnlocks, DifficultyLevel,
} from '../types/game'
import {
  ORIGIN_CONFIG, SPECIALTY_CONFIG, clampStat, createDefaultHidden,
} from '../types/game'
import { ORIGIN_MODIFIERS } from '../data/originSpecialtyModifiers'
import { calculateYearEndReview } from '../core/YearEndReviewSystem'
import { initQuests } from '../core/QuestSystem'
import { RANKS, getRankById, getNextRank } from '../data/ranks'
import { selectNPCs } from '../data/npcs'
import { generateLeaderName, generateTenure, LEADER_TEMPLATES } from '../data/leaders'
import { getEraByMonth, getRandomHotword } from '../data/eras'
import type { LeaderType } from '../types/game'

const SAVE_KEY_PREFIX = 'gov_sim_save_'
const META_KEY = 'gov_sim_meta'
const CURRENT_SAVE_VERSION = '2.2.0'

/** Run all necessary migrations on a loaded game state */
function migrateSaveData(gs: any, fromVersion: string): void {
  // v1.0.0 → v2.0.0: added new fields
  if (!fromVersion || fromVersion === '1.0.0') {
    if (!gs.actionUsage) gs.actionUsage = { lastUsedMonth: {}, usedThisMonth: {} }
    if (!gs.choiceHistory) gs.choiceHistory = []
    if (gs.lastReviewResult === undefined) gs.lastReviewResult = null
    if (gs.player.stats.teamwork === undefined) gs.player.stats.teamwork = 50
    if (!gs.questProgress) gs.questProgress = initQuests()
    if (!gs.npcInteractionCooldown) gs.npcInteractionCooldown = {}
    if (!gs.rumors) gs.rumors = []
    if (gs.currentMonthlyTheme === undefined) gs.currentMonthlyTheme = null
    if (!gs.unlockedActionIds) gs.unlockedActionIds = ['report_to_leader', 'overtime_writing', 'slack_off']
    if (!gs.actionUnlockNotifications) gs.actionUnlockNotifications = []
  }

  // v2.0.0 → v2.1.0: projects, milestones, diary, routes
  if (!fromVersion || fromVersion <= '2.0.0') {
    if (gs.currentProject === undefined) gs.currentProject = null
    if (!gs.completedProjects) gs.completedProjects = []
    if (!gs.triggeredMilestones) gs.triggeredMilestones = []
    if (!gs.currentRoute) gs.currentRoute = 'undecided'
    if (!gs.diary) gs.diary = []
  }

  // v2.1.0 → v2.2.0: difficulty setting, completedEventIds → completedEventMap
  if (!gs.difficulty) gs.difficulty = 'normal'

  // completedEventIds array → completedEventMap record
  if (gs.completedEventIds && !gs.completedEventMap) {
    const map: Record<string, number> = {}
    for (const id of gs.completedEventIds) {
      map[id] = (map[id] ?? 0) + 1
    }
    gs.completedEventMap = map
    delete gs.completedEventIds
  }
  if (!gs.completedEventMap) gs.completedEventMap = {}
}

export const useGameStore = defineStore('game', () => {
  // === 核心状态 ===
  const state = ref<GameState>(createInitialState())
  const isLoading = ref(false)

  // === 计算属性 ===
  const currentRank = computed(() => getRankById(state.value.player.rankId))
  const nextRank = computed(() => getNextRank(state.value.player.rankId))
  const isGameOver = computed(() => state.value.phase === 'game_over')
  const currentEra = computed(() => state.value.era)
  const currentLeaderTemplate = computed(() => LEADER_TEMPLATES[state.value.leader.type])

  /** New Game Plus unlocks based on playthrough count */
  const newGamePlusUnlocks = computed<NewGamePlusUnlocks>(() => {
    const pt = state.value.playthrough
    return {
      hardModeAvailable: pt >= 2,
      secretEvents: pt >= 2,
      extraActions: pt >= 2,
      hiddenStatsVisible: pt >= 3,
    }
  })

  // === 创建初始状态 ===
  function createInitialState(): GameState {
    const leaderTypes: LeaderType[] = ['pragmatic', 'relationship', 'academic', 'passive']
    const randomLeaderType = leaderTypes[Math.floor(Math.random() * leaderTypes.length)]

    return {
      player: {
        name: '',
        gender: 'male',
        origin: 'exam',
        specialty: 'writing',
        avatarId: '',
        stats: { ...ORIGIN_CONFIG.exam.stats },
        hidden: createDefaultHidden('exam'),
        rankId: RANKS[0].id,
        yearsInRank: 0,
        totalYears: 0,
        totalMonths: 0,
        salary: RANKS[0].salaryBase,
        totalAssets: 0,
        honors: [],
        age: 0,
        education: '',
        university: '',
        major: '',
        examScore: 0,
        department: '',
      },
      time: {
        year: 2024,
        month: 1,
        stamina: 10,
        dayInMonth: 1,
      },
      leader: {
        type: randomLeaderType,
        name: generateLeaderName() + '局长',
        tenure: 0,
        maxTenure: generateTenure(),
        faction: Math.random() > 0.5 ? 30 : -30,
      },
      npcs: selectNPCs(6).map(t => ({
        templateId: t.id,
        name: t.name,
        relationship: t.initialRelation,
        currentRankLevel: 1,
        isActive: true,
        specialFlags: [],
      })),
      factions: {
        a: { name: '赵系', power: 50 },
        b: { name: '李系', power: 50 },
        relationship: 'competitive',
      },
      era: 'development',
      policyHotword: '招商引资',
      phase: 'menu',
      previousPhase: null,
      delayedEffects: [],
      eventLog: [],
      yearlyRatings: [],
      statsHistory: [],
      completedEventMap: {},
      actionUsage: { lastUsedMonth: {}, usedThisMonth: {} },
      choiceHistory: [],
      lastReviewResult: null,
      playthrough: 1,
      unlockedEndings: [],
      questProgress: initQuests(),
      npcInteractionCooldown: {},
      easterEggs: {
        consecutiveEasyChoices: 0,
        helpedCanteenLady: false,
        helpedAllCitizens: false,
        konamiActivated: false,
      },

      // v2.0 fields
      rumors: [],
      currentMonthlyTheme: null,
      unlockedActionIds: ['report_to_leader', 'overtime_writing', 'slack_off'],
      actionUnlockNotifications: [],
      currentProject: null,
      completedProjects: [],
      triggeredMilestones: [],
      currentRoute: 'undecided',
      diary: [],
      difficulty: 'normal',
    }
  }

  // === 角色创建 ===
  function createCharacter(
    name: string,
    gender: Gender,
    origin: CharacterOrigin,
    specialty: Specialty,
    avatarId: string = '',
    difficulty: DifficultyLevel = 'normal',
  ) {
    const originConfig = ORIGIN_CONFIG[origin]
    const specialtyBonus = SPECIALTY_CONFIG[specialty].bonus

    const baseStats = { ...originConfig.stats }
    for (const [key, val] of Object.entries(specialtyBonus)) {
      if (key in baseStats) {
        baseStats[key as StatKey] = clampStat(baseStats[key as StatKey] + (val ?? 0))
      }
    }

    state.value.player.name = name
    state.value.player.gender = gender
    state.value.player.origin = origin
    state.value.player.specialty = specialty
    state.value.player.avatarId = avatarId
    state.value.player.stats = baseStats
    state.value.player.hidden = createDefaultHidden(origin)
    state.value.difficulty = difficulty
    state.value.phase = 'background'

    state.value.statsHistory.push({
      month: 0,
      stats: { ...baseStats },
    })
  }

  // === 数值修改 ===
  function applyStat(key: StatKey, delta: number): StatChange {
    const old = state.value.player.stats[key]
    const isRisk = key === 'risk'
    const min = isRisk ? 5 : 0
    state.value.player.stats[key] = clampStat(old + delta, min, 100)
    return { stat: key, delta: state.value.player.stats[key] - old, reason: '' }
  }

  function applyHidden(key: keyof HiddenStats, delta: number) {
    const current = state.value.player.hidden[key]
    if (typeof current === 'number') {
      const min = key === 'faction' ? -100 : (key === 'luck' ? -30 : 0)
      const max = key === 'faction' ? 100 : (key === 'luck' ? 30 : 100)
      ;(state.value.player.hidden[key] as number) = clampStat(current + delta, min, max)
    }
  }

  function applyStatChanges(changes: Partial<Record<StatKey, number>>): StatChange[] {
    const result: StatChange[] = []
    for (const [key, delta] of Object.entries(changes)) {
      if (delta && delta !== 0) {
        result.push(applyStat(key as StatKey, delta))
      }
    }
    return result
  }

  // === 月度推进 ===
  function advanceMonth() {
    const s = state.value
    s.time.stamina = 10

    if (s.time.month === 12) {
      s.time.month = 1
      s.time.year++
      s.player.totalYears++
      s.player.yearsInRank++
      s.player.stats.achievement = 0
    } else {
      s.time.month = (s.time.month + 1) as Month
    }

    s.player.totalMonths++
    s.time.dayInMonth = 1

    s.era = getEraByMonth(s.player.totalMonths)

    if (s.player.totalMonths % 12 === 0) {
      s.policyHotword = getRandomHotword(s.era)
    }

    s.leader.tenure++
    if (s.leader.tenure >= s.leader.maxTenure) {
      handleLeaderChange()
    }

    s.statsHistory.push({
      month: s.player.totalMonths,
      stats: { ...s.player.stats },
    })
    // Keep only the most recent 36 months of stats history
    if (s.statsHistory.length > 36) s.statsHistory = s.statsHistory.slice(-36)

    // 重置自主行动月内次数
    s.actionUsage.usedThisMonth = {}

    processDelayedEffects()
    s.phase = 'playing'
  }

  // === 领导更替 ===
  function handleLeaderChange() {
    const s = state.value
    const oldFaction = s.leader.faction
    const playerFaction = s.player.hidden.faction

    const leaderTypes: LeaderType[] = ['pragmatic', 'relationship', 'academic', 'passive', 'new_broom', 'parachute']
    const newType = leaderTypes[Math.floor(Math.random() * leaderTypes.length)]
    const newFaction = Math.random() > 0.5 ? 30 + Math.random() * 40 : -(30 + Math.random() * 40)

    let discount = ORIGIN_MODIFIERS[s.player.origin]?.leaderChangeImpressionRetention ?? 0.6
    if (s.player.hidden.tags.includes('靠得住')) discount = Math.max(discount, 0.7)
    if (Math.sign(playerFaction) === Math.sign(oldFaction) && Math.sign(playerFaction) !== Math.sign(newFaction) && Math.abs(playerFaction) > 20) {
      discount = 0.3
    }
    if (Math.sign(playerFaction) === Math.sign(newFaction) && Math.abs(playerFaction) > 20) {
      discount = 1.0
      s.player.stats.impression = clampStat(s.player.stats.impression + 10)
    }

    s.player.stats.impression = clampStat(Math.round(s.player.stats.impression * discount))

    s.leader = {
      type: newType,
      name: generateLeaderName() + '局长',
      tenure: 0,
      maxTenure: generateTenure(),
      faction: newFaction,
    }

    // 出身与新领导类型亲和加成
    const affinityBonus = ORIGIN_MODIFIERS[s.player.origin]?.leaderTypeAffinity[newType] ?? 0
    if (affinityBonus !== 0) {
      s.player.stats.impression = clampStat(s.player.stats.impression + affinityBonus)
    }
  }

  // === 延迟效果处理 ===
  function processDelayedEffects() {
    const s = state.value
    const triggered: DelayedEffect[] = []
    const remaining: DelayedEffect[] = []

    for (const effect of s.delayedEffects) {
      if (s.player.totalMonths >= effect.triggerMonth) {
        triggered.push(effect)
      } else {
        remaining.push(effect)
      }
    }

    s.delayedEffects = remaining

    for (const effect of triggered) {
      applyStatChanges(effect.effects)
      if (effect.hiddenEffects) {
        for (const [key, delta] of Object.entries(effect.hiddenEffects)) {
          if (typeof delta === 'number') {
            applyHidden(key as keyof HiddenStats, delta)
          }
        }
      }
    }
  }

  // === 消耗体力 ===
  function useStamina(): boolean {
    if (state.value.time.stamina <= 0) return false
    state.value.time.stamina--
    return true
  }

  // === 添加事件日志 ===
  function addEventLog(entry: Omit<EventLogEntry, 'month' | 'year'>) {
    state.value.eventLog.push({
      ...entry,
      month: state.value.player.totalMonths,
      year: state.value.time.year,
    })
    // Cap eventLog to prevent localStorage bloat over long playthroughs
    if (state.value.eventLog.length > 120) {
      state.value.eventLog = state.value.eventLog.slice(-120)
    }
  }

  // === 添加延迟效果 ===
  function addDelayedEffect(effect: Omit<DelayedEffect, 'triggerMonth'> & { monthsLater: number }) {
    state.value.delayedEffects.push({
      ...effect,
      triggerMonth: state.value.player.totalMonths + effect.monthsLater,
    })
  }

  // === Game Over 检查 ===
  function checkGameOver(): GameOverReason | null {
    const s = state.value.player.stats
    const h = state.value.player.hidden

    if (s.health <= 0) return 'health_zero'
    if (s.political <= 0) return 'political_zero'
    if (s.impression <= 0) return 'impression_zero'
    if (s.popularity <= 0) return 'popularity_zero'
    if (s.risk >= 100) return 'risk_max'

    if (h.discipline > 70 && s.risk > 60) return 'investigated'

    const ratings = state.value.yearlyRatings
    if (ratings.length >= 2) {
      const last2 = ratings.slice(-2)
      if (last2.every(r => r === '不称职')) return 'fired'
    }

    return null
  }

  // === 年终考核 ===
  function yearEndReview() {
    const result = calculateYearEndReview(state.value)
    state.value.lastReviewResult = result
    state.value.yearlyRatings.push(result.rating)
    state.value.player.totalAssets += result.bonus + state.value.player.salary
  }

  // === 设置游戏阶段 ===
  // Valid phase transitions — any phase can go to 'menu' or 'settings'
  const VALID_TRANSITIONS: Partial<Record<GamePhase, GamePhase[]>> = {
    menu: ['creating', 'settings', 'archive', 'achievements', 'playing'],
    creating: ['background', 'menu', 'settings'],
    background: ['playing', 'menu', 'settings'],
    playing: ['event', 'action_select', 'month_end', 'game_over', 'victory', 'menu', 'settings'],
    event: ['playing', 'action_select', 'month_end', 'game_over', 'victory', 'menu', 'settings'],
    action_select: ['playing', 'event', 'month_end', 'game_over', 'victory', 'menu', 'settings'],
    month_end: ['year_end', 'playing', 'game_over', 'victory', 'menu', 'settings'],
    year_end: ['promotion', 'playing', 'game_over', 'victory', 'menu', 'settings'],
    promotion: ['playing', 'game_over', 'victory', 'menu', 'settings'],
    game_over: ['menu', 'creating', 'settings'],
    victory: ['menu', 'creating', 'settings'],
    archive: ['menu', 'settings'],
    achievements: ['menu', 'settings'],
    settings: ['menu', 'creating', 'background', 'playing', 'event', 'action_select', 'month_end', 'year_end', 'promotion', 'game_over', 'victory', 'archive', 'achievements'],
  }

  function setPhase(phase: GamePhase) {
    const current = state.value.phase
    const allowed = VALID_TRANSITIONS[current]
    if (allowed && !allowed.includes(phase)) {
      console.warn(`[GameStore] Invalid phase transition: ${current} → ${phase}`)
    }
    if (phase === 'settings') {
      state.value.previousPhase = state.value.phase
      // 游戏中进入设置时自动存档
      const gameplayPhases: GamePhase[] = ['playing', 'event', 'month_end']
      if (gameplayPhases.includes(state.value.phase)) {
        saveGame(3) // 自动存档槽
      }
    }
    state.value.phase = phase
  }

  // === 新游戏 ===
  function newGame() {
    const playthrough = state.value.playthrough
    const unlockedEndings = [...state.value.unlockedEndings]
    const s = createInitialState()
    s.playthrough = playthrough + 1
    s.unlockedEndings = unlockedEndings
    state.value = s
    state.value.phase = 'creating'
  }

  // === 存档 ===
  function saveGame(slot: number): boolean {
    try {
      const data = JSON.stringify({
        version: CURRENT_SAVE_VERSION,
        timestamp: Date.now(),
        slotName: `存档 ${slot}`,
        gameState: state.value,
      })
      localStorage.setItem(`${SAVE_KEY_PREFIX}${slot}`, data)
      updateSaveMeta(slot)
      return true
    } catch (e) {
      console.error('[saveGame] Failed to save — localStorage may be full:', e)
      return false
    }
  }

  function loadGame(slot: number): boolean {
    const raw = localStorage.getItem(`${SAVE_KEY_PREFIX}${slot}`)
    if (!raw) return false
    try {
      const data = JSON.parse(raw)
      const gs = data.gameState
      migrateSaveData(gs, data.version || '1.0.0')
      state.value = gs
      return true
    } catch {
      return false
    }
  }

  function hasSave(slot: number): boolean {
    return localStorage.getItem(`${SAVE_KEY_PREFIX}${slot}`) !== null
  }

  function getSaveMeta(): Array<{ slot: number; name: string; time: string; rank: string } | null> {
    const meta = localStorage.getItem(META_KEY)
    return meta ? JSON.parse(meta) : [null, null, null, null]
  }

  function updateSaveMeta(slot: number) {
    const meta = getSaveMeta()
    const rank = getRankById(state.value.player.rankId)
    meta[slot] = {
      slot,
      name: state.value.player.name,
      time: `${state.value.time.year}年${state.value.time.month}月`,
      rank: rank.shortName,
    }
    localStorage.setItem(META_KEY, JSON.stringify(meta))
  }

  function renameSave(slot: number, newName: string) {
    const raw = localStorage.getItem(`${SAVE_KEY_PREFIX}${slot}`)
    if (!raw) return
    try {
      const data = JSON.parse(raw)
      data.slotName = newName
      localStorage.setItem(`${SAVE_KEY_PREFIX}${slot}`, JSON.stringify(data))
      const meta = getSaveMeta()
      if (meta[slot]) {
        meta[slot]!.name = newName
        localStorage.setItem(META_KEY, JSON.stringify(meta))
      }
    } catch { /* ignore */ }
  }

  function deleteSave(slot: number) {
    localStorage.removeItem(`${SAVE_KEY_PREFIX}${slot}`)
    const meta = getSaveMeta()
    meta[slot] = null
    localStorage.setItem(META_KEY, JSON.stringify(meta))
  }

  function getFullSaveMeta(): Array<{ slot: number; slotName: string; playerName: string; time: string; rank: string; timestamp: number } | null> {
    const result: Array<{ slot: number; slotName: string; playerName: string; time: string; rank: string; timestamp: number } | null> = []
    for (let i = 0; i < 4; i++) {
      const raw = localStorage.getItem(`${SAVE_KEY_PREFIX}${i}`)
      if (!raw) { result.push(null); continue }
      try {
        const data = JSON.parse(raw)
        const gs = data.gameState
        const rank = getRankById(gs.player.rankId)
        result.push({
          slot: i,
          slotName: data.slotName || `存档 ${i}`,
          playerName: gs.player.name,
          time: `${gs.time.year}年${gs.time.month}月`,
          rank: rank.shortName,
          timestamp: data.timestamp || 0,
        })
      } catch { result.push(null) }
    }
    return result
  }

  function incrementPlaythrough() {
    state.value.playthrough++
  }

  return {
    state,
    isLoading,
    currentRank,
    nextRank,
    isGameOver,
    currentEra,
    currentLeaderTemplate,
    newGamePlusUnlocks,
    createCharacter,
    applyStat,
    applyHidden,
    applyStatChanges,
    advanceMonth,
    useStamina,
    addEventLog,
    addDelayedEffect,
    checkGameOver,
    yearEndReview,
    setPhase,
    newGame,
    saveGame,
    loadGame,
    hasSave,
    getSaveMeta,
    getFullSaveMeta,
    renameSave,
    deleteSave,
    incrementPlaythrough,
  }
})
