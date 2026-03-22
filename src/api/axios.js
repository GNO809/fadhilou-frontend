// Configuration de base pour tous les appels vers Laravel
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // URL de Laravel
  headers: {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
  }
})

// Ajoute automatiquement le token JWT à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Gère les erreurs automatiquement
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si le token est expiré, déconnecte automatiquement
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api