import api from './api'

/**
 * Appels API liés aux produits (Product).
 * Toutes les fonctions retournent la Promise axios brute :
 * faire .then(res => res.data) ou await + .data côté a la recupreation
 */

export function getProduits(params = {}) {
  // params optionnel, ex: { warehouse: 3 } si tu ajoutes un filtre côté Django
  return api.get('/products/', { params })
}

export function getProduit(id) {
  return api.get(`/products/${id}/`)
}

export function createProduit(data) {
  // data attendu : { name, quantity, expiration_date, status, warehouse }
  return api.post('/products/', data)
}

export function updateProduit(id, data) {
  return api.put(`/products/${id}/`, data)
}

export function deleteProduit(id) {
  return api.delete(`/products/${id}/`)
}

export function moveProduit(id, warehouseId) {
  // Correspond à POST /api/products/{id}/move/
  return api.post(`/products/${id}/move/`, { warehouse: warehouseId })
}