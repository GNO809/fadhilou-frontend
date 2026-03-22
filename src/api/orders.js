import api from './axios'

// Commandes du compte connecté
export const getOrders    = ()              => api.get('/orders')
export const getOrder     = (orderNumber)   => api.get(`/orders/${orderNumber}`)
export const createOrder  = (data)          => api.post('/orders', data)
export const cancelOrder  = (orderNumber)   => api.put(`/orders/${orderNumber}/cancel`)

// Commande invité — sans connexion
export const createGuestOrder = (data) => api.post('/orders/guest', data)