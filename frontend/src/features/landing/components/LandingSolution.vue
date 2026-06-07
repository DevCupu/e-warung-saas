<script setup>
import { ShieldCheck, CheckCircle2 } from 'lucide-vue-next'
</script>

<template>
  <section id="solusi" class="py-24 bg-primary relative overflow-hidden">
    <!-- Background pattern -->
    <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(#ffffff 1px, transparent 1px); background-size: 24px 24px;"></div>
    
    <div class="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-16 text-left">
      <div class="flex-1">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white mb-6">
          <ShieldCheck class="w-4 h-4" /> Keamanan Terjamin
        </div>
        <h2 class="text-3xl md:text-5xl font-bold text-white leading-[1.15] mb-6 tracking-tight">
          Laporan keuangan otomatis tiap hari.
        </h2>
        <p class="text-lg text-white/70 mb-10 leading-relaxed">
          Tidak perlu lagi begadang menghitung laba rugi. Sistem kami secara pintar menghitung margin keuntungan dari harga beli dan harga jual setiap transaksi yang terjadi.
        </p>
        <ul class="space-y-4 mb-10">
          <li class="flex items-center gap-3 text-white">
            <CheckCircle2 class="w-5 h-5 text-green-400" /> Laporan Laba Rugi Akurat
          </li>
          <li class="flex items-center gap-3 text-white">
            <CheckCircle2 class="w-5 h-5 text-green-400" /> Riwayat Transaksi Lengkap
          </li>
          <li class="flex items-center gap-3 text-white">
            <CheckCircle2 class="w-5 h-5 text-green-400" /> Ekspor data kapan saja
          </li>
        </ul>
      </div>
      
      <div class="flex-1 w-full relative">
        <div class="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 shadow-2xl relative">
          <div class="absolute -top-6 -right-6 w-24 h-24 bg-amber-500 rounded-full blur-2xl opacity-50"></div>
          <div class="absolute -bottom-6 -left-6 w-32 h-32 bg-signature-coral rounded-full blur-3xl opacity-50"></div>
          
          <div class="space-y-4 relative z-10">
            <div class="h-16 bg-white/20 rounded-2xl w-full animate-pulse border border-white/10"></div>
            <div class="h-16 bg-white/10 rounded-2xl w-5/6 border border-white/10"></div>
            <div class="h-16 bg-white/5 rounded-2xl w-4/6 border border-white/10"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
