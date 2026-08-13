import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../pages/LoginView.vue'),
  },
  {
    path: '/dashboard',
    component: () => import('../pages/Dashboard.vue'),
    meta: { requiresAuth: true },
    redirect: { name: 'produits' },
    children: [
      {
        path: 'produits',
        name: 'produits',
        component: () => import('../pages/ProductView.vue'),
      },
      {
        path: 'entrepots',
        name: 'entrepots',
        component: () => import('../pages/WarehouseView.vue'),
      },
      {
        path: 'entrepots/:id',
        name: 'entrepot-detail',
        component: () => import('../components/warehouse/WarehouseDetail.vue'),
        props: true,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) return true

  const { useAuth } = await import('../services/auth')
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated.value) {
    return { name: 'login' }
  }

  return true
})

export default router