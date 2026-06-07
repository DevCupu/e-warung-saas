import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'
import api from '../api/axios'

export const useReportStore = defineStore('report', () => {
  const summary = ref({
    total_revenue: 0,
    transaction_count: 0,
    average_basket_size: 0,
    best_selling_product: '-'
  })
  const chart = ref([])
  const distribution = ref([])
  const transactions = ref([])
  const salesMeta = ref({ current_page: 1, total_pages: 1, total_items: 0, limit: 20 })
  const loading = ref(false)
  const error = ref(null)

  const fetchDashboardData = async (period = 'month') => {
    loading.value = true
    error.value = null
    try {
      const response = await api.get('/reports/dashboard', {
        params: { period }
      })
      const data = response.data.data
      summary.value = data.summary
      chart.value = data.chart
      distribution.value = data.distribution
      transactions.value = data.recent_transactions || []
    } catch (err) {
      error.value = 'Gagal memuat data laporan'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  const fetchSalesHistory = async (period = 'month', page = 1) => {
    loading.value = true
    try {
      const response = await api.get('/reports/sales', { params: { period, page, limit: 20 } })
      const data = response.data.data
      transactions.value = data.items || []
      salesMeta.value = data.meta || salesMeta.value
    } catch (err) {
      error.value = 'Gagal memuat riwayat penjualan'
    } finally {
      loading.value = false
    }
  }

  const fetchStockAnalysis = async () => {
    loading.value = true
    try {
      const response = await api.get('/reports/stock')
      return response.data.data || []
    } catch (err) {
      error.value = 'Gagal memuat analisa stok'
      return []
    } finally {
      loading.value = false
    }
  }

  const fetchTransactionDetail = async (id) => {
    loading.value = true
    try {
      const response = await api.get(`/transactions/${id}`)
      return response.data.data
    } catch (err) {
      error.value = 'Gagal memuat detail transaksi'
      return null
    } finally {
      loading.value = false
    }
  }

  const voidTransaction = async (id) => {
    try {
      const response = await api.post(`/transactions/${id}/void`)
      return response.data
    } catch (err) {
      throw err.response?.data?.error || 'Gagal membatalkan transaksi'
    }
  }

  return {
    summary,
    chart,
    distribution,
    transactions,
    salesMeta,
    loading,
    error,
    fetchDashboardData,
    fetchSalesHistory,
    fetchStockAnalysis,
    fetchTransactionDetail,
    voidTransaction
  }
})
