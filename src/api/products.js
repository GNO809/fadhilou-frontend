import api from './axios'

export const getProducts        = (params) => api.get('/products', { params })
export const getProduct         = (slug)   => api.get(`/products/${slug}`)
export const getFeaturedProducts = ()      => api.get('/products/featured')
export const getCategories      = ()       => api.get('/categories')
export const getCategory        = (slug)   => api.get(`/categories/${slug}`)