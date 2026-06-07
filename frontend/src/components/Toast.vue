<script setup>
import { ref, onMounted, watch } from 'vue'
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-vue-next'

const props = defineProps({
  message: String,
  type: {
    type: String,
    default: 'success'
  },
  duration: {
    type: Number,
    default: 3000
  }
})

const emit = defineEmits(['close'])
const isVisible = ref(false)
let timer = null

const show = () => {
  isVisible.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    isVisible.value = false
    setTimeout(() => emit('close'), 300)
  }, props.duration)
}

onMounted(() => show())
watch(() => props.message, () => show())
</script>

<template>
  <div 
    v-if="isVisible"
    class="fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl border animate-in slide-in-from-right-10 duration-300 transition-all"
    :class="{
      'bg-white border-green-100 text-green-700': type === 'success',
      'bg-white border-red-100 text-red-700': type === 'error',
      'bg-white border-blue-100 text-blue-700': type === 'info'
    }"
  >
    <div class="shrink-0">
      <CheckCircle2 v-if="type === 'success'" class="w-6 h-6 text-green-500" />
      <AlertCircle v-else-if="type === 'error'" class="w-6 h-6 text-red-500" />
      <Info v-else class="w-6 h-6 text-blue-500" />
    </div>
    
    <div class="pr-4 border-r border-slate-100">
      <p class="text-sm font-bold leading-tight">{{ type === 'success' ? 'Berhasil!' : type === 'error' ? 'Gagal' : 'Info' }}</p>
      <p class="text-xs text-slate-500 mt-0.5">{{ message }}</p>
    </div>

    <button @click="isVisible = false" class="p-1 hover:bg-slate-50 rounded-lg transition-colors">
      <X class="w-4 h-4 text-slate-400" />
    </button>
  </div>
</template>
