<script setup>
import { RouterLink } from 'vue-router'
import { Store } from 'lucide-vue-next'
</script>

<template>
  <section class="py-24 bg-white">
    <div class="max-w-[1280px] mx-auto px-6 md:px-12">
      <div class="bg-gradient-to-br from-primary to-slate-800 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
        <div class="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        
        <h2 class="text-3xl md:text-5xl font-bold text-white leading-tight mb-8 relative z-10 tracking-tight">
          Siap untuk mengembangkan <br class="hidden md:block" /> warung Anda?
        </h2>
        
        <RouterLink to="/register" class="inline-flex items-center gap-2 bg-white text-ink font-bold text-lg px-10 py-5 rounded-2xl hover:scale-105 transition-transform shadow-xl relative z-10">
          <Store class="w-6 h-6" /> Buat Akun Warung Sekarang
        </RouterLink>
      </div>
    </div>
  </section>
</template>
