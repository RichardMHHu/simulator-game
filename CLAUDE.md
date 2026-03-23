# 模拟器游戏 — Vue 3 文字冒险/模拟经营游戏

## Quick Reference
- **Tech Stack**: Vue 3 + TypeScript + Vite + Pinia
- **Start**: `npm run dev`
- **Build**: `npm run build`
- **Preview**: `npm run preview` (serves dist/)

## Project Purpose
基于 Vue 3 的文字冒险/模拟经营类网页游戏。玩家创建角色，通过事件选择推进剧情。

## Directory Structure
```
模拟器游戏/
├── src/
│   ├── App.vue           # Root component (screen router)
│   ├── main.ts           # App entry
│   ├── components/       # UI components
│   │   └── screens/      # Game screens (StartScreen, CharacterCreate, etc.)
│   ├── core/             # Game engine logic
│   ├── data/             # Game data (events, avatars, etc.)
│   ├── services/         # Game services
│   ├── stores/           # Pinia stores (gameStore)
│   ├── styles/           # Global styles
│   └── types/            # TypeScript type definitions
├── public/               # Static assets
├── dist/                 # Build output
└── research/             # Game design research
```

## Architecture Decisions
- **Pinia gameStore**: Central state for all game logic
- **Screen-based routing**: App.vue switches screens via computed state (no vue-router)
- **Event-driven gameplay**: Data-driven events in `src/data/events/`
- **No backend**: Pure frontend game, all state in-memory

## Code Conventions
- Vue 3 Composition API with `<script setup lang="ts">`
- UI text in Chinese (中文) — game content for Chinese audience
- Code and comments in English
