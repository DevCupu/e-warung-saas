<script setup>
import { ref, onMounted, computed, reactive } from 'vue'
import { useProductStore } from '../../stores/product'
import { formatRupiah } from '../../composables/useFormat'
import ProductModal from './components/ProductModal.vue'
import ProductTable from './components/ProductTable.vue'
import ConfirmModal from '../../components/ConfirmModal.vue'
import Toast from '../../components/Toast.vue'
import { 
  Plus, Search, Filter, Package, ArrowUpDown, ChevronDown
} from 'lucide-vue-next'

const productStore = useProductStore()
const searchQuery = ref('')
const selectedCategory = ref('All')
const sortBy = ref('name')
const sortOrder = ref('asc')

// State
const isModalOpen = ref(false)
const isConfirmOpen = ref(false)
const selectedProduct = ref(null)
const isDeleting = ref(false)
const toast = reactive({ show: false, message: '', type: 'success' })

onMounted(async () => {
  try {
    await Promise.all([
      productStore.fetchProducts(),
      productStore.fetchCategories()
    ])
  } catch (err) {
    showToast('Gagal mengambil data dari server', 'error')
  }
})

const showToast = (message, type = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
}

const filteredProducts = computed(() => {
  if (!Array.isArray(productStore.products)) return []

  let result = productStore.products.filter(product => {
    const name = product.name || ''
    const catName = product.category?.name || ''
    const matchesSearch = name.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = selectedCategory.value === 'All' || catName === selectedCategory.value
    return matchesSearch && matchesCategory
  })

  return result.sort((a, b) => {
    let valA = a[sortBy.value]
    let valB = b[sortBy.value]
    if (sortBy.value === 'name') { valA = valA.toLowerCase(); valB = valB.toLowerCase() }
    if (sortOrder.value === 'asc') return valA > valB ? 1 : -1
    return valA < valB ? 1 : -1
  })
})

const toggleSort = (key) => {
  if (sortBy.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortBy.value = key
    sortOrder.value = 'asc'
  }
}

const openAddModal = () => { selectedProduct.value = null; isModalOpen.value = true }
const openEditModal = (product) => { selectedProduct.value = product; isModalOpen.value = true }
const handleDelete = (product) => { selectedProduct.value = product; isConfirmOpen.value = true }

const confirmDelete = async () => {
  if (!selectedProduct.value) return
  const id = selectedProduct.value.id || selectedProduct.value.ID
  isDeleting.value = true
  try {
    await productStore.deleteProduct(id)
    showToast('Produk berhasil dihapus', 'success')
    isConfirmOpen.value = false
    await productStore.fetchProducts()
  } catch (err) {
    const data = err.response?.data
    showToast(data?.message || 'Gagal menghapus produk', 'error')
  } finally {
    isDeleting.value = false
  }
}

const handleModalSuccess = (msg) => {
  showToast(msg || (selectedProduct.value ? 'Produk berhasil diperbarui' : 'Produk berhasil ditambahkan'))
}


</script>

