<script setup>
import { AlertTriangle, X, Trash2 } from 'lucide-vue-next'

const props = defineProps({
  isOpen: Boolean,
  title: {
    type: String,
    default: 'Konfirmasi Hapus'
  },
  message: {
    type: String,
    default: 'Apakah Anda yakin ingin menghapus data ini?'
  },
  loading: Boolean
})

const emit = defineEmits(['close', 'confirm'])
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="isOpen" class="fixed inset-0 z-[110] overflow-y-auto">
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-ink/40 backdrop-blur-sm" @click="emit('close')"></div>

      <!-- Modal Content -->
      <div class="flex min-h-full items-center justify-center p-4">
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 scale-95 translate-y-4"
          enter-to-class="opacity-100 scale-100 translate-y-0"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 scale-100 translate-y-0"
          leave-to-class="opacity-0 scale-95 translate-y-4"
        >
          <div class="relative w-full max-w-sm bg-white rounded-[2rem] shadow-2xl border border-hairline overflow-hidden p-8 text-center">
            <!-- Icon -->
            <div class="mx-auto w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
              <div class="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle class="w-8 h-8 text-red-600" />
              </div>
            </div>

            <!-- Text -->
            <h3 class="text-2xl font-black text-ink mb-2">{{ title }}</h3>
            <p class="text-body text-sm leading-relaxed mb-8">
              {{ message }}
            </p>

            <!-- Actions -->
            <div class="flex flex-col gap-3">
              <button 
                @click="emit('confirm')"
                :disabled="loading"
                class="w-full py-4 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 transition-all shadow-lg shadow-red-200 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
              >
                <div v-if="loading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <Trash2 v-else class="w-5 h-5" />
                {{ loading ? 'Menghapus...' : 'Ya, Hapus Sekarang' }}
              </button>
              
              <button 
                @click="emit('close')"
                :disabled="loading"
                class="w-full py-4 bg-white text-ink font-bold rounded-2xl border border-hairline hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                Batalkan
              </button>
            </div>

            <!-- Close Button -->
            <button 
              @click="emit('close')"
              class="absolute top-6 right-6 p-2 text-slate-400 hover:text-ink hover:bg-slate-100 rounded-xl transition-all"
            >
              <X class="w-5 h-5" />
            </button>
          </div>
        </Transition>
      </div>
    </div>
  </Transition>
</template>
