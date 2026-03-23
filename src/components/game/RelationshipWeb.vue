<script setup lang="ts">
import { computed, ref } from 'vue'
import type { GameState } from '../../types/game'
import { getNPCTemplate, getRelationshipLabel } from '../../core/NPCSystem'
import { getRankById } from '../../data/ranks'

const props = defineProps<{
  state: GameState
}>()

const selectedNpcId = ref<string | null>(null)

const playerRank = computed(() => getRankById(props.state.player.rankId))

// SVG布局参数
const cx = 300
const cy = 220
const radius = 150

interface NodeInfo {
  id: string
  name: string
  x: number
  y: number
  relation: number
  relationLabel: string
  personality: string
  personalityLabel: string
  rankName: string
  specialAbility: string
  isActive: boolean
}

const PERSONALITY_LABELS: Record<string, string> = {
  ambitious: '拼命三郎',
  social_butterfly: '百灵鸟',
  veteran: '老油条',
  connected: '关系硬',
  writer: '材料圣手',
  schemer: '笑面虎',
  principled: '铁面无私',
  zen: '佛系青年',
}

const RANK_NAMES: Record<number, string> = {
  1: '科员', 2: '四级主任科员', 3: '副科长', 4: '科长',
  5: '副处长', 6: '处长', 7: '副厅长',
}

const npcNodes = computed<NodeInfo[]>(() => {
  const all = props.state.npcs
  return all.map((npc, i) => {
    const angle = (i / all.length) * Math.PI * 2 - Math.PI / 2
    const r = npc.isActive ? radius : radius + 40
    const template = getNPCTemplate(npc.templateId)
    return {
      id: npc.templateId,
      name: npc.name,
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
      relation: npc.relationship,
      relationLabel: getRelationshipLabel(npc.relationship),
      personality: template?.personality ?? '',
      personalityLabel: PERSONALITY_LABELS[template?.personality ?? ''] ?? '',
      rankName: RANK_NAMES[npc.currentRankLevel] ?? '科员',
      specialAbility: template?.specialAbility ?? '',
      isActive: npc.isActive,
    }
  })
})

// 领导节点
const leaderNode = computed(() => ({
  name: props.state.leader.name,
  x: cx,
  y: cy - radius - 50,
  impression: props.state.player.stats.impression,
}))

// 派系信息
const factions = computed(() => props.state.factions)
const playerFaction = computed(() => props.state.player.hidden.faction)

function getEdgeColor(relation: number): string {
  if (relation >= 60) return '#2E7D32'
  if (relation >= 30) return '#66BB6A'
  if (relation >= 0) return '#9E9E9E'
  if (relation >= -30) return '#EF9A9A'
  return '#C62828'
}

function getEdgeWidth(relation: number): number {
  return Math.max(1, Math.abs(relation) / 25)
}

function selectNpc(id: string) {
  selectedNpcId.value = selectedNpcId.value === id ? null : id
}

const selectedNode = computed(() =>
  npcNodes.value.find(n => n.id === selectedNpcId.value) ?? null
)
</script>

