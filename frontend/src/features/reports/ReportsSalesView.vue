<script setup>
import { ref, onMounted, watch } from 'vue'
import { 
  History,
  Calendar,
  Search,
  CheckCircle2,
  Clock,
  Loader2,
  Download,
  Filter
} from 'lucide-vue-next'
import { useReportStore } from '../../stores/report'
import { formatCurrency } from '../../utils/format'
import TransactionDetailModal from './components/TransactionDetailModal.vue'
import ReportTabs from './components/ReportTabs.vue'

const reportStore = useReportStore()
const selectedPeriod = ref('month')
const currentPage = ref(1)
const searchQuery = ref('')
const isModalOpen = ref(false)
const selectedTx = ref(null)

const periods = [
  { id: 'today', label: 'Hari Ini' },
  { id: 'week', label: 'Minggu Ini' },
  { id: 'month', label: 'Bulan Ini' }
]

onMounted(() => {
  reportStore.fetchSalesHistory(selectedPeriod.value, currentPage.value)
})

watch(selectedPeriod, (newPeriod) => {
  currentPage.value = 1
  reportStore.fetchSalesHistory(newPeriod, 1)
})

const goToPage = (page) => {
  if (page < 1 || page > reportStore.salesMeta.total_pages) return
  currentPage.value = page
  reportStore.fetchSalesHistory(selectedPeriod.value, page)
}

const openDetail = async (id) => {
  selectedTx.value = await reportStore.fetchTransactionDetail(id)
  if (selectedTx.value) {
    isModalOpen.value = true
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getMethodColor = (method) => {
  switch (method?.toLowerCase()) {
    case 'tunai': return 'bg-primary'
    case 'qris': return 'bg-signature-coral'
    default: return 'bg-amber-500'
  }
}
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-20">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Riwayat Penjualan</h1>
        <p class="text-slate-500 mt-1 font-medium">Daftar lengkap seluruh transaksi kasir Warung Daeng.</p>
      </div>
      
      <div class="flex items-center gap-3 bg-white p-1.5 border border-slate-200 rounded-2xl shadow-sm self-start">
        <button 
          v-for="p in periods" 
          :key="p.id"
          @click="selectedPeriod = p.id"
          :class="[
            'px-4 py-2 rounded-xl text-xs font-black transition-all uppercase tracking-wider',
            selectedPeriod === p.id ? 'bg-ink text-white shadow-md' : 'text-slate-400 hover:text-ink hover:bg-slate-50'
          ]"
        >
          {{ p.label }}
        </button>
      </div>
    </div>

    <!-- Navigation Tabs (Crucial for Mobile) -->
    <ReportTabs />

    <div class="space-y-8">
      <!-- Filters & Actions -->
      <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div class="relative w-full md:w-[400px]">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Cari ID transaksi atau nama pelanggan..." 
            class="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
          >
        </div>
        
        <div class="flex items-center gap-2 w-full md:w-auto">
          <button class="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-ink hover:bg-slate-50 transition-all">
            <Filter class="w-4 h-4" />
            Filter Lanjut
          </button>
          <button class="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-ink text-white rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-ink/10">
            <Download class="w-4 h-4" />
            Ekspor CSV
          </button>
        </div>
      </div>

    <!-- Content -->
    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden min-h-[400px] relative">
      <div v-if="reportStore.loading" class="absolute inset-0 bg-white/50 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center text-slate-400">
        <Loader2 class="w-10 h-10 animate-spin text-primary mb-2" />
        <p class="text-xs font-bold uppercase tracking-widest">Memuat Riwayat...</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th class="px-8 py-6">ID Transaksi</th>
              <th class="px-8 py-6">Waktu & Tanggal</th>
              <th class="px-8 py-6">Pelanggan</th>
              <th class="px-8 py-6">Metode</th>
              <th class="px-8 py-6 text-right">Total Transaksi</th>
              <th class="px-8 py-6">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-if="!reportStore.transactions.length && !reportStore.loading">
              <td colspan="6" class="px-8 py-32 text-center">
                <div class="flex flex-col items-center justify-center text-slate-300">
                  <History class="w-16 h-16 mb-4 opacity-20" />
                  <p class="text-sm font-medium">Belum ada transaksi terekam pada periode ini.</p>
                </div>
              </td>
            </tr>
            <tr 
              v-for="tx in reportStore.transactions" 
              :key="tx.id" 
              @click="openDetail(tx.id)"
              class="hover:bg-slate-50/50 transition-colors group cursor-pointer"
            >
              <td class="px-8 py-5">
                <span class="text-sm font-black text-ink">#TX-{{ tx.id }}</span>
              </td>
              <td class="px-8 py-5">
                <div class="flex flex-col">
                  <span class="text-sm font-bold text-ink">{{ formatDate(tx.created_at).split(',')[0] }}</span>
                  <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{{ formatDate(tx.created_at).split(',')[1] }}</span>
                </div>
              </td>
              <td class="px-8 py-5">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500 uppercase">
                    {{ (tx.customer_name || 'U').charAt(0) }}
                  </div>
                  <span class="text-sm font-bold text-slate-600">{{ tx.customer_name || 'Umum' }}</span>
                </div>
              </td>
              <td class="px-8 py-5">
                <span :class="[getMethodColor(tx.payment_method), 'px-3 py-1.5 text-white text-[10px] font-black rounded-xl shadow-sm uppercase tracking-wider']">
                  {{ tx.payment_method }}
                </span>
              </td>
              <td class="px-8 py-5 text-right">
                <span class="text-sm font-black text-primary">{{ formatCurrency(tx.total_price) }}</span>
              </td>
              <td class="px-8 py-5">
                <span v-if="tx.status === 'cancelled'" class="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-red-100">
                  <X class="w-3.5 h-3.5" />
                  Dibatalkan
                </span>
                <span v-else class="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-green-100">
                  <CheckCircle2 class="w-3.5 h-3.5" />
                  Selesai
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Pagination -->
      <div class="p-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
        <p class="text-xs font-bold text-slate-400">
          Menampilkan {{ reportStore.transactions.length }} dari {{ reportStore.salesMeta.total_items }} transaksi
        </p>
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-slate-400">
            Hal {{ reportStore.salesMeta.current_page }} / {{ reportStore.salesMeta.total_pages }}
          </span>
          <button
            @click="goToPage(currentPage - 1)"
            :disabled="currentPage <= 1 || reportStore.loading"
            class="p-2 border border-slate-200 rounded-xl bg-white transition-all"
            :class="currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 cursor-pointer'"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button
            @click="goToPage(currentPage + 1)"
            :disabled="currentPage >= reportStore.salesMeta.total_pages || reportStore.loading"
            class="p-2 border border-slate-200 rounded-xl bg-white transition-all"
            :class="currentPage >= reportStore.salesMeta.total_pages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 cursor-pointer'"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
      </div>
    </div>

    <!-- Transaction Detail Modal -->
    <TransactionDetailModal 
      :is-open="isModalOpen" 
      :transaction="selectedTx" 
      @close="isModalOpen = false" 
      @void-success="() => {
        isModalOpen = false
        reportStore.fetchSalesHistory(selectedPeriod)
      }"
    />
  </div>
</template>
