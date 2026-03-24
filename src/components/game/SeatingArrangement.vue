<script setup lang="ts">
import { ref, computed } from 'vue'
import type { MiniGameResult } from '../../types/events'

export interface SeatPerson {
  name: string
  rank: number
  title: string
}

export interface SeatingData {
  scenario: string
  people: SeatPerson[]
  seatCount: number      // Number of seats (usually = people.length)
  hostSeatIndex: number  // Which seat is the host's (pre-filled)
}

const props = defineProps<{
  data: SeatingData
}>()

const emit = defineEmits<{
  complete: [result: MiniGameResult]
}>()

// Seats array: null = empty, SeatPerson = seated
const seats = ref<(SeatPerson | null)[]>(
  Array(props.data.seatCount).fill(null)
)
// Pre-fill host seat
seats.value[props.data.hostSeatIndex] = { name: '主人', rank: 0, title: '（你）' }

const remaining = computed(() =>
  props.data.people.filter(p => !seats.value.some(s => s?.name === p.name))
)
const allSeated = computed(() => remaining.value.length === 0)
const finished = ref(false)
const score = ref(0)

function placePerson(person: SeatPerson, seatIdx: number) {
  if (finished.value || seats.value[seatIdx] !== null) return
  seats.value[seatIdx] = person
  // Trigger reactivity
  seats.value = [...seats.value]
}

function removePerson(seatIdx: number) {
  if (finished.value || seatIdx === props.data.hostSeatIndex) return
  seats.value[seatIdx] = null
  seats.value = [...seats.value]
}

const selectedPerson = ref<SeatPerson | null>(null)

function selectForPlacement(person: SeatPerson) {
  selectedPerson.value = person
}

function clickSeat(seatIdx: number) {
  if (finished.value) return
  if (seatIdx === props.data.hostSeatIndex) return

  if (seats.value[seatIdx] !== null) {
    removePerson(seatIdx)
    return
  }

  if (selectedPerson.value) {
    placePerson(selectedPerson.value, seatIdx)
    selectedPerson.value = null
  }
}

function confirmArrangement() {
  if (!allSeated.value) return
  finished.value = true

  // Score: adjacent higher-rank people should be near host
  // Simple scoring: people closer to host seat should have higher rank
  let correct = 0
  const sorted = [...props.data.people].sort((a, b) => b.rank - a.rank)
  const hostIdx = props.data.hostSeatIndex

  // Score by distance from host - higher rank should be closer
  for (let i = 0; i < seats.value.length; i++) {
    if (i === hostIdx) continue
    const person = seats.value[i]
    if (!person) continue

    const distance = Math.abs(i - hostIdx)
    const rankOrder = sorted.indexOf(person)
    // If rank order roughly matches distance, score a point
    if (Math.abs(rankOrder - (distance - 1)) <= 1) correct++
  }

  score.value = correct
}

function finishGame() {
  const total = props.data.people.length
  const s = score.value
  const perfect = s >= total * 0.8

  emit('complete', {
    score: s,
    effects: {
      stats: perfect
        ? { impression: 5, political: 3 }
        : s >= total * 0.4
          ? { impression: 2 }
          : { impression: -3 },
    },
    consequenceText: perfect
      ? '座位安排得体，主宾都很满意。你对"规矩"的理解越来越深了。'
      : s >= total * 0.4
        ? '座位安排基本得当，个别细节有待改进。'
        : '座位安排出了问题，有人觉得被冷落了……',
  })
}
</script>

<template>
  <div class="seating-game">
    <div class="seating-header">
      <span class="seating-title">🪑 排座位</span>
      <span class="seating-hint">{{ data.scenario }}。先点击人名，再点击座位。主位旁边应坐最重要的客人。</span>
    </div>

    <!-- Seat visualization (linear for simplicity) -->
    <div class="seating-table">
      <div
        v-for="(seat, idx) in seats"
        :key="idx"
        class="seat"
        :class="{
          occupied: seat !== null,
          host: idx === data.hostSeatIndex,
          selected: selectedPerson !== null && seat === null,
        }"
        @click="clickSeat(idx)"
      >
        <template v-if="seat">
          <span class="seat-name">{{ seat.name }}</span>
          <span class="seat-title">{{ seat.title }}</span>
        </template>
        <template v-else>
          <span class="seat-empty">空座</span>
        </template>
      </div>
    </div>

    <!-- People to place -->
    <div v-if="!finished" class="seating-people">
      <div class="people-label">待安排：</div>
      <button
        v-for="person in remaining"
        :key="person.name"
        class="person-chip"
        :class="{ active: selectedPerson?.name === person.name }"
        @click="selectForPlacement(person)"
      >
        {{ person.name }} ({{ person.title }})
      </button>
    </div>

    <div v-if="!finished && allSeated" class="seating-confirm">
      <button class="btn btn-primary" @click="confirmArrangement">确认座次</button>
    </div>

    <div v-if="finished" class="seating-result">
      <div class="result-score">得分：{{ score }} / {{ data.people.length }}</div>
      <button class="btn btn-primary" @click="finishGame">确认</button>
    </div>
  </div>
</template>

<style scoped>
.seating-game { padding: var(--space-4); }
.seating-header { margin-bottom: var(--space-4); }
.seating-title { font-family: var(--font-ui); font-size: 16px; color: var(--color-ink); display: block; margin-bottom: var(--space-1); }
.seating-hint { font-family: var(--font-body); font-size: 13px; color: var(--color-ink-light); }

.seating-table { display: flex; gap: 4px; margin-bottom: var(--space-4); flex-wrap: wrap; justify-content: center; }

.seat {
  width: 80px; height: 70px;
  border: 2px solid var(--color-border-light);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  cursor: pointer; transition: all var(--transition-fast);
  background: var(--color-paper-white);
}
.seat:hover { border-color: var(--color-gold); }
.seat.occupied { background: var(--color-gold-pale); border-color: var(--color-gold); }
.seat.host { background: var(--color-primary-pale); border-color: var(--color-primary); }
.seat.selected { border-style: dashed; border-color: var(--color-info); }

.seat-name { font-family: var(--font-ui); font-size: 12px; color: var(--color-ink); }
.seat-title { font-family: var(--font-body); font-size: 10px; color: var(--color-ink-faint); }
.seat-empty { font-size: 12px; color: var(--color-ink-faint); }

.seating-people { margin-bottom: var(--space-3); }
.people-label { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink-light); margin-bottom: var(--space-2); }
.person-chip {
  display: inline-block; margin: 2px; padding: 4px 10px;
  font-family: var(--font-body); font-size: 12px;
  background: var(--color-paper); border: 1px solid var(--color-border-mid);
  cursor: pointer; transition: all var(--transition-fast);
}
.person-chip:hover, .person-chip.active { background: var(--color-gold-pale); border-color: var(--color-gold); }

.seating-confirm, .seating-result { text-align: center; margin-top: var(--space-3); }
.result-score { font-family: var(--font-number); font-size: 20px; color: var(--color-primary); margin-bottom: var(--space-3); }
</style>