<template>
  <div class="relationship-web">
    <div class="web-header">
      <h3 class="web-title">人脉图谱</h3>
      <div class="faction-legend">
        <span class="faction-tag faction-a">{{ factions.a.name }} {{ factions.a.power }}%</span>
        <span class="faction-divider">|</span>
        <span class="faction-tag faction-b">{{ factions.b.name }} {{ factions.b.power }}%</span>
        <span class="faction-self">
          你的倾向：{{ playerFaction > 10 ? factions.b.name : playerFaction < -10 ? factions.a.name : '中立' }}
        </span>
      </div>
    </div>

    <svg :viewBox="`0 0 600 440`" class="web-svg">
      <!-- 派系背景 -->
      <rect x="0" y="0" width="300" height="440" fill="rgba(30,60,120,0.04)" />
      <rect x="300" y="0" width="300" height="440" fill="rgba(120,30,30,0.04)" />
      <text x="60" y="420" class="svg-faction-label" fill="rgba(30,60,120,0.15)">{{ factions.a.name }}</text>
      <text x="500" y="420" class="svg-faction-label" fill="rgba(120,30,30,0.15)">{{ factions.b.name }}</text>

      <!-- 领导→玩家连线 -->
      <line
        :x1="leaderNode.x" :y1="leaderNode.y + 16"
        :x2="cx" :y2="cy - 20"
        :stroke="getEdgeColor(leaderNode.impression)"
        :stroke-width="getEdgeWidth(leaderNode.impression)"
        stroke-dasharray="4,3"
        opacity="0.6"
      />

      <!-- NPC→玩家连线 -->
      <line
        v-for="node in npcNodes"
        :key="'edge-' + node.id"
        :x1="node.x" :y1="node.y"
        :x2="cx" :y2="cy"
        :stroke="getEdgeColor(node.relation)"
        :stroke-width="getEdgeWidth(node.relation)"
        :opacity="node.isActive ? 0.6 : 0.2"
      />

      <!-- 领导节点 -->
      <g class="node-leader">
        <circle :cx="leaderNode.x" :cy="leaderNode.y" r="22" fill="#CC0000" opacity="0.15" />
        <circle :cx="leaderNode.x" :cy="leaderNode.y" r="18" fill="none" stroke="#CC0000" stroke-width="2" />
        <text :x="leaderNode.x" :y="leaderNode.y + 5" text-anchor="middle" class="svg-name" fill="#CC0000">领导</text>
        <text :x="leaderNode.x" :y="leaderNode.y + 32" text-anchor="middle" class="svg-sub" fill="#666">
          {{ leaderNode.name }}
        </text>
      </g>

      <!-- 玩家节点 -->
      <g class="node-player">
        <circle :cx="cx" :cy="cy" r="28" fill="var(--color-gold)" opacity="0.2" />
        <circle :cx="cx" :cy="cy" r="24" fill="none" stroke="var(--color-gold)" stroke-width="2.5" />
        <text :x="cx" :y="cy - 2" text-anchor="middle" class="svg-player-name">{{ state.player.name }}</text>
        <text :x="cx" :y="cy + 14" text-anchor="middle" class="svg-sub" fill="#888">{{ playerRank.shortName }}</text>
      </g>

      <!-- NPC节点 -->
      <g
        v-for="node in npcNodes"
        :key="'node-' + node.id"
        class="node-npc"
        :class="{ inactive: !node.isActive, selected: selectedNpcId === node.id }"
        @click="selectNpc(node.id)"
        style="cursor: pointer;"
      >
        <circle
          :cx="node.x" :cy="node.y" r="20"
          :fill="node.isActive ? getEdgeColor(node.relation) : '#999'"
          opacity="0.15"
        />
        <circle
          :cx="node.x" :cy="node.y" r="16"
          fill="none"
          :stroke="node.isActive ? getEdgeColor(node.relation) : '#999'"
          :stroke-width="selectedNpcId === node.id ? 3 : 1.5"
        />
        <text :x="node.x" :y="node.y + 4" text-anchor="middle" class="svg-name"
          :fill="node.isActive ? '#333' : '#999'"
          :text-decoration="node.isActive ? 'none' : 'line-through'"
        >
          {{ node.name }}
        </text>
        <text :x="node.x" :y="node.y + 30" text-anchor="middle" class="svg-sub"
          :fill="node.isActive ? '#888' : '#bbb'"
        >
          {{ node.personalityLabel }}
        </text>
        <!-- 关系数值 -->
        <text :x="node.x" :y="node.y - 22" text-anchor="middle" class="svg-relation"
          :fill="getEdgeColor(node.relation)"
        >
          {{ node.relation > 0 ? '+' : '' }}{{ node.relation }}
        </text>
      </g>
    </svg>

    <!-- NPC详情卡 -->
    <Transition name="slide">
      <div v-if="selectedNode" class="npc-detail">
        <div class="detail-header">
          <span class="detail-name">{{ selectedNode.name }}</span>
          <span class="detail-personality">{{ selectedNode.personalityLabel }}</span>
        </div>
        <div class="detail-body">
          <div class="detail-row">
            <span class="detail-label">职级</span>
            <span>{{ selectedNode.rankName }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">关系</span>
            <span :style="{ color: getEdgeColor(selectedNode.relation) }">
              {{ selectedNode.relationLabel }} ({{ selectedNode.relation }})
            </span>
          </div>
          <div class="detail-row">
            <span class="detail-label">特长</span>
            <span>{{ selectedNode.specialAbility || '无' }}</span>
          </div>
          <div v-if="!selectedNode.isActive" class="detail-inactive">已离开单位</div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.relationship-web {
  min-width: 0;
  width: 100%;
}

.web-header {
  margin-bottom: var(--space-3);
}
.web-title {
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-ink);
  letter-spacing: 3px;
  margin-bottom: var(--space-2);
}

.faction-legend {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-body);
  font-size: 13px;
}
.faction-tag { padding: 1px 6px; border-radius: 2px; }
.faction-a { background: rgba(30,60,120,0.1); color: #1A3C78; }
.faction-b { background: rgba(120,30,30,0.1); color: #781A1A; }
.faction-divider { color: var(--color-ink-faint); }
.faction-self { color: var(--color-ink-light); margin-left: auto; }

.web-svg {
  width: 100%;
  max-height: 340px;
}

.svg-name { font-family: var(--font-headline); font-size: 12px; }
.svg-sub { font-family: var(--font-body); font-size: 10px; }
.svg-relation { font-family: var(--font-number); font-size: 10px; font-weight: 700; }
.svg-player-name { font-family: var(--font-headline); font-size: 12px; fill: var(--color-gold); font-weight: 700; }
.svg-faction-label { font-family: var(--font-headline); font-size: 24px; font-weight: 700; }

.node-npc:hover circle { opacity: 0.3; }
.node-npc.selected circle { opacity: 0.3; }
.node-npc.inactive { opacity: 0.5; }

.npc-detail {
  margin-top: var(--space-3);
  border: 1px solid var(--color-border-light);
  background: var(--color-paper-warm);
  padding: var(--space-3);
}
.detail-header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border-light);
}
.detail-name { font-family: var(--font-headline); font-size: 16px; color: var(--color-ink); }
.detail-personality { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); background: var(--color-paper); padding: 1px 6px; }
.detail-body { display: flex; flex-direction: column; gap: 4px; }
.detail-row { display: flex; gap: var(--space-2); font-family: var(--font-body); font-size: 14px; }
.detail-label { color: var(--color-ink-light); min-width: 40px; }
.detail-inactive { color: var(--color-primary); font-size: 13px; margin-top: var(--space-1); }

.slide-enter-active { transition: all 0.2s ease-out; }
.slide-leave-active { transition: all 0.15s ease-in; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
