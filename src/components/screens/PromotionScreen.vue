<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { useEventStore } from '../../stores/eventStore'
import OfficialSeal from '../common/OfficialSeal.vue'

const store = useGameStore()
const eventStore = useEventStore()

const rank = computed(() => store.currentRank)
const playerName = computed(() => store.state.player.name)
const year = computed(() => store.state.time.year)
const docNumber = ref(Math.floor(Math.random() * 900 + 100))

// 仪式感动画序列
const showHeader = ref(false)
const showBody = ref(false)
const showSeal = ref(false)
const showRipple = ref(false)

const timers: ReturnType<typeof setTimeout>[] = []
onMounted(() => {
  timers.push(setTimeout(() => { showHeader.value = true }, 300))
  timers.push(setTimeout(() => { showBody.value = true }, 1200))
  timers.push(setTimeout(() => { showSeal.value = true }, 2500))
  timers.push(setTimeout(() => { showRipple.value = true }, 3200))
})
onUnmounted(() => timers.forEach(clearTimeout))

function proceed() {
  eventStore.advanceToNextMonth()
}
</script>

<template>
  <div class="promotion-screen">
    <!-- 红色涟漪背景 -->
    <div v-if="showRipple" class="ripple-bg">
      <div class="ripple r1" />
      <div class="ripple r2" />
      <div class="ripple r3" />
    </div>

    <div class="promotion-card" :class="{ 'show': showHeader }">
      <!-- 任命书标题 -->
      <div class="appointment-header" :class="{ 'animate-fade-in': showHeader }">
        <div class="red-bar" />
        <h1 class="appointment-title">任 命 书</h1>
        <div class="doc-number">人字〔{{ year }}〕第{{ docNumber }}号</div>
      </div>

      <!-- 正文 -->
      <div class="appointment-body" :class="{ 'animate-fade-in': showBody, 'hidden': !showBody }">
        <p class="appointment-text">
          经组织考察，研究决定：
        </p>
        <p class="appointment-main">
          任命 <span class="name-highlight">{{ playerName }}</span> 同志
          为 <span class="rank-highlight">{{ rank.name }}</span>。
        </p>
        <p class="appointment-wish">
          望新岗位上再接再厉，为人民服务。
        </p>

        <div class="appointment-date">
          <span>{{ year }}年{{ store.state.time.month }}月</span>
        </div>
      </div>

      <!-- 印章区 -->
      <div class="seal-area" v-if="showSeal">
        <OfficialSeal
          text="任命"
          :size="110"
          :animate="true"
          :delay="200"
        />
      </div>

      <!-- 确认按钮 -->
      <div class="promotion-footer" v-if="showRipple">
        <button class="btn btn-gold" @click="proceed">谨遵组织安排</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.promotion-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #4A0000 0%, #8B0000 30%, #CC0000 60%, #8B0000 100%);
  padding: var(--space-6);
  position: relative;
  overflow: hidden;
}

/* 涟漪背景 */
.ripple-bg {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.ripple {
  position: absolute;
  border-radius: 50%;
  border: 2px solid rgba(212, 175, 55, 0.3);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: ripple-expand 3s ease-out infinite;
}
.r1 { animation-delay: 0s; }
.r2 { animation-delay: 1s; }
.r3 { animation-delay: 2s; }

@keyframes ripple-expand {
  0% { width: 60px; height: 60px; opacity: 1; }
  100% { width: 600px; height: 600px; opacity: 0; }
}

.promotion-card {
  max-width: 520px;
  width: 100%;
  background: var(--color-paper);
  border: 3px solid var(--color-gold);
  box-shadow:
    0 0 30px rgba(184, 134, 11, 0.3),
    inset 0 0 60px rgba(245, 240, 232, 0.5);
  position: relative;
  opacity: 0;
  transform: scale(0.9);
  transition: all 0.8s ease-out;
}
.promotion-card.show {
  opacity: 1;
  transform: scale(1);
}

/* 任命书标题 */
.appointment-header {
  text-align: center;
  padding: var(--space-6) var(--space-8) var(--space-4);
}
.red-bar {
  height: 6px;
  background: var(--color-primary);
  margin: 0 -3px var(--space-4);
}
.appointment-title {
  font-family: var(--font-headline);
  font-size: 38px;
  color: var(--color-primary);
  letter-spacing: 12px;
  margin-bottom: var(--space-2);
}
.doc-number {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-light);
  letter-spacing: 1px;
}

/* 正文 */
.appointment-body {
  padding: var(--space-4) var(--space-8) var(--space-6);
  transition: all 0.8s ease-out;
}
.appointment-body.hidden {
  opacity: 0;
  transform: translateY(10px);
}
.appointment-text {
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--color-ink);
  line-height: 2;
  text-indent: 2em;
  margin-bottom: var(--space-3);
}
.appointment-main {
  font-family: var(--font-body);
  font-size: 19px;
  color: var(--color-ink);
  line-height: 2.2;
  text-indent: 2em;
  margin-bottom: var(--space-3);
}
.name-highlight {
  font-family: var(--font-headline);
  font-size: 22px;
  color: var(--color-primary);
  border-bottom: 2px solid var(--color-primary);
  padding: 0 4px;
}
.rank-highlight {
  font-family: var(--font-headline);
  font-size: 22px;
  color: var(--color-gold);
  border-bottom: 2px solid var(--color-gold);
  padding: 0 4px;
}
.appointment-wish {
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink-secondary);
  line-height: 2;
  text-indent: 2em;
  margin-bottom: var(--space-6);
}
.appointment-date {
  text-align: right;
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink-secondary);
  padding-right: var(--space-4);
}

/* 印章 */
.seal-area {
  display: flex;
  justify-content: flex-end;
  padding: var(--space-2) var(--space-8) var(--space-4);
}

/* 底部 */
.promotion-footer {
  padding: var(--space-4) var(--space-8) var(--space-6);
  display: flex;
  justify-content: center;
  animation: fade-in 0.6s ease-out;
}

.btn-gold {
  background: linear-gradient(135deg, #B8860B, #D4AF37);
  color: #fff;
  border: none;
  padding: 12px 36px;
  font-family: var(--font-headline);
  font-size: 19px;
  letter-spacing: 4px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(184, 134, 11, 0.4);
}
.btn-gold:hover {
  background: linear-gradient(135deg, #D4AF37, #B8860B);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(184, 134, 11, 0.5);
}

.animate-fade-in {
  animation: fade-in 0.8s ease-out forwards;
}
@keyframes fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
