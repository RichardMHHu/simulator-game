<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { useEventStore } from '../../stores/eventStore'
import StatDelta from '../game/StatDelta.vue'

const store = useGameStore()
const eventStore = useEventStore()

const settlement = computed(() => eventStore.monthlySettlement)
const npcEvents = computed(() => eventStore.npcEvents)
const eraTransition = computed(() => eventStore.eraTransition)
const factionShuffle = computed(() => eventStore.factionShuffle)
const time = computed(() => store.state.time)

function proceed() {
  if (time.value.month === 12) {
    eventStore.afterYearEnd()
  } else {
    eventStore.advanceToNextMonth()
  }
}
</script>

<template>
  <div class="summary-screen">
    <div class="summary-card paper-card-formal animate-slide-up">
      <div class="summary-header">
        <h2>{{ time.year }}年{{ time.month }}月工作小结</h2>
      </div>

      <div class="summary-body">
        <!-- 数值变化 -->
        <div v-if="settlement" class="section">
          <div class="section-title">本月数值变动</div>
          <StatDelta :changes="settlement.statChanges" />
          <p class="income-line">本月收入：+{{ settlement.income.toFixed(1) }}万</p>
        </div>

        <!-- 连锁反应 -->
        <div v-if="settlement && settlement.chainReactions.length > 0" class="section">
          <div class="section-title">重要提醒</div>
          <div v-for="(r, i) in settlement.chainReactions" :key="i" class="chain-item">
            {{ r.description }}
          </div>
        </div>

        <!-- NPC动态 -->
        <div v-if="npcEvents.length > 0" class="section">
          <div class="section-title">同事动态</div>
          <div v-for="(evt, i) in npcEvents" :key="i" class="npc-event-item">
            {{ evt.event }}
          </div>
        </div>

        <!-- 时代变迁 -->
        <div v-if="eraTransition && eraTransition.changed" class="section era-section">
          <div class="section-title">时代变迁</div>
          <p>{{ eraTransition.description }}</p>
        </div>

        <!-- 派系洗牌 -->
        <div v-if="factionShuffle && factionShuffle.changed" class="section">
          <div class="section-title">权力格局</div>
          <p>{{ factionShuffle.description }}</p>
        </div>

        <!-- 过劳/家庭危机警告 -->
        <div v-if="settlement && settlement.triggerBurnoutCollapse" class="section warning-section">
          <p>你的身体发出了严重警告——疲劳过度导致了一次短暂的晕厥。同事们把你送到了医务室。</p>
        </div>
        <div v-if="settlement && settlement.triggerFamilyCrisis" class="section warning-section">
          <p>家庭矛盾爆发了。爱人提出了严肃的谈话，关于你长期缺席家庭生活的问题。</p>
        </div>
      </div>

      <div class="summary-footer">
        <button class="btn btn-primary" @click="proceed">
          {{ time.month === 12 ? '进入年终考核' : '进入下个月' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.summary-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-paper);
  padding: var(--space-6);
}
.summary-card {
  max-width: 600px;
  width: 100%;
}
.summary-header {
  background: var(--color-primary);
  padding: var(--space-4) var(--space-6);
}
.summary-header h2 {
  font-family: var(--font-headline);
  font-size: 22px;
  color: var(--color-paper);
  letter-spacing: 3px;
}
.summary-body {
  padding: var(--space-4) var(--space-6);
}
.section {
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px dashed var(--color-border-light);
}
.section:last-child {
  border-bottom: none;
}
.section-title {
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-ink);
  letter-spacing: 2px;
  margin-bottom: var(--space-2);
}
.income-line {
  font-family: var(--font-number);
  font-size: 18px;
  color: var(--color-gold);
  margin-top: var(--space-2);
}
.chain-item, .npc-event-item {
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--color-ink-secondary);
  padding: var(--space-1) 0;
  padding-left: var(--space-3);
  border-left: 2px solid var(--color-gold);
  margin-bottom: var(--space-1);
}
.era-section p {
  font-family: var(--font-body);
  font-size: 19px;
  color: var(--color-primary);
  line-height: 1.7;
}
.warning-section {
  background: rgba(204, 0, 0, 0.05);
  border-left: 3px solid var(--color-primary);
  padding: var(--space-3);
}
.warning-section p {
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--color-primary);
}
.summary-footer {
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--color-border-light);
  display: flex;
  justify-content: center;
}
</style>
