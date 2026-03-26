// ==========================================
// 彩蛋系统 — 10个彩蛋的触发检测
// ==========================================

import type { GameState } from '../types/game'
import { checkHouseOfCardsEasterEgg } from './NPCSystem'

export interface EasterEggTrigger {
  id: string
  name: string
  triggered: boolean
  description: string
}

/** 检测所有彩蛋 */
export function checkAllEasterEggs(state: GameState): EasterEggTrigger[] {
  const results: EasterEggTrigger[] = []

  // 1. 完美官僚
  results.push({
    id: 'perfect_bureaucrat',
    name: '完美官僚',
    triggered: state.player.stats.political > 90 &&
               state.player.stats.impression > 90 &&
               state.player.stats.popularity < 30 &&
               state.player.stats.ability < 40,
    description: '政治正确，领导喜欢，群众不认，能力平平——这就是完美的官僚。',
  })

  // 2. 躺平大师：连续24个月选最轻松选项 (原8季度)
  results.push({
    id: 'lying_flat_master',
    name: '躺平大师',
    triggered: state.easterEggs.consecutiveEasyChoices >= 24,
    description: '大隐隐于朝，你已经悟了。',
  })

  // 3. 纸牌屋
  results.push({
    id: 'house_of_cards',
    name: '纸牌屋',
    triggered: checkHouseOfCardsEasterEgg(state),
    description: '你得罪了太多人，他们联合起来了。',
  })

  // 4. 第四面墙
  results.push({
    id: 'fourth_wall',
    name: '第四面墙',
    triggered: state.playthrough >= 2 &&
               (state.completedEventMap['c_retirement_countdown'] ?? 0) > 0,
    description: '"我们……是不是都活在一个游戏里？"',
  })

  // 5. 蝴蝶效应：第9个月帮食堂阿姨搬菜 (原3季度)
  results.push({
    id: 'butterfly_effect',
    name: '蝴蝶效应',
    triggered: state.easterEggs.helpedCanteenLady === true &&
               state.player.totalMonths >= 180,
    description: '15年前帮食堂阿姨搬的那袋菜，改变了你的命运。',
  })

  // 6. 平行时空
  results.push({
    id: 'parallel_universe',
    name: '平行时空',
    triggered: state.easterEggs['parallelUnlocked'] === true,
    description: '如果当初选了另一条路……',
  })

  // 7. Konami Code
  results.push({
    id: 'konami_code',
    name: 'Konami Code',
    triggered: state.easterEggs.konamiActivated === true,
    description: '"同志们，散会！"领导突然宣布。你获得了1点体力。',
  })

  // 8. 真正的政绩
  results.push({
    id: 'true_achievement',
    name: '真正的政绩',
    triggered: state.player.stats.achievement < 30 &&
               state.player.stats.popularity > 90,
    description: '没有写在报告里的政绩，才是真正的政绩。',
  })

  // 9. 轮回
  results.push({
    id: 'reincarnation',
    name: '轮回',
    triggered: state.playthrough >= 2,
    description: '似曾相识的场景，但这次你走了不同的路。',
  })

  // 10. 考公上岸
  results.push({
    id: 'exam_dream',
    name: '考公上岸',
    triggered: state.easterEggs['examDreamTriggered'] === true,
    description: '你猛然惊醒——笔还在手里，试卷还没答完。原来一切只是一场梦。',
  })

  return results
}

/** 记录轻松选项 */
export function trackEasyChoice(state: GameState, isEasy: boolean): void {
  if (isEasy) {
    state.easterEggs.consecutiveEasyChoices++
  } else {
    state.easterEggs.consecutiveEasyChoices = 0
  }
}

/** 记录帮食堂阿姨 */
export function trackCanteenLadyHelp(state: GameState): void {
  if (state.player.totalMonths === 9) { // 原3季度=9月
    state.easterEggs.helpedCanteenLady = true
  }
}

/** Konami Code 激活 */
export function activateKonamiCode(state: GameState): boolean {
  if (!state.easterEggs.konamiActivated) {
    state.easterEggs.konamiActivated = true
    state.time.stamina = Math.min(10, state.time.stamina + 1)
    return true
  }
  return false
}

/** 获取已触发的彩蛋列表 */
export function getTriggeredEasterEggs(state: GameState): EasterEggTrigger[] {
  return checkAllEasterEggs(state).filter(e => e.triggered)
}
