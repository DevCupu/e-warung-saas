<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { PieChart, History, Boxes } from 'lucide-vue-next'

const route = useRoute()

const tabs = [
  { name: 'Ringkasan', href: '/dashboard/laporan', icon: PieChart },
  { name: 'Penjualan', href: '/dashboard/laporan/penjualan', icon: History },
  { name: 'Stok', href: '/dashboard/laporan/stok', icon: Boxes },
]

const isActive = (href) => {
  if (href === '/dashboard/laporan') {
    return route.path === href
  }
  return route.path.startsWith(href)
}
</script>

<template>
  <!-- 
    top-[-16px] to counteract the p-4 (16px) on the parent <main> in AppLayout.vue
    This ensures the tabs stick perfectly at the top edge of the content area.
  -->
  <div class="md:hidden sticky top-[-16px] z-30 -mx-4 px-4 bg-white/95 backdrop-blur-md border-b border-slate-100 mb-8 overflow-x-auto no-scrollbar shadow-sm">
    <div class="flex items-center gap-1">
      <RouterLink 
        v-for="tab in tabs" 
        :key="tab.name"
        :to="tab.href"
        :class="[
          'flex items-center gap-2 px-6 py-4 text-[10px] font-black transition-all whitespace-nowrap uppercase tracking-widest border-b-2',
          isActive(tab.href) 
            ? 'border-primary text-primary bg-primary/5' 
            : 'border-transparent text-slate-400'
        ]"
      >
        <component :is="tab.icon" class="w-3.5 h-3.5" />
        {{ tab.name }}
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
