<script setup>
import { ref, onMounted, watch } from 'vue'
import { 
  BarChart3, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  Calendar,
  Filter,
  Search,
  FileText,
  CreditCard,
  Wallet,
  ShoppingBag,
  Loader2,
  Clock,
  X
} from 'lucide-vue-next'
import { useReportStore } from '../../stores/report'
import { formatCurrency } from '../../utils/format'
import TransactionDetailModal from './components/TransactionDetailModal.vue'
import ReportTabs from './components/ReportTabs.vue'

const reportStore = useReportStore()
const selectedPeriod = ref('month')
const isModalOpen = ref(false)
const selectedTx = ref(null)

const periods = [
  { id: 'today', label: 'Hari Ini' },
  { id: 'week', label: 'Minggu Ini' },
  { id: 'month', label: 'Bulan Ini' }
]

onMounted(() => {
  reportStore.fetchDashboardData(selectedPeriod.value)
})

watch(selectedPeriod, (newPeriod) => {
  reportStore.fetchDashboardData(newPeriod)
})

const openDetail = async (id) => {
  selectedTx.value = await reportStore.fetchTransactionDetail(id)
  if (selectedTx.value) {
    isModalOpen.value = true
  }
}

const getMethodColor = (method) => {
  switch (method?.toLowerCase()) {
    case 'tunai': return 'bg-primary'
    case 'qris': return 'bg-signature-coral'
    default: return 'bg-amber-500'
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
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-20">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Laporan Bisnis</h1>
        <p class="text-slate-500 mt-1 font-medium">Analisa performa Warung Daeng Anda secara mendalam.</p>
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

    <!-- Loading State (First Load) -->
    <div v-if="reportStore.loading && !reportStore.chart.length" class="h-[60vh] flex flex-col items-center justify-center text-slate-400">
      <Loader2 class="w-12 h-12 animate-spin text-primary mb-4" />
      <p class="font-bold">Menganalisa data Anda...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="reportStore.error" class="h-[60vh] flex flex-col items-center justify-center text-slate-400">
      <div class="p-4 bg-red-50 text-red-500 rounded-2xl mb-4">
        <AlertTriangle class="w-8 h-8" />
      </div>
      <p class="font-bold mb-4">{{ reportStore.error }}</p>
      <button 
        @click="reportStore.fetchDashboardData(selectedPeriod)"
        class="px-6 py-2 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20"
      >
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <!-- Quick Stats Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative">
        <!-- Optional Loading Overlay for switching periods -->
        <div v-if="reportStore.loading" class="absolute inset-0 bg-white/50 backdrop-blur-[2px] z-20 rounded-3xl flex items-center justify-center">
           <Loader2 class="w-8 h-8 animate-spin text-primary" />
        </div>

        <!-- Revenue -->
        <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-20 h-20 bg-green-50 rounded-full blur-2xl"></div>
          <div class="flex items-center gap-4 mb-4 relative z-10">
            <div class="bg-green-50 text-green-600 p-3 rounded-2xl">
              <Wallet class="w-6 h-6" />
            </div>
            <div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Pendapatan</p>
              <p class="text-xl font-black text-ink tracking-tight">{{ formatCurrency(reportStore.summary?.total_revenue || 0) }}</p>
            </div>
          </div>
        </div>

        <!-- Transactions -->
        <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-20 h-20 bg-primary/5 rounded-full blur-2xl"></div>
          <div class="flex items-center gap-4 mb-4 relative z-10">
            <div class="bg-primary/10 text-primary p-3 rounded-2xl">
              <ShoppingBag class="w-6 h-6" />
            </div>
            <div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Transaksi</p>
              <p class="text-xl font-black text-ink tracking-tight">{{ reportStore.summary?.transaction_count || 0 }}</p>
            </div>
          </div>
        </div>

        <!-- Average Basket -->
        <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-20 h-20 bg-amber-50 rounded-full blur-2xl"></div>
          <div class="flex items-center gap-4 mb-4 relative z-10">
            <div class="bg-amber-50 text-amber-600 p-3 rounded-2xl">
              <FileText class="w-6 h-6" />
            </div>
            <div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rata-rata Struk</p>
              <p class="text-xl font-black text-ink tracking-tight">{{ formatCurrency(reportStore.summary?.average_basket_size || 0) }}</p>
            </div>
          </div>
        </div>

        <!-- Best Seller -->
        <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-20 h-20 bg-purple-50 rounded-full blur-2xl"></div>
          <div class="flex items-center gap-4 mb-4 relative z-10">
            <div class="bg-purple-50 text-purple-600 p-3 rounded-2xl">
              <TrendingUp class="w-6 h-6" />
            </div>
            <div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Produk Terlaris</p>
              <p class="text-sm font-black text-ink line-clamp-1">{{ reportStore.summary?.best_selling_product || '-' }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Revenue Chart Card -->
        <div class="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col h-[450px]">
          <div class="flex items-center justify-between mb-10">
            <div>
              <h3 class="text-xl font-black text-ink">Grafik Penjualan</h3>
              <p class="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Tren pendapatan harian</p>
            </div>
            <div class="p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <TrendingUp class="w-5 h-5 text-primary" />
            </div>
          </div>
          
          <!-- Dynamic Chart Bars -->
          <div class="flex-1 flex items-end gap-3 px-2 pb-2 min-h-0">
            <div v-if="!reportStore.chart || reportStore.chart.length === 0" class="w-full h-full flex items-center justify-center text-slate-300 italic text-sm">
              Belum ada data transaksi untuk periode ini.
            </div>
            <template v-else>
              <div 
                v-for="day in reportStore.chart" 
                :key="day.date" 
                class="flex-1 bg-primary/10 hover:bg-primary rounded-t-xl transition-all relative group cursor-pointer" 
                :style="{ height: (day.revenue / (Math.max(...reportStore.chart.map(d => d.revenue || 0)) || 1) * 100) + '%' }"
              >
                <div class="absolute -top-12 left-1/2 -translate-x-1/2 bg-ink text-white text-[10px] px-3 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap z-20 shadow-xl font-black">
                  {{ formatCurrency(day.revenue || 0) }}
                </div>
              </div>
            </template>
          </div>
          <div v-if="reportStore.chart && reportStore.chart.length > 0" class="flex justify-between mt-6 px-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <span v-for="day in reportStore.chart" :key="day.date">{{ day.date?.split('-')[2] || '' }}</span>
          </div>
        </div>

        <!-- Payment Method Distribution -->
        <div class="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col">
          <h3 class="text-xl font-black text-ink mb-2">Metode Pembayaran</h3>
          <p class="text-xs text-slate-400 font-bold uppercase tracking-wider mb-10">Paling banyak digunakan</p>
          
          <div class="flex-1 flex flex-col justify-center space-y-8">
            <div v-if="!reportStore.distribution || reportStore.distribution.length === 0" class="text-center py-10 text-slate-300 italic text-sm">
              Data tidak tersedia.
            </div>
            <div v-for="item in reportStore.distribution" :key="item.method" class="group">
              <div class="flex justify-between items-center mb-3">
                <span class="text-sm font-black text-ink flex items-center gap-2">
                   <div :class="[getMethodColor(item.method), 'w-2 h-2 rounded-full']"></div>
                   {{ item.method }}
                </span>
                <span class="text-sm font-black text-ink bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">{{ Math.round(item.percentage || 0) }}%</span>
              </div>
              <div class="w-full h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                <div 
                  :class="[getMethodColor(item.method), 'h-full rounded-full transition-all duration-1000']" 
                  :style="{ width: (item.percentage || 0) + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Transactions Table -->
      <div class="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div class="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
          <div>
            <h3 class="text-xl font-black text-ink">Transaksi Terbaru</h3>
            <p class="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">10 Aktivitas kasir terakhir</p>
          </div>
          <RouterLink to="/dashboard/laporan/penjualan" class="px-6 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-black text-ink hover:bg-slate-50 transition-all shadow-sm">
            Lihat Semua
          </RouterLink>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th class="px-8 py-5">ID Transaksi</th>
                <th class="px-8 py-5">Waktu</th>
                <th class="px-8 py-5">Pelanggan</th>
                <th class="px-8 py-5">Total Bayar</th>
                <th class="px-8 py-5">Metode</th>
                <th class="px-8 py-5">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-if="!reportStore.transactions || reportStore.transactions.length === 0">
                <td colspan="6" class="px-8 py-20 text-center text-slate-300 italic font-medium">Belum ada transaksi terekam.</td>
              </tr>
              <tr 
                v-for="tx in reportStore.transactions" 
                :key="tx.id" 
                @click="openDetail(tx.id)"
                class="hover:bg-slate-50/50 transition-colors group cursor-pointer"
              >
                <td class="px-8 py-5 text-sm font-black text-ink">#TX-{{ tx.id }}</td>
                <td class="px-8 py-5">
                  <div class="flex items-center gap-2 text-xs text-slate-500 font-bold">
                    <Clock class="w-3.5 h-3.5 text-slate-300" />
                    {{ formatDate(tx.created_at) }}
                  </div>
                </td>
                <td class="px-8 py-5 text-sm font-bold text-slate-600">{{ tx.customer_name || 'Umum' }}</td>
                <td class="px-8 py-5 text-sm font-black text-primary">{{ formatCurrency(tx.total_price || 0) }}</td>
                <td class="px-8 py-5">
                  <span :class="[getMethodColor(tx.payment_method), 'px-3 py-1.5 text-white text-[10px] font-black rounded-xl shadow-sm uppercase tracking-wider']">
                    {{ tx.payment_method }}
                  </span>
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
      </div>
    </template>
  </div>

    <!-- Transaction Detail Modal -->
    <TransactionDetailModal 
      :is-open="isModalOpen" 
      :transaction="selectedTx" 
      @close="isModalOpen = false" 
      @void-success="() => {
        isModalOpen = false
        reportStore.fetchDashboardData(selectedPeriod)
      }"
    />
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
</style>
