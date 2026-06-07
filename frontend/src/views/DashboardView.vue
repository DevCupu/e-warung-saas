<script setup>
import { useAuthStore } from '../stores/auth'
import { TrendingUp, Package, Users, DollarSign, Zap, Crown } from 'lucide-vue-next'
import StatCard from '../features/dashboard/components/StatCard.vue'
import RevenueChart from '../features/dashboard/components/RevenueChart.vue'
import RecentTransactions from '../features/dashboard/components/RecentTransactions.vue'

const authStore = useAuthStore()

const stats = [
  {
    name: 'Total Pendapatan',
    value: 'Rp 4.500.000',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    name: 'Total Transaksi',
    value: '124',
    change: '+8.2%',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    name: 'Total Produk',
    value: '86',
    change: '0%',
    trend: 'neutral',
    icon: Package,
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
  },
  {
    name: 'Pelanggan Aktif',
    value: '42',
    change: '-2.4%',
    trend: 'down',
    icon: Users,
    color: 'text-red-500',
    bgColor: 'bg-red-100',
  },
]

const recentTransactions = [
  { id: 'TRX-1001', date: 'Hari ini, 14:30', amount: 'Rp 45.000', status: 'Selesai' },
  { id: 'TRX-1002', date: 'Hari ini, 13:15', amount: 'Rp 120.000', status: 'Selesai' },
  { id: 'TRX-1003', date: 'Hari ini, 11:00', amount: 'Rp 15.000', status: 'Selesai' },
  { id: 'TRX-1004', date: 'Kemarin, 19:45', amount: 'Rp 65.000', status: 'Selesai' },
  { id: 'TRX-1005', date: 'Kemarin, 16:20', amount: 'Rp 210.000', status: 'Selesai' },
]
</script>

<template>
  <div class="space-y-8 animate-in fade-in duration-700">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-ink mb-1">
          Selamat datang kembali, {{ authStore.store?.owner_name || 'Pemilik' }}!
        </h1>
        <p class="text-body text-sm">Berikut adalah ringkasan bisnis warung Anda hari ini.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="px-4 py-2 bg-white border border-slate-200 text-ink text-sm font-bold rounded-xl hover:bg-slate-50 transition-all shadow-sm active:scale-95">
          Unduh Laporan
        </button>
        <button class="px-4 py-2 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-active transition-all shadow-lg shadow-primary/20 active:scale-95">
          Transaksi Baru
        </button>
      </div>
    </div>

    <!-- Mobile-Only Premium Banner -->
    <div class="md:hidden bg-gradient-to-r from-indigo-600 via-primary to-orange-400 p-6 rounded-[2rem] text-white relative overflow-hidden shadow-xl shadow-primary/20 group">
      <div class="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-active:scale-150 transition-transform"></div>
      <div class="relative z-10 flex items-center justify-between">
        <div class="space-y-1">
          <div class="inline-flex items-center gap-1 px-2 py-0.5 bg-white/20 rounded-lg text-[10px] font-black uppercase tracking-widest mb-1">
            <Zap class="w-3 h-3 fill-current" />
            Limited Offer
          </div>
          <h3 class="text-lg font-black tracking-tight leading-tight">Upgrade ke Warung Daeng Pro!</h3>
          <p class="text-xs text-white/70 font-medium">Buka fitur laporan tak terbatas & analisa stok.</p>
        </div>
        <button 
          @click="$router.push('/dashboard/subscription')"
          class="bg-white text-primary p-3 rounded-2xl shadow-lg active:scale-90 transition-all"
        >
          <Crown class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        v-for="stat in stats" 
        :key="stat.name"
        v-bind="stat"
      />
    </div>

    <!-- Charts & Tables Area -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <RevenueChart />
      <RecentTransactions :transactions="recentTransactions" />
    </div>
  </div>
</template>
