<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { useEventStore } from '../../stores/eventStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { STAT_CONFIG } from '../../types/game'
import type { StatKey } from '../../types/game'
import type { MiniGameResult } from '../../types/events'
import { getAvatarById } from '../../data/avatars'
import { verifyRumor } from '../../core/RumorSystem'
import { getDiaryEntries } from '../../core/DiarySystem'
import { getProjectProgress, getProjectRemainingMonths } from '../../core/ProjectSystem'
import { ALL_ACTIONS } from '../../data/actions'
import { getRouteLabel, getRouteDescription } from '../../core/StoryRouteSystem'
import NarrativeBox from '../game/NarrativeBox.vue'
import ChoicePanel from '../game/ChoicePanel.vue'
import StatDelta from '../game/StatDelta.vue'
import SaveLoadModal from '../common/SaveLoadModal.vue'
import GameRulesModal from '../common/GameRulesModal.vue'
import ActionPanel from '../game/ActionPanel.vue'
import MiniGameRouter from '../game/MiniGameRouter.vue'
import RumorPanel from '../game/RumorPanel.vue'
import MentorChat from '../game/MentorChat.vue'
import Modal from '../common/Modal.vue'
import RelationshipWeb from '../game/RelationshipWeb.vue'

const showSaveModal = ref(false)
const showRulesModal = ref(false)
const showHomeConfirm = ref(false)
const showRelationshipWeb = ref(false)
const showMentorChat = ref(false)
const showDiary = ref(false)
const showInnerWorld = ref(false)
const playingMiniGame = ref(false)

const settingsStore = useSettingsStore()

function goHome() {
  showHomeConfirm.value = false
  store.setPhase('menu')
}

const store = useGameStore()
const eventStore = useEventStore()

const stats = computed(() => store.state.player.stats)
const rank = computed(() => store.currentRank)
const time = computed(() => store.state.time)
const leader = computed(() => store.state.leader)
const playerName = computed(() => store.state.player.name)
const department = computed(() => store.state.player.department || '某市人民政府')

const avatarImage = computed(() => {
  const av = getAvatarById(store.state.player.avatarId)
  return av?.image ?? ''
})

const statKeys: StatKey[] = ['health', 'political', 'impression', 'popularity', 'teamwork', 'ability', 'achievement', 'risk']

const phase = computed(() => store.state.phase)
const currentEvent = computed(() => eventStore.currentEvent)
const choices = computed(() => eventStore.availableChoices)
const choiceResult = computed(() => eventStore.lastChoiceResult)
const showingResult = computed(() => eventStore.showingResult)
const noStamina = computed(() => time.value.stamina <= 0)

// 自主行动
const actionResult = computed(() => eventStore.lastActionResult)
const showingActionResult = computed(() => eventStore.showingActionResult)
const currentActions = computed(() => eventStore.currentActions)
const generatingEvent = computed(() => eventStore.generatingEvent)

const docTitle = computed(() => {
  if (currentEvent.value) return currentEvent.value.title
  if (phase.value === 'action_select') return '关于本月工作安排的请示'
  return '关于日常工作事项的请示'
})

// Tutorial tips for new players (first 3 months)
const tutorialDismissed = ref(false)
const tutorialTip = computed(() => {
  if (tutorialDismissed.value || store.state.player.totalMonths > 3) return ''
  const month = store.state.player.totalMonths
  if (month <= 1) return '每月你有10点体力，可以处理事件或自主行动。属性会自然衰减，要注意平衡发展。'
  if (month === 2) return '8大属性中「风险指数」越低越安全。注意领导类型会影响你的评价标准。'
  if (month === 3) return '和NPC搞好关系能获得情报和帮助。点底部「人脉」可查看关系网。'
  return ''
})

onMounted(() => {
  if (store.state.phase === 'playing' && !currentEvent.value) {
    eventStore.startMonth()
  }
})

function onChoose(choiceId: string) {
  eventStore.makeChoice(choiceId)
}

function onConfirmResult() {
  eventStore.confirmResult()
}

function onEndMonth() {
  eventStore.endMonth()
}

function onFastForward() {
  eventStore.fastForwardMonth()
}

function onQuickMonth() {
  // Auto-consume remaining stamina with random actions, then end month
  while (store.state.time.stamina > 0) {
    const actions = eventStore.currentActions
    if (actions.length === 0) break
    const randomAction = actions[Math.floor(Math.random() * actions.length)]
    eventStore.executeVoluntaryAction(randomAction.id)
    // Clear action result immediately
    if (eventStore.showingActionResult) eventStore.confirmActionResult()
  }
  eventStore.endMonth()
}

function onHandleEvent() {
  eventStore.chooseRandomEvent()
}

function onSelectAction(actionId: string) {
  eventStore.executeVoluntaryAction(actionId)
}

function onNPCInteraction(npcId: string, interactionType: string) {
  eventStore.executeNPCInteraction(npcId, interactionType)
}

