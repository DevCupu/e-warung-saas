<script setup>
import { X, Printer, Receipt, Calendar, User, CreditCard, ShoppingBag, Trash2, AlertCircle, Loader2 } from 'lucide-vue-next'
import { formatCurrency } from '../../../utils/format'
import { useReportStore } from '../../../stores/report'
import { ref } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  transaction: Object
})

const emit = defineEmits(['close', 'void-success'])
const reportStore = useReportStore()
const isVoiding = ref(false)
const showVoidConfirm = ref(false)

const handleVoid = async () => {
  isVoiding.value = true
  try {
    await reportStore.voidTransaction(props.transaction.id)
    emit('void-success')
  } catch (err) {
    alert(err)
  } finally {
    isVoiding.value = false
    showVoidConfirm.value = false
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { 
    day: '2-digit', 
    month: 'long', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
    <!-- Backdrop -->
    <div @click="emit('close')" class="absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity"></div>

    <!-- Modal Content -->
    <div class="relative bg-white w-full max-w-lg rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col my-4 md:my-8 max-h-[90vh]">
      <!-- Header -->
      <div class="px-6 py-5 md:px-10 md:py-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
        <div class="flex items-center gap-3 md:gap-4">
          <div class="p-2 md:p-3 bg-primary/10 rounded-xl md:rounded-2xl">
            <Receipt class="w-5 h-5 md:w-6 md:h-6 text-primary" />
          </div>
          <div>
            <h3 class="text-lg md:text-xl font-black text-ink">Detail Transaksi</h3>
            <p class="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">#TX-{{ transaction?.id }}</p>
          </div>
        </div>
        <button @click="emit('close')" class="p-2 md:p-2.5 hover:bg-slate-200 rounded-full transition-colors">
          <X class="w-5 h-5 md:w-6 md:h-6 text-slate-400" />
        </button>
      </div>

      <!-- Content -->
      <div class="p-6 md:p-10 overflow-y-auto custom-scrollbar flex-1">
        <!-- Status Banner -->
        <div v-if="transaction?.status === 'cancelled'" class="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
          <AlertCircle class="w-5 h-5" />
          <span class="text-sm font-black uppercase tracking-wider">Transaksi Dibatalkan</span>
        </div>

        <!-- Info Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-10">
          <div class="space-y-1 md:space-y-1.5">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Waktu Transaksi</p>
            <div class="flex items-center gap-2 text-sm font-bold text-ink">
              <Calendar class="w-4 h-4 text-slate-300" />
              {{ formatDate(transaction?.created_at) }}
            </div>
          </div>
          <div class="space-y-1 md:space-y-1.5">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pelanggan</p>
            <div class="flex items-center gap-2 text-sm font-bold text-ink">
              <User class="w-4 h-4 text-slate-300" />
              {{ transaction?.customer_name || 'Umum' }}
            </div>
          </div>
          <div class="space-y-1 md:space-y-1.5">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Metode Pembayaran</p>
            <div class="flex items-center gap-2 text-sm font-bold text-ink">
              <CreditCard class="w-4 h-4 text-slate-300" />
              <span class="px-2 py-0.5 md:px-2.5 md:py-1 bg-slate-100 rounded-lg text-[10px] uppercase font-black tracking-wider">{{ transaction?.payment_method }}</span>
            </div>
          </div>
          <div class="space-y-1 md:space-y-1.5">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kasir</p>
            <div class="flex items-center gap-2 text-sm font-bold text-ink">
              <ShoppingBag class="w-4 h-4 text-slate-300" />
              Warung Daeng
            </div>
          </div>
        </div>

        <!-- Items Table -->
        <div class="mb-8 md:mb-10">
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 md:mb-5">Daftar Belanja</p>
          <div class="space-y-3 md:space-y-4">
            <div v-for="item in transaction?.items" :key="item.id" class="flex items-center justify-between p-4 md:p-5 bg-slate-50 rounded-xl md:rounded-2xl border border-slate-100">
              <div class="flex flex-col gap-0.5">
                <span class="text-sm font-black text-ink">{{ item.product?.name || 'Produk dihapus' }}</span>
                <span class="text-xs text-slate-500 font-bold">{{ item.qty }} x {{ formatCurrency(item.price_at_time) }}</span>
              </div>
              <span class="text-sm font-black text-ink">{{ formatCurrency(item.subtotal) }}</span>
            </div>
          </div>
        </div>

        <!-- Totals -->
        <div class="space-y-3 md:space-y-4 p-6 md:p-8 bg-ink text-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-xl">
          <div class="flex justify-between text-white/60 text-sm font-bold">
            <span>Subtotal</span>
            <span>{{ formatCurrency(transaction?.total_price) }}</span>
          </div>
          <div class="flex justify-between text-white/60 text-sm font-bold">
            <span>Pajak (0%)</span>
            <span>Rp0</span>
          </div>
          <div class="pt-3 md:pt-4 border-t border-white/10 flex justify-between items-end">
            <span class="text-sm font-bold">Total Akhir</span>
            <span class="text-2xl md:text-3xl font-black text-primary">{{ formatCurrency(transaction?.total_price) }}</span>
          </div>
          <div class="pt-3 md:pt-4 flex justify-between text-sm font-bold">
            <span class="text-white/60">Dibayar</span>
            <span>{{ formatCurrency(transaction?.total_paid) }}</span>
          </div>
          <div class="flex justify-between text-sm font-bold">
            <span class="text-white/60">Kembali</span>
            <span class="text-green-400 font-black">{{ formatCurrency(transaction?.change_amount) }}</span>
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="p-6 md:p-10 border-t border-slate-100 flex flex-col sm:flex-row gap-3 md:gap-4 bg-white shrink-0">
        <button 
          v-if="transaction?.status !== 'cancelled' && !showVoidConfirm"
          @click="showVoidConfirm = true"
          class="flex items-center justify-center gap-2 py-3.5 md:py-4.5 px-6 border-2 border-red-100 text-red-500 font-black rounded-xl md:rounded-2xl hover:bg-red-50 transition-all text-sm md:text-base"
        >
          <Trash2 class="w-5 h-5" />
          Batalkan Transaksi
        </button>

        <div v-if="showVoidConfirm" class="flex-1 flex flex-col sm:flex-row gap-3 animate-in slide-in-from-bottom-2 duration-200">
          <div class="flex-1 flex items-center gap-3 px-4 py-3 bg-red-50 rounded-xl border border-red-100">
            <AlertCircle class="w-5 h-5 text-red-500 shrink-0" />
            <p class="text-[10px] font-bold text-red-700 leading-tight">Yakin batalkan? Stok & pendapatan akan dikembalikan.</p>
          </div>
          <div class="flex gap-2">
            <button @click="showVoidConfirm = false" class="px-4 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-200 transition-all">Batal</button>
            <button 
              @click="handleVoid" 
              :disabled="isVoiding"
              class="px-6 py-3 bg-red-500 text-white font-bold rounded-xl text-sm hover:bg-red-600 transition-all flex items-center gap-2 shadow-lg shadow-red-200 disabled:opacity-50"
            >
              <Loader2 v-if="isVoiding" class="w-4 h-4 animate-spin" />
              Ya, Batalkan
            </button>
          </div>
        </div>

        <button 
          v-if="!showVoidConfirm"
          class="flex-1 flex items-center justify-center gap-2 py-3.5 md:py-4.5 bg-white border-2 border-slate-200 text-ink font-black rounded-xl md:rounded-2xl hover:bg-slate-50 transition-all text-sm md:text-base"
        >
          <Printer class="w-5 h-5" />
          Cetak Struk
        </button>
        <button v-if="!showVoidConfirm" @click="emit('close')" class="w-full sm:w-auto px-10 py-3.5 md:py-4.5 bg-slate-100 text-slate-600 font-black rounded-xl md:rounded-2xl hover:bg-slate-200 transition-all text-sm md:text-base">
          Tutup
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
</style>
