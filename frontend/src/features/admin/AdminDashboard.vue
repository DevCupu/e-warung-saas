<script setup>
import { onMounted } from 'vue'
import { useAdminStore } from '../../stores/admin'
import { Users, ShoppingCart, TrendingUp, Crown, Activity, ArrowUpRight, Shield, CheckCircle2, XCircle } from 'lucide-vue-next'
import { formatCurrency } from '../../utils/format'

const adminStore = useAdminStore()

onMounted(() => {
  adminStore.fetchStats()
  adminStore.fetchTenants()
})

const formatDate = (d) => d
  ? new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
  : '-'
</script>

<template>
  <div class="space-y-8 animate-in fade-in duration-500">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Platform Overview</h1>
        <p class="text-slate-500 mt-1 font-medium">Ringkasan seluruh aktivitas e-Warung SaaS.</p>
      </div>
      <div class="flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-2xl self-start">
        <Shield class="w-4 h-4 text-primary" />
        <span class="text-sm font-bold text-primary">Super Admin</span>
      </div>
    </div>

    <!-- Stat Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <!-- Total Tenant -->
      <div class="bg-white p-6 rounded-2xl border border-hairline shadow-sm hover:shadow-md transition-shadow">
        <div class="flex justify-between items-start mb-4">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 text-primary">
            <Users class="w-6 h-6" />
          </div>
        </div>
        <p class="text-sm font-medium text-body mb-1">Total Tenant</p>
        <h3 class="text-2xl font-bold text-ink">{{ adminStore.stats?.total_tenants ?? '—' }}</h3>
      </div>

      <!-- Tenant Aktif -->
      <div class="bg-white p-6 rounded-2xl border border-hairline shadow-sm hover:shadow-md transition-shadow">
        <div class="flex justify-between items-start mb-4">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100 text-green-600">
            <Activity class="w-6 h-6" />
          </div>
        </div>
        <p class="text-sm font-medium text-body mb-1">Tenant Aktif</p>
        <h3 class="text-2xl font-bold text-ink">{{ adminStore.stats?.active_tenants ?? '—' }}</h3>
      </div>

      <!-- Subscriber Pro -->
      <div class="bg-white p-6 rounded-2xl border border-hairline shadow-sm hover:shadow-md transition-shadow">
        <div class="flex justify-between items-start mb-4">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-amber-100 text-amber-600">
            <Crown class="w-6 h-6" />
          </div>
        </div>
        <p class="text-sm font-medium text-body mb-1">Subscriber Pro</p>
        <h3 class="text-2xl font-bold text-ink">{{ adminStore.stats?.pro_tenants ?? '—' }}</h3>
      </div>

      <!-- Total Transaksi -->
      <div class="bg-white p-6 rounded-2xl border border-hairline shadow-sm hover:shadow-md transition-shadow">
        <div class="flex justify-between items-start mb-4">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600">
            <ShoppingCart class="w-6 h-6" />
          </div>
        </div>
        <p class="text-sm font-medium text-body mb-1">Total Transaksi</p>
        <h3 class="text-2xl font-bold text-ink">{{ adminStore.stats?.total_transactions ?? '—' }}</h3>
      </div>
    </div>

    <!-- Revenue + Tenant List -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Revenue Card -->
      <div class="bg-white rounded-[2rem] border border-hairline shadow-sm p-6 flex flex-col justify-between">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-base font-black text-ink">Platform Revenue</h2>
          <div class="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
            <TrendingUp class="w-5 h-5" />
          </div>
        </div>
        <div>
          <p class="text-3xl font-black text-ink tracking-tight">
            {{ adminStore.stats ? formatCurrency(adminStore.stats.total_revenue_platform) : '—' }}
          </p>
          <p class="text-slate-500 text-sm mt-2">Total nilai transaksi semua tenant</p>
        </div>
        <div class="mt-6 pt-6 border-t border-hairline grid grid-cols-2 gap-4">
          <div>
            <p class="text-xs text-body mb-1">Free Plan</p>
            <p class="text-lg font-black text-ink">
              {{ adminStore.stats ? (adminStore.stats.total_tenants - adminStore.stats.pro_tenants) : '—' }}
            </p>
          </div>
          <div>
            <p class="text-xs text-body mb-1">Pro Plan</p>
            <p class="text-lg font-black text-amber-500">{{ adminStore.stats?.pro_tenants ?? '—' }}</p>
          </div>
        </div>
      </div>

      <!-- Recent Tenants -->
      <div class="lg:col-span-2 bg-white rounded-[2rem] border border-hairline shadow-sm overflow-hidden">
        <div class="flex items-center justify-between p-6 border-b border-hairline">
          <h2 class="text-base font-black text-ink">Tenant Terbaru</h2>
          <RouterLink
            to="/admin/tenants"
            class="flex items-center gap-1 text-xs font-bold text-primary hover:underline"
          >
            Lihat Semua <ArrowUpRight class="w-3.5 h-3.5" />
          </RouterLink>
        </div>
        <div class="divide-y divide-hairline">
          <div v-if="adminStore.loading" class="px-6 py-12 text-center text-slate-400 text-sm">
            Memuat data...
          </div>
          <div
            v-for="t in adminStore.tenants.slice(0, 5)"
            :key="t.id"
            class="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-sm shrink-0">
                {{ t.store_name?.charAt(0) }}
              </div>
              <div>
                <p class="text-sm font-bold text-ink leading-none">{{ t.store_name }}</p>
                <p class="text-xs text-slate-500 mt-0.5">{{ t.email }}</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span :class="[
                'text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider',
                t.subscription_type === 'pro'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-slate-100 text-slate-500'
              ]">
                {{ t.subscription_type }}
              </span>
              <span :class="[
                'text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider',
                t.is_active ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
              ]">
                {{ t.is_active ? 'Aktif' : 'Suspended' }}
              </span>
            </div>
          </div>
          <div v-if="!adminStore.loading && adminStore.tenants.length === 0" class="px-6 py-12 text-center text-slate-400 text-sm">
            Belum ada tenant terdaftar.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
