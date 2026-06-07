import { defineStore } from 'pinia'
import api from '../api/axios'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    categories: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchProducts(params = {}) {
      this.loading = true
      try {
        const response = await api.get('/products', { params: { limit: 100, ...params } })
        this.products = response.data.data.items || []
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch products'
      } finally {
        this.loading = false
      }
    },

    async fetchCategories() {
      try {
        const response = await api.get('/categories')
        this.categories = response.data.data
      } catch (error) {
        console.error('Failed to fetch categories:', error)
      }
    },

    async createCategory(name) {
      const response = await api.post('/categories', { name })
      const cat = response.data.data
      this.categories.push(cat)
      return cat
    },

    async createProduct(formData) {
      this.loading = true
      try {
        const response = await api.post('/products', formData)
        const product = response.data.data
        this.products.unshift(product) // optimistic: tambah di depan tanpa refetch
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create product'
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateProduct(id, formData) {
      this.loading = true
      try {
        const response = await api.put(`/products/${id}`, formData)
        const updated = response.data.data
        // optimistic: ganti in-place tanpa refetch semua
        const idx = this.products.findIndex(p => (p.id || p.ID) === id)
        if (idx !== -1) this.products[idx] = updated
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to update product'
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteProduct(id) {
      this.loading = true
      this.error = null
      try {
        await api.delete(`/products/${id}`)
        this.products = this.products.filter(p => (p.id || p.ID) !== id)
        return true
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to delete product'
        throw error
      } finally {
        this.loading = false
      }
    },
  }
})
