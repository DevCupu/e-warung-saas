<script setup>
import { RouterView } from 'vue-router'
import LandingNavbar from '../features/landing/components/LandingNavbar.vue'
import LandingFooter from '../features/landing/components/LandingFooter.vue'
</script>

<template>
  <!-- min-h-screen + flex-col + flex-1 pada main memastikan footer di bawah -->
  <div class="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-primary selection:text-white">
    <LandingNavbar />
    
    <!-- flex-1 agar konten utama mengambil sisa ruang -->
    <main class="flex-1 flex flex-col">
      <RouterView />
    </main>

    <LandingFooter />
  </div>
</template>

<style>
/* Memastikan scroll-behavior smooth bekerja global di halaman publik */
html {
  scroll-behavior: smooth;
}
</style>
