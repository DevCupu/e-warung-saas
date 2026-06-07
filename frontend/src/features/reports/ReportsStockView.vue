<script setup>
import { ref, onMounted, computed } from 'vue'
import { 
  Boxes,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  PackageCheck,
  Search,
  Loader2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-vue-next'
import { useReportStore } from '../../stores/report'
import { formatCurrency } from '../../utils/format'
import ReportTabs from './components/ReportTabs.vue'

const reportStore = useReportStore()
const stockData = ref([])
const searchQuery = ref('')

onMounted(async () => {
  stockData.value = await reportStore.fetchStockAnalysis()
})

const filteredStock = computed(() => {
  if (!searchQuery.value) return stockData.value
  return stockData.value.filter(item => 
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const stockStats = computed(() => {
  const totalItems = stockData.value.length
  const lowStockItems = stockData.value.filter(item => item.stock <= 5).length
  const totalValue = stockData.value.reduce((acc, item) => acc + (item.total_value || 0), 0)
  
  return [
    { name: 'Total Item', value: totalItems, icon: Boxes, color: 'text-primary', bg: 'bg-primary/10' },
    { name: 'Stok Menipis', value: lowStockItems, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50' },
    { name: 'Nilai Aset Stok', value: formatCurrency(totalValue), icon: PackageCheck, color: 'text-green-600', bg: 'bg-green-50' },
  ]
})
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-20">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Analisa Stok</h1>
        <p class="text-slate-500 mt-1 font-medium">Pantau kesehatan inventaris dan aset barang Warung Daeng.</p>
      </div>
    </div>

    <!-- Navigation Tabs (Crucial for Mobile) -->
    <ReportTabs />

    <div class="space-y-8">

    <!-- Quick Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div 
        v-for="stat in stockStats" 
        :key="stat.name"
        class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5 group hover:shadow-md transition-all"
      >
        <div :class="[stat.bg, stat.color, 'p-4 rounded-2xl transition-transform group-hover:scale-110']">
          <component :is="stat.icon" class="w-7 h-7" />
        </div>
        <div>
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{{ stat.name }}</p>
          <p class="text-xl font-black text-ink tracking-tight">{{ stat.value }}</p>
        </div>
      </div>
    </div>

    <!-- Inventory Health -->
    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative">
      <div class="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 class="text-xl font-black text-ink">Status Inventaris</h3>
          <p class="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Daftar produk berdasarkan ketersediaan</p>
        </div>
        
        <div class="relative w-full md:w-[300px]">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Cari nama produk..." 
            class="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:bg-white focus:border-primary outline-none transition-all"
          >
        </div>
      </div>

      <div v-if="reportStore.loading" class="absolute inset-0 bg-white/50 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
        <Loader2 class="w-10 h-10 animate-spin text-primary mb-2" />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th class="px-8 py-5">Nama Produk</th>
              <th class="px-8 py-5">Jumlah Stok</th>
              <th class="px-8 py-5">Nilai Stok</th>
              <th class="px-8 py-5">Status</th>
              <th class="px-8 py-5">Saran Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-if="!filteredStock.length && !reportStore.loading">
              <td colspan="5" class="px-8 py-20 text-center text-slate-300 italic font-medium">Data stok tidak ditemukan.</td>
            </tr>
            <tr v-for="item in filteredStock" :key="item.name" class="hover:bg-slate-50/50 transition-colors group">
              <td class="px-8 py-5">
                <span class="text-sm font-black text-ink group-hover:text-primary transition-colors">{{ item.name }}</span>
              </td>
              <td class="px-8 py-5">
                <span class="text-sm font-black text-ink">{{ item.stock }} Unit</span>
              </td>
              <td class="px-8 py-5">
                <span class="text-sm font-black text-slate-600">{{ formatCurrency(item.total_value) }}</span>
              </td>
              <td class="px-8 py-5">
                <span v-if="item.stock <= 5" class="px-3 py-1 bg-red-50 text-red-500 rounded-full text-[10px] font-black uppercase tracking-wider border border-red-100">
                  Stok Kritis
                </span>
                <span v-else-if="item.stock <= 15" class="px-3 py-1 bg-amber-50 text-amber-500 rounded-full text-[10px] font-black uppercase tracking-wider border border-amber-100">
                  Stok Rendah
                </span>
                <span v-else class="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-green-100">
                  Aman
                </span>
              </td>
              <td class="px-8 py-5">
                <button v-if="item.stock <= 15" class="text-[10px] font-black text-primary hover:underline uppercase tracking-widest flex items-center gap-1">
                   Order Stok Baru <ArrowUpRight class="w-3 h-3" />
                </button>
                <span v-else class="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Normal</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      </div>
    </div>
  </div>
</template>
