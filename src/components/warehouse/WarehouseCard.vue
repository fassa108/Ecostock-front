<script setup>
const props = defineProps({
  entrepot: {
    type: Object,
    required: true,
    // forme attendue : { id, name, location, capacity, quantiteActuelle }
  },
})

const emit = defineEmits(['select'])

function handleClick() {
  emit('select', props.entrepot.id)
}
</script>

<template>
  <div class="eco-entrepot" @click="handleClick">
    <div class="d-flex justify-content-between align-items-start mb-2">
      <div>
        <p class="eco-entrepot__name mb-0">{{ entrepot.name }}</p>
        <p class="eco-entrepot__location mb-0">{{ entrepot.location }}</p>
      </div>
      <span class="eco-entrepot__count">
        {{ entrepot.quantiteActuelle }} / {{ entrepot.capacity }}
      </span>
    </div>

    <div class="eco-entrepot__track">
      <div
        class="eco-entrepot__fill"
        :style="{ width: Math.min(100, (entrepot.quantiteActuelle / entrepot.capacity) * 100) + '%' }"
      />
    </div>
  </div>
</template>

<style scoped>
.eco-entrepot {
  background-color: #212b28;
  border: 1px solid #33403c;
  border-radius: 10px;
  padding: 18px 20px;
  cursor: pointer;
  transition: border-color 0.15s ease;
}
.eco-entrepot:hover {
  border-color: #6fa8b5;
}
.eco-entrepot__name {
  font-family: 'IBM Plex Sans', 'Segoe UI', sans-serif;
  font-weight: 600;
  font-size: 15px;
  color: #f1f3ec;
}
.eco-entrepot__location {
  font-size: 12px;
  color: #6e7a73;
}
.eco-entrepot__count {
  font-family: 'IBM Plex Mono', 'Courier New', monospace;
  font-size: 13px;
  color: #a9b5ac;
}
.eco-entrepot__track {
  height: 6px;
  border-radius: 3px;
  background-color: #33403c;
  overflow: hidden;
}
.eco-entrepot__fill {
  height: 100%;
  background-color: #6fa8b5;
  border-radius: 3px;
}
</style>