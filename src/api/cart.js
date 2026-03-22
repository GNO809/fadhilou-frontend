import api from './axios'

// Voir le panier
export const getCart = () => api.get('/cart')

// Ajouter au panier
export const addToCart = (data) => api.post('/cart', data)

// Modifier quantité
export const updateCartItem = (id, data) => api.put(`/cart/${id}`, data)

// Supprimer un article
export const removeCartItem = (id) => api.delete(`/cart/${id}`)

// Vider le panier
export const clearCart = () => api.delete('/cart')