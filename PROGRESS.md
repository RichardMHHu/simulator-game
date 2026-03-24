# v2.0 开发进度

## 当前状态
- 阶段: 第三阶段（v2.0-release）✅ 全部完成
- 最后完成的任务: AI深度整合（NPC对话/政治阴谋 prompt）
- 下一个待办: 部署到 GitHub Pages / 进入第四阶段规划
- 阻塞项: 无
- 当前事件总数: 148个 | 小游戏类型: 8种 | NPC故事链: 8条

## 计划文件位置
- 完整计划: `D:/.claude/plans/vectorized-toasting-map.md`
- 项目目录: `d:/.claude/projects/模拟器游戏/`

## 上下文恢复指引
新对话开始时，按以下顺序读取：
1. 本文件 `PROGRESS.md` — 获取当前状态和待办
2. `D:/.claude/plans/vectorized-toasting-map.md` — 获取完整计划（重点看 Part 4 执行计划）
3. 已修改文件清单中的文件 — 恢复代码上下文
4. 从"下一个待办"继续开发

## 第一阶段总览

### 步骤 1: 基础架构搭建 ✅ 全部完成
- [x] 1.1 扩展 events.ts — MiniGameConfig, MiniGameResult, SwipeCardData, FaceReadingData
- [x] 1.2 扩展 game.ts — Rumor, MonthlyTheme + GameState 新增4字段
- [x] 1.3 新建 MonthlyThemeSystem.ts — 8个月度主题
- [x] 1.4 新建 RumorSystem.ts — 15个谣言模板
- [x] 1.5 新建 MentorSystem.ts — 本地建议 + AI上下文
- [x] 1.6 新建 ProceduralEventGenerator.ts — 10个事件框架
- [x] 1.7 重构 ActionSystem.ts — 渐进解锁 + 5个新行动
- [x] 1.8 修改 eventStore.ts — 集成月度主题/谣言/解锁/程序化事件
- [x] 1.9 修改 gameStore.ts — createInitialState + loadGame 迁移
- [x] QA验收通过 — npm run build 零错误 + Playwright 全流程测试通过

### 步骤 2: 内容扩充（进行中）
- [x] 2.1 dailyEvents.ts — 新增18个日常事件（A13-A30）✅
- [x] 2.2 lifeChoiceEvents.ts — 新增6个抉择事件（B9-B14）✅
- [x] 2.3 emotionalEvents.ts — 新增8个情感事件（C13-C20）✅
- [x] 2.4 fateEvents.ts — 新增4个命运事件（D9-D12）✅
- [x] 2.5 新建 eraEvents.ts — 5个时代专属事件（E1-E5）+ 更新 index.ts ✅
- [x] 2.6 actions.ts — 解锁门槛调整（QA反馈：ability 40→72, popularity 40→62 等）✅
- [x] 2.7 新建 rumors.ts — 32条静态谣言模板 ✅
- [x] 2.8 新建 miniGameData.ts — 15张滑动卡片 + 5个看脸色场景 ✅

### 步骤 3: AI功能实现 ✅ 全部完成
- [x] 3.1 promptBuilder.ts — buildRumorSystemPrompt/UserPrompt, buildMentorSystemPrompt/UserPrompt ✅
- [x] 3.2 deepseekProvider.ts — generateRumors(), getMentorAdvice(), chatCompletion() 重构 ✅
- [x] 3.3 RumorSystem.ts — AI增强模式（generateRumors统一入口，失败自动降级本地）✅
- [x] 3.4 MentorSystem.ts — AI对话模式（getMentorAdvice统一入口 + MentorResponse类型 + inferMood）✅

