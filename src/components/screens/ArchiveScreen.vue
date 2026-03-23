<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { loadArchive } from '../../core/ArchiveSystem'
import { ENDINGS } from '../../data/endings'
import { getRankById } from '../../data/ranks'
import { STAT_CONFIG, ORIGIN_CONFIG, SPECIALTY_CONFIG } from '../../types/game'
import type { PlaythroughRecord } from '../../types/archive'
import type { StatKey } from '../../types/game'
import OfficialSeal from '../common/OfficialSeal.vue'

const store = useGameStore()
const archive = ref<PlaythroughRecord[]>([])
const selectedId = ref<number | null>(null)

onMounted(() => {
  archive.value = loadArchive().reverse()
  if (archive.value.length > 0) {
    selectedId.value = archive.value[0].timestamp
  }
})

const selected = computed(() =>
  archive.value.find(r => r.timestamp === selectedId.value) ?? null
)

const statKeys: StatKey[] = ['health', 'political', 'impression', 'popularity', 'teamwork', 'ability', 'achievement', 'risk']

function getEndingTitle(record: PlaythroughRecord): string {
  return ENDINGS[record.endingType]?.title ?? '未知'
}

function getRankName(rankId: string): string {
  return getRankById(rankId)?.name ?? rankId
}

function getOriginLabel(origin: string): string {
  return ORIGIN_CONFIG[origin as keyof typeof ORIGIN_CONFIG]?.label ?? origin
}

function getSpecialtyLabel(spec: string): string {
  return SPECIALTY_CONFIG[spec as keyof typeof SPECIALTY_CONFIG]?.label ?? spec
}