function onConfirmActionResult() {
  eventStore.confirmActionResult()
}

// Mini-game handling
const currentMiniGame = computed(() => currentEvent.value?.minigame ?? null)

function onMiniGameComplete(result: MiniGameResult) {
  playingMiniGame.value = false
  // Apply mini-game effects as if making a choice
  eventStore.applyMiniGameResult(result)
}

// Diary entries
const diaryEntries = computed(() => getDiaryEntries(store.state).slice().reverse())

// Rumor verification
const rumorVerifyResult = ref('')
function onVerifyRumor(rumorId: string) {
  const { result } = verifyRumor(rumorId, store.state)
  rumorVerifyResult.value = result
  setTimeout(() => { rumorVerifyResult.value = '' }, 3000)
}

// Action unlock notifications
const unlockNotifications = computed(() => store.state.actionUnlockNotifications ?? [])
function getActionName(id: string): string {
  return ALL_ACTIONS.find(a => a.id === id)?.name ?? id
}
function dismissUnlockNotifications() {
  store.state.actionUnlockNotifications = []
}
</script>

<template>
  <div class="game-wrapper">
    <!-- 顶部栏 -->
    <header class="topbar">
      <div class="topbar-org">★ {{ department }}</div>
      <div class="topbar-info">
        <span>{{ time.year }}年{{ time.month }}月</span>
        <span>{{ playerName }} / {{ rank.shortName }}</span>
      </div>
    </header>

    <!-- 新手引导提示 -->
    <div v-if="tutorialTip" class="tutorial-banner">
      <span class="tutorial-text">{{ tutorialTip }}</span>
      <button class="tutorial-dismiss" @click="tutorialDismissed = true">知道了</button>
    </div>

    <!-- 主内容区 -->
    <div class="game-main">
      <!-- 左侧：公文区 -->
      <div class="document-area paper-card-formal">
        <div class="doc-header">
          <div class="doc-number">[{{ time.year }}]办字第{{ String(store.state.player.totalMonths).padStart(3, '0') }}号</div>
          <div class="doc-title">{{ docTitle }}</div>
        </div>
        <div class="doc-rule" />

        <div class="narrative-area">
          <!-- AI事件生成中（优先显示，挡住行动面板） -->
          <template v-if="generatingEvent">
            <div class="generating-event">
              <div class="generating-stamp">
                <div class="stamp-circle">
                  <span class="stamp-text">批</span>
                </div>
              </div>
              <div class="generating-lines">
                <p class="generating-title">正在收集情报...</p>
                <p class="generating-hint">机关消息渠道运转中，请稍候</p>
              </div>
              <div class="generating-dots">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </div>
            </div>
          </template>

          <!-- 行动选择阶段 -->
          <template v-else-if="phase === 'action_select' && !showingActionResult">
            <!-- 新行动解锁通知 -->
            <div v-if="unlockNotifications.length > 0" class="unlock-notification">
              <div class="unlock-icon">🔓</div>
              <div class="unlock-text">
                <strong>新行动已解锁！</strong>
                <span v-for="id in unlockNotifications" :key="id" class="unlock-name">{{ getActionName(id) }}</span>
              </div>
              <button class="unlock-dismiss" @click="dismissUnlockNotifications">知道了</button>
            </div>
            <ActionPanel
              :actions="currentActions"
              :state="store.state"
              :stamina="time.stamina"
              @handle-event="onHandleEvent"
              @select-action="onSelectAction"
              @npc-interaction="onNPCInteraction"
              @end-month="onEndMonth"
              @fast-forward="onFastForward"
            />
          </template>

          <!-- 自主行动结果展示 -->
          <template v-else-if="showingActionResult && actionResult">
            <div class="result-box">
              <p class="result-text">{{ actionResult.consequenceText }}</p>
              <StatDelta :changes="actionResult.statChanges" />
              <p v-if="actionResult.tagAdded" class="tag-notice tag-added">获得标签：{{ actionResult.tagAdded }}</p>
              <p v-if="actionResult.tagRemoved" class="tag-notice tag-removed">失去标签：{{ actionResult.tagRemoved }}</p>
              <button class="btn btn-primary btn-continue" @click="onConfirmActionResult">继续</button>
            </div>
          </template>

          <!-- 事件展示 -->
          <template v-else-if="currentEvent && !showingResult">
            <NarrativeBox
              :speaker="currentEvent.speaker"
              :speaker-title="currentEvent.speakerTitle"
              :text="currentEvent.description"
              :auto-type="true"
            />
            <!-- Mini-game (if event has one) -->
            <MiniGameRouter
              v-if="currentMiniGame && playingMiniGame"
              :config="currentMiniGame"
              @complete="onMiniGameComplete"
            />
            <template v-else>
              <button
                v-if="currentMiniGame && !playingMiniGame"
                class="btn btn-primary btn-minigame"
                @click="playingMiniGame = true"
              >
                开始小游戏
              </button>
              <ChoicePanel
                :choices="choices"
                :disabled="noStamina"
                @choose="onChoose"
              />
            </template>
            <p v-if="noStamina" class="stamina-warning">体力耗尽，无法行动。</p>
          </template>

          <!-- 选择结果展示 -->
          <template v-else-if="showingResult && choiceResult">
            <div class="result-box">
              <p class="result-text">{{ choiceResult.consequenceText }}</p>
              <StatDelta :changes="choiceResult.statChanges" />
              <p v-if="choiceResult.tagAdded" class="tag-notice tag-added">获得标签：{{ choiceResult.tagAdded }}</p>
              <p v-if="choiceResult.tagRemoved" class="tag-notice tag-removed">失去标签：{{ choiceResult.tagRemoved }}</p>
              <p v-if="choiceResult.honorAdded" class="honor-notice">获得荣誉：{{ choiceResult.honorAdded }}</p>
              <button class="btn btn-primary btn-continue" @click="onConfirmResult">继续</button>
            </div>
          </template>

          <!-- 无事件 -->
          <template v-else>
            <div class="idle-text">
              <p>本月暂无特殊事务。</p>
              <p class="hint-text">你可以选择结束本月，进入结算。</p>
              <div class="idle-actions">
                <button class="btn btn-primary" @click="onEndMonth">结束本月</button>
                <button class="btn btn-secondary btn-sm" @click="onQuickMonth" title="自动消耗剩余体力并结束本月">快速度过</button>
              </div>
            </div>
          </template>
        </div>

        <!-- 体力显示 -->
        <div class="stamina-bar">
          <span class="stamina-label">行动点：</span>
          <span
            v-for="i in 10"
            :key="i"
            class="action-dot"
            :class="{ active: i <= time.stamina, used: i > time.stamina }"
          />
        </div>
      </div>

      <!-- 右侧：档案面板 -->
      <div class="stats-panel">
        <div class="panel-title">个人档案</div>

        <!-- 头像区 -->
        <div v-if="avatarImage" class="avatar-section">
          <img class="avatar-display" :src="avatarImage" alt="头像" />
          <div class="avatar-name">{{ playerName }}</div>
        </div>

        <div class="panel-section">
          <div
            v-for="key in statKeys"
            :key="key"
            class="stat-row"
            :class="{
              'stat-row--danger': key === 'risk' && stats[key] >= 70,
              'stat-row--warning': key === 'risk' && stats[key] >= 50 && stats[key] < 70,
              'stat-row--low': key !== 'risk' && stats[key] < 20,
            }"
          >
            <span class="stat-name">{{ STAT_CONFIG[key].label }}</span>
            <div class="stat-bar-track">
              <div
                class="stat-bar-fill"
                :style="{
                  width: stats[key] + '%',
                  background: STAT_CONFIG[key].color,
                }"
              />
            </div>
            <span class="stat-value">{{ stats[key] }}</span>
          </div>
        </div>

        <div class="panel-section">
          <div class="panel-subtitle">当前领导</div>
          <div class="leader-info">
            <span class="leader-name">{{ leader.name }}</span>
            <span class="leader-type">{{ store.currentLeaderTemplate.label }}</span>
          </div>
        </div>

        <div class="panel-section">
          <div class="panel-subtitle">资产</div>
          <div class="asset-info">{{ store.state.player.totalAssets.toFixed(1) }}万</div>
        </div>

        <div class="panel-section">
          <div class="panel-subtitle">时代</div>
          <div class="era-info">{{ store.state.era === 'development' ? '发展优先期' : store.state.era === 'transition' ? '转型阵痛期' : store.state.era === 'anti_corruption' ? '反腐高压期' : store.state.era === 'new_normal' ? '新常态期' : '数字治理期' }}</div>
          <div class="hotword">热词：{{ store.state.policyHotword }}</div>
        </div>

        <div v-if="store.state.currentRoute && store.state.currentRoute !== 'undecided'" class="panel-section">
          <div class="panel-subtitle">人生路线</div>
          <div class="route-label">{{ getRouteLabel(store.state.currentRoute as any) }}</div>
          <div class="route-desc">{{ getRouteDescription(store.state.currentRoute as any) }}</div>
        </div>

        <div class="panel-section">
          <div class="panel-subtitle">口碑标签</div>
          <div class="tags-row">
            <span v-for="tag in store.state.player.hidden.tags" :key="tag" class="tag-badge">{{ tag }}</span>
            <span v-if="store.state.player.hidden.tags.length === 0" class="tag-empty">暂无</span>
          </div>
        </div>

        <!-- 内心世界 (hidden attributes visualization) -->
        <div class="panel-section inner-world">
          <div class="panel-subtitle panel-subtitle--toggle" @click="showInnerWorld = !showInnerWorld">
            内心世界 <span class="toggle-arrow">{{ showInnerWorld ? '▼' : '▶' }}</span>
            <span v-if="store.newGamePlusUnlocks.hiddenStatsVisible" class="ng-plus-badge">数值可见</span>
          </div>
          <div v-if="showInnerWorld" class="inner-hints">
            <!-- NG+ 3rd playthrough: show actual numbers -->
            <template v-if="store.newGamePlusUnlocks.hiddenStatsVisible">
              <div class="inner-hint inner-hint--numeric">
                <span>疲劳</span><span class="hint-val" :class="{ 'hint-danger': store.state.player.hidden.burnout > 50 }">{{ store.state.player.hidden.burnout }}</span>
              </div>
              <div class="inner-hint inner-hint--numeric">
                <span>家庭</span><span class="hint-val" :class="{ 'hint-danger': store.state.player.hidden.family < 30 }">{{ store.state.player.hidden.family }}</span>
              </div>
              <div class="inner-hint inner-hint--numeric">
                <span>心态</span><span class="hint-val">{{ store.state.player.hidden.mentality }}</span>
              </div>
              <div class="inner-hint inner-hint--numeric">
                <span>人脉</span><span class="hint-val">{{ store.state.player.hidden.network }}</span>
              </div>
              <div class="inner-hint inner-hint--numeric">
                <span>组织评分</span><span class="hint-val">{{ store.state.player.hidden.orgScore }}</span>
              </div>
              <div class="inner-hint inner-hint--numeric">
                <span>纪律关注</span><span class="hint-val" :class="{ 'hint-danger': store.state.player.hidden.discipline > 50 }">{{ store.state.player.hidden.discipline }}</span>
              </div>
              <div class="inner-hint inner-hint--numeric">
                <span>派系倾向</span><span class="hint-val">{{ store.state.player.hidden.faction > 0 ? '赵系 +' : store.state.player.hidden.faction < 0 ? '李系 ' : '中立 ' }}{{ store.state.player.hidden.faction }}</span>
              </div>
              <div class="inner-hint inner-hint--numeric">
                <span>运气</span><span class="hint-val">{{ store.state.player.hidden.luck }}</span>
              </div>
            </template>
            <!-- Default: vague text hints -->
            <template v-else>
              <div class="inner-hint" v-if="store.state.player.hidden.burnout > 50">你感到身心俱疲。</div>
              <div class="inner-hint" v-else-if="store.state.player.hidden.burnout > 25">工作压力有些大。</div>
              <div class="inner-hint" v-else>精力充沛，状态不错。</div>
              <div class="inner-hint" v-if="store.state.player.hidden.family < 30">家庭关系亮起了红灯。</div>
              <div class="inner-hint" v-else-if="store.state.player.hidden.family < 50">家人偶有怨言。</div>
              <div class="inner-hint" v-else>家庭和睦。</div>
              <div class="inner-hint" v-if="store.state.player.hidden.mentality > 70">斗志昂扬，想要更上一层楼。</div>
              <div class="inner-hint" v-else-if="store.state.player.hidden.mentality < 30">有些迷茫，不知道继续拼是否值得。</div>
              <div class="inner-hint" v-if="store.state.player.hidden.network > 50">人脉广泛，消息灵通。</div>
              <div class="inner-hint" v-else-if="store.state.player.hidden.network < 20">朋友不多，消息闭塞。</div>
              <div class="inner-hint" v-if="Math.abs(store.state.player.hidden.faction) > 40">你已经深度卷入了派系之争。</div>
            </template>
          </div>
        </div>

        <!-- Project Progress -->
        <div v-if="store.state.currentProject && !store.state.currentProject.completed && !store.state.currentProject.failed" class="panel-section project-section">
          <div class="panel-subtitle">📊 专项任务</div>
          <div class="project-name">{{ store.state.currentProject.name }}</div>
          <div class="project-bar-track">
            <div class="project-bar-fill" :style="{ width: getProjectProgress(store.state.currentProject) + '%' }"></div>
          </div>
          <div class="project-meta">
            <span>进度 {{ getProjectProgress(store.state.currentProject) }}%</span>
            <span>剩余 {{ getProjectRemainingMonths(store.state.currentProject, store.state.player.totalMonths) }} 月</span>
          </div>
        </div>

        <!-- Rumor Panel -->
        <RumorPanel
          v-if="store.state.rumors.length > 0"
          :rumors="store.state.rumors"
          @verify="onVerifyRumor"
        />
        <div v-if="rumorVerifyResult" class="rumor-toast">{{ rumorVerifyResult }}</div>

        <!-- Mentor Chat Button -->
        <button class="btn-mentor" @click="showMentorChat = !showMentorChat">
          👴 找老王聊聊
        </button>

        <!-- Mentor Chat (inline in sidebar) -->
        <MentorChat
          v-if="showMentorChat"
          :state="store.state"
          :ai-config="settingsStore.aiConfig"
          @close="showMentorChat = false"
        />
      </div>
    </div>

    <!-- 底部栏 -->
    <footer class="game-footer">
      <button class="btn btn-secondary btn-sm" @click="showSaveModal = true">存档</button>
      <button class="btn btn-secondary btn-sm" @click="store.setPhase('settings')">设置</button>
      <button class="btn btn-secondary btn-sm" @click="showRulesModal = true">说明</button>
      <button class="btn btn-secondary btn-sm" @click="showRelationshipWeb = true">人脉</button>
      <button class="btn btn-secondary btn-sm" @click="showDiary = true" :disabled="diaryEntries.length === 0">日记</button>
      <button class="btn btn-secondary btn-sm" @click="showHomeConfirm = true">主页</button>
      <span class="footer-info">工龄 {{ store.state.player.totalYears }}年 | 第{{ store.state.player.totalMonths }}个月</span>
    </footer>

    <SaveLoadModal
      :show="showSaveModal"
      mode="save"
      @close="showSaveModal = false"
      @done="showSaveModal = false"
    />
    <GameRulesModal :show="showRulesModal" @close="showRulesModal = false" />
    <Modal title="人脉图谱" :show="showRelationshipWeb" @close="showRelationshipWeb = false">
      <RelationshipWeb :state="store.state" />
      <template #footer>
        <button class="btn btn-secondary" @click="showRelationshipWeb = false">关闭</button>
      </template>
    </Modal>

    <!-- 日记弹窗 -->
    <Modal title="工作日记" :show="showDiary" @close="showDiary = false">
      <div class="diary-list" v-if="diaryEntries.length > 0">
        <div v-for="entry in diaryEntries" :key="entry.totalMonths" class="diary-entry" :class="'mood-' + entry.mood">
          <div class="diary-date">{{ entry.year }}年{{ entry.month }}月</div>
          <div class="diary-content">{{ entry.content }}</div>
        </div>
      </div>
      <div v-else class="diary-empty">还没有日记记录。</div>
      <template #footer>
        <button class="btn btn-secondary" @click="showDiary = false">关闭</button>
      </template>
    </Modal>

    <!-- 回主页确认对话框 -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showHomeConfirm" class="modal-overlay" @click.self="showHomeConfirm = false">
          <div class="confirm-card paper-card-formal">
            <div class="confirm-body">
              <p class="confirm-text">确定返回主页吗？未保存的进度将丢失。</p>
            </div>
            <div class="confirm-actions">
              <button class="btn btn-secondary" @click="showHomeConfirm = false">取消</button>
              <button class="btn btn-primary" @click="goHome">确定</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.game-wrapper {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background:
    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,115,85,0.02) 2px, rgba(139,115,85,0.02) 4px),
    linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 50%, #3D2B1F 100%);
  padding: var(--space-3);
}

