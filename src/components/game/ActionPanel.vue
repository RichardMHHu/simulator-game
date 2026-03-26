<script setup lang="ts">
import { computed } from 'vue'
import type { VoluntaryAction } from '../../types/actions'
import type { GameState, StatKey } from '../../types/game'
import { STAT_CONFIG } from '../../types/game'
import { isActionLocked, getActionCooldownRemaining, getActionRemainingUses, getActionUnlockHint } from '../../core/ActionSystem'
import { getAvailableInteractions } from '../../core/NPCInteractionSystem'
import { getRelationshipLabel } from '../../core/NPCSystem'
import type { NPCInteractionDef } from '../../data/npcInteractions'

const props = defineProps<{
  actions: VoluntaryAction[]
  state: GameState
  stamina: number
}>()

const emit = defineEmits<{
  handleEvent: []
  selectAction: [actionId: string]
  npcInteraction: [npcId: string, interactionType: string]
  endMonth: []
  fastForward: []
}>()

const careerActions = computed(() => props.actions.filter(a => a.category === 'career'))
const socialActions = computed(() => props.actions.filter(a => a.category === 'social'))
const personalActions = computed(() => props.actions.filter(a => a.category === 'personal'))

function isLocked(action: VoluntaryAction): boolean {
  return isActionLocked(action, props.state)
}

function cooldown(action: VoluntaryAction): number {
  return getActionCooldownRemaining(action, props.state, props.state.actionUsage)
}

function remaining(action: VoluntaryAction): number {
  return getActionRemainingUses(action, props.state.actionUsage)
}

function isDisabled(action: VoluntaryAction): boolean {
  if (isLocked(action)) return true
  if (cooldown(action) > 0) return true
  if (remaining(action) <= 0) return true
  if (props.stamina < action.staminaCost) return true
  return false
}

function unlockHint(action: VoluntaryAction): string {
  return getActionUnlockHint(action)
}

function statusText(action: VoluntaryAction): string {
  if (isLocked(action)) return '🔒 未解锁'
  const cd = cooldown(action)
  if (cd > 0) return `⏳ 冷却${cd}月`
  const rem = remaining(action)
  if (rem <= 0) return '✗ 本月已用完'
  return `可用${rem}次`
}

function effectPreview(action: VoluntaryAction): string {
  const effects = action.fixedEffects?.stats ?? action.roll?.successEffects?.stats
  if (!effects) return ''
  return Object.entries(effects)
    .filter(([, v]) => v !== 0 && v !== undefined)
    .slice(0, 4)
    .map(([k, v]) => {
      const cfg = STAT_CONFIG[k as StatKey]
      if (!cfg) return ''
      const arrow = (k === 'risk') ? (v! > 0 ? '↑' : '↓') : (v! > 0 ? '↑' : '↓')
      return `${cfg.label}${arrow}`
    })
    .filter(Boolean)
    .join(' ')
}

const CATEGORY_LABELS: Record<string, string> = {
  career: '💼 事业类',
  social: '👥 社交类',
  personal: '🧘 个人类',
}

// NPC互动
interface NPCWithInteractions {
  npcId: string
  npcName: string
  relationship: number
  relationLabel: string
  interactions: NPCInteractionDef[]
}

const npcInteractions = computed<NPCWithInteractions[]>(() => {
  const activeNpcs = props.state.npcs.filter(n => n.isActive)
  const result: NPCWithInteractions[] = []
  for (const npc of activeNpcs) {
    const available = getAvailableInteractions(npc, props.state)
    if (available.length > 0) {
      result.push({
        npcId: npc.templateId,
        npcName: npc.name,
        relationship: npc.relationship,
        relationLabel: getRelationshipLabel(npc.relationship),
        interactions: available,
      })
    }
  }
  return result
})

function npcInteractionDisabled(def: NPCInteractionDef): boolean {
  return props.stamina < def.staminaCost
}
</script>

