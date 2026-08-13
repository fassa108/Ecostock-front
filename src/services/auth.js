import { ref } from 'vue'
import api from './api'
import router from '../router'

const isAuthenticated = ref(!!localStorage.getItem('access_token'))
const username = ref(localStorage.getItem('username') || '')
const authError = ref(null)

export function useAuth() {
  async function login(user, password) {
    authError.value = null
    try {
      const response = await api.post('/token/', {
        username: user,
        password,
      })

      localStorage.setItem('access_token', response.data.access)
      localStorage.setItem('refresh_token', response.data.refresh)
      localStorage.setItem('username', user)

      isAuthenticated.value = true
      username.value = user

      router.push('/dashboard')
    } catch (error) {
      authError.value = 'Identifiants incorrects ou serveur injoignable'
      throw error
    }
  }

  function logout() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('username')
    isAuthenticated.value = false
    username.value = ''
    router.push('/login')
  }

  return {
    isAuthenticated,
    username,
    authError,
    login,
    logout,
  }
}