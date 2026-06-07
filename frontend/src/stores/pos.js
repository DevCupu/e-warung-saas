import { defineStore } from 'pinia'
import api from '../api/axios'

export const usePosStore = defineStore('pos', {
  state: () => ({
    products: [],
    categories: [],
    cart: [],
    loading: false,
    error: null,
    searchQuery: '',
    selectedCategory: 'All',
    checkoutStatus: null
  }),

  getters: {
    filteredProducts: (state) => {
      let result = state.products

      if (state.selectedCategory !== 'All') {
        result = result.filter(p => p.category?.name === state.selectedCategory)
      }

      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase()
        result = result.filter(p =>
          p.name.toLowerCase().includes(q) ||
          String(p.id) === q
        )
      }

      return result
    },

    cartTotal: (state) => state.cart.reduce((t, i) => t + i.price_sell * i.qty, 0),
    cartItemCount: (state) => state.cart.reduce((t, i) => t + i.qty, 0),

    // Map id → cart item untuk lookup O(1) di template
    cartMap: (state) => {
      const m = {}
      for (const item of state.cart) m[item.id] = item
      return m
    },
  },

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/products', { params: { limit: 200 } }), // cukup untuk warung
          api.get('/categories')
        ])
        this.products = prodRes.data.data.items || []
        this.categories = catRes.data.data || []
      } catch (err) {
        this.error = 'Gagal memuat data produk'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    addToCart(product) {
      if (product.stock <= 0) return
      const existing = this.cart.find(i => i.id === product.id)
      if (existing) {
        if (existing.qty < product.stock) existing.qty++
      } else {
        this.cart.push({ ...product, qty: 1 })
      }
    },

    removeFromCart(productId) {
      this.cart = this.cart.filter(i => i.id !== productId)
    },

    updateQuantity(productId, qty) {
      const item = this.cart.find(i => i.id === productId)
      if (!item) return
      if (qty <= 0) {
        this.removeFromCart(productId)
      } else {
        item.qty = Math.min(qty, item.stock)
      }
    },

    clearCart() {
      this.cart = []
    },

    async processCheckout(payload) {
      this.loading = true
      this.error = null
      this.checkoutStatus = null

      try {
        const transactionData = {
          items: this.cart.map(i => ({ product_id: i.id, qty: i.qty })),
          total_paid: payload.total_paid,
          payment_method: payload.payment_method,
          customer_name: payload.customer_name || ''
        }

        await api.post('/transactions', transactionData)

        // Update stok lokal — tidak perlu refetch semua produk
        for (const cartItem of this.cart) {
          const product = this.products.find(p => p.id === cartItem.id)
          if (product) product.stock -= cartItem.qty
        }

        this.clearCart()
        this.checkoutStatus = 'success'
        return true
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memproses transaksi'
        this.checkoutStatus = 'error'
        return false
      } finally {
        this.loading = false
      }
    }
  }
})
