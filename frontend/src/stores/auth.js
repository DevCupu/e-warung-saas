import { defineStore } from 'pinia'
import api from '../api/axios'

export const useAuthStore = defineStore('auth', {
  state: () => {
    const safeParse = (key) => {
      try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : null
      } catch (e) {
        return null
      }
    }

    return {
      user: safeParse('user'),
      token: localStorage.getItem('token') || null,
      store: safeParse('store'),
      loading: false,
      error: null,
    }
  },

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null
      try {
        const response = await api.post('/auth/login', credentials)
        const { token, store } = response.data.data

        this.token = token
        this.store = store

        localStorage.setItem('token', token)
        localStorage.setItem('store', JSON.stringify(store))

        return response.data

      } catch (error) {
        this.error = error.response?.data?.message || 'Login failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    async register(userData) {
      this.loading = true
      this.error = null
      try {
        const response = await api.post('/auth/register', userData)
        return response.data.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Registration failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = null
      this.store = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('store')
      localStorage.removeItem('user')
    },
    
    updateStoreInfo(storeData) {
      this.store = storeData
      localStorage.setItem('store', JSON.stringify(storeData))
    },
  },
})
