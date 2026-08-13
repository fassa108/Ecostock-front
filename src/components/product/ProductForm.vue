<script setup>
import { ref, reactive, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Object, default: null },
  entrepots: { type: Array, default: () => [] },
})
const emit = defineEmits(['save', 'close'])

const name = ref('')
const quantity = ref('')
const expirationDate = ref('')
const status = ref('AVAILABLE')
const warehouse = ref('')

const errors = reactive({
  name: '',
  quantity: '',
  expirationDate: '',
  warehouse: '',
})

const isEditing = ref(false)

watch(
  () => props.modelValue,
  (val) => {
    isEditing.value = !!val
    name.value = val?.name ?? ''
    quantity.value = val?.quantity ?? ''
    expirationDate.value = val?.expiration_date ?? ''
    status.value = val?.status ?? 'AVAILABLE'
    warehouse.value = val?.warehouse ?? (props.entrepots[0]?.id ?? '')
    errors.name = ''
    errors.quantity = ''
    errors.expirationDate = ''
    errors.warehouse = ''
  },
  { immediate: true }
)

function isNumericOnly(value) {
  return /^[0-9]+$/.test(value.trim())
}

function isPastDate(dateStr) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const date = new Date(dateStr)
  return date < today
}

function validate() {
  errors.name = ''
  errors.quantity = ''
  errors.expirationDate = ''
  errors.warehouse = ''

  if (!name.value.trim()) {
    errors.name = 'Le nom est requis.'
  } else if (isNumericOnly(name.value)) {
    errors.name = 'Le nom doit contenir au moins une lettre.'
  }

  if (quantity.value === '' || quantity.value === null) {
    errors.quantity = 'La quantité est requise.'
  } else if (!Number.isInteger(Number(quantity.value)) || Number(quantity.value) <= 0) {
    errors.quantity = 'La quantité doit être un entier positif non nul.'
  }

  if (!expirationDate.value) {
    errors.expirationDate = "La date d'expiration est requise."
  } else if (!isEditing.value && isPastDate(expirationDate.value)) {
    // Règle appliquée uniquement à la création, comme côté serializer Django
    errors.expirationDate = "La date d'expiration ne peut pas être dans le passé."
  }

  if (!warehouse.value) {
    errors.warehouse = 'Choisis un entrepôt.'
  }

  return !errors.name && !errors.quantity && !errors.expirationDate && !errors.warehouse
}

function handleSubmit() {
  if (!validate()) return
  emit('save', {
    name: name.value.trim(),
    quantity: Number(quantity.value),
    expiration_date: expirationDate.value,
    status: status.value,
    warehouse: Number(warehouse.value),
  })
}
</script>

<template>
  <div class="eco-modal-backdrop" @click.self="$emit('close')">
    <div class="eco-modal">
      <h3 class="mb-3">{{ modelValue ? 'Modifier le produit' : 'Ajouter un produit' }}</h3>

      <div class="mb-2">
        <label class="form-label small">Nom</label>
        <input v-model="name" type="text" class="form-control" :class="{ 'is-invalid': errors.name }" />
        <div v-if="errors.name" class="invalid-feedback d-block">{{ errors.name }}</div>
      </div>

      <div class="row mb-2">
        <div class="col">
          <label class="form-label small">Quantité</label>
          <input
            v-model="quantity"
            type="number"
            min="1"
            class="form-control"
            :class="{ 'is-invalid': errors.quantity }"
          />
          <div v-if="errors.quantity" class="invalid-feedback d-block">{{ errors.quantity }}</div>
        </div>
        <div class="col">
          <label class="form-label small">Date d'expiration</label>
          <input
            v-model="expirationDate"
            type="date"
            class="form-control"
            :class="{ 'is-invalid': errors.expirationDate }"
          />
          <div v-if="errors.expirationDate" class="invalid-feedback d-block">{{ errors.expirationDate }}</div>
        </div>
      </div>

      <div class="row mb-3">
        <div class="col">
          <label class="form-label small">État</label>
          <select v-model="status" class="form-select">
            <option value="AVAILABLE">Disponible</option>
            <option value="RESERVED">Réservé</option>
            <option value="EXPIRED">Périmé</option>
          </select>
        </div>
        <div class="col">
          <label class="form-label small">Entrepôt</label>
          <select v-model="warehouse" class="form-select" :class="{ 'is-invalid': errors.warehouse }">
            <option v-for="e in entrepots" :key="e.id" :value="e.id">{{ e.name }}</option>
          </select>
          <div v-if="errors.warehouse" class="invalid-feedback d-block">{{ errors.warehouse }}</div>
        </div>
      </div>

      <div class="d-flex justify-content-end gap-2">
        <button class="btn btn-outline-secondary" @click="$emit('close')">Annuler</button>
        <button class="btn btn-success" @click="handleSubmit">Enregistrer</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.eco-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; z-index: 1000; }
.eco-modal { background: #1a2220; border: 1px solid #33403c; border-radius: 10px; padding: 24px; width: 480px; color: #f1f3ec; }
.eco-modal .form-control, .eco-modal .form-select { background: #212b28; border-color: #33403c; color: #f1f3ec; }
.invalid-feedback { color: #e8a89f; font-size: 12px; }
.is-invalid { border-color: #c1584a !important; }
</style>