.topbar {
  background: var(--color-primary);
  color: var(--color-paper);
  font-family: var(--font-headline);
  padding: 0 var(--space-6);
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 3px solid var(--color-gold);
  flex-shrink: 0;
}
.topbar-org { font-size: 22px; letter-spacing: 2px; }
.topbar-info { font-size: 18px; display: flex; gap: 24px; opacity: 0.9; }

.game-main {
  display: grid;
  grid-template-columns: 1fr var(--sidebar-width);
  gap: var(--space-4);
  margin-top: var(--space-3);
  flex: 1;
  min-height: 0;
}

.document-area { display: flex; flex-direction: column; overflow: hidden; }
.doc-header { padding: var(--space-4) var(--space-6) var(--space-3); }
.doc-number { font-family: var(--font-body); font-size: 17px; color: var(--color-ink-light); }
.doc-title { font-family: var(--font-formal); font-size: 26px; color: var(--color-ink); font-weight: 700; margin-top: var(--space-2); letter-spacing: 1px; }
.doc-rule { height: 2px; background: var(--color-primary); margin: 0 var(--space-6); }

.narrative-area { flex: 1; padding: var(--space-6); overflow-y: auto; font-family: var(--font-body); font-size: 20px; color: var(--color-ink); line-height: 1.85; }

