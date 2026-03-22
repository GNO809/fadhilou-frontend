import api from './axios'

// Inscription
export const register = (data) => api.post('/register', data)

// Connexion
export const login = (data) => api.post('/login', data)

// Déconnexion
export const logout = () => api.post('/logout')

// Récupère le profil connecté
export const getMe = () => api.get('/me')

// Mise à jour profil
export const updateProfile = (data) => api.put('/profile', data)