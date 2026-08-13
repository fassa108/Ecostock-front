<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Sidebar from '../components/layout/Sidebar.vue'
import Entete from '../components/layout/Entete.vue'
import KpiCard from '../components/ui/KpiCard.vue'
import { useAuth } from '../services/auth'
import { getEntrepots } from '../services/warehouse'
import { getProduits } from '../services/product'

const route = useRoute()
const router = useRouter()
const { logout, username } = useAuth()

const pageTitles = {
produits: 'Produits',
entrepots: 'Entrepôts',
'entrepot-detail': "Détail de l'entrepôt",
}

const currentTitle = computed(() => pageTitles[route.name] ?? '')

const kpis = ref({
totalProduits: 0,
totalEntrepots: 0,
expirationProche: 0,
perimes: 0,
})

function isWithinNextDays(dateStr, days) {
const target = new Date(dateStr)
const today = new Date()
today.setHours(0, 0, 0, 0)
const limit = new Date(today)
limit.setDate(limit.getDate() + days)
return target >= today && target <= limit
}

async function fetchKpis() {
try {
const [entrepotsRes, produitsRes] = await Promise.all([getEntrepots(), getProduits()])
const produits = produitsRes.data

kpis.value = {
totalProduits: produits.length,
totalEntrepots: entrepotsRes.data.length,
expirationProche: produits.filter(
        (p) => p.status !== 'perime' && isWithinNextDays(p.expiration_date, 7)
      ).length,
perimes: produits.filter((p) => p.status === 'perime').length,
    }
  } catch (err) {
console.error('Erreur lors du chargement des KPI :', err)
  }
}

function handleNavigate(routeName) {
router.push({ name: routeName })
}

function handleLogout() {
logout()
}

onMounted(fetchKpis)
</script>

<template>
<div class="d-flex eco-dashboard">
<Sidebar
      :active-route="route.name"
      :user-name="username"
      @navigate="handleNavigate"
      @logout="handleLogout"
/>

<div class="flex-grow-1 d-flex flex-column eco-dashboard__content">
<Entete :title="currentTitle" />

<div class="d-flex gap-3 px-4 pt-4">
<KpiCard label="Produits en stock" :value="kpis.totalProduits" />
<KpiCard label="Entrepôts actifs" :value="kpis.totalEntrepots" />
<KpiCard label="À expiration < 7 j" :value="kpis.expirationProche" variant="amber" />
<KpiCard label="Périmés à retirer" :value="kpis.perimes" variant="clay" />
</div>

<main class="flex-grow-1 p-4 eco-dashboard__main">
<router-view />
</main>
</div>
</div>
</template>

<style scoped>
.eco-dashboard {
min-height: 100vh;
}

.eco-dashboard__content {
background-color: #fff;
}

.eco-dashboard__main {
overflow-y: auto;
}
</style>