<script setup>
import { X, Crown, Check, ArrowRight, Zap } from 'lucide-vue-next'
import { useRouter } from 'vue-router'

const props = defineProps({
  isOpen: Boolean
})

const emit = defineEmits(['close'])
const router = useRouter()

const goToPricing = () => {
  emit('close')
  router.push('/dashboard/subscription')
}

const features = [
  'Produk Tak Terbatas (Gratis cuma 50)',
  'Laporan Penjualan Selamanya',
  'Analisa Stok & Notifikasi Kritis',
  'Multi Kasir & Manajemen Cabang'
]
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-[110] flex items-center justify-center p-4">
    <!-- Backdrop -->
    <div @click="emit('close')" class="absolute inset-0 bg-ink/40 backdrop-blur-md transition-opacity"></div>

    <!-- Modal Content -->
    <div class="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
      <!-- Gradient Header -->
      <div class="bg-gradient-to-br from-indigo-600 to-primary p-8 text-white relative overflow-hidden">
        <div class="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <Crown class="w-12 h-12 text-white/20 absolute right-6 top-6 rotate-12" />
        
        <div class="relative z-10">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
            <Zap class="w-3 h-3 fill-white" />
            Penawaran Spesial
          </div>
          <h2 class="text-2xl font-black tracking-tight leading-tight">Buka Potensi Penuh Warung Daeng Pro</h2>
        </div>
      </div>

      <!-- Features Section -->
      <div class="p-8 space-y-6">
        <p class="text-sm text-slate-500 font-medium leading-relaxed">Upgrade sekarang untuk menikmati fitur eksklusif yang dirancang untuk mempercepat pertumbuhan bisnis Anda.</p>
        
        <div class="space-y-4">
          <div v-for="f in features" :key="f" class="flex items-center gap-3">
            <div class="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center text-green-500 shrink-0">
              <Check class="w-3.5 h-3.5" />
            </div>
            <span class="text-xs font-bold text-slate-600">{{ f }}</span>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-col gap-3 pt-4">
          <button 
            @click="goToPricing"
            class="w-full py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-active transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
          >
            Upgrade Sekarang
            <ArrowRight class="w-4 h-4" />
          </button>
          <button 
            @click="emit('close')"
            class="w-full py-4 bg-slate-50 text-slate-400 font-bold rounded-2xl hover:bg-slate-100 transition-all text-xs"
          >
            Mungkin Nanti
          </button>
        </div>
      </div>

      <!-- Close Button -->
      <button 
        @click="emit('close')"
        class="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors z-20"
      >
        <X class="w-5 h-5" />
      </button>
    </div>
  </div>
</template>
