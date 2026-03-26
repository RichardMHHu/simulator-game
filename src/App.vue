<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from './stores/gameStore'
import StartScreen from './components/screens/StartScreen.vue'
import CharacterCreate from './components/screens/CharacterCreate.vue'
import BackgroundGenerate from './components/screens/BackgroundGenerate.vue'
import GameScreen from './components/screens/GameScreen.vue'
import GameOverScreen from './components/screens/GameOverScreen.vue'
import SettingsScreen from './components/screens/SettingsScreen.vue'
import QuarterSummary from './components/screens/QuarterSummary.vue'
import YearEndReview from './components/screens/YearEndReview.vue'
import PromotionScreen from './components/screens/PromotionScreen.vue'
import ArchiveScreen from './components/screens/ArchiveScreen.vue'
import AchievementScreen from './components/screens/AchievementScreen.vue'

const store = useGameStore()
const phase = computed(() => store.state.phase)
</script>

<template>
  <div class="app-root">
    <Transition name="page-flip" mode="out-in">
      <StartScreen v-if="phase === 'menu'" key="menu" />
      <SettingsScreen v-else-if="phase === 'settings'" key="settings" />
      <CharacterCreate v-else-if="phase === 'creating'" key="creating" />
      <BackgroundGenerate v-else-if="phase === 'background'" key="background" />
      <QuarterSummary v-else-if="phase === 'month_end'" key="month_end" />
      <YearEndReview v-else-if="phase === 'year_end'" key="year_end" />
      <PromotionScreen v-else-if="phase === 'promotion'" key="promotion" />
      <GameOverScreen v-else-if="phase === 'game_over' || phase === 'victory'" key="gameover" />
      <ArchiveScreen v-else-if="phase === 'archive'" key="archive" />
      <AchievementScreen v-else-if="phase === 'achievements'" key="achievements" />
      <GameScreen v-else key="game" />
    </Transition>
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
  min-height: 100dvh;
}

/* Screen transition: subtle fade + slight upward slide for official document feel */
.page-flip-enter-active {
  transition: opacity 0.25s ease-out, transform 0.25s ease-out;
}
.page-flip-leave-active {
  transition: opacity 0.18s ease-in, transform 0.18s ease-in;
}
.page-flip-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.page-flip-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
