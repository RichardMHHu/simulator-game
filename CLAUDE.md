# 体制内模拟器 — Vue 3 文字冒险/模拟经营游戏

## Quick Reference
- **Tech Stack**: Vue 3 + TypeScript + Vite + Pinia
- **Version**: v2.2.0 (Post-QA audit, content expansion complete)
- **Start**: `npm run dev`
- **Build**: `npm run build` (includes vue-tsc type check)
- **Test**: `npm run test` (Vitest)
- **Lint**: `npx eslint src/`
- **Preview**: `npm run preview` (serves dist/)

## Project Purpose
基于 Vue 3 的文字冒险/模拟经营类网页游戏。玩家创建角色（选择出身、特长），在体制内从科员一路晋升到副厅长，经历 5 个时代（25年/300个月），通过事件选择、NPC互动、小游戏推进剧情，最终达成 15 种结局之一。

### Content Scale
| 维度 | 数量 |
|------|------|
| 事件 ID | ~1037 |
| 延迟后果 (delayedConsequence) | 60+ |
| 自主行动 | 16 |
| NPC 模板 | 8（含时代绑定故事弧） |
| 小游戏 | 10 种 |
| 结局 | 15（10普通 + 5隐藏） |
| 成就 | 40 |
| 出身 | 4（国考/选调/借调/基层） |
| 特长 | 4（笔杆子/协调/调研/社交） |
| 时代 | 5（发展/转型/反腐/新常态/数字） |
| 职级 | 7（科员→副厅长） |

## Directory Structure
```
模拟器游戏/
├── src/
│   ├── App.vue                    # Root component (screen router, 13 phases)
│   ├── main.ts                    # App entry
│   ├── components/
│   │   ├── common/                # Shared UI (Modal, OfficialSeal, SaveLoadModal, TypeWriter)
│   │   ├── game/                  # In-game components (ActionPanel, ChoicePanel, 10 mini-games, etc.)
│   │   └── screens/               # Game screens (StartScreen → CharacterCreate → GameScreen → GameOver)
│   ├── core/                      # Pure game logic (22 systems)
│   │   ├── GameEngine.ts          # Monthly settlement, difficulty, chain reactions
│   │   ├── EventSystem.ts         # Event selection, weight calculation, variant resolution
│   │   ├── ActionSystem.ts        # Voluntary action execution, unlock checks
│   │   ├── PromotionSystem.ts     # Promotion PK, victory check, ending determination
│   │   ├── NPCSystem.ts           # NPC evolution, personality-driven behavior
│   │   ├── NPCInteractionSystem.ts # NPC interaction execution
│   │   ├── FactionSystem.ts       # Faction dynamics, leader change
│   │   ├── EraSystem.ts           # Era transitions, policy hotwords
│   │   ├── AchievementSystem.ts   # 30 achievements, persistent across playthroughs
│   │   ├── StoryRouteSystem.ts    # 5 story routes (青云/清流/务实/求生/暗棋)
│   │   ├── QuestSystem.ts         # Hidden quest tracking
│   │   ├── ProjectSystem.ts       # Special task assignment and deadlines
│   │   ├── DiarySystem.ts         # Monthly diary generation
│   │   ├── ShareSystem.ts         # Share text generation, leaderboard
│   │   ├── RumorSystem.ts         # Monthly rumor generation + verification
│   │   ├── MentorSystem.ts        # "Ask Old Wang" advice system
│   │   ├── RelationshipMilestoneSystem.ts # NPC relationship milestones
│   │   ├── MonthlyThemeSystem.ts  # Monthly theme affects event weights
│   │   ├── EasterEggSystem.ts     # Konami code, hidden triggers
│   │   ├── ProceduralEventGenerator.ts # Fallback event generation
│   │   ├── YearEndReviewSystem.ts # Year-end review scoring
│   │   ├── ArchiveSystem.ts       # Playthrough archive
│   │   └── storageKeys.ts         # Centralized localStorage key management
│   ├── data/                      # Game content (data-driven)
│   │   ├── events/                # 9 event files (~1037 event IDs)
│   │   │   ├── dailyEvents.ts     # Daily work dilemmas
│   │   │   ├── emotionalEvents.ts # Emotional resonance events
│   │   │   ├── lifeChoiceEvents.ts # Major life decisions
│   │   │   ├── fateEvents.ts      # Fate/turning point events
│   │   │   ├── eraEvents.ts       # Era-specific events (5 eras × 3 events)
│   │   │   ├── leaderEvents.ts    # Leader-related events
│   │   │   ├── npcStoryArcs.ts    # NPC story arcs (8 NPCs, era-bound)
│   │   │   ├── npcRandomEvents.ts # NPC-initiated random events
│   │   │   └── originSpecialtyEvents.ts # Origin/specialty-specific events
│   │   ├── actions.ts             # 14 voluntary actions (with success/failure variants)
│   │   ├── endings.ts             # 15 endings (7 normal + 4 hidden + 4 new)
│   │   ├── miniGameData.ts        # Mini-game data pools
│   │   ├── npcs.ts                # 8 NPC templates
│   │   ├── ranks.ts               # 7 rank levels
│   │   ├── eras.ts                # 5 era definitions
│   │   └── ...                    # achievements, backgrounds, leaders, projects, quests, tags, etc.
│   ├── services/
│   │   ├── GameController.ts      # Game loop orchestrator (extracted from eventStore)
│   │   └── ai/                    # AI integration (4 Chinese LLM providers)
│   │       ├── aiFactory.ts       # Provider factory (DeepSeek/讯飞/豆包/Kimi)
│   │       ├── deepseekProvider.ts # OpenAI-compatible provider
│   │       └── narrativeMemory.ts # AI narrative context builder
│   ├── stores/                    # Pinia stores
│   │   ├── gameStore.ts           # Core game state + save/load (versioned migration)
│   │   ├── eventStore.ts          # Event UI state + thin wrappers to GameController
│   │   └── settingsStore.ts       # AI config settings
│   ├── styles/                    # Global CSS styles
│   └── types/                     # TypeScript type definitions
│       ├── game.ts                # Core types (PlayerStats, HiddenStats, GameState, GamePhase)
│       ├── events.ts              # Event types (GameEvent, EventChoice, MiniGameResult)
│       ├── actions.ts             # Action types (VoluntaryAction)
│       ├── ai.ts                  # AI provider interface
│       └── projects.ts            # Project/task types
├── vitest.config.ts               # Vitest configuration
├── eslint.config.js               # ESLint configuration
├── .prettierrc                    # Prettier configuration
├── public/                        # Static assets
└── dist/                          # Build output
```

