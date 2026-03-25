<script setup lang="ts">
import { ref, onMounted, onUnmounted, getCurrentInstance } from 'vue'

const uid = getCurrentInstance()?.uid ?? Math.floor(Math.random() * 10000)
const filterId = `stamp-rough-${uid}`

const props = withDefaults(defineProps<{
  text?: string
  size?: number
  animate?: boolean
  delay?: number
}>(), {
  text: '通过',
  size: 80,
  animate: true,
  delay: 0,
})

const visible = ref(!props.animate)

let delayTimer: ReturnType<typeof setTimeout> | null = null
onMounted(() => {
  if (props.animate) {
    delayTimer = setTimeout(() => { visible.value = true }, props.delay)
  }
})
onUnmounted(() => {
  if (delayTimer) clearTimeout(delayTimer)
})
</script>

<template>
  <div
    class="seal-wrapper"
    :style="{ width: size + 'px', height: size + 'px' }"
    :class="{ 'animate-stamp': visible, 'seal-hidden': !visible }"
  >
    <svg :viewBox="`0 0 ${size} ${size}`" :width="size" :height="size">
      <defs>
        <filter :id="filterId">
          <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" />
        </filter>
      </defs>
      <g :filter="`url(#${filterId})`" opacity="0.9">
        <!-- 外圈 -->
        <circle
          :cx="size / 2" :cy="size / 2" :r="size / 2 - 3"
          fill="none" stroke="#C0392B" :stroke-width="size * 0.04"
        />
        <!-- 内圈 -->
        <circle
          :cx="size / 2" :cy="size / 2" :r="size / 2 - 8"
          fill="none" stroke="#C0392B" :stroke-width="size * 0.015"
        />
        <!-- 五角星 -->
        <text
          :x="size / 2" :y="size * 0.38"
          text-anchor="middle" dominant-baseline="middle"
          fill="#C0392B" :font-size="size * 0.22"
        >★</text>
        <!-- 文字 -->
        <text
          :x="size / 2" :y="size * 0.65"
          text-anchor="middle" dominant-baseline="middle"
          fill="#C0392B"
          :font-size="size * 0.2"
          font-family="SimHei, 黑体, sans-serif"
          font-weight="700"
        >{{ text }}</text>
      </g>
    </svg>
    <!-- 涟漪 -->
    <div v-if="visible && animate" class="seal-ripple animate-stamp-ripple" />
  </div>
</template>

<style scoped>
.seal-wrapper {
  position: relative;
  display: inline-block;
}
.seal-hidden {
  opacity: 0;
}
.seal-ripple {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(192, 57, 43, 0.3);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
</style>
