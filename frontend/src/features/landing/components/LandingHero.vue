<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center text-center px-6">
    <!-- Ambient Background Gradients -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-primary/5 blur-[120px]"></div>
      <div class="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-signature-coral/5 blur-[100px]"></div>
    </div>

    <div class="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-medium text-slate-600 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <span class="flex h-2 w-2 rounded-full bg-green-500"></span>
        Warung Daeng v1.0 telah dirilis
      </div>
      
      <h1 class="text-5xl md:text-[72px] font-bold leading-[1.1] text-ink mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
        Modernisasi warung Anda <br class="hidden md:block" />
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-600">dalam hitungan menit.</span>
      </h1>
      
      <p class="text-lg md:text-xl font-medium text-slate-500 max-w-2xl mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
        Dari pencatatan stok, manajemen kasbon, hingga laporan laba otomatis. Tinggalkan buku manual dan mulai kelola usaha dengan lebih profesional.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
        <RouterLink to="/register" class="bg-primary text-white font-bold text-base px-8 py-4 rounded-2xl hover:bg-primary-active hover:-translate-y-0.5 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
          Mulai Sekarang <ArrowRight class="w-5 h-5" />
        </RouterLink>
        <a href="#fitur" class="bg-white text-ink font-bold text-base px-8 py-4 rounded-2xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center">
          Pelajari Fitur
        </a>
      </div>
    </div>

    <!-- Hero Dashboard Preview -->
    <div class="w-full max-w-5xl mt-20 relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
      <div class="absolute -inset-1 bg-gradient-to-b from-slate-200 to-transparent rounded-[2.5rem] blur-sm opacity-50"></div>
      <div class="relative bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col ring-1 ring-slate-900/5 aspect-[16/10] md:aspect-[21/9]">
        <!-- Fake Browser Header -->
        <div class="h-12 border-b border-slate-100 bg-slate-50/50 flex items-center px-4 gap-4">
          <div class="flex gap-2">
            <div class="w-3 h-3 rounded-full bg-red-400"></div>
            <div class="w-3 h-3 rounded-full bg-amber-400"></div>
            <div class="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div class="h-6 w-64 bg-white border border-slate-200 rounded-md mx-auto shadow-sm"></div>
        </div>
        <!-- Fake Content -->
        <div class="flex-1 flex p-6 gap-6 bg-slate-50">
          <div class="w-48 hidden md:flex flex-col gap-3 text-left">
            <div class="h-8 bg-slate-200 rounded-lg w-full mb-4"></div>
            <div class="h-10 bg-primary/10 rounded-lg w-full"></div>
            <div class="h-10 bg-white rounded-lg w-full border border-slate-100"></div>
            <div class="h-10 bg-white rounded-lg w-full border border-slate-100"></div>
          </div>
          <div class="flex-1 flex flex-col gap-6">
            <div class="grid grid-cols-3 gap-4 text-left">
              <div class="h-28 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col justify-between">
                <div class="w-8 h-8 rounded-full bg-blue-50"></div>
                <div class="space-y-2"><div class="h-2 bg-slate-100 w-1/2 rounded"></div><div class="h-4 bg-slate-200 w-3/4 rounded"></div></div>
              </div>
              <div class="h-28 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col justify-between">
                <div class="w-8 h-8 rounded-full bg-green-50"></div>
                <div class="space-y-2"><div class="h-2 bg-slate-100 w-1/2 rounded"></div><div class="h-4 bg-slate-200 w-3/4 rounded"></div></div>
              </div>
              <div class="h-28 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col justify-between">
                <div class="w-8 h-8 rounded-full bg-amber-50"></div>
                <div class="space-y-2"><div class="h-2 bg-slate-100 w-1/2 rounded"></div><div class="h-4 bg-slate-200 w-3/4 rounded"></div></div>
              </div>
            </div>
            <div class="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-4 text-left">
              <div class="h-6 w-32 bg-slate-100 rounded-md"></div>
              <div class="flex-1 bg-slate-50 rounded-xl border border-slate-100"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
