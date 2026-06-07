import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useAdminStore = defineStore('admin', () => {
  const stats = ref(null)
  const tenants = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats')
      stats.value = res.data.data
    } catch (e) {
      error.value = 'Gagal memuat statistik'
    }
  }

  const fetchTenants = async () => {
    loading.value = true
    try {
      const res = await api.get('/admin/tenants')
      tenants.value = res.data.data || []
    } catch (e) {
      error.value = 'Gagal memuat tenant'
    } finally {
      loading.value = false
    }
  }

  const suspendTenant = async (id) => {
    await api.put(`/admin/tenants/${id}/suspend`)
    const t = tenants.value.find(t => t.id === id)
    if (t) t.is_active = false
  }

  const activateTenant = async (id) => {
    await api.put(`/admin/tenants/${id}/activate`)
    const t = tenants.value.find(t => t.id === id)
    if (t) t.is_active = true
  }

  const changeSubscription = async (id, type) => {
    await api.put(`/admin/tenants/${id}/subscription`, { subscription_type: type })
    const t = tenants.value.find(t => t.id === id)
    if (t) t.subscription_type = type
  }

  return { stats, tenants, loading, error, fetchStats, fetchTenants, suspendTenant, activateTenant, changeSubscription }
})
