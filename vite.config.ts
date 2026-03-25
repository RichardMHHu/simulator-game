import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  base: '/simulator-game/',
  plugins: [vue()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('/data/events/')) return 'game-data'
          if (id.includes('/core/') && (id.includes('GameEngine') || id.includes('EventSystem') || id.includes('PromotionSystem') || id.includes('AchievementSystem'))) return 'game-engine'
        },
      },
    },
  },
})