## Architecture Decisions
- **Pinia stores**: `gameStore` (core state) + `eventStore` (UI state) + `settingsStore` (AI config)
- **GameController**: Extracted game loop orchestration from eventStore to `services/GameController.ts`. eventStore is now thin UI state + wrappers.
- **Screen-based routing**: App.vue switches screens via `GamePhase` (13 phases, no vue-router)
- **Event-driven gameplay**: Data-driven events in `src/data/events/`, weighted random selection with conditions
- **No backend**: Pure frontend game, all state in-memory + localStorage
- **TypeScript strict**: All game data must match type definitions
- **Save migration**: Versioned migration framework in `gameStore.loadGame()` (current save version: 2.1.0)
- **clampHidden()**: Centralized hidden stat clamping with per-attribute ranges (luck: -30~30, faction: -100~100, others: 0~100)
- **storageKeys.ts**: All localStorage keys centralized in one file

## Code Conventions
- Vue 3 Composition API with `<script setup lang="ts">`
- UI text in Chinese (中文) — game content for Chinese audience
- Code and comments in English
- **String literals**: Use Chinese curly quotes (「」) inside single-quoted strings to avoid syntax errors; never use ASCII single quotes `'` inside a single-quoted string
- Always run `npm run build` before declaring any task complete

## Agent Team

Agent definitions are at `D:/.claude/agents/`. The user is always the **Product Owner**.

