<script setup>
import { ref, computed } from 'vue'
import { TrendingUp, TrendingDown, Users, Crown, UserMinus, DollarSign } from 'lucide-vue-next'

const formatCurrency = (v) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(v)

const period = ref('6m')

const growthData = {
  '6m': [
    { month: 'Jan', tenants: 4, pro: 1, mrr: 99000 },
    { month: 'Feb', tenants: 7, pro: 2, mrr: 198000 },
    { month: 'Mar', tenants: 11, pro: 4, mrr: 396000 },
    { month: 'Apr', tenants: 15, pro: 6, mrr: 594000 },
    { month: 'Mei', tenants: 20, pro: 8, mrr: 792000 },
    { month: 'Jun', tenants: 24, pro: 9, mrr: 891000 },
  ],
  '12m': [
    { month: 'Jul\'25', tenants: 1, pro: 0, mrr: 0 },
    { month: 'Agt', tenants: 2, pro: 0, mrr: 0 },
    { month: 'Sep', tenants: 3, pro: 1, mrr: 99000 },
    { month: 'Okt', tenants: 4, pro: 1, mrr: 99000 },
    { month: 'Nov', tenants: 5, pro: 2, mrr: 198000 },
    { month: 'Des', tenants: 7, pro: 2, mrr: 198000 },
    { month: 'Jan', tenants: 4, pro: 1, mrr: 99000 },
    { month: 'Feb', tenants: 7, pro: 2, mrr: 198000 },
    { month: 'Mar', tenants: 11, pro: 4, mrr: 396000 },
    { month: 'Apr', tenants: 15, pro: 6, mrr: 594000 },
    { month: 'Mei', tenants: 20, pro: 8, mrr: 792000 },
    { month: 'Jun', tenants: 24, pro: 9, mrr: 891000 },
  ],
}

const data = computed(() => growthData[period.value])

const maxTenants = computed(() => Math.max(...data.value.map(d => d.tenants)))
const maxMrr = computed(() => Math.max(...data.value.map(d => d.mrr)))

const current = computed(() => data.value[data.value.length - 1])
const prev = computed(() => data.value[data.value.length - 2])

const tenantGrowth = computed(() => {
  const diff = current.value.tenants - prev.value.tenants
  return { val: diff, pct: Math.round((diff / prev.value.tenants) * 100) }
})

const mrrGrowth = computed(() => {
  if (!prev.value.mrr) return { val: current.value.mrr, pct: 100 }
  const diff = current.value.mrr - prev.value.mrr
  return { val: diff, pct: Math.round((diff / prev.value.mrr) * 100) }
})

const churnData = ref([
  { month: 'Mar', churned: 0 },
  { month: 'Apr', churned: 1 },
  { month: 'Mei', churned: 0 },
  { month: 'Jun', churned: 1 },
])

