<script setup>
import { ShoppingCart } from 'lucide-vue-next'

defineProps({
  transactions: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="bg-white p-6 rounded-2xl border border-hairline shadow-sm flex flex-col">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-lg font-bold text-ink">Transaksi Terakhir</h2>
      <button class="text-sm text-link font-medium hover:underline transition-all">Lihat Semua</button>
    </div>
    <div class="flex-1 space-y-4">
      <div 
        v-for="trx in transactions" 
        :key="trx.id"
        class="flex justify-between items-center p-3 rounded-xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group cursor-pointer"
      >
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
            <ShoppingCart class="w-4 h-4 text-slate-500 group-hover:text-primary transition-colors" />
          </div>
          <div>
            <p class="text-sm font-semibold text-ink">{{ trx.id }}</p>
            <p class="text-xs text-body">{{ trx.date }}</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-sm font-bold text-ink">{{ trx.amount }}</p>
          <p class="text-[10px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full inline-block mt-0.5">{{ trx.status }}</p>
        </div>
      </div>
      
      <div v-if="transactions.length === 0" class="py-8 text-center text-slate-400">
        Belum ada transaksi hari ini.
      </div>
    </div>
  </div>
</template>