<template>
  <div class="space-y-6 pb-12">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-ink mb-1 tracking-tight">Manajemen Stok</h1>
        <p class="text-body text-sm flex items-center gap-2">
          Total <span class="font-bold text-primary">{{ filteredProducts.length }}</span> produk dalam inventaris
        </p>
      </div>
      <button @click="openAddModal"
        class="flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-primary text-white text-sm md:text-base font-bold rounded-xl md:rounded-2xl hover:bg-primary-active transition-all shadow-lg shadow-primary/20 active:scale-[0.98] group w-fit">
        <div class="w-5 h-5 md:w-6 md:h-6 rounded-lg bg-white/20 flex items-center justify-center group-hover:rotate-90 transition-transform">
          <Plus class="w-3.5 h-3.5 md:w-4 md:h-4" />
        </div>
        Tambah Produk
      </button>
    </div>

    <!-- Toolbar -->
    <div class="grid md:grid-cols-12 gap-3 md:gap-4 items-center">
      <div class="md:col-span-5 relative group">
        <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
        <input v-model="searchQuery" type="text" placeholder="Cari nama produk..."
          class="w-full pl-11 pr-4 py-3 md:py-3.5 bg-white border border-hairline rounded-xl md:rounded-2xl text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm">
      </div>

      <div class="md:col-span-3 relative">
        <Filter class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <select v-model="selectedCategory"
          class="w-full pl-11 pr-10 py-3 md:py-3.5 bg-white border border-hairline rounded-xl md:rounded-2xl outline-none focus:border-primary transition-all appearance-none cursor-pointer text-xs md:text-sm font-medium shadow-sm">
          <option value="All">Semua Kategori</option>
          <option v-for="cat in productStore.categories" :key="cat.id" :value="cat.name">{{ cat.name }}</option>
        </select>
        <ChevronDown class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      </div>

      <div class="md:col-span-4 flex gap-2">
        <button @click="toggleSort('price_sell')"
          class="flex-1 px-2 md:px-4 py-3 md:py-3.5 bg-white border border-hairline rounded-xl md:rounded-2xl text-[10px] md:text-xs font-bold text-ink hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5 md:gap-2 shadow-sm"
          :class="{ 'border-primary ring-1 ring-primary': sortBy === 'price_sell' }">
          <ArrowUpDown class="w-3.5 h-3.5 md:w-4 md:h-4" />
          Harga {{ sortBy === 'price_sell' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}
        </button>
        <button @click="toggleSort('stock')"
          class="flex-1 px-2 md:px-4 py-3 md:py-3.5 bg-white border border-hairline rounded-xl md:rounded-2xl text-[10px] md:text-xs font-bold text-ink hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5 md:gap-2 shadow-sm"
          :class="{ 'border-primary ring-1 ring-primary': sortBy === 'stock' }">
          <ArrowUpDown class="w-3.5 h-3.5 md:w-4 md:h-4" />
          Stok {{ sortBy === 'stock' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}
        </button>
      </div>
    </div>

    <!-- Table Card -->
    <div class="bg-white rounded-[2rem] border border-hairline shadow-sm overflow-hidden">
      <!-- Loading -->
      <div v-if="productStore.loading && productStore.products.length === 0" class="py-24 flex flex-col items-center justify-center">
        <div class="relative w-16 h-16">
          <div class="absolute inset-0 rounded-full border-4 border-slate-100"></div>
          <div class="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
        </div>
        <p class="mt-4 text-sm font-medium text-slate-400">Menyiapkan inventaris Anda...</p>
      </div>

      <!-- Empty -->
      <div v-else-if="filteredProducts.length === 0" class="py-24 flex flex-col items-center justify-center text-center">
        <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
          <Package class="w-10 h-10 text-slate-200" />
        </div>
        <h3 class="text-xl font-bold text-ink mb-1">Produk tidak ditemukan</h3>
        <p class="text-body text-sm max-w-[280px] mx-auto">Coba gunakan kata kunci lain atau tambahkan produk baru.</p>
        <button @click="openAddModal" class="mt-6 text-primary font-bold text-sm hover:underline">Tambah Produk Sekarang</button>
      </div>

      <!-- Table (dedicated component) -->
      <ProductTable
        v-else
        :products="filteredProducts"
        @edit="openEditModal"
        @delete="handleDelete"
      />
    </div>

    <!-- Modals & Toast -->
    <ProductModal
      :is-open="isModalOpen"
      :product="selectedProduct"
      @close="isModalOpen = false"
      @success="handleModalSuccess"
    />

    <ConfirmModal
      :is-open="isConfirmOpen"
      :loading="isDeleting"
      title="Hapus Produk?"
      message="Produk yang dihapus tidak akan muncul di stok, namun riwayat transaksi tetap tersimpan."
      @close="isConfirmOpen = false"
      @confirm="confirmDelete"
    />

    <Toast
      v-if="toast.show"
      :message="toast.message"
      :type="toast.type"
      @close="toast.show = false"
    />
  </div>
</template>
