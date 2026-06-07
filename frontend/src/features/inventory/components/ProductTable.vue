<script setup>
import { Edit2, Trash2, Image as ImageIcon } from 'lucide-vue-next'
import { formatRupiah } from '../../../composables/useFormat'
import { getImageUrl } from '../../../composables/useConfig'

const props = defineProps({
  products: { type: Array, required: true }
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full text-left">
      <thead>
        <tr class="bg-slate-50/50 border-b border-hairline">
          <th class="px-4 md:px-8 py-3 md:py-5 text-[10px] md:text-[11px] font-black text-muted uppercase tracking-widest">Detail Produk</th>
          <th class="px-3 md:px-6 py-3 md:py-5 text-[10px] md:text-[11px] font-black text-muted uppercase tracking-widest">Kategori</th>
          <th class="px-3 md:px-6 py-3 md:py-5 text-[10px] md:text-[11px] font-black text-muted uppercase tracking-widest text-right">Harga Beli</th>
          <th class="px-3 md:px-6 py-3 md:py-5 text-[10px] md:text-[11px] font-black text-muted uppercase tracking-widest text-right">Harga Jual</th>
          <th class="px-3 md:px-6 py-3 md:py-5 text-[10px] md:text-[11px] font-black text-muted uppercase tracking-widest text-center">Stok</th>
          <th class="px-4 md:px-8 py-3 md:py-5 text-[10px] md:text-[11px] font-black text-muted uppercase tracking-widest text-right">Aksi</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-hairline">
        <tr v-for="product in products" :key="product.id" class="hover:bg-slate-50/30 transition-all group">
          <td class="px-4 md:px-8 py-3 md:py-5">
            <div class="flex items-center gap-3 md:gap-4">
              <div class="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <img v-if="product.image" :src="getImageUrl(product.image)" class="w-full h-full object-cover" />
                <ImageIcon v-else class="w-5 h-5 md:w-6 md:h-6 text-slate-300" />
              </div>
              <div>
                <p class="text-xs md:text-[15px] font-black text-ink leading-tight mb-0.5 md:mb-1">{{ product.name }}</p>
                <div class="flex items-center gap-1.5 md:gap-2">
                  <span class="text-[8px] md:text-[10px] font-bold px-1 py-0.5 bg-slate-100 text-slate-500 rounded uppercase tracking-wider">ID-{{ product.id }}</span>
                  <span class="text-[9px] md:text-[11px] text-body font-medium">{{ product.unit }}</span>
                </div>
              </div>
            </div>
          </td>
          <td class="px-3 md:px-6 py-3 md:py-5">
            <span class="inline-flex items-center px-2 md:px-3 py-0.5 md:py-1 rounded-lg md:rounded-xl text-[9px] md:text-[11px] font-bold bg-white text-ink border border-hairline shadow-sm">
              {{ product.category?.name || 'Tanpa Kategori' }}
            </span>
          </td>
          <td class="px-3 md:px-6 py-3 md:py-5 text-right text-xs md:text-sm font-medium text-body">{{ formatRupiah(product.price_buy) }}</td>
          <td class="px-3 md:px-6 py-3 md:py-5 text-right">
            <p class="text-xs md:text-[15px] font-black text-ink">{{ formatRupiah(product.price_sell) }}</p>
            <p class="text-[8px] md:text-[10px] text-green-600 font-bold uppercase tracking-tight">Untung {{ formatRupiah(product.price_sell - product.price_buy) }}</p>
          </td>
          <td class="px-3 md:px-6 py-3 md:py-5 text-center">
            <div class="inline-flex flex-col items-center px-2 md:px-4 py-1 md:py-2 rounded-xl md:rounded-2xl min-w-[50px] md:min-w-[70px] border transition-all"
              :class="product.stock <= 5 ? 'bg-red-50 border-red-100 text-red-600' : 'bg-slate-50 border-slate-100 text-ink'">
              <span class="text-xs md:text-sm font-black">{{ product.stock }}</span>
              <span class="text-[8px] md:text-[9px] font-bold uppercase tracking-tighter opacity-70">{{ product.unit }}</span>
            </div>
          </td>
          <td class="px-4 md:px-8 py-3 md:py-5 text-right">
            <div class="flex items-center justify-end gap-0.5 md:gap-1">
              <button @click="emit('edit', product)" class="p-1.5 md:p-2.5 text-body hover:text-primary hover:bg-primary/10 rounded-lg md:rounded-xl transition-all">
                <Edit2 class="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <button @click.stop="emit('delete', product)" class="p-1.5 md:p-2.5 text-body hover:text-red-600 hover:bg-red-50 rounded-lg md:rounded-xl transition-all">
                <Trash2 class="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