.result-box {
  animation: fadeIn 0.35s ease-out;
}
.result-text {
  font-size: 20px;
  line-height: 1.85;
  margin-bottom: var(--space-4);
  padding: var(--space-4) var(--space-5);
  background: var(--color-paper-warm);
  border-left: 4px solid var(--color-gold);
  border-right: 1px solid var(--color-border-light);
  border-top: 1px solid var(--color-border-light);
  border-bottom: 1px solid var(--color-border-light);
  position: relative;
}
.result-text::before {
  content: '处理结果';
  position: absolute;
  top: -1px;
  right: var(--space-3);
  font-family: var(--font-headline);
  font-size: 11px;
  letter-spacing: 2px;
  color: var(--color-gold);
  background: var(--color-paper-warm);
  padding: 0 var(--space-2);
  transform: translateY(-50%);
  border: 1px solid var(--color-gold);
}
.btn-continue { margin-top: var(--space-4); }
.tag-notice { font-size: 18px; padding: var(--space-1) var(--space-2); margin-top: var(--space-2); }
.tag-added { color: #2E7D32; }
.tag-removed { color: #CC0000; }
.honor-notice { color: var(--color-gold); font-size: 18px; margin-top: var(--space-2); }

.idle-text { text-align: center; padding: var(--space-8) 0; color: var(--color-ink-light); }
.hint-text { font-size: 18px; color: var(--color-ink-faint); margin: var(--space-3) 0 var(--space-6); }

.stamina-warning { color: var(--color-primary); font-size: 18px; text-align: center; padding: var(--space-2); background: rgba(204, 0, 0, 0.05); }

.btn-minigame { margin: var(--space-3) 0; width: 100%; }

.btn-mentor {
  display: block;
  width: 100%;
  padding: var(--space-2) var(--space-3);
  margin-top: var(--space-3);
  font-family: var(--font-ui);
  font-size: 13px;
  background: var(--color-paper-warm);
  border: 1px dashed var(--color-gold);
  color: var(--color-gold);
  cursor: pointer;
  text-align: center;
  transition: all var(--transition-fast);
}
.btn-mentor:hover { background: var(--color-gold-pale); }

.unlock-notification {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  margin-bottom: var(--space-3);
  background: var(--color-gold-pale);
  border: 2px solid var(--color-gold);
  animation: fadeIn 0.3s ease;
}
.unlock-icon { font-size: 20px; }
.unlock-text { flex: 1; font-family: var(--font-body); font-size: 14px; color: var(--color-ink); }
.unlock-text strong { display: block; margin-bottom: 2px; }
.unlock-name { display: inline-block; margin-right: var(--space-2); padding: 1px 6px; background: var(--color-paper-white); border: 1px solid var(--color-border-light); font-size: 12px; }
.unlock-dismiss { font-family: var(--font-ui); font-size: 12px; padding: 4px 12px; background: var(--color-gold); color: white; border: none; cursor: pointer; }
.unlock-dismiss:hover { background: var(--color-gold-light); }
@keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }

.route-label { font-family: var(--font-ui); font-size: 14px; color: var(--color-gold); font-weight: bold; margin-bottom: 2px; }
.route-desc { font-family: var(--font-body); font-size: 12px; color: var(--color-ink-light); line-height: 1.6; }

.project-section { background: var(--color-paper-warm); padding: var(--space-3); border: 1px solid var(--color-border-light); margin-top: var(--space-3); }
.project-name { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink); margin-bottom: var(--space-2); }
.project-bar-track { height: 8px; background: var(--color-paper-aged); border-radius: 4px; overflow: hidden; margin-bottom: var(--space-1); }
.project-bar-fill { height: 100%; background: var(--color-stat-achievement); border-radius: 4px; transition: width 0.3s ease; }
.project-meta { display: flex; justify-content: space-between; font-family: var(--font-number); font-size: 11px; color: var(--color-ink-faint); }

