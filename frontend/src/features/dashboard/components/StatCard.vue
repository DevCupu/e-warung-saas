<script setup>
import { ArrowUpRight, ArrowDownRight } from 'lucide-vue-next'

defineProps({
  name: String,
  value: String,
  change: String,
  trend: String,
  icon: Object,
  color: String,
  bgColor: String
})
</script>

<template>
  <div class="bg-white p-6 rounded-2xl border border-hairline shadow-sm hover:shadow-md transition-shadow">
    <div class="flex justify-between items-start mb-4">
      <div :class="['w-12 h-12 rounded-xl flex items-center justify-center', bgColor, color]">
        <component :is="icon" class="w-6 h-6" />
      </div>
      <div 
        class="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full"
        :class="{
          'text-green-700 bg-green-50': trend === 'up',
          'text-red-700 bg-red-50': trend === 'down',
          'text-slate-600 bg-slate-100': trend === 'neutral'
        }"
      >
        <ArrowUpRight v-if="trend === 'up'" class="w-3 h-3" />
        <ArrowDownRight v-if="trend === 'down'" class="w-3 h-3" />
        <span>{{ change }}</span>
      </div>
    </div>
    <div>
      <p class="text-sm font-medium text-body mb-1">{{ name }}</p>
      <h3 class="text-2xl font-bold text-ink">{{ value }}</h3>
    </div>
  </div>
</template>