const topTenants = ref([
  { name: 'Warung Pak Budi', transactions: 312, revenue: 18750000, plan: 'pro' },
  { name: 'Toko Sari Jaya', transactions: 280, revenue: 15200000, plan: 'pro' },
  { name: 'Warung Bu Dewi', transactions: 195, revenue: 9800000, plan: 'pro' },
  { name: 'Toko Maju', transactions: 142, revenue: 7400000, plan: 'free' },
  { name: 'Warung Ceria', transactions: 98, revenue: 4200000, plan: 'free' },
])
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8 space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Analytics</h1>
        <p class="text-slate-500 mt-1 font-medium">Pertumbuhan platform dan tren revenue.</p>
      </div>
      <div class="flex items-center gap-2 bg-slate-100/70 p-1.5 rounded-2xl self-start">
        <button v-for="p in ['6m', '12m']" :key="p" @click="period = p"
          :class="['px-4 py-2 text-sm font-bold rounded-xl transition-all', period === p ? 'bg-white text-ink shadow-sm' : 'text-body hover:text-ink']">
          {{ p === '6m' ? '6 Bulan' : '12 Bulan' }}
        </button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <div class="w-9 h-9 bg-primary/10 text-primary rounded-xl flex items-center justify-center"><Users class="w-4 h-4" /></div>
          <span :class="['text-xs font-black flex items-center gap-1', tenantGrowth.pct >= 0 ? 'text-green-600' : 'text-red-500']">
            <TrendingUp v-if="tenantGrowth.pct >= 0" class="w-3 h-3" />
            <TrendingDown v-else class="w-3 h-3" />
            {{ tenantGrowth.pct }}%
          </span>
        </div>
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-1">Total Tenant</p>
        <p class="text-2xl font-black text-ink">{{ current.tenants }}</p>
        <p class="text-xs text-slate-400 mt-1">+{{ tenantGrowth.val }} dari bulan lalu</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <div class="w-9 h-9 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center"><Crown class="w-4 h-4" /></div>
          <span class="text-xs font-black text-amber-600">{{ Math.round((current.pro / current.tenants) * 100) }}%</span>
        </div>
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-1">Pro Subscriber</p>
        <p class="text-2xl font-black text-ink">{{ current.pro }}</p>
        <p class="text-xs text-slate-400 mt-1">dari {{ current.tenants }} tenant</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <div class="w-9 h-9 bg-green-100 text-green-600 rounded-xl flex items-center justify-center"><DollarSign class="w-4 h-4" /></div>
          <span :class="['text-xs font-black flex items-center gap-1', mrrGrowth.pct >= 0 ? 'text-green-600' : 'text-red-500']">
            <TrendingUp v-if="mrrGrowth.pct >= 0" class="w-3 h-3" />
            +{{ mrrGrowth.pct }}%
          </span>
        </div>
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-1">MRR</p>
        <p class="text-xl font-black text-ink">{{ formatCurrency(current.mrr) }}</p>
        <p class="text-xs text-slate-400 mt-1">Monthly Recurring Revenue</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <div class="w-9 h-9 bg-red-100 text-red-500 rounded-xl flex items-center justify-center"><UserMinus class="w-4 h-4" /></div>
          <span class="text-xs font-black text-red-400">Bulan ini</span>
        </div>
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-1">Churn</p>
        <p class="text-2xl font-black text-ink">{{ churnData[churnData.length - 1].churned }}</p>
        <p class="text-xs text-slate-400 mt-1">tenant berhenti berlangganan</p>
      </div>
    </div>

    <!-- Charts row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Tenant growth bar chart -->
      <div class="lg:col-span-2 bg-white rounded-[2.5rem] border border-hairline shadow-sm p-6">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-base font-black text-ink">Pertumbuhan Tenant</h2>
            <p class="text-xs text-slate-400 mt-0.5">Total tenant aktif per bulan</p>
          </div>
          <div class="flex items-center gap-4 text-xs font-bold">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-primary inline-block"></span> Total</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-amber-400 inline-block"></span> Pro</span>
          </div>
        </div>
        <div class="flex items-end gap-3 h-48">
          <div v-for="d in data" :key="d.month" class="flex-1 flex flex-col items-center gap-1">
            <div class="w-full flex items-end gap-0.5 justify-center" style="height: 160px">
              <div class="w-[45%] bg-primary/20 rounded-t-lg transition-all duration-500 relative group"
                :style="{ height: (d.tenants / maxTenants * 100) + '%' }">
                <div class="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-primary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{{ d.tenants }}</div>
                <div class="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all duration-700"
                  :style="{ height: (d.pro / d.tenants * 100) + '%' }"></div>
              </div>
            </div>
            <p class="text-[10px] font-bold text-slate-400">{{ d.month }}</p>
          </div>
        </div>
      </div>

      <!-- MRR trend -->
      <div class="bg-white rounded-[2.5rem] border border-hairline shadow-sm p-6">
        <h2 class="text-base font-black text-ink mb-1">MRR Trend</h2>
        <p class="text-xs text-slate-400 mb-6">Revenue bulanan</p>
        <div class="space-y-3">
          <div v-for="d in data.slice(-5)" :key="d.month" class="flex items-center gap-3">
            <p class="text-xs font-bold text-body w-8 shrink-0">{{ d.month }}</p>
            <div class="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full transition-all duration-700"
                :style="{ width: maxMrr > 0 ? (d.mrr / maxMrr * 100) + '%' : '0%' }"></div>
            </div>
            <p class="text-xs font-black text-ink w-20 text-right shrink-0">{{ d.mrr > 0 ? formatCurrency(d.mrr) : '-' }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Top tenants -->
    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
      <div class="px-8 py-5 border-b border-hairline">
        <h2 class="text-base font-black text-ink">Top Tenant by Revenue</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th class="px-8 py-5">#</th>
              <th class="px-8 py-5">Tenant</th>
              <th class="px-8 py-5">Plan</th>
              <th class="px-8 py-5">Transaksi</th>
              <th class="px-8 py-5">Revenue</th>
              <th class="px-8 py-5">Kontribusi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="(t, i) in topTenants" :key="t.name" class="hover:bg-slate-50/50 transition-colors">
              <td class="px-8 py-4">
                <span :class="['text-sm font-black', i === 0 ? 'text-amber-500' : i === 1 ? 'text-slate-400' : i === 2 ? 'text-orange-400' : 'text-slate-300']">
                  #{{ i + 1 }}
                </span>
              </td>
              <td class="px-8 py-4 text-sm font-bold text-ink">{{ t.name }}</td>
              <td class="px-8 py-4">
                <span :class="['text-[10px] font-black px-2.5 py-1 rounded-full uppercase', t.plan === 'pro' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500']">{{ t.plan }}</span>
              </td>
              <td class="px-8 py-4 text-sm font-medium text-slate-600">{{ t.transactions.toLocaleString() }}</td>
              <td class="px-8 py-4 text-sm font-black text-ink">{{ formatCurrency(t.revenue) }}</td>
              <td class="px-8 py-4 w-32">
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-primary rounded-full" :style="{ width: (t.revenue / topTenants[0].revenue * 100) + '%' }"></div>
                  </div>
                  <span class="text-xs font-bold text-slate-400 w-8">{{ Math.round(t.revenue / topTenants[0].revenue * 100) }}%</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
