<script setup>
import { ref, reactive, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Object, default: null },
})
const emit = defineEmits(['save', 'close'])

const name = ref('')
const location = ref('')
const capacity = ref('')

const errors = reactive({ name: '', location: '', capacity: '' })

watch(
  () => props.modelValue,
  (val) => {
    name.value = val?.name ?? ''
    location.value = val?.location ?? ''
    capacity.value = val?.capacity ?? ''
    errors.name = ''
    errors.location = ''
    errors.capacity = ''
  },
  { immediate: true }
)

function isNumericOnly(value) {
  return /^[0-9]+$/.test(value.trim())
}

function validate() {
  errors.name = ''
  errors.location = ''
  errors.capacity = ''

  if (!name.value.trim()) {
    errors.name = 'Le nom est requis.'
  } else if (isNumericOnly(name.value)) {
    errors.name = 'Le nom doit contenir au moins une lettre.'
  }

  if (!location.value.trim()) {
    errors.location = 'La location est requise.'
  }

  if (capacity.value === '' || capacity.value === null) {
    errors.capacity = 'La capacité est requise.'
  } else if (!Number.isInteger(Number(capacity.value)) || Number(capacity.value) <= 0) {
    errors.capacity = 'La capacité doit être un entier positif non nul.'
  }

  return !errors.name && !errors.location && !errors.capacity
}

function handleSubmit() {
  if (!validate()) return
  emit('save', {
    name: name.value.trim(),
    location: location.value.trim(),
    capacity: Number(capacity.value),
  })
}
</script>

<template>
  <div class="eco-modal-backdrop" @click.self="$emit('close')">
    <div class="eco-modal">
      <h3 class="mb-3">{{ modelValue ? "Modifier l'entrepôt" : "Ajouter un entrepôt" }}</h3>

      <div class="mb-2">
        <label class="form-label small">Nom</label>
        <input v-model="name" type="text" class="form-control" :class="{ 'is-invalid': errors.name }" />
        <div v-if="errors.name" class="invalid-feedback d-block">{{ errors.name }}</div>
      </div>

      <div class="mb-2">
        <label class="form-label small">Localisation</label>
        <input
          v-model="location"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': errors.location }"
        />
        <div v-if="errors.location" class="invalid-feedback d-block">{{ errors.location }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label small">Capacité</label>
        <input
          v-model="capacity"
          type="number"
          min="1"
          class="form-control"
          :class="{ 'is-invalid': errors.capacity }"
        />
        <div v-if="errors.capacity" class="invalid-feedback d-block">{{ errors.capacity }}</div>
      </div>

      <div class="d-flex justify-content-end gap-2">
        <button class="btn btn-outline-secondary" @click="$emit('close')">Annuler</button>
        <button class="btn btn-success" @click="handleSubmit">Enregistrer</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.eco-modal-backdrop { 
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
 }
.eco-modal { 
    background: #1a2220;
    border: 1px solid #33403c;
    border-radius: 10px;
    padding: 24px;
    width: 420px;
    color: #f1f3ec;
 }
.eco-modal .form-control { 
    background: #212b28;
    border-color: #33403c;
    color: #f1f3ec;
 }
.invalid-feedback { 
    color: #e8a89f;
    font-size: 12px;
 }
.is-invalid { 
    border-color: #c1584a !important;
 }
</style>