<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Play, Menu, X } from 'lucide-vue-next'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header 
    class="fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b"
    :class="[
      isScrolled 
        ? 'bg-white/80 backdrop-blur-xl border-slate-200 h-16 shadow-sm' 
        : 'bg-transparent border-transparent h-20'
    ]"
  >
    <div class="max-w-[1280px] mx-auto px-6 md:px-12 h-full flex items-center justify-between">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center gap-2.5 group">
        <div class="flex items-end gap-1 pb-0.5 group-hover:scale-110 transition-transform">
          <div class="w-2 h-3 bg-signature-coral rounded-sm"></div>
          <div class="w-2 h-5 bg-primary rounded-sm"></div>
          <div class="w-2 h-2 bg-amber-500 rounded-sm"></div>
        </div>
        <span class="text-ink font-bold text-xl tracking-tight">Warung Daeng</span>
      </RouterLink>
      
      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-8">
        <a href="#fitur" class="text-sm font-bold text-slate-500 hover:text-primary transition-colors relative group py-2">
          Fitur
          <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
        </a>
        <a href="#solusi" class="text-sm font-bold text-slate-500 hover:text-primary transition-colors relative group py-2">
          Solusi
          <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
        </a>
        <a href="#harga" class="text-sm font-bold text-slate-500 hover:text-primary transition-colors relative group py-2">
          Harga
          <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
        </a>
        <a href="#" class="flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-primary transition-colors py-2">
          <Play class="w-3.5 h-3.5 fill-current" />
          Lihat Demo
        </a>
      </nav>

      <!-- Right Actions -->
      <div class="flex items-center gap-3">
        <RouterLink to="/login" class="text-sm font-bold text-ink hover:text-primary transition-colors hidden sm:block px-4 py-2">
          Masuk
        </RouterLink>
        <RouterLink to="/register" class="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-xl hover:bg-primary-active transition-all shadow-lg shadow-primary/20 active:scale-95">
          Coba Gratis
        </RouterLink>
        
        <!-- Mobile Toggle -->
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden p-2 text-ink hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div 
      v-if="isMobileMenuOpen"
      class="fixed inset-0 top-[64px] bg-white z-40 md:hidden animate-in fade-in slide-in-from-top-4 duration-300"
    >
      <nav class="flex flex-col p-6 gap-6">
        <a @click="isMobileMenuOpen = false" href="#fitur" class="text-lg font-bold text-ink">Fitur</a>
        <a @click="isMobileMenuOpen = false" href="#solusi" class="text-lg font-bold text-ink">Solusi</a>
        <a @click="isMobileMenuOpen = false" href="#harga" class="text-lg font-bold text-ink">Harga</a>
        <a @click="isMobileMenuOpen = false" href="#" class="flex items-center gap-2 text-lg font-bold text-primary">
          <Play class="w-5 h-5 fill-current" />
          Lihat Demo
        </a>
        <hr class="border-slate-100" />
        <RouterLink @click="isMobileMenuOpen = false" to="/login" class="text-lg font-bold text-ink">Masuk</RouterLink>
      </nav>
    </div>
  </header>
</template>