.stamina-bar { padding: var(--space-3) var(--space-6); border-top: 1px solid var(--color-border-light); display: flex; align-items: center; gap: var(--space-1); background: var(--color-paper-warm); flex-wrap: wrap; }
.stamina-label { font-family: var(--font-body); font-size: 18px; color: var(--color-ink-secondary); margin-right: var(--space-1); }

.stats-panel {
  background: var(--color-paper);
  border: 1px solid var(--color-border-strong);
  border-top: 6px solid var(--color-ink);
  box-shadow: var(--shadow-paper-lg);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.panel-title {
  font-family: var(--font-headline);
  font-size: 17px;
  letter-spacing: 4px;
  color: var(--color-ink);
  padding: var(--space-2) var(--space-4);
  border-bottom: 2px solid var(--color-ink);
  text-align: center;
  flex-shrink: 0;
}

/* 头像区 */
.avatar-section { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-4); border-bottom: 1px solid var(--color-border-light); flex-shrink: 0; }
.avatar-display { width: 48px; height: 60px; flex-shrink: 0; }
.avatar-display :deep(svg) { width: 100%; height: 100%; }
.avatar-name { font-family: var(--font-headline); font-size: 17px; color: var(--color-ink); letter-spacing: 2px; }

.panel-section { padding: var(--space-2) var(--space-4); border-bottom: 1px solid var(--color-border-light); }
.panel-subtitle {
  font-family: var(--font-headline);
  font-size: 13px;
  color: var(--color-ink-faint);
  letter-spacing: 3px;
  margin-bottom: var(--space-1);
  text-transform: uppercase;
}
.panel-subtitle--toggle {
  cursor: pointer;
  user-select: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0;
}
.panel-subtitle--toggle:hover {
  color: var(--color-ink-light);
}
.toggle-arrow {
  font-size: 10px;
  opacity: 0.7;
}

