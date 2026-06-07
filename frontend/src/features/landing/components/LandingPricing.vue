<script setup>
import { RouterLink } from 'vue-router'
import { CheckCircle2 } from 'lucide-vue-next'
</script>

<template>
  <section id="harga" class="py-32 bg-slate-50">
    <div class="max-w-[1280px] mx-auto px-6 md:px-12">
      <div class="text-center mb-16 max-w-2xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-ink mb-4 tracking-tight">Investasi kecil, hasil maksimal.</h2>
        <p class="text-lg text-slate-500">Pilih paket yang sesuai dengan ukuran warung Anda. Mulai dari gratis selamanya.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
        <!-- Free Plan -->
        <div class="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm flex flex-col hover:shadow-xl transition-shadow">
          <h3 class="text-2xl font-bold text-ink mb-2">Pemula</h3>
          <div class="flex items-baseline gap-1 mb-6">
            <span class="text-5xl font-black text-ink tracking-tight">Rp0</span>
            <span class="text-slate-500 font-medium">/ bln</span>
          </div>
          <p class="text-slate-500 mb-8 pb-8 border-b border-slate-100">Solusi tepat untuk warung kecil yang baru ingin mencoba pembukuan digital.</p>
          
          <ul class="space-y-5 mb-10 flex-1">
            <li class="flex items-center gap-3 text-ink font-medium">
              <CheckCircle2 class="w-5 h-5 text-green-500" /> Maksimal 50 Produk
            </li>
            <li class="flex items-center gap-3 text-ink font-medium">
              <CheckCircle2 class="w-5 h-5 text-green-500" /> Kasir Pintar (POS)
            </li>
            <li class="flex items-center gap-3 text-ink font-medium">
              <CheckCircle2 class="w-5 h-5 text-green-500" /> Laporan Omzet Harian
            </li>
          </ul>
          
          <RouterLink to="/register" class="bg-slate-50 text-ink border border-slate-200 font-bold text-base py-4 rounded-2xl text-center hover:bg-slate-100 transition-colors w-full">
            Daftar Gratis
          </RouterLink>
        </div>

        <!-- Pro Plan -->
        <div class="bg-ink rounded-[2.5rem] p-10 shadow-2xl shadow-ink/20 flex flex-col relative transform md:-translate-y-4">
          <div class="absolute top-0 right-10 -translate-y-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
            Rekomendasi
          </div>
          
          <h3 class="text-2xl font-bold text-white mb-2">Juragan</h3>
          <div class="flex items-baseline gap-1 mb-6 text-white">
            <span class="text-5xl font-black tracking-tight">Rp49rb</span>
            <span class="text-white/60 font-medium">/ bln</span>
          </div>
          <p class="text-white/70 mb-8 pb-8 border-b border-white/10">Buka semua fitur canggih untuk mengelola warung skala besar dengan mudah.</p>
          
          <ul class="space-y-5 mb-10 flex-1">
            <li class="flex items-center gap-3 text-white font-medium">
              <CheckCircle2 class="w-5 h-5 text-amber-400" /> <strong>Produk Tanpa Batas</strong>
            </li>
            <li class="flex items-center gap-3 text-white font-medium">
              <CheckCircle2 class="w-5 h-5 text-amber-400" /> Buku Kasbon & Hutang
            </li>
            <li class="flex items-center gap-3 text-white font-medium">
              <CheckCircle2 class="w-5 h-5 text-amber-400" /> Laporan Laba Rugi Detail
            </li>
            <li class="flex items-center gap-3 text-white font-medium">
              <CheckCircle2 class="w-5 h-5 text-amber-400" /> Prioritas Customer Support
            </li>
          </ul>
          
          <RouterLink to="/register" class="bg-white text-ink font-bold text-base py-4 rounded-2xl text-center hover:bg-slate-50 transition-colors w-full">
            Pilih Paket Juragan
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
