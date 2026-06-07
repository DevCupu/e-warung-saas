<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { CheckCircle2, ArrowRight } from 'lucide-vue-next'

const route = useRoute()

defineProps({
  title: String,
  subtitle: String,
  sideType: {
    type: String,
    default: 'dark' // 'dark' or 'primary'
  }
})
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-primary selection:text-white">
    <!-- Simple Header for Auth -->
    <header class="h-20 flex items-center justify-between px-6 md:px-12 shrink-0">
      <RouterLink to="/" class="flex items-center gap-2.5 group">
        <div class="flex items-end gap-1 pb-0.5 group-hover:scale-110 transition-transform">
          <div class="w-2 h-3 bg-signature-coral rounded-sm"></div>
          <div class="w-2 h-5 bg-primary rounded-sm"></div>
          <div class="w-2 h-2 bg-amber-500 rounded-sm"></div>
        </div>
        <span class="text-ink font-bold text-xl tracking-tight">Warung Daeng</span>
      </RouterLink>

      <div class="flex items-center gap-4">
        <span class="text-sm font-medium text-slate-500 hidden sm:block">
          {{ route.name === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?' }}
        </span>
        <RouterLink 
          :to="route.name === 'login' ? '/register' : '/login'" 
          class="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-ink hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95 shadow-sm"
        >
          {{ route.name === 'login' ? 'Daftar Gratis' : 'Masuk' }}
          <ArrowRight class="w-4 h-4 text-slate-400" />
        </RouterLink>
      </div>
    </header>

    <main class="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
      <!-- Ambient Background Gradients -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div class="absolute bottom-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-signature-coral/5 blur-[100px]"></div>
      </div>

      <div 
        class="w-full max-w-[1100px] grid md:grid-cols-5 bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)] overflow-hidden border border-white relative z-10 animate-in fade-in zoom-in-95 duration-500"
      >
        <!-- Side Illustration -->
        <div 
          :class="[
            'hidden md:flex flex-col justify-between p-14 relative overflow-hidden transition-colors duration-500',
            sideType === 'dark' ? 'md:col-span-2 bg-ink' : 'md:col-span-2 bg-primary'
          ]"
        >
          <!-- Modern Mesh/Radial Gradients inside Side Panel -->
          <div class="absolute inset-0 opacity-60 mix-blend-screen">
            <div class="absolute top-[-20%] right-[-10%] w-[120%] h-[120%] bg-gradient-radial from-white/10 to-transparent blur-[80px]"></div>
            <div class="absolute bottom-[-10%] left-[-20%] w-[80%] h-[80%] bg-signature-coral/30 rounded-full blur-[100px]"></div>
            <div class="absolute top-[20%] left-[20%] w-[50%] h-[50%] bg-amber-500/20 rounded-full blur-[80px]"></div>
          </div>

          <div class="relative z-10">
            <h2 class="text-[32px] font-medium text-white mb-8 leading-[1.15] tracking-tight">
              Kelola bisnis warung jadi <span class="text-white/60 font-light">lebih profesional</span>.
            </h2>
            <ul class="space-y-6">
              <li class="flex items-start gap-4 text-white/80 group">
                <div class="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-white/20 transition-all">
                  <CheckCircle2 class="w-4 h-4 text-white" />
                </div>
                <div>
                  <p class="font-medium text-white mb-0.5">Pantau stok real-time</p>
                  <p class="text-sm text-white/60">Tidak ada lagi barang kosong tanpa sepengetahuan Anda.</p>
                </div>
              </li>
              <li class="flex items-start gap-4 text-white/80 group">
                <div class="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-white/20 transition-all">
                  <CheckCircle2 class="w-4 h-4 text-white" />
                </div>
                <div>
                  <p class="font-medium text-white mb-0.5">Laporan otomatis</p>
                  <p class="text-sm text-white/60">Laba rugi tercatat rapi setiap hari tanpa hitung manual.</p>
                </div>
              </li>
            </ul>
          </div>

          <div class="relative z-10">
            <div class="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl relative overflow-hidden group hover:bg-white/10 transition-colors">
              <div class="absolute top-0 left-0 w-1 h-full bg-signature-coral opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <p class="text-white/90 font-medium text-sm leading-relaxed mb-4">"Sangat membantu operasional warung saya. Profit jadi lebih jelas dan tercatat rapi."</p>
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white">B</div>
                <div>
                  <p class="text-xs font-bold text-white">Budi Santoso</p>
                  <p class="text-[10px] text-white/60">Pemilik Warung Barokah</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Form Content -->
        <div class="md:col-span-3 p-8 md:p-14 lg:p-16 flex flex-col justify-center bg-white relative">
          <div class="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div class="mb-12 text-center md:text-left relative z-10">
            <h1 class="text-[32px] font-bold text-ink mb-3 tracking-tight">{{ title }}</h1>
            <p class="text-body text-[15px] font-medium">{{ subtitle }}</p>
          </div>
          
          <div class="relative z-10">
            <slot></slot>
          </div>
        </div>
      </div>
    </main>

    <!-- Simple Footer for Auth -->
    <footer class="py-10 text-center shrink-0">
      <div class="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-4 text-sm font-medium text-slate-500">
        <a href="#" class="hover:text-primary transition-colors">Bantuan</a>
        <a href="#" class="hover:text-primary transition-colors">Privasi</a>
        <a href="#" class="hover:text-primary transition-colors">Ketentuan</a>
      </div>
      <p class="text-xs text-slate-400 font-medium italic">© 2026 Warung Daeng Inc.</p>
    </footer>
  </div>
</template>