/* Stat rows — compact, readable */
.stat-row {
  display: grid;
  grid-template-columns: 52px 1fr 32px;
  align-items: center;
  gap: var(--space-2);
  padding: 3px 0;
}
.stat-name {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.stat-value {
  font-family: var(--font-number);
  font-size: 14px;
  font-weight: 700;
  color: var(--color-ink);
  text-align: right;
}

/* Stat row status indicators */
.stat-row--danger {
  background: rgba(204, 0, 0, 0.06);
  margin: 0 calc(-1 * var(--space-4));
  padding: 3px var(--space-4);
  border-left: 3px solid var(--color-primary);
  animation: dangerPulse 2s ease-in-out infinite;
}
.stat-row--danger .stat-value { color: var(--color-primary); }
.stat-row--warning {
  background: rgba(230, 81, 0, 0.05);
  margin: 0 calc(-1 * var(--space-4));
  padding: 3px var(--space-4);
  border-left: 3px solid var(--color-warning);
}
.stat-row--warning .stat-value { color: var(--color-warning); }
.stat-row--low .stat-value { color: var(--color-ink-faint); }
@keyframes dangerPulse {
  0%, 100% { background: rgba(204, 0, 0, 0.06); }
  50%       { background: rgba(204, 0, 0, 0.12); }
}

.leader-info { display: flex; justify-content: space-between; align-items: center; }
.leader-name { font-family: var(--font-body); font-size: 19px; color: var(--color-ink); }
.leader-type { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink-light); background: var(--color-paper-warm); padding: 2px 8px; }
.asset-info { font-family: var(--font-number); font-size: 22px; color: var(--color-gold); font-weight: 700; }
.era-info { font-family: var(--font-body); font-size: 18px; color: var(--color-ink); }
.hotword { font-size: 16px; color: var(--color-primary); margin-top: 2px; }

