<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getEntrepots, createEntrepot, updateEntrepot, deleteEntrepot } from '../services/warehouse'
import WarehouseCard from '../components/warehouse/WarehouseCard.vue'
import WarehouseForm from '../components/warehouse/WarehouseForm.vue'
import ConfirmDialog from '../components/ui/ConfirmDialog.vue'

const router = useRouter()
const entrepots = ref([])
const isLoading = ref(true)
const errorMsg = ref(null)

const showForm = ref(false)
const editingEntrepot = ref(null)

const showDeleteConfirm = ref(false)
const deleteTarget = ref(null)

async function fetchEntrepots() {
  isLoading.value = true
  errorMsg.value = null
  try {
    const res = await getEntrepots()
    entrepots.value = res.data.map((e) => ({ ...e, quantiteActuelle: e.quantiteActuelle ?? 0 }))
  } catch (err) {
    errorMsg.value = "Impossible de charger les entrepôts. Vérifie que le serveur Django tourne."
  } finally {
    isLoading.value = false
  }
}

function handleSelect(id) {
  router.push({ name: 'entrepot-detail', params: { id } })
}

function handleAdd() {
  editingEntrepot.value = null
  showForm.value = true
}

async function handleSave(data) {
  try {
    if (editingEntrepot.value) {
      await updateEntrepot(editingEntrepot.value.id, data)
    } else {
      await createEntrepot(data)
    }
    showForm.value = false
    await fetchEntrepots()
  } catch (err) {
    alert("Erreur lors de l'enregistrement : " + JSON.stringify(err.response?.data ?? err.message))
  }
}

function handleDelete(entrepot) {
  deleteTarget.value = entrepot
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  try {
    await deleteEntrepot(deleteTarget.value.id)
    showDeleteConfirm.value = false
    await fetchEntrepots()
  } catch (err) {
    alert('Erreur lors de la suppression : ' + JSON.stringify(err.response?.data ?? err.message))
  }
}

onMounted(fetchEntrepots)
</script>

<template>
  <div>
    <div class="d-flex justify-content-end mb-3">
      <button type="button" class="btn eco-btn-add" @click="handleAdd">
        + Ajouter un entrepôt
      </button>
    </div>

    <div v-if="isLoading" class="text-secondary">Chargement...</div>
    <div v-else-if="errorMsg" class="alert alert-danger">{{ errorMsg }}</div>

    <div v-else class="eco-entrepots-grid">
      <div v-for="entrepot in entrepots" :key="entrepot.id" class="eco-card-wrapper">
        <WarehouseCard :entrepot="entrepot" @select="handleSelect" />
        <button type="button" class="eco-btn-delete" @click.stop="handleDelete(entrepot)">
          Supprimer
        </button>
      </div>
    </div>

    <WarehouseForm
      v-if="showForm"
      :model-value="editingEntrepot"
      @save="handleSave"
      @close="showForm = false"
    />

    <ConfirmDialog
      :show="showDeleteConfirm"
      title="Supprimer l'entrepôt"
      :message="`Supprimer « ${deleteTarget?.name} » ? Les produits qui y sont rattachés seront aussi supprimés.`"
      confirm-label="Supprimer"
      @confirm="confirmDelete"
      @cancel="showDeleteConfirm = false"
    />
  </div>
</template>

<style scoped>
.eco-entrepots-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}
.eco-card-wrapper {
  position: relative;
}
.eco-btn-delete {
  position: absolute;
  top: 12px;
  right: 12px;
  background: transparent;
  border: none;
  color: #c1584a;
  font-size: 11px;
  opacity: 0;
  transition: opacity 0.15s ease;
}
.eco-card-wrapper:hover .eco-btn-delete {
  opacity: 1;
}
.eco-btn-add {
  background-color: transparent;
  border: 1.4px solid #7fb069;
  color: #7fb069;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 18px;
}
</style>