### 步骤 4: 小游戏UI开发 ✅ 全部完成
- [x] 4.1 MiniGameRouter.vue — 小游戏路由（swipe/face_reading + 未实现提示）✅
- [x] 4.2 SwipeDecision.vue — 滑动卡片决策（拖拽+按钮，效果聚合）✅
- [x] 4.3 FaceReading.vue — 察言观色小游戏（表情可视化+正确判定）✅
- [x] 4.4 GameScreen.vue 集成 — 小游戏/谣言/导师/设置store 全部接入 ✅
- [x] 4.5 RumorPanel.vue — 小道消息面板（真假标记+打听验证）✅
- [x] 4.6 MentorChat.vue — 老王聊天（AI/本地双模式+情绪）✅
- [x] 4.7 ActionPanel.vue 锁定预览 — 显示解锁条件提示 ✅

### 步骤 5: 集成联调 ✅ 全部完成
- [x] 5.1 月度主题接入事件权重计算 — EventSystem.ts 调用 applyMonthlyThemeToEventWeights ✅
- [x] 5.2 小游戏触发链路 — 2个事件(A31/A32)挂载 minigame，GameScreen→MiniGameRouter→applyMiniGameResult ✅
- [x] 5.3 渐进解锁通知 — GameScreen 显示解锁通知横幅，可dismiss ✅
- [x] 5.4 AI功能触发 — 谣言月初生成、导师按钮随时可用（已在Step 3/4完成）✅
- [x] 5.5 存档兼容 — loadGame() 完整 v1→v2 迁移（已在Step 1完成）✅

### 步骤 6: QA 验收 ✅ 全部通过
- [x] 6.1 构建验证: npm run build 零错误 ✅
- [x] 6.2 新事件验证: 100个事件，ID唯一（修复 a_cover_shift 重复 bug）✅
- [x] 6.3 月度主题验证: 8个月份主题 + 权重应用 ✅
- [x] 6.4 行动解锁验证: 初始3个 + 解锁提示显示 ✅
- [x] 6.5 小游戏验证: SwipeDecision + FaceReading 完整链路 ✅
- [x] 6.6 AI功能验证: 谣言面板 + 导师聊天 + AI降级 ✅
- [x] 6.7 存档兼容验证: 4个字段迁移完整 ✅
- [x] 6.8 回归测试: 11个屏幕路由 + 全部组件导入 + store导出完整 ✅
- [x] 6.9 部署验证: vite.config base='/simulator-game/' 正确 ✅

## 已完成任务清单
- [x] 1.1-1.9 步骤1全部 — 2026-03-23
- [x] 步骤1 QA验收通过 — 2026-03-23
- [x] 2.1 新增18个日常事件（A13-A30）— 2026-03-23
- [x] 2.2 新增6个抉择事件（B9-B14）— 2026-03-23
- [x] 2.3 新增8个情感事件（C13-C20）— 2026-03-23
- [x] 2.4 新增4个命运事件（D9-D12）— 2026-03-23
- [x] 2.5 新建 eraEvents.ts（E1-E5）+ 更新 index.ts — 2026-03-24
- [x] 2.6 行动解锁门槛调整 — 2026-03-23
- [x] 2.7 创建 rumors.ts — 2026-03-23
- [x] 2.8 创建 miniGameData.ts — 2026-03-23
- [x] 步骤2 build验证通过 — 2026-03-24
- [x] 3.1 promptBuilder.ts 新增4个函数 — 2026-03-24
- [x] 3.2 deepseekProvider.ts 新增 generateRumors/getMentorAdvice + chatCompletion重构 — 2026-03-24
- [x] 3.3 RumorSystem.ts AI增强模式 — 2026-03-24
- [x] 3.4 MentorSystem.ts AI对话模式 — 2026-03-24
- [x] 步骤3 build验证通过 — 2026-03-24

## 已修改文件清单（步骤1）
- src/types/events.ts — MiniGameConfig, MiniGameResult, SwipeCardData, FaceReadingData, minigame字段
- src/types/game.ts — Rumor, MonthlyTheme 接口 + GameState 4个新字段
- src/core/MonthlyThemeSystem.ts — 全新文件
- src/core/RumorSystem.ts — 全新文件
- src/core/MentorSystem.ts — 全新文件
- src/core/ProceduralEventGenerator.ts — 全新文件
- src/core/ActionSystem.ts — 渐进解锁重构
- src/data/actions.ts — unlockCondition + 5个新行动
- src/stores/eventStore.ts — startMonth()集成 + 程序化事件替代兜底
- src/stores/gameStore.ts — v2字段 + 迁移