.tags-row { display: flex; flex-wrap: wrap; gap: 4px; }
.tag-badge { font-size: 16px; padding: 2px 8px; background: var(--color-paper-warm); border: 1px solid var(--color-border-light); color: var(--color-ink-secondary); }
.tag-empty { font-size: 16px; color: var(--color-ink-faint); }

.game-footer { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-4); margin-top: var(--space-3); }
.game-footer .btn-secondary { color: var(--color-paper); border-color: rgba(245, 240, 232, 0.4); background: rgba(255, 255, 255, 0.1); }
.game-footer .btn-secondary:hover { color: var(--color-gold-light); border-color: var(--color-gold-light); background: rgba(255, 255, 255, 0.2); }
.btn-sm { padding: var(--space-2) var(--space-4); font-size: 17px; }
.footer-info { font-family: var(--font-body); font-size: 17px; color: var(--color-paper-aged); margin-left: auto; }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 1000; }
.confirm-card { max-width: 360px; width: 90%; }
.confirm-body { padding: var(--space-6); }
.confirm-text { font-family: var(--font-body); font-size: 18px; color: var(--color-ink); text-align: center; line-height: 1.8; }
.confirm-actions { padding: var(--space-4) var(--space-6); border-top: 1px solid var(--color-border-light); display: flex; justify-content: center; gap: var(--space-4); }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  /* Stack vertically: stats panel compact at top, document below */
  .game-main {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }
  /* Stats panel: compact horizontal scroll on mobile */
  .stats-panel {
    order: -1;
    overflow-x: auto;
    overflow-y: visible;
    border-top-width: 4px;
  }
  .panel-title { padding: var(--space-1) var(--space-3); font-size: 14px; }
  .avatar-section { padding: var(--space-1) var(--space-3); }
  .avatar-display { width: 36px; height: 44px; }
  .avatar-name { font-size: 14px; }

  /* On mobile, show stat grid as 2 columns for compactness */
  .panel-section { padding: var(--space-1) var(--space-3); }
  .stat-row {
    grid-template-columns: 44px 1fr 26px;
    gap: var(--space-1);
    padding: 2px 0;
  }
  .stat-name { font-size: 12px; }
  .stat-value { font-size: 12px; }
  .stat-bar-track { height: 7px; }
  .panel-subtitle { font-size: 11px; }

  /* Topbar compact */
  .topbar-org { font-size: 13px; letter-spacing: 1px; }
  .topbar-info { font-size: 12px; gap: var(--space-1); }

  /* Footer: wrap with min touch targets */
  .game-footer { flex-wrap: wrap; gap: var(--space-1); padding: var(--space-2) var(--space-2); }
  .game-footer .btn-sm { padding: var(--space-2) var(--space-3); font-size: 13px; min-height: 36px; }
  .footer-info { font-size: 13px; width: 100%; text-align: center; margin-left: 0; }

  /* Document area */
  .doc-header { padding: var(--space-3) var(--space-3) var(--space-2); }
  .doc-title { font-size: 18px; }
  .narrative-area { padding: var(--space-3); font-size: 17px; }

  /* Tutorial banner compact */
  .tutorial-banner { font-size: 13px; padding: var(--space-2) var(--space-3); }

  /* Inner world hidden on mobile to save space */
  .inner-world { display: none; }
}

