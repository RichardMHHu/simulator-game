<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import Modal from './Modal.vue'

const props = defineProps<{
  show: boolean
  mode: 'save' | 'load'
}>()

const emit = defineEmits<{
  close: []
  done: []
}>()

const store = useGameStore()

type SlotInfo = {
  slot: number
  slotName: string
  playerName: string
  time: string
  rank: string
  timestamp: number
} | null

const slots = ref<SlotInfo[]>([null, null, null, null])
const editingSlot = ref<number | null>(null)
const editName = ref('')
const message = ref('')
let messageTimer: ReturnType<typeof setTimeout> | null = null
onUnmounted(() => { if (messageTimer) clearTimeout(messageTimer) })

function refreshSlots() {
  slots.value = store.getFullSaveMeta()
}

onMounted(refreshSlots)

function formatDate(ts: number): string {
  if (!ts) return ''
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

function slotLabel(index: number): string {
  return index === 3 ? '自动存档' : `存档 ${index + 1}`
}

function handleClick(index: number) {
  if (props.mode === 'save') {
    store.saveGame(index)
    message.value = `已保存到「${slotLabel(index)}」`
    refreshSlots()
    messageTimer = setTimeout(() => { message.value = ''; emit('done') }, 800)
  } else {
    const info = slots.value[index]
    if (!info) return
    const success = store.loadGame(index)
    if (success) {
      store.setPhase('playing')
      emit('done')
    }
  }
}

function startRename(index: number, currentName: string) {
  editingSlot.value = index
  editName.value = currentName
}

function confirmRename(index: number) {
  if (editName.value.trim()) {
    store.renameSave(index, editName.value.trim())
    refreshSlots()
  }
  editingSlot.value = null
}

function handleDelete(index: number) {
  store.deleteSave(index)
  refreshSlots()
}
</script>

<template>
  <Modal :show="show" :title="mode === 'save' ? '保存进度' : '读取存档'" @close="emit('close')">
    <div class="save-slots">
      <div
        v-for="(info, i) in slots"
        :key="i"
        class="save-slot"
        :class="{
          'slot-empty': !info,
          'slot-auto': i === 3,
          'slot-clickable': mode === 'save' || !!info,
        }"
        @click="(mode === 'save' || !!info) && handleClick(i)"
      >
        <div class="slot-header">
          <template v-if="editingSlot === i">
            <input
              v-model="editName"
              class="rename-input"
              maxlength="12"
              @click.stop
              @keyup.enter="confirmRename(i)"
            />
            <button class="btn-mini" @click.stop="confirmRename(i)">确定</button>
          </template>
          <template v-else>
            <span class="slot-name">{{ info?.slotName || slotLabel(i) }}</span>
            <div v-if="info" class="slot-actions" @click.stop>
              <button class="btn-icon" @click="startRename(i, info.slotName)" title="重命名">✏</button>
              <button v-if="i !== 3" class="btn-icon btn-danger" @click="handleDelete(i)" title="删除">✕</button>
            </div>
          </template>
        </div>
        <template v-if="info">
          <div class="slot-detail">
            <span>{{ info.playerName }}</span>
            <span>{{ info.rank }}</span>
            <span>{{ info.time }}</span>
          </div>
          <div class="slot-date">{{ formatDate(info.timestamp) }}</div>
        </template>
        <template v-else>
          <div class="slot-empty-text">{{ mode === 'save' ? '点击保存到此位置' : '空' }}</div>
        </template>
      </div>
    </div>
    <div v-if="message" class="save-message">{{ message }}</div>
    <template #footer>
      <button class="btn btn-secondary" @click="emit('close')">关闭</button>
    </template>
  </Modal>
</template>

<style scoped>
.save-slots {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.save-slot {
  border: 1px solid var(--color-border-mid);
  padding: 12px 16px;
  background: var(--color-paper-white);
  transition: all 0.15s;
}

.save-slot.slot-clickable {
  cursor: pointer;
}
.save-slot.slot-clickable:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-pale);
}

.save-slot.slot-empty {
  opacity: 0.6;
}
.save-slot.slot-empty.slot-clickable {
  opacity: 0.8;
}

.save-slot.slot-auto {
  border-left: 3px solid var(--color-gold);
}

.slot-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.slot-name {
  font-family: var(--font-headline);
  font-size: 15px;
  color: var(--color-ink);
  letter-spacing: 1px;
}

.slot-actions {
  display: flex;
  gap: 4px;
}

.btn-icon {
  background: none;
  border: 1px solid var(--color-border-light);
  cursor: pointer;
  font-size: 13px;
  padding: 2px 6px;
  color: var(--color-ink-light);
  transition: all 0.15s;
}
.btn-icon:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.btn-danger:hover {
  border-color: #CC0000;
  color: #CC0000;
}

.rename-input {
  font-family: var(--font-body);
  font-size: 14px;
  border: 1px solid var(--color-primary);
  padding: 2px 8px;
  flex: 1;
  margin-right: 6px;
}

.btn-mini {
  font-family: var(--font-ui);
  font-size: 12px;
  padding: 2px 10px;
  background: var(--color-primary);
  color: #fff;
  border: none;
  cursor: pointer;
}

.slot-detail {
  display: flex;
  gap: 12px;
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-ink-secondary);
}

.slot-date {
  font-family: var(--font-number);
  font-size: 12px;
  color: var(--color-ink-faint);
  margin-top: 2px;
}

.slot-empty-text {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--color-ink-faint);
}

.save-message {
  text-align: center;
  font-family: var(--font-headline);
  font-size: 15px;
  color: var(--color-primary);
  padding: 8px 0;
  letter-spacing: 1px;
}
</style>