function formatDate(ts: number): string {
  const d = new Date(ts)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

function getYears(months: number): number {
  return Math.floor(months / 12)
}

function goBack() {
  store.setPhase('menu')
}
</script>

<template>
  <div class="archive-screen">
    <div class="archive-layout">
      <!-- 左侧列表 -->
      <div class="archive-list">
        <div class="list-header">
          <h2 class="list-title">结局档案馆</h2>
          <span class="list-count">共 {{ archive.length }} 份档案</span>
        </div>

        <div class="list-items">
          <button
            v-for="record in archive"
            :key="record.timestamp"
            class="list-item"
            :class="{ active: selectedId === record.timestamp }"
            @click="selectedId = record.timestamp"
          >
            <div class="item-name">{{ record.playerName }}</div>
            <div class="item-meta">
              <span>{{ getRankName(record.finalRankId) }}</span>
              <span class="item-ending">{{ getEndingTitle(record) }}</span>
            </div>
            <div class="item-date">{{ formatDate(record.timestamp) }}</div>
          </button>
        </div>

        <button class="btn btn-secondary btn-back" @click="goBack">返回主菜单</button>
      </div>

      <!-- 右侧详情 -->
      <div class="archive-detail" v-if="selected">
        <div class="detail-card paper-card-formal">
          <!-- 红头 -->
          <div class="card-red-header" />

          <div class="card-body">
            <h3 class="card-title">干 部 履 历 表</h3>
            <div class="card-subtitle">（第{{ selected.id }}周目）</div>

            <!-- 基本信息 -->
            <div class="info-grid">
              <div class="info-row">
                <span class="info-label">姓名</span>
                <span class="info-value">{{ selected.playerName }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">出身</span>
                <span class="info-value">{{ getOriginLabel(selected.origin) }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">特长</span>
                <span class="info-value">{{ getSpecialtyLabel(selected.specialty) }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">最终职级</span>
                <span class="info-value highlight">{{ getRankName(selected.finalRankId) }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">工龄</span>
                <span class="info-value">{{ getYears(selected.totalMonths) }}年（{{ selected.totalMonths }}个月）</span>
              </div>
              <div class="info-row">
                <span class="info-label">总资产</span>
                <span class="info-value">&yen;{{ selected.totalAssets.toFixed(1) }}万</span>
              </div>
              <div class="info-row">
                <span class="info-label">结局</span>
                <span class="info-value ending">{{ getEndingTitle(selected) }}</span>
              </div>
            </div>

            <!-- 年终评定 -->
            <div class="section">
              <div class="section-title">年度考核</div>
              <div class="ratings-row">
                <span
                  v-for="(rating, i) in selected.yearlyRatings"
                  :key="i"
                  class="rating-badge"
                  :class="'rating-' + rating"
                >{{ rating }}</span>
                <span v-if="selected.yearlyRatings.length === 0" class="empty-hint">无记录</span>
              </div>
            </div>

            <!-- 口碑标签 -->
            <div class="section" v-if="selected.tags.length > 0">
              <div class="section-title">口碑标签</div>
              <div class="tags-row">
                <span v-for="tag in selected.tags" :key="tag" class="tag-badge">{{ tag }}</span>
              </div>
            </div>

            <!-- 荣誉 -->
            <div class="section" v-if="selected.honors.length > 0">
              <div class="section-title">荣誉</div>
              <div class="honors-row">
                <span v-for="honor in selected.honors" :key="honor" class="honor-badge">{{ honor }}</span>
              </div>
            </div>

            <!-- 最终属性 -->
            <div class="section">
              <div class="section-title">最终属性</div>
              <div class="stats-grid">
                <div v-for="key in statKeys" :key="key" class="stat-item">
                  <span class="stat-name">{{ STAT_CONFIG[key].label }}</span>
                  <div class="stat-bar-track">
                    <div
                      class="stat-bar-fill"
                      :style="{ width: selected.finalStats[key] + '%', background: STAT_CONFIG[key].color }"
                    />
                  </div>
                  <span class="stat-val">{{ selected.finalStats[key] }}</span>
                </div>
              </div>
            </div>

            <!-- 关键时刻 -->
            <div class="section" v-if="selected.keyMoments.length > 0">
              <div class="section-title">关键时刻</div>
              <div class="moments-list">
                <div v-for="(m, i) in selected.keyMoments" :key="i" class="moment-item">
                  <span class="moment-month">第{{ m.month }}月</span>
                  <span class="moment-title">{{ m.title }}</span>
                  <span class="moment-choice">→ {{ m.choiceText }}</span>
                </div>
              </div>
            </div>

            <!-- 印章 -->
            <div class="seal-area">
              <OfficialSeal text="归档" :size="60" :animate="false" />
            </div>
          </div>
        </div>
      </div>

      <!-- 无选中 -->
      <div class="archive-empty" v-else>
        <p>选择一份档案查看详情</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.archive-screen {
  min-height: 100vh;
  min-height: 100dvh;
  background: linear-gradient(180deg, #5D4037 0%, #3D2B1F 100%);
  padding: var(--space-4);
}

.archive-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: var(--space-4);
  max-width: 960px;
  margin: 0 auto;
  min-height: calc(100vh - 32px);
}

/* 左侧列表 */
.archive-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.list-header {
  padding: var(--space-3);
}
.list-title {
  font-family: var(--font-headline);
  font-size: 20px;
  color: var(--color-paper);
  letter-spacing: 3px;
}
.list-count {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-paper-aged);
}

.list-items {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.list-item {
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.1);
  padding: var(--space-3);
  cursor: pointer;
  text-align: left;
  transition: all 0.15s;
  color: var(--color-paper);
  font-family: var(--font-body);
}
.list-item:hover {
  background: rgba(255,255,255,0.15);
}
.list-item.active {
  background: rgba(255,255,255,0.2);
  border-color: var(--color-gold);
}
.item-name {
  font-family: var(--font-headline);
  font-size: 16px;
  letter-spacing: 1px;
}
.item-meta {
  font-size: 13px;
  color: var(--color-paper-aged);
  margin-top: 2px;
  display: flex;
  gap: var(--space-2);
}
.item-ending {
  color: var(--color-gold-light);
}
.item-date {
  font-family: var(--font-number);
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  margin-top: 2px;
}

.btn-back {
  color: var(--color-paper);
  border-color: rgba(255,255,255,0.3);
}
.btn-back:hover {
  border-color: var(--color-gold-light);
  color: var(--color-gold-light);
}

/* 右侧详情 */
.detail-card {
  overflow-y: auto;
  max-height: calc(100vh - 48px);
}
.card-red-header {
  height: 8px;
  background: var(--color-primary);
}
.card-body {
  padding: var(--space-6);
}
.card-title {
  font-family: var(--font-headline);
  font-size: 24px;
  text-align: center;
  letter-spacing: 8px;
  color: var(--color-ink);
  margin-bottom: 4px;
}
.card-subtitle {
  text-align: center;
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-light);
  margin-bottom: var(--space-4);
}

/* 信息网格 */
.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px var(--space-4);
  border: 1px solid var(--color-border-light);
  padding: var(--space-3);
  margin-bottom: var(--space-4);
}
.info-row {
  display: flex;
  gap: var(--space-2);
  font-size: 14px;
  padding: 2px 0;
  border-bottom: 1px dotted var(--color-border-light);
}
.info-label {
  font-family: var(--font-body);
  color: var(--color-ink-light);
  min-width: 56px;
}
.info-value {
  font-family: var(--font-body);
  color: var(--color-ink);
}
.info-value.highlight {
  color: var(--color-primary);
  font-weight: 700;
}
.info-value.ending {
  color: var(--color-gold);
}

/* 段落 */
.section {
  margin-bottom: var(--space-4);
}
.section-title {
  font-family: var(--font-headline);
  font-size: 14px;
  color: var(--color-ink-light);
  letter-spacing: 2px;
  margin-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border-light);
  padding-bottom: 4px;
}

/* 评定 */
.ratings-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.rating-badge {
  font-size: 12px;
  padding: 1px 6px;
  border: 1px solid var(--color-border-light);
}
.rating-优秀 { color: #B8860B; border-color: #B8860B; background: rgba(184,134,11,0.08); }
.rating-称职 { color: #2E7D32; border-color: #2E7D32; background: rgba(46,125,50,0.08); }
.rating-基本称职 { color: #E65100; border-color: #E65100; background: rgba(230,81,0,0.08); }
.rating-不称职 { color: #CC0000; border-color: #CC0000; background: rgba(204,0,0,0.08); }
.empty-hint { font-size: 13px; color: var(--color-ink-faint); }

/* 标签 */
.tags-row, .honors-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.tag-badge {
  font-size: 13px;
  padding: 1px 8px;
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
  color: var(--color-ink-secondary);
}
.honor-badge {
  font-size: 13px;
  padding: 1px 8px;
  background: rgba(184,134,11,0.08);
  border: 1px solid var(--color-gold);
  color: var(--color-gold);
}

/* 属性 */
.stats-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.stat-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.stat-name {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-secondary);
  min-width: 56px;
}
.stat-bar-track {
  flex: 1;
  height: 8px;
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
}
.stat-bar-fill {
  height: 100%;
  transition: width 0.3s;
}
.stat-val {
  font-family: var(--font-number);
  font-size: 13px;
  min-width: 24px;
  text-align: right;
  color: var(--color-ink);
}

/* 关键时刻 */
.moments-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.moment-item {
  display: flex;
  gap: var(--space-2);
  font-size: 13px;
  padding: 4px 0;
  border-bottom: 1px dotted var(--color-border-light);
}
.moment-month {
  font-family: var(--font-number);
  color: var(--color-ink-light);
  min-width: 48px;
}
.moment-title {
  color: var(--color-ink);
  flex: 1;
}
.moment-choice {
  color: var(--color-ink-secondary);
  font-style: italic;
}

.seal-area {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--space-3);
}

.archive-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-paper-aged);
  font-family: var(--font-body);
  font-size: 18px;
}

@media (max-width: 768px) {
  .archive-layout {
    grid-template-columns: 1fr;
  }
  .list-items {
    max-height: 200px;
  }
}
</style>