@media (max-width: 480px) {
  .topbar { padding: 0 var(--space-3); }
  .topbar-org { font-size: 12px; }
  .topbar-info { font-size: 11px; flex-direction: column; gap: 0; align-items: flex-end; line-height: 1.3; }
  .doc-title { font-size: 16px; }
  .narrative-area { font-size: 16px; }
}

/* AI事件生成loading */
.generating-event {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-8) var(--space-4);
  animation: fadeIn 0.3s ease-out;
}
.generating-stamp {
  margin-bottom: var(--space-4);
  animation: stampPulse 2s ease-in-out infinite;
}
.stamp-circle {
  width: 72px;
  height: 72px;
  border: 3px solid var(--color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  animation: stampSpin 8s linear infinite;
}
.stamp-text {
  font-family: var(--font-headline);
  font-size: 32px;
  color: var(--color-primary);
  letter-spacing: 0;
}
.generating-lines {
  text-align: center;
  margin-bottom: var(--space-4);
}
.generating-title {
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-ink);
  letter-spacing: 2px;
  margin-bottom: 4px;
}
.generating-hint {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-light);
}
.generating-dots {
  display: flex;
  gap: 8px;
}
.generating-dots .dot {
  width: 8px;
  height: 8px;
  background: var(--color-primary);
  border-radius: 50%;
  opacity: 0.3;
  animation: dotBounce 1.4s ease-in-out infinite;
}
.generating-dots .dot:nth-child(2) {
  animation-delay: 0.2s;
}
.generating-dots .dot:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes stampPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
@keyframes stampSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes dotBounce {
  0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-6px); }
}

/* === 日记 === */
.diary-list {
  max-height: 400px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.diary-entry {
  padding: var(--space-3);
  border-left: 3px solid var(--color-ink-light);
  background: rgba(0, 0, 0, 0.02);
}
.diary-entry.mood-positive { border-left-color: #4CAF50; }
.diary-entry.mood-negative { border-left-color: #E53935; }
.diary-entry.mood-reflective { border-left-color: #FF9800; }
.diary-date {
  font-size: 13px;
  color: var(--color-ink-light);
  margin-bottom: var(--space-1);
  font-family: var(--font-number);
}
.diary-content {
  font-size: 15px;
  line-height: 1.8;
  color: var(--color-ink-secondary);
}
.diary-empty {
  text-align: center;
  color: var(--color-ink-light);
  padding: var(--space-6);
}

/* === 快速度过 === */
.idle-actions {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

/* === 内心世界 === */
.inner-hints {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: var(--space-1);
}
.inner-hint {
  font-size: 13px;
  color: var(--color-ink-light);
  line-height: 1.5;
  padding: 2px 0 2px var(--space-2);
  border-left: 2px solid var(--color-border-mid);
  font-style: italic;
}
.inner-hint--numeric {
  display: flex;
  justify-content: space-between;
  font-style: normal;
  font-size: 12px;
  padding: 3px var(--space-2);
  border-left-color: var(--color-accent);
}
.hint-val { font-weight: 600; font-family: var(--font-mono, monospace); }
.hint-danger { color: var(--color-red); }
.ng-plus-badge {
  font-size: 10px;
  background: var(--color-gold, #c59a3e);
  color: white;
  padding: 1px 6px;
  border-radius: 3px;
  margin-left: 6px;
  font-weight: 500;
}

/* === 新手引导 — 红头公文风格提示条 === */
.tutorial-banner {
  background: var(--color-gold-pale);
  border-bottom: 2px solid var(--color-gold);
  border-top: 2px solid var(--color-gold);
  padding: var(--space-2) var(--space-4);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  animation: tutorialSlideIn 0.4s ease-out;
  flex-shrink: 0;
  position: relative;
}
.tutorial-banner::before {
  content: '📋';
  font-size: 16px;
  flex-shrink: 0;
}
.tutorial-text {
  flex: 1;
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-ink-secondary);
}
.tutorial-dismiss {
  background: var(--color-gold);
  border: none;
  color: white;
  padding: 4px 14px;
  font-family: var(--font-ui);
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}
.tutorial-dismiss:hover {
  background: var(--color-gold-light);
  transform: translateY(-1px);
}
@keyframes tutorialSlideIn {
  from { opacity: 0; max-height: 0; padding-top: 0; padding-bottom: 0; }
  to   { opacity: 1; max-height: 80px; }
}

/* === 谣言核实反馈 === */
.rumor-toast {
  background: var(--color-paper);
  border: 1px solid var(--color-border-mid);
  padding: var(--space-2) var(--space-3);
  font-size: 14px;
  color: var(--color-ink-secondary);
  text-align: center;
  animation: fade-in 0.3s ease-out;
}
</style>
