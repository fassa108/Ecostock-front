<script setup>
import { ref, onMounted } from 'vue'
import { getProduits, createProduit, updateProduit, deleteProduit, moveProduit } from '../services/product'
import { getEntrepots } from '../services/warehouse'
import ProductCard from '../components/product/ProductCard.vue'
import ProductForm from '../components/product/ProductForm.vue'
import ConfirmDialog from '../components/ui/ConfirmDialog.vue'

const produits = ref([])
const entrepots = ref([])
const isLoading = ref(true)
const errorMsg = ref(null)

const showForm = ref(false)
const editingProduit = ref(null)

// état pour le transfert
const showMoveModal = ref(false)
const moveTarget = ref(null) // le produit qu'on transfère
const moveWarehouseId = ref('')
const moveError = ref(null)

async function fetchAll() {
  isLoading.value = true
  errorMsg.value = null
  try {
    const [produitsRes, entrepotsRes] = await Promise.all([getProduits(), getEntrepots()])
    produits.value = produitsRes.data
    console.log(produits)
    entrepots.value = entrepotsRes.data
  } catch (err) {
    errorMsg.value = 'Impossible de charger les produits.'
  } finally {
    isLoading.value = false
  }
}

function handleAdd() {
  editingProduit.value = null
  showForm.value = true
}

function handleEdit(produit) {
  editingProduit.value = produit
  showForm.value = true
}

async function handleSave(data) {
  try {
    if (editingProduit.value) {
      await updateProduit(editingProduit.value.id, data)
    } else {
      await createProduit(data)
    }
    showForm.value = false
    await fetchAll()
  } catch (err) {
    alert('Erreur : ' + JSON.stringify(err.response?.data ?? err.message))
  }
}

const showDeleteConfirm = ref(false)
const deleteTarget = ref(null)

function handleDelete(produit) {
  deleteTarget.value = produit
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  try {
    await deleteProduit(deleteTarget.value.id)
    showDeleteConfirm.value = false
    await fetchAll()
  } catch (err) {
    alert('Erreur lors de la suppression : ' + JSON.stringify(err.response?.data ?? err.message))
  }
}

// --- Transfert ---
function handleOpenMove(produit) {
  moveTarget.value = produit
  moveWarehouseId.value = ''
  moveError.value = null
  showMoveModal.value = true
}

async function handleConfirmMove() {
  moveError.value = null
  if (!moveWarehouseId.value) {
    moveError.value = 'Choisis un entrepôt cible.'
    return
  }
  try {
    await moveProduit(moveTarget.value.id, moveWarehouseId.value)
    showMoveModal.value = false
    await fetchAll()
  } catch (err) {
    // Le backend renvoie un message précis (périmé / capacité dépassée / etc.)
    // dans err.response.data.error — on l'affiche directement à l'utilisateur.
    moveError.value = err.response?.data?.error ?? 'Erreur lors du transfert.'
  }
}

onMounted(fetchAll)
</script>

<template>
  <div>
    <div class="d-flex justify-content-end mb-3">
      <button type="button" class="btn btn-succes eco-btn-add" @click="handleAdd">
        + Ajouter un produit
      </button>
    </div>

    <div v-if="isLoading" class="text-secondary">Chargement...</div>
    <div v-else-if="errorMsg" class="alert alert-danger">{{ errorMsg }}</div>

    <table v-else class="table eco-table">
      <thead>
        <tr>
          <th>Produit</th>
          <th>Quantité</th>
          <th>Expiration</th>
          <th>État</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <ProductCard
          v-for="produit in produits"
          :key="produit.id"
          :produit="produit"
          @edit="handleEdit"
          @delete="handleDelete"
          @move="handleOpenMove"
        />
        <tr v-if="produits.length === 0">
          <td colspan="5" class="text-secondary">Aucun produit.</td>
        </tr>
      </tbody>
    </table>

    <ProductForm
      v-if="showForm"
      :model-value="editingProduit"
      :entrepots="entrepots"
      @save="handleSave"
      @close="showForm = false"
    />

    <!-- Modal de transfert -->
    <div v-if="showMoveModal" class="eco-modal-backdrop" @click.self="showMoveModal = false">
      <div class="eco-modal">
        <h3 class="mb-3">Transférer "{{ moveTarget.name }}"</h3>

        <div v-if="moveError" class="alert alert-danger py-2">{{ moveError }}</div>

        <label class="form-label small">Entrepôt cible</label>
        <select v-model="moveWarehouseId" class="form-select mb-3">
          <option value="" disabled>Choisir un entrepôt</option>
          <option
            v-for="e in entrepots.filter((e) => e.id !== moveTarget.warehouse)"
            :key="e.id"
            :value="e.id"
          >
            {{ e.name }}
          </option>
        </select>

        <div class="d-flex justify-content-end gap-2">
          <button class="btn btn-outline-secondary" @click="showMoveModal = false">Annuler</button>
          <button class="btn btn-success" @click="handleConfirmMove">Confirmer le transfert</button>
        </div>
      </div>
    </div>

    <ConfirmDialog
      :show="showDeleteConfirm"
      title="Supprimer le produit"
      :message="`Supprimer « ${deleteTarget?.name} » ? Cette action est irréversible.`"
      confirm-label="Supprimer"
      @confirm="confirmDelete"
      @cancel="showDeleteConfirm = false"
    />
  </div>
</template>

<style scoped>
.eco-btn-add { 
  background-color: transparent;
   border: 1.4px solid #7fb069;
   color: #7fb069;
   border-radius: 20px;
   font-size: 13px;
   font-weight: 600;
   padding: 6px 18px;
 }
.eco-table { color: #f1f3ec;
   border-color: #33403c;
 }
.eco-table thead th { color: #6e7a73;
   font-size: 11px;
   text-transform: uppercase;
   border-color: #33403c;
 }
.eco-table td { border-color: #33403c;
   font-size: 14px;
   vertical-align: middle;
 }
.eco-modal-backdrop { position: fixed;
   inset: 0;
   background: rgba(0,0,0,0.55);
   display: flex;
   align-items: center;
   justify-content: center;
   z-index: 1000;
 }
.eco-modal { background: #1a2220;
   border: 1px solid #33403c;
   border-radius: 10px;
   padding: 24px;
   width: 420px;
   color: #f1f3ec;
 }
.eco-modal .form-select { background: #212b28;
 border-color: #33403c;
 color: #f1f3ec;
 }
</style>