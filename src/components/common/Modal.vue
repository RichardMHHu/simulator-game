<script setup lang="ts">
defineProps<{
  title?: string
  show: boolean
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="show" class="modal-overlay" @click.self="emit('close')">
        <div class="modal-card paper-card-formal">
          <div v-if="title" class="modal-header">
            <h3>{{ title }}</h3>
          </div>
          <div class="modal-body">
            <slot />
          </div>
          <div class="modal-footer">
            <slot name="footer">
              <button class="btn btn-secondary" @click="emit('close')">关闭</button>
            </slot>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-card {
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
}
.modal-header {
  padding: var(--space-4) var(--space-6);
  border-bottom: 2px solid var(--color-primary);
  background: var(--color-primary-pale);
}
.modal-header h3 {
  font-family: var(--font-headline);
  color: var(--color-primary);
  font-size: 16px;
  letter-spacing: 2px;
}
.modal-body {
  padding: var(--space-6);
}
.modal-footer {
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--color-border-light);
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
}

.modal-enter-active { transition: all 0.25s ease-out; }
.modal-leave-active { transition: all 0.2s ease-in; }
.modal-enter-from, .modal-leave-to {
  opacity: 0;
}
.modal-enter-from .modal-card { transform: translateY(20px) scale(0.95); }
.modal-leave-to .modal-card { transform: translateY(10px) scale(0.98); }
</style>
