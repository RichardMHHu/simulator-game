// ==========================================
// 成就检查系统
// ==========================================

import type { GameState, StatKey } from '../types/game'
import type { AchievementState, AchievementProgress } from '../types/achievements'
import { ACHIEVEMENTS, ACHIEVEMENT_MAP } from '../data/achievements'
import { getRankById } from '../data/ranks'
import { loadArchive } from './ArchiveSystem'

const STORAGE_KEY = 'gov_sim_achievements'

// ---------- 持久化 (with in-memory cache) ----------

let _cachedState: AchievementState | null = null

export function loadAchievementState(): AchievementState {
  if (_cachedState) return _cachedState
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) { _cachedState = JSON.parse(raw); return _cachedState! }
  } catch { /* ignore */ }
  _cachedState = {}
  return _cachedState
}

export function saveAchievementState(state: AchievementState): void {
  _cachedState = state
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

/** Flush cache to localStorage (call on month_end / game_over) */
export function flushAchievementCache(): void {
  if (_cachedState) saveAchievementState(_cachedState)
}

export function getProgress(achState: AchievementState, id: string): AchievementProgress {
  return achState[id] ?? { progress: 0, unlocked: false }
}

export function getUnlockCount(achState: AchievementState): number {
  return Object.values(achState).filter(p => p.unlocked).length
}

export function getUnlockPercentage(achState: AchievementState): number {
  return Math.round((getUnlockCount(achState) / ACHIEVEMENTS.length) * 100)
}

// ---------- 解锁辅助 ----------

function tryUnlock(achState: AchievementState, id: string, progressDelta = 1): boolean {
  const def = ACHIEVEMENT_MAP[id]
  if (!def) return false

  if (!achState[id]) {
    achState[id] = { progress: 0, unlocked: false }
  }
  const p = achState[id]
  if (p.unlocked) return false

  p.progress = Math.min(p.progress + progressDelta, def.maxProgress)
  if (p.progress >= def.maxProgress) {
    p.unlocked = true
    p.unlockedAt = Date.now()
    return true
  }
  return false
}

function setProgress(achState: AchievementState, id: string, value: number): boolean {
  const def = ACHIEVEMENT_MAP[id]
  if (!def) return false

  if (!achState[id]) {
    achState[id] = { progress: 0, unlocked: false }
  }
  const p = achState[id]
  if (p.unlocked) return false

  p.progress = Math.min(value, def.maxProgress)
  if (p.progress >= def.maxProgress) {
    p.unlocked = true
    p.unlockedAt = Date.now()
    return true
  }
  return false
}

// ---------- 主检查 ----------

/**
 * 检查所有成就条件，返回新解锁的成就ID列表。
 * 调用时机: makeChoice后, endMonth后, game over时
 */
export function checkAchievements(
  state: GameState,
  context: 'choice' | 'month_end' | 'game_over' = 'month_end'
): string[] {
  const achState = loadAchievementState()
  const newlyUnlocked: string[] = []

  function unlock(id: string, delta = 1): void {
    if (tryUnlock(achState, id, delta)) newlyUnlocked.push(id)
  }
  function setP(id: string, val: number): void {
    if (setProgress(achState, id, val)) newlyUnlocked.push(id)
  }

  const { player, npcs, yearlyRatings, easterEggs } = state
  const stats = player.stats
  const rank = getRankById(player.rankId)

  // ===== career =====

  // 初入仕途: 完成第1个月
  if (player.totalMonths >= 1) unlock('first_month')

  // 连升三级: 120月内升到正处 (rank level >= 6)
  if (player.totalMonths <= 120 && rank && rank.level >= 6) unlock('triple_promotion')

  // 青云直上: 副厅 (level >= 7)
  if (rank && rank.level >= 7) unlock('sky_climber')

  // 铁饭碗: 25年 (300月)
  if (context === 'game_over' && player.totalMonths >= 300) unlock('iron_rice_bowl')

  // 年年优秀: 连续3年优秀
  if (yearlyRatings.length >= 3) {
    const last3 = yearlyRatings.slice(-3)
    if (last3.every(r => r === '优秀')) unlock('three_excellent')
  }

  // 三年不挪窝: 同一职级36个月
  if (player.yearsInRank * 12 >= 36) unlock('stuck_three_years')

  // 万元户: 总资产>100
  if (player.totalAssets >= 100) unlock('millionaire')

  // 全勤先锋: 体力从10降到0 (月初10, 用完后=0)
  if (state.time.stamina === 0) unlock('full_stamina')

  // ===== social =====

  const activeNpcs = npcs.filter(n => n.isActive)

  // 八面玲珑: 全部在职NPC好感>50
  if (activeNpcs.length >= 3 && activeNpcs.every(n => n.relationship > 50)) {
    unlock('social_master')
  }

  // 独行侠: 全部在职NPC好感<0
  if (activeNpcs.length >= 3 && activeNpcs.every(n => n.relationship < 0)) {
    unlock('lone_wolf')
  }

  // 贵人相助: 任意NPC好感>=80
  if (npcs.some(n => n.relationship >= 80)) unlock('best_friend')

  // 树敌三千: 3个NPC<-50
  if (npcs.filter(n => n.relationship < -50).length >= 3) unlock('many_enemies')

  // 人走茶凉: 印象<20 (领导换届后由其他系统触发，这里简单检测)
  if (stats.impression < 20 && state.leader.tenure < 6) unlock('new_leader_cold')

  // 左右逢源: 派系值|faction|<10 持续12个月 (累计型)
  if (Math.abs(player.hidden.faction) < 10 && context === 'month_end') {
    unlock('fence_sitter')
  }

  // ===== secret =====

  // 清白一生: 通关时风险<=5
  if (context === 'game_over' && stats.risk <= 5) unlock('clean_slate')

  // 刀尖跳舞: 需要追踪历史最高风险值 — 用easterEggs记录
  if (stats.risk > 80) {
    state.easterEggs._maxRisk = Math.max((state.easterEggs._maxRisk as number) || 0, stats.risk)
  }
  if ((state.easterEggs._maxRisk as number) > 80 && stats.risk < 30) unlock('edge_dancer')

  // 起死回生: 追踪历史最低属性
  const visibleKeys: StatKey[] = ['health', 'political', 'impression', 'popularity', 'teamwork', 'ability']
  for (const key of visibleKeys) {
    const minKey = `_min_${key}`
    const prev = (state.easterEggs[minKey] as number) ?? 100
    if (stats[key] < prev) state.easterEggs[minKey] = stats[key]
    if (prev < 10 && stats[key] > 60) { unlock('phoenix'); break }
  }

  // 完美官僚: 政治>90 + 印象>90 + 群众<30
  if (stats.political > 90 && stats.impression > 90 && stats.popularity < 30) {
    unlock('perfect_bureaucrat')
  }

  // 躺平大师: 连续24次选最轻松
  if (easterEggs.consecutiveEasyChoices >= 24) unlock('lying_flat')

  // Konami密码
  if (easterEggs.konamiActivated) unlock('konami')

  // ===== challenge =====

  // 无伤通关: 通关时检查历史最低health
  if (context === 'game_over') {
    const minHealth = (state.easterEggs._min_health as number) ?? stats.health
    if (minHealth >= 50) unlock('healthy_run')
  }

  // 廉洁标兵: 通关时检查历史最高risk
  if (context === 'game_over') {
    const maxRisk = (state.easterEggs._maxRisk as number) ?? stats.risk
    if (maxRisk <= 20) unlock('clean_official')
  }

  // 人民公仆: 政绩<30但群众>90
  if (stats.achievement < 30 && stats.popularity > 90) unlock('peoples_man')

  // 效率大师: 3个月内晋升 (yearsInRank < 0.25 → months < 3)
  // Must have actually been promoted (rank level > 1) — yearsInRank=0 at game start too
  const currentRankLevel = getRankById(player.rankId).level
  if (player.yearsInRank === 0 && player.totalMonths > 1 && currentRankLevel > 1) unlock('fast_promotion')

  // 逆风翻盘: 去年不称职 + 今年优秀
  if (yearlyRatings.length >= 2) {
    const last = yearlyRatings[yearlyRatings.length - 1]
    const prev = yearlyRatings[yearlyRatings.length - 2]
    if (prev === '不称职' && last === '优秀') unlock('comeback')
  }

  // ===== career (新增) =====

  // 闪电战: 60个月内达到处长级 (level >= 6)
  if (player.totalMonths <= 60 && rank && rank.level >= 6) unlock('speed_runner')

  // 钉子户: 同一职级待满60个月
  if (player.yearsInRank * 12 >= 60) unlock('iron_seat')

  // 卷王: 单月用完全部10点体力 + 使用了5个以上努力/加班类选项
  // Track overwork choices count per month via easterEggs
  if (state.time.stamina === 0) {
    const overworkCount = (state.easterEggs._overwork_choices_this_month as number) ?? 0
    if (overworkCount >= 5) unlock('overachiever')
  }

  // ===== social (新增) =====

  // 消息灵通: 验证了5条为真的谣言
  const verifiedTrueRumors = state.rumors.filter(r => r.verified && r.truthLevel === 'true').length
  if (verifiedTrueRumors >= 5) unlock('gossip_king')

  // 师徒情深: 使用"找老王聊聊"10次 (tracked via easterEggs counter)
  const mentorUses = (state.easterEggs._mentor_use_count as number) ?? 0
  if (mentorUses >= 10) unlock('mentor_bond')

  // ===== secret (新增) =====

  // 九死一生: 3个可见属性同时低于15后全部恢复到50以上
  // Phase 1: check if currently 3+ stats below 15 → set/update the flag with latest low stats
  const lowStatKeys: StatKey[] = ['health', 'political', 'impression', 'popularity', 'teamwork', 'ability']
  const belowFifteen = lowStatKeys.filter(k => stats[k] < 15)
  if (belowFifteen.length >= 3) {
    state.easterEggs._survivor_triggered = true
    state.easterEggs._survivor_low_stats = belowFifteen.join(',')
  }
  // Phase 2: if flag set, check if all previously low stats are now above 50
  if (state.easterEggs._survivor_triggered) {
    const lowList = ((state.easterEggs._survivor_low_stats as string) ?? '').split(',').filter(Boolean) as StatKey[]
    if (lowList.length >= 3 && lowList.every(k => stats[k] >= 50)) {
      unlock('survivor')
      // Reset flag so achievement can re-detect future crises
      state.easterEggs._survivor_triggered = false
      state.easterEggs._survivor_low_stats = ''
    }
  }

  // 叛旗: 派系值从>50变到<-50 或从<-50变到>50
  const prevFaction = (state.easterEggs._prev_faction as number) ?? 0
  const curFaction = player.hidden.faction
  if ((prevFaction > 50 && curFaction < -50) || (prevFaction < -50 && curFaction > 50)) {
    unlock('faction_flip')
  }
  // Always track previous faction for next check (store as int in easterEggs)
  state.easterEggs._prev_faction = curFaction

  // 黑马: 在最后一年（第24-25年，即totalMonths 276-300）首次达到level>=6
  // Track first promotion to level 6+ via easterEggs
  if (rank && rank.level >= 6 && !state.easterEggs._ever_reached_level6) {
    state.easterEggs._ever_reached_level6 = true
    if (player.totalMonths >= 276) {
      unlock('dark_horse')
    }
  }

  // ===== challenge (新增) =====

  // 和平主义: 连续12个月risk值不增加 (tracked via easterEggs counter)
  // The counter is incremented in month_end logic when risk didn't rise
  const peacefulMonths = (state.easterEggs._peaceful_months as number) ?? 0
  setP('pacifist', peacefulMonths)

  // 外交官: 同时维持3个NPC好感度>60且派系值绝对值<15
  if (Math.abs(player.hidden.faction) < 15) {
    const highRelNpcs = activeNpcs.filter(n => n.relationship > 60)
    if (highRelNpcs.length >= 3) unlock('diplomat')
  }

  // ===== collection (跨周目) =====

  // 结局收藏家: 从archive读取不同结局数
  if (context === 'game_over') {
    const archive = loadArchive()
    const uniqueEndings = new Set(archive.map(r => r.endingType))
    setP('ending_collector', uniqueEndings.size)
  }

  // 标签大师: 累计不同标签 — 从archive + 当前state
  if (context === 'game_over') {
    const archive = loadArchive()
    const allTags = new Set<string>()
    for (const r of archive) r.tags.forEach(t => allTags.add(t))
    // 当前state的tags也算（在saveToArchive之前检查）
    // tags在hidden里，需要从eventLog/choiceHistory推导 — 暂用player.honors
    setP('tag_master', allTags.size)
  }

  // 五朝元老: 经历不同时代
  // Track seen eras via easterEggs markers
  const eraKey = `seen_era_${state.era}`
  if (!easterEggs[eraKey]) state.easterEggs[eraKey] = true
  const allEras = ['development', 'transition', 'anti_corruption', 'new_normal', 'digital']
  const eraCount = allEras.filter(e => easterEggs[`seen_era_${e}`]).length
  setP('five_eras', eraCount)

  // 阅人无数: 与所有8种性格NPC共事 (跨周目)
  if (context === 'game_over') {
    const seenKey = 'gov_sim_seen_personalities'
    let seen: string[] = []
    try { seen = JSON.parse(localStorage.getItem(seenKey) || '[]') } catch { /* */ }
    const seenSet = new Set(seen)
    for (const npc of npcs) {
      // personality stored on template, we check templateId
      seenSet.add(npc.templateId)
    }
    localStorage.setItem(seenKey, JSON.stringify([...seenSet]))
    // 8 unique templateIds map to 8 personalities
    setP('all_personalities', Math.min(seenSet.size, 8))
  }

  // 彩蛋猎人: 统计发现的彩蛋
  let eggCount = 0
  if (easterEggs.konamiActivated) eggCount++
  if (easterEggs.helpedCanteenLady) eggCount++
  if (easterEggs.helpedAllCitizens) eggCount++
  if (easterEggs.consecutiveEasyChoices >= 24) eggCount++
  // count any extra boolean easterEggs
  for (const [k, v] of Object.entries(easterEggs)) {
    if (k.startsWith('_') || ['consecutiveEasyChoices', 'konamiActivated', 'helpedCanteenLady', 'helpedAllCitizens'].includes(k)) continue
    if (v === true) eggCount++
  }
  setP('egg_hunter', Math.min(eggCount, 5))

  // Only persist to localStorage on month_end or game_over to avoid high-frequency I/O
  if (context === 'month_end' || context === 'game_over') {
    saveAchievementState(achState)
  } else {
    _cachedState = achState
  }

  return newlyUnlocked
}
