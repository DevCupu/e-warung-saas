<script setup>
import { RouterLink } from 'vue-router'
import { Home, ArrowLeft, Ghost } from 'lucide-vue-next'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]"></div>
      <div class="absolute bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-signature-coral/5 blur-[100px]"></div>
    </div>

    <div class="max-w-xl w-full text-center relative z-10">
      <!-- Icon/Illustration -->
      <div class="mb-8 relative inline-block">
        <div class="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto relative z-10">
          <Ghost class="w-12 h-12 text-primary animate-bounce" />
        </div>
        <div class="absolute -bottom-2 -right-2 w-12 h-12 bg-signature-coral rounded-2xl flex items-center justify-center shadow-lg transform rotate-12">
          <span class="text-white font-black text-xl">!</span>
        </div>
      </div>

      <h1 class="text-[120px] font-black text-primary leading-none mb-4 tracking-tighter opacity-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none">
        404
      </h1>

      <h2 class="text-3xl font-bold text-ink mb-4">Halaman Tidak Ditemukan</h2>
      <p class="text-body text-[15px] mb-10 max-w-md mx-auto leading-relaxed">
        Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan ke alamat lain. Mari kembali ke jalan yang benar.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button 
          @click="$router.back()" 
          class="w-full sm:w-auto px-8 py-4 bg-white text-ink font-bold rounded-2xl border border-hairline hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <ArrowLeft class="w-5 h-5" />
          Kembali
        </button>
        
        <RouterLink 
          :to="authStore.isAuthenticated ? '/dashboard' : '/'" 
          class="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-active transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
        >
          <Home class="w-5 h-5" />
          {{ authStore.isAuthenticated ? 'Ke Dashboard' : 'Ke Halaman Utama' }}
        </RouterLink>
      </div>

      <!-- Quick Links -->
      <div class="mt-16 pt-8 border-t border-hairline flex flex-wrap justify-center gap-x-8 gap-y-4">
        <template v-if="authStore.isAuthenticated">
          <RouterLink to="/dashboard" class="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Dashboard</RouterLink>
          <RouterLink to="/dashboard/products" class="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Daftar Produk</RouterLink>
          <RouterLink to="/dashboard/settings" class="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Pengaturan</RouterLink>
        </template>
        <template v-else>
          <RouterLink to="/login" class="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Masuk</RouterLink>
          <RouterLink to="/register" class="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Daftar Warung</RouterLink>
          <RouterLink to="/" class="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Beranda Utama</RouterLink>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes bounce {
  0%, 100% {
    transform: translateY(-5%);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}
.animate-bounce {
  animation: bounce 2s infinite;
}
</style>
