<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getEntrepot, updateEntrepot, getEntrepots, getAuditEntrepot } from '../../services/warehouse'
import { getProduits, updateProduit, deleteProduit, moveProduit } from '../../services/product'
import WarehouseForm from './WarehouseForm.vue'
import ProductCard from '../product/ProductCard.vue'
import ProductForm from '../product/ProductForm.vue'
import ConfirmDialog from '../ui/ConfirmDialog.vue'

const route = useRoute()
const router = useRouter()

const entrepot = ref(null)
const entrepots = ref([]) // liste complète, nécessaire pour le formulaire produit et le transfert
const produits = ref([])
const quantiteTotale = ref(0)
const isLoading = ref(true)
const errorMsg = ref(null)
const showForm = ref(false)

// --- édition / suppression / transfert de produit (même logique que ProductView) ---
const showProductForm = ref(false)
const editingProduit = ref(null)

const showDeleteConfirm = ref(false)
const deleteTarget = ref(null)

const showMoveModal = ref(false)
const moveTarget = ref(null)
const moveWarehouseId = ref('')
const moveError = ref(null)

async function fetchData() {
  isLoading.value = true
  errorMsg.value = null
  try {
    const [entrepotRes, allEntrepotsRes, produitsRes, auditRes] = await Promise.all([
      getEntrepot(route.params.id),
      getEntrepots(),
      getProduits(),
      getAuditEntrepot(route.params.id),
    ])
    entrepot.value = entrepotRes.data
    entrepots.value = allEntrepotsRes.data
    // Filtrage côté client en attendant un paramètre ?warehouse= côté API
    produits.value = produitsRes.data.filter(
      (p) => String(p.warehouse) === String(route.params.id)
    )
    // Quantité totale : calcul déjà fait côté Django (Sum), pas recalculé ici
    quantiteTotale.value = auditRes.data.quantite_totale ?? 0
  } catch (err) {
    errorMsg.value = "Impossible de charger l'entrepôt."
  } finally {
    isLoading.value = false
  }
}

async function handleSaveEntrepot(data) {
  try {
    await updateEntrepot(route.params.id, data)
    showForm.value = false
    await fetchData()
  } catch (err) {
    alert('Erreur : ' + JSON.stringify(err.response?.data ?? err.message))
  }
}

function handleEditProduit(produit) {
  editingProduit.value = produit
  showProductForm.value = true
}

async function handleSaveProduit(data) {
  try {
    await updateProduit(editingProduit.value.id, data)
    showProductForm.value = false
    await fetchData()
  } catch (err) {
    alert('Erreur : ' + JSON.stringify(err.response?.data ?? err.message))
  }
}

function handleDeleteProduit(produit) {
  deleteTarget.value = produit
  showDeleteConfirm.value = true
}

async function confirmDeleteProduit() {
  try {
    await deleteProduit(deleteTarget.value.id)
    showDeleteConfirm.value = false
    await fetchData()
  } catch (err) {
    alert('Erreur lors de la suppression : ' + JSON.stringify(err.response?.data ?? err.message))
  }
}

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
    await fetchData()
  } catch (err) {
    moveError.value = err.response?.data?.error ?? 'Erreur lors du transfert.'
  }
}

function handleBack() {
  router.push({ name: 'entrepots' })
}

onMounted(fetchData)
</script>

<template>
  <div>
    <button type="button" class="btn eco-btn-back mb-3" @click="handleBack">
      ← Retour aux entrepôts
    </button>

    <div v-if="isLoading" class="text-secondary">Chargement...</div>
    <div v-else-if="errorMsg" class="alert alert-danger">{{ errorMsg }}</div>

    <template v-else>
      <div class="eco-detail-card mb-4">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h2 class="eco-detail-title mb-1">{{ entrepot.name }}</h2>
            <p class="eco-detail-sub mb-0">{{ entrepot.location }}</p>
          </div>
          <button type="button" class="btn eco-btn-edit" @click="showForm = true">
            Modifier
          </button>
        </div>
        <p class="eco-detail-value mt-2 mb-0">
          Capacité : {{ quantiteTotale }} / {{ entrepot.capacity }}
        </p>
      </div>

      <h3 class="eco-section-title mb-3">Produits rattachés ({{ produits.length }})</h3>

      <table class="table eco-table">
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
            @edit="handleEditProduit"
            @delete="handleDeleteProduit"
            @move="handleOpenMove"
          />
          <tr v-if="produits.length === 0">
            <td colspan="5" class="text-secondary">Aucun produit dans cet entrepôt.</td>
          </tr>
        </tbody>
      </table>
    </template>

    <WarehouseForm
      v-if="showForm"
      :model-value="entrepot"
      @save="handleSaveEntrepot"
      @close="showForm = false"
    />

    <ProductForm
      v-if="showProductForm"
      :model-value="editingProduit"
      :entrepots="entrepots"
      @save="handleSaveProduit"
      @close="showProductForm = false"
    />

    <ConfirmDialog
      :show="showDeleteConfirm"
      title="Supprimer le produit"
      :message="`Supprimer « ${deleteTarget?.name} » ? Cette action est irréversible.`"
      confirm-label="Supprimer"
      @confirm="confirmDeleteProduit"
      @cancel="showDeleteConfirm = false"
    />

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
  </div>
</template>

<style scoped>
.eco-btn-back {
  background: transparent;
  border: none;
  color: #a9b5ac;
  font-size: 13px;
  padding: 0;
}

.eco-detail-card {
  background-color: #212b28;
  border: 1px solid #33403c;
  border-radius: 10px;
  padding: 24px;
}

.eco-detail-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: 24px;
  color: #f1f3ec;
}

.eco-detail-sub {
  color: #a9b5ac;
  font-size: 13px;
}

.eco-detail-value {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 13px;
  color: #f1f3ec;
}

.eco-btn-edit {
  background: transparent;
  border: 1.4px solid #6fa8b5;
  color: #6fa8b5;
  border-radius: 8px;
  font-size: 13px;
  padding: 6px 16px;
}

.eco-section-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: 18px;
  color: #f1f3ec;
}

.eco-table {
  color: #f1f3ec;
  border-color: #33403c;
}

.eco-table thead th {
  color: #6e7a73;
  font-size: 11px;
  text-transform: uppercase;
  border-color: #33403c;
}

.eco-table td {
  border-color: #33403c;
  font-size: 14px;
}

.eco-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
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

.eco-modal .form-select {
  background: #212b28;
  border-color: #33403c;
  color: #f1f3ec;
}
</style>