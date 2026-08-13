<script setup>
defineProps({
  show: { type: Boolean, default: false },
  title: { type: String, default: 'Confirmer' },
  message: { type: String, required: true },
  confirmLabel: { type: String, default: 'Confirmer' },
  danger: { type: Boolean, default: true },
})
const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div v-if="show" class="eco-confirm-backdrop" @click.self="$emit('cancel')">
    <div class="eco-confirm">
      <h4 class="eco-confirm__title mb-2">{{ title }}</h4>
      <p class="eco-confirm__message mb-4">{{ message }}</p>
      <div class="d-flex justify-content-end gap-2">
        <button class="btn btn-outline-secondary" @click="$emit('cancel')">Annuler</button>
        <button
          class="btn"
          :class="danger ? 'eco-btn-danger' : 'btn-success'"
          @click="$emit('confirm')"
        >
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.eco-confirm-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1100;
}
.eco-confirm {
  background: #1a2220;
  border: 1px solid #33403c;
  border-radius: 10px;
  padding: 24px;
  width: 380px;
  color: #f1f3ec;
}
.eco-confirm__title {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: 20px;
}
.eco-confirm__message {
  color: #a9b5ac;
  font-size: 14px;
}
.eco-btn-danger {
  background-color: #c1584a;
  color: #f1f3ec;
  border: none;
}
.eco-btn-danger:hover {
  background-color: #a84739;
  color: #f1f3ec;
}
</style>