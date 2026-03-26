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
          // AI service providers — only loaded when user configures AI
          if (id.includes('/services/ai/')) return 'ai-service'
          // Event data files — large content data, split from engine logic
          if (id.includes('/data/events/') || id.includes('/data/')) return 'game-data'
          // Core game engine systems
          if (id.includes('/core/')) return 'game-engine'
        },
      },
    },
  },
})
