import api from './api'

/**
 * Appels API liés aux entrepôts (Warehouse).
 * Toutes les fonctions retournent la Promise axios brute :
 * pense à faire .then(res => res.data) ou await + .data côté appelant.
 */

export function getEntrepots() {
  return api.get('/warehouses/')
}

export function getEntrepot(id) {
  return api.get(`/warehouses/${id}/`)
}

export function createEntrepot(data) {
  // data attendu : { name, location, capacity }
  return api.post('/warehouses/', data)
}

export function updateEntrepot(id, data) {
  return api.put(`/warehouses/${id}/`, data)
}

export function deleteEntrepot(id) {
  return api.delete(`/warehouses/${id}/`)
}

export function getAuditEntrepot(id) {
  // Correspond à GET /api/warehouses/{id}/audit/
  return api.get(`/warehouses/${id}/audit/`)
}