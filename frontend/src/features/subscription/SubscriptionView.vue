<script setup>
import { Check, Zap, Shield, Crown, Star } from 'lucide-vue-next'
import { formatCurrency } from '../../utils/format'

const plans = [
  {
    name: 'Gratis',
    price: 0,
    description: 'Cocok untuk warung kecil yang baru memulai.',
    features: [
      'Hingga 50 Produk',
      'Riwayat Transaksi 7 Hari',
      'Laporan Penjualan Dasar',
      '1 Akun Kasir',
    ],
    buttonText: 'Paket Saat Ini',
    current: true,
    color: 'bg-slate-100',
    icon: Star
  },
  {
    name: 'Wirausaha',
    price: 49000,
    description: 'Fitur lengkap untuk kelola bisnis lebih profesional.',
    features: [
      'Produk Tak Terbatas',
      'Riwayat Transaksi Selamanya',
      'Analisa Stok Mendalam',
      'Laporan Ekspor CSV/PDF',
      'Manajemen Hutang Pelanggan',
      'Multi Akun Kasir',
    ],
    buttonText: 'Upgrade ke Wirausaha',
    current: false,
    color: 'bg-primary/10',
    icon: Zap,
    popular: true
  },
  {
    name: 'Enterprise',
    price: 149000,
    description: 'Solusi untuk jaringan warung dan gudang besar.',
    features: [
      'Semua Fitur Wirausaha',
      'Multi Cabang (Store)',
      'Sinkronisasi Stok Antar Cabang',
      'Akses API Kustom',
      'Prioritas Dukungan 24/7',
    ],
    buttonText: 'Hubungi Sales',
    current: false,
    color: 'bg-signature-coral/10',
    icon: Crown
  }
]
</script>

<template>
  <div class="max-w-6xl mx-auto space-y-12 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Header -->
    <div class="text-center space-y-4">
      <div class="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-black uppercase tracking-widest">
        <Shield class="w-4 h-4" />
        Paket & Langganan
      </div>
      <h1 class="text-4xl md:text-5xl font-black text-ink tracking-tight">Pilih Paket Bisnis Anda</h1>
      <p class="text-slate-500 max-w-2xl mx-auto font-medium">Investasikan sedikit untuk efisiensi yang jauh lebih besar. Semua paket dilengkapi dengan update gratis selamanya.</p>
    </div>

    <!-- Plans Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div 
        v-for="plan in plans" 
        :key="plan.name"
        :class="[
          'relative bg-white rounded-[2.5rem] border p-10 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group',
          plan.popular ? 'border-primary border-2 shadow-xl shadow-primary/5' : 'border-slate-100 shadow-sm'
        ]"
      >
        <!-- Popular Badge -->
        <div v-if="plan.popular" class="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/30">
          Paling Populer
        </div>

        <div class="space-y-8">
          <!-- Plan Icon & Header -->
          <div class="space-y-4">
            <div :class="[plan.color, 'w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-12 duration-500']">
              <component :is="plan.icon" class="w-8 h-8" :class="plan.popular ? 'text-primary' : 'text-slate-400'" />
            </div>
            <div>
              <h3 class="text-2xl font-black text-ink">{{ plan.name }}</h3>
              <p class="text-sm text-slate-400 font-bold mt-1">{{ plan.description }}</p>
            </div>
          </div>

          <!-- Pricing -->
          <div class="flex items-baseline gap-1">
            <span class="text-4xl font-black text-ink tracking-tight">{{ plan.price === 0 ? 'Gratis' : formatCurrency(plan.price) }}</span>
            <span v-if="plan.price > 0" class="text-slate-400 font-bold text-sm">/bulan</span>
          </div>

          <!-- Features List -->
          <div class="space-y-4 pt-4 border-t border-slate-50">
            <div 
              v-for="feature in plan.features" 
              :key="feature"
              class="flex items-start gap-3 text-sm"
            >
              <div class="p-1 bg-green-50 text-green-500 rounded-lg shrink-0 mt-0.5">
                <Check class="w-3 h-3" />
              </div>
              <span class="font-bold text-slate-600 leading-tight">{{ feature }}</span>
            </div>
          </div>

          <!-- Action Button -->
          <button 
            :disabled="plan.current"
            :class="[
              'w-full py-4 rounded-2xl font-black transition-all shadow-lg text-sm',
              plan.current 
                ? 'bg-slate-100 text-slate-400 cursor-default shadow-none' 
                : plan.popular 
                  ? 'bg-primary text-white hover:bg-primary-active shadow-primary/20' 
                  : 'bg-ink text-white hover:bg-slate-800 shadow-ink/10'
            ]"
          >
            {{ plan.buttonText }}
          </button>
        </div>
      </div>
    </div>

    <!-- FAQ / Footer -->
    <div class="bg-slate-50 rounded-[3rem] p-12 text-center space-y-4">
      <h3 class="text-xl font-black text-ink">Butuh penyesuaian khusus untuk warung Anda?</h3>
      <p class="text-slate-500 font-medium">Kami siap membantu mengintegrasikan sistem Warung Daeng ke alur bisnis unik Anda.</p>
      <div class="pt-4">
        <a href="#" class="text-primary font-black uppercase tracking-widest text-sm hover:underline">Hubungi Tim Support Kami</a>
      </div>
    </div>
  </div>
</template>