<template>
  <div class="action-panel">
    <div class="action-header">
      <h3 class="action-title">本月工作安排</h3>
      <div class="stamina-display">
        剩余行动点：<strong>{{ stamina }}</strong>/10
      </div>
    </div>

    <!-- 处理公务按钮 -->
    <button class="btn-event" @click="emit('handleEvent')">
      <span class="btn-event-icon">📄</span>
      <span class="btn-event-text">
        <span class="btn-event-main">处理公务</span>
        <span class="btn-event-sub">处理下一件随机事件</span>
      </span>
      <span class="btn-event-arrow">→</span>
    </button>

    <div class="action-divider">
      <span>或选择主动行动</span>
    </div>

    <!-- 行动分组 -->
    <template v-for="(group, key) in { career: careerActions, social: socialActions, personal: personalActions }" :key="key">
      <div v-if="group.length > 0" class="action-group">
        <div class="group-label">{{ CATEGORY_LABELS[key] }}</div>
        <div class="action-grid">
          <button
            v-for="action in group"
            :key="action.id"
            class="action-btn"
            :class="{ disabled: isDisabled(action), locked: isLocked(action) }"
            :disabled="isDisabled(action)"
            @click="emit('selectAction', action.id)"
          >
            <div class="action-btn-header">
              <span class="action-icon">{{ action.icon ?? '·' }}</span>
              <span class="action-name">{{ action.name }}</span>
            </div>
            <span class="action-desc">{{ action.description }}</span>
            <div class="action-btn-footer">
              <span v-if="!isLocked(action)" class="action-effects">{{ effectPreview(action) }}</span>
              <span v-else class="action-unlock-hint">{{ unlockHint(action) }}</span>
              <span class="action-status" :class="{ warn: isDisabled(action) }">{{ statusText(action) }}</span>
            </div>
          </button>
        </div>
      </div>
    </template>

    <!-- NPC互动 -->
    <div v-if="npcInteractions.length > 0" class="action-group">
      <div class="group-label">👤 同事互动</div>
      <div class="npc-interaction-list">
        <div v-for="npcInfo in npcInteractions" :key="npcInfo.npcId" class="npc-row">
          <div class="npc-row-header">
            <span class="npc-row-name">{{ npcInfo.npcName }}</span>
            <span
              class="npc-row-relation"
              :class="npcInfo.relationship >= 0 ? 'relation-positive' : 'relation-negative'"
            >
              {{ npcInfo.relationLabel }} ({{ npcInfo.relationship > 0 ? '+' : '' }}{{ npcInfo.relationship }})
            </span>
          </div>
          <div class="npc-row-actions">
            <button
              v-for="inter in npcInfo.interactions"
              :key="inter.type"
              class="npc-action-btn"
              :class="{ disabled: npcInteractionDisabled(inter) }"
              :disabled="npcInteractionDisabled(inter)"
              @click="emit('npcInteraction', npcInfo.npcId, inter.type)"
            >
              <span class="npc-action-icon">{{ inter.icon }}</span>
              <span class="npc-action-name">{{ inter.name }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 结束本月 / 快进 -->
    <div class="action-footer">
      <button class="btn btn-secondary" @click="emit('endMonth')">提前结束本月</button>
      <button class="btn btn-fast-forward" @click="emit('fastForward')" title="随机处理剩余事件，跳过本月">
        ⏩ 快进本月
      </button>
    </div>
  </div>
</template>

<style scoped>
.action-panel {
  animation: fadeIn 0.3s ease-out;
}
.action-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-4);
}
.action-title {
  font-family: var(--font-headline);
  font-size: 22px;
  color: var(--color-ink);
  letter-spacing: 2px;
}
.stamina-display {
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink-secondary);
}
.stamina-display strong {
  color: var(--color-primary);
  font-size: 20px;
}

