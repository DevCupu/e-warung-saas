import { defineStore } from 'pinia'
import axios from '../api/axios'
import { useAuthStore } from './auth'

export const useStoreProfile = defineStore('storeProfile', {
  state: () => ({
    profile: null,
    loading: false,
    error: null
  }),

  actions: {
    async fetchProfile() {
      const authStore = useAuthStore()
      this.loading = true
      this.error = null
      try {
        const res = await axios.get('/stores/profile')
        this.profile = res.data.data
        authStore.updateStoreInfo(this.profile)
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal mengambil profil'
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateProfile(data) {
      const authStore = useAuthStore()
      this.loading = true
      this.error = null
      try {
        const res = await axios.put('/stores/profile', data)
        this.profile = res.data.data
        authStore.updateStoreInfo(this.profile)
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memperbarui profil'
        throw err
      } finally {
        this.loading = false
      }
    },

    async changePassword(data) {
      this.loading = true
      this.error = null
      try {
        const res = await axios.put('/stores/password', data)
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal mengganti password'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