| Agent | File | Phase | This Project's Focus |
|-------|------|-------|---------------------|
| **BA** | `D:/.claude/agents/business-analyst.md` | Ideation & requirements | Content audit, player experience analysis, competitive research |
| **PM** | `D:/.claude/agents/pm-assistant.md` | PRD & planning | Feature acceptance, roadmap, content prioritization |
| **UX** | `D:/.claude/agents/UI-UX.md` | Design | Red-header document theme, mobile adaptation, screen flow |
| **Architect** | `D:/.claude/agents/architect.md` | Pre-development | Store architecture, save migration, performance |
| **Frontend Dev** | `D:/.claude/agents/frontend-dev.md` | Development | Vue 3 components, game screens, mini-games |
| **Backend Dev** | `D:/.claude/agents/backend-dev.md` | Development | N/A (pure frontend project) — but useful for game engine logic |
| **QA** | `D:/.claude/agents/qa-engineer.md` | Testing | Code audit, game balance testing, edge case hunting |
| **DevOps** | `D:/.claude/agents/devops.md` | Deployment | Vite build, static hosting, GitHub Pages |

### Project Lifecycle (Collaborative)

| Phase | Lead | Supporting | 协作说明 |
|-------|------|-----------|---------|
| **内容审计** | BA | PM, QA | BA 分析内容薄弱点，PM 排优先级，QA 找数据错误 |
| **内容扩充** | Frontend Dev | BA, PM | BA 提供方向，PM 控制范围，Frontend Dev 写事件数据 |
| **Bug修复** | QA + Frontend Dev | Architect | QA 发现问题，Frontend Dev 修复，Architect 审查架构影响 |
| **功能开发** | Frontend Dev | UX, Architect | UX 审查视觉，Architect 审查架构 |
| **性能优化** | Architect | Frontend Dev | Architect 主导方案，Frontend Dev 实施 |
| **部署** | DevOps | QA | QA 做最终验收 |

### Team Rules

- **Lead + Support**: 每个阶段由 Lead agent 主导输出，Supporting agents 提供审查和补充意见
- **Parallel work**: 多个 agent 可并行工作（如 QA + PM + Architect 同时审查）
- **Skills auto-load**: 相关 agent 工作时自动引用对应的 skill 规则
- **Handoff**: 每个阶段完成时，Lead agent 输出结构化交接摘要
- **Backtrack**: 开发中发现需求/设计问题时，回退到对应阶段的 Lead agent
- **User override**: 用户可以随时指定调用任何 agent
- **Role announcement**: 切换 agent 时声明: `> **[Role Name]**: message`

## Skills Reference

All skills are at `D:/.claude/skills/`. This is a Vue 3 project (not React), but many skills still apply:

### Directly Applicable

| Skill | Path | When to Use |
|-------|------|-------------|
| web-design-guidelines | `D:/.claude/skills/react-best-practices/skills/web-design-guidelines/SKILL.md` | UI/UX decisions, styling |
| composition-patterns | `D:/.claude/skills/react-best-practices/skills/composition-patterns/SKILL.md` | Component architecture (adapt to Vue 3) |
| frontend-design | `D:/.claude/skills/frontend-design/SKILL.md` | Visual design, CSS, layout |
| ui-ux-pro-max | `D:/.claude/skills/ui-ux-pro-max/` | Advanced UI design, 50 styles/palettes |
| agent-browser | `D:/.claude/skills/agent-browser/SKILL.md` | Browser-based E2E testing, UI validation |
| pua | `D:/.claude/skills/pua/SKILL.md` | When debugging is stuck, force exhaustive problem-solving |

### Workflow Skills (Superpowers)

| Skill | Path | When to Use |
|-------|------|-------------|
| systematic-debugging | `D:/.claude/skills/superpowers/skills/systematic-debugging/SKILL.md` | Bug investigation (4-phase root cause analysis) |
| verification-before-completion | `D:/.claude/skills/superpowers/skills/verification-before-completion/SKILL.md` | Always verify before claiming done |
| executing-plans | `D:/.claude/skills/superpowers/skills/executing-plans/SKILL.md` | Batch feature implementation |
| dispatching-parallel-agents | `D:/.claude/skills/superpowers/skills/dispatching-parallel-agents/SKILL.md` | Parallel agent dispatch for independent tasks |
| requesting-code-review | `D:/.claude/skills/superpowers/skills/requesting-code-review/SKILL.md` | Post-task code review |
| receiving-code-review | `D:/.claude/skills/superpowers/skills/receiving-code-review/SKILL.md` | Process review feedback |
| writing-plans | `D:/.claude/skills/superpowers/skills/writing-plans/SKILL.md` | Design → executable plan |
| test-driven-development | `D:/.claude/skills/superpowers/skills/test-driven-development/SKILL.md` | RED-GREEN-REFACTOR for core logic |
| using-git-worktrees | `D:/.claude/skills/superpowers/skills/using-git-worktrees/SKILL.md` | Isolated feature development |
| finishing-a-development-branch | `D:/.claude/skills/superpowers/skills/finishing-a-development-branch/SKILL.md` | Branch finalization |
| brainstorming | `D:/.claude/skills/superpowers/skills/brainstorming/SKILL.md` | Content ideation, game design brainstorming |
| subagent-driven-development | `D:/.claude/skills/superpowers/skills/subagent-driven-development/SKILL.md` | Parallel sub-agent development |

### Skills × Agent Matrix (This Project)

| Skill | Primary Agents | When to Use |
|-------|---------------|-------------|
| web-design-guidelines | UX, Frontend Dev | 设计和实现 UI 时 |
| composition-patterns | Frontend Dev, Architect | 组件设计、重构时 |
| frontend-design / ui-ux-pro-max | UX, Frontend Dev | 视觉设计、样式决策 |
| agent-browser | QA, Frontend Dev | E2E 测试、UI 验证 |
| systematic-debugging | Frontend Dev, QA | Bug 调查 |
| executing-plans | Architect, Frontend Dev | 大批量内容/功能实施 |
| dispatching-parallel-agents | Architect, QA | 并行审查或并行开发 |
| brainstorming | BA, PM | 内容创意、游戏设计 |
| test-driven-development | Frontend Dev, QA | 核心数值函数测试 |
| pua | Frontend Dev, QA, Architect | 调试遇阻时 |
| verification-before-completion | ALL | 任何完成声明前必须 `npm run build` |

## Key Type Contracts

Always check these before adding new game data:

- `PlayerStats` (game.ts) — 8 visible stats: health, political, impression, popularity, teamwork, ability, achievement, risk
- `HiddenStats` (game.ts) — hidden stats: faction(-100~100), tags(ReputationTag[]), burnout(0~100), network(0~100), orgScore(0~100), discipline(0~100), family(0~100), luck(-30~30), mentality(0~100), stains(number)
- `GameEvent` (events.ts) — Event with choices, triggerCondition, triggerWeight, maxTriggerCount, isUnique
- `EventChoice` (events.ts) — Choice with effects, roll, consequence, delayedConsequence, narrativeTags
- `VoluntaryAction` (actions.ts) — Action with fixedEffects or roll (mutually exclusive), unlockCondition
- `RankLevel.level` (game.ts) — 1=科员, 2=副科级, 3=副科长, 4=科长, 5=副处, 6=处长, 7=副厅
- `CharacterOrigin` (game.ts) — 'exam' | 'selection' | 'transfer' | 'grassroots'
- `Specialty` (game.ts) — 'writing' | 'coordination' | 'research' | 'social'
- `EraType` (game.ts) — 'development' | 'transition' | 'anti_corruption' | 'new_normal' | 'digital'
- `EndingType` (game.ts) — 15 endings including hidden ones
- `clampHidden(key, value)` (game.ts) — Always use this for hidden stat clamping, never inline Math.max/min

## Common Pitfalls
- **String quotes**: Use Chinese curly quotes 「」 for inner quotation marks in single-quoted TS strings
- **Hidden stat clamping**: Always use `clampHidden()`, never inline `Math.max(0, Math.min(100, ...))` — faction and luck have different ranges
- **Save migration**: When adding new fields to GameState, bump `CURRENT_SAVE_VERSION` and add a migration entry in `SAVE_MIGRATIONS`
- **Action types**: `roll` and `fixedEffects` are mutually exclusive on VoluntaryAction
- **Event uniqueness**: Set `maxTriggerCount: 1` and `isUnique: true` for story events
- **Build verification**: Always run `npm run build` to verify TypeScript before declaring any task complete
- **eventStore is thin**: Game loop logic lives in `services/GameController.ts`, not in eventStore
- **No direct state mutation in core/**: Core functions should return results; state mutation happens in stores or GameController