.btn-event {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-4);
  background: var(--color-paper-warm);
  border: 2px solid var(--color-primary);
  cursor: pointer;
  transition: all 0.2s;
}
.btn-event:hover {
  background: rgba(204, 0, 0, 0.05);
  border-color: var(--color-primary);
  transform: translateY(-1px);
}
.btn-event-icon {
  font-size: 28px;
}
.btn-event-text {
  display: flex;
  flex-direction: column;
  text-align: left;
  flex: 1;
}
.btn-event-main {
  font-family: var(--font-headline);
  font-size: 19px;
  color: var(--color-ink);
  letter-spacing: 1px;
}
.btn-event-sub {
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--color-ink-light);
  margin-top: 2px;
}
.btn-event-arrow {
  font-size: 20px;
  color: var(--color-primary);
  opacity: 0.6;
}

.action-divider {
  text-align: center;
  margin: var(--space-4) 0;
  position: relative;
}
.action-divider::before,
.action-divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 30%;
  height: 1px;
  background: var(--color-border-light);
}
.action-divider::before { left: 0; }
.action-divider::after { right: 0; }
.action-divider span {
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--color-ink-light);
  padding: 0 var(--space-3);
  background: var(--color-paper);
}

.action-group {
  margin-bottom: var(--space-4);
}
.group-label {
  font-family: var(--font-headline);
  font-size: 15px;
  color: var(--color-ink-light);
  letter-spacing: 3px;
  margin-bottom: var(--space-2);
  padding-left: 2px;
}
.action-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--space-3);
}
.action-btn {
  display: flex;
  flex-direction: column;
  padding: var(--space-3) var(--space-4);
  min-height: 110px;
  background: var(--color-paper);
  border: 1px solid var(--color-border-light);
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
}
.action-btn:hover:not(.disabled) {
  border-color: var(--color-gold);
  background: var(--color-paper-warm);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}
.action-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.action-btn.locked {
  opacity: 0.5;
  background: var(--color-paper-aged);
}
.action-btn-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.action-icon {
  font-size: 22px;
  line-height: 1;
}
.action-name {
  font-family: var(--font-headline);
  font-size: 17px;
  color: var(--color-ink);
  letter-spacing: 1px;
}
.action-desc {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-light);
  line-height: 1.4;
  flex: 1;
}
.action-btn-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px dashed var(--color-border-light);
}
.action-effects {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-secondary);
  letter-spacing: 0.5px;
}

.action-unlock-hint {
  font-family: var(--font-body);
  font-size: 12px;
  color: var(--color-ink-faint);
  font-style: italic;
}
.action-status {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-faint);
}
.action-status.warn {
  color: var(--color-primary);
}

.action-footer {
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border-light);
  display: flex;
  justify-content: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.btn-fast-forward {
  background: transparent;
  color: var(--color-ink-light);
  border: 1px solid var(--color-border-mid);
  font-family: var(--font-body);
  font-size: 15px;
  letter-spacing: 1px;
  padding: 8px 16px;
  cursor: pointer;
  transition: all 0.2s;
  border-radius: 2px;
}
.btn-fast-forward:hover {
  background: var(--color-paper-warm);
  border-color: var(--color-ink-light);
  color: var(--color-ink);
}

/* NPC互动 */
.npc-interaction-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.npc-row {
  border: 1px solid var(--color-border-light);
  padding: var(--space-2) var(--space-3);
  background: var(--color-paper);
}
.npc-row-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-2);
}
.npc-row-name {
  font-family: var(--font-headline);
  font-size: 15px;
  color: var(--color-ink);
}
.npc-row-relation {
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
}
.relation-positive { color: var(--color-stat-health); }
.relation-negative { color: var(--color-stat-political); }
.npc-row-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.npc-action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-secondary);
  transition: all 0.15s;
}
.npc-action-btn:hover:not(.disabled) {
  border-color: var(--color-gold);
  color: var(--color-ink);
  background: rgba(184, 134, 11, 0.06);
}
.npc-action-btn.disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.npc-action-icon {
  font-size: 16px;
}
.npc-action-name {
  font-size: 14px;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