## 已修改文件清单（步骤2，进行中）
- src/data/events/dailyEvents.ts — 追加18个事件（A13-A30）
- src/data/actions.ts — 解锁门槛调高（ability 72, popularity 62, impression 60, teamwork 65等）
- src/data/miniGameData.ts — 全新文件（15张SwipeCard + 5个FaceReading场景）
- src/data/rumors.ts — 全新文件（32条模板×4类）
- src/data/events/eraEvents.ts — 全新文件（5个时代专属事件 E1-E5）
- src/data/events/index.ts — 导入 ERA_EVENTS
- src/data/events/lifeChoiceEvents.ts — 修复 requiresNPC 位置 bug

## 步骤2待写事件的内容规划（给下一个上下文的提示）

### B9-B14 抉择事件（追加到 lifeChoiceEvents.ts 末尾）
- B9: 挂职锻炼机会（career vs family）
- B10: 出国培训名额（ability boost vs political risk）
- B11: 竞聘上岗（compete vs yield vs lobby）
- B12: 跨部门借调（new platform vs loyalty）
- B13: 举报同事违规（report vs warn vs ignore）
- B14: 退休领导暗示接班（accept arrangement vs self-reliance）

### C13-C20 情感事件（追加到 emotionalEvents.ts 末尾）
- C13: 老同事退休告别
- C14: 收到群众感谢信
- C15: 深夜加班同事送夜宵
- C16: 孩子考试考砸了
- C17: 单位门口老上访户
- C18: 同事家里出事
- C19: 年终考核后的心酸
- C20: 陪领导视察基层

### D9-D12 命运事件（追加到 fateEvents.ts 末尾）
- D9: 网络舆情突发
- D10: 上级暗访发现问题
- D11: 同事突然被调查
- D12: 意外获得重用

### E1-E4 时代事件（新建 eraEvents.ts）
- E1: 招商引资大会（development era）
- E2: 机构改革风声（transition era）
- E3: 八项规定检查（anti_corruption era）
- E4: 数字化考核（digital era）
- 需要更新 index.ts 导入 ERA_EVENTS

## QA验收记录

### 步骤1 QA验收 — 2026-03-23 ✅ 通过
- [x] npm run build: PASS（零错误）
- [x] 类型定义: PASS
- [x] MonthlyThemeSystem: PASS
- [x] RumorSystem: PASS
- [x] MentorSystem: PASS
- [x] ProceduralEventGenerator: PASS
- [x] ActionSystem: PASS
- [x] eventStore集成: PASS
- [x] gameStore兼容: PASS
- [x] Playwright运行时测试: PASS（角色创建→游戏→事件→月结全流程）

### QA发现的注意事项
1. **数值平衡**：初始属性过高导致多数行动立即解锁 → 已调高门槛（2.6）
2. **v1已有bug**：totalMonths=0时getEraByMonth返回'digital'（月份范围从1开始）→ 非v2引入，不阻塞
3. **UI未呈现**：月度主题/谣言/导师的后端已就绪但无前端UI → 步骤4的任务

## 注意事项（给下一个上下文）
- GitHub Pages 已部署: https://richardmhhu.github.io/simulator-game/
- vite.config.ts base = '/simulator-game/'
- 头像路径使用 import.meta.env.BASE_URL 前缀
- 系统有 http_proxy 代理，CLI工具可能受影响，浏览器正常
- AI服务使用 DeepSeek API（src/services/ai/deepseekProvider.ts）
- **Agent子进程没有写权限**，所有文件修改必须在主线程完成
- 事件格式参考 dailyEvents.ts 中已有的 A1-A30 事件
- 每个事件需要：id, title, category, description, choices(3-4个), triggerWeight, 可选triggerCondition/narrativeTags
