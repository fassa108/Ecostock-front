import axios from 'axios'
import router from '../router'

const api = axios.create({
baseURL: 'http://127.0.0.1:8000/api',
})

// Injecte automatiquement le token JWT sur chaque requête sortante,
// si un utilisateur est connecté.
api.interceptors.request.use((config) => {
const token = localStorage.getItem('access_token')
if (token) {
config.headers.Authorization = `Bearer ${token}`
  }
return config
})

// --- Gestion du rafraîchissement automatique du token ---

let isRefreshing = false
let pendingRequests = []

function onRefreshed(newAccessToken) {
pendingRequests.forEach((callback) => callback(newAccessToken))
pendingRequests = []
}

function forceLogout() {
localStorage.removeItem('access_token')
localStorage.removeItem('refresh_token')
localStorage.removeItem('username')
router.push('/login')
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
const originalRequest = error.config

// On ne tente un refresh que sur un vrai 401, et une seule fois par requête
// (évite une boucle infinie si le refresh échoue aussi).
if (error.response?.status !== 401 || originalRequest._retry) {
return Promise.reject(error)
    }

const refreshToken = localStorage.getItem('refresh_token')
if (!refreshToken) {
forceLogout()
return Promise.reject(error)
    }

originalRequest._retry = true

// Si un rafraîchissement est déjà en cours, on met cette requête en file
// d'attente plutôt que de déclencher un 2e appel /token/refresh/.
if (isRefreshing) {
    return new Promise((resolve) => {
    pendingRequests.push((newToken) => {
      originalRequest.headers.Authorization = `Bearer ${newToken}`
      resolve(api(originalRequest))
    })
  })
}

isRefreshing = true

try {
// axios brut (pas l'instance `api`) pour éviter une boucle si ce refresh
// échoue lui-même avec un 401.
const response = await axios.post('http://127.0.0.1:8000/api/token/refresh/', {
refresh: refreshToken,
      })

const newAccessToken = response.data.access
localStorage.setItem('access_token', newAccessToken)

onRefreshed(newAccessToken)
isRefreshing = false

originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
return api(originalRequest)
    } catch (refreshError) {
isRefreshing = false
pendingRequests = []
forceLogout()
return Promise.reject(refreshError)
    }
  }
)

export default api