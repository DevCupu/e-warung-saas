<script setup>
import { ref, computed } from 'vue'
import { Search, Shield, UserX, UserCheck, Crown, Megaphone, Settings, Filter } from 'lucide-vue-next'

const search = ref('')
const filterType = ref('all')

const logs = ref([
  { id: 1, actor: 'admin@ewarung.id', action: 'suspend_tenant', target: 'Toko Maju Jaya', meta: 'Alasan: melanggar ToS', type: 'danger', time: '2026-06-06 14:32' },
  { id: 2, actor: 'admin@ewarung.id', action: 'change_subscription', target: 'Warung Pak Budi', meta: 'free → pro', type: 'info', time: '2026-06-06 11:20' },
  { id: 3, actor: 'admin@ewarung.id', action: 'approve_payment', target: 'Toko Sari Jaya', meta: 'Rp 99.000 disetujui', type: 'success', time: '2026-06-05 16:45' },
  { id: 4, actor: 'admin@ewarung.id', action: 'activate_tenant', target: 'Warung Ceria', meta: 'Reaktivasi setelah suspend', type: 'success', time: '2026-06-05 10:00' },
  { id: 5, actor: 'admin@ewarung.id', action: 'broadcast_sent', target: 'Semua Tenant (24)', meta: 'Fitur Laporan PDF Baru!', type: 'info', time: '2026-06-04 09:30' },
  { id: 6, actor: 'admin@ewarung.id', action: 'reject_payment', target: 'Warung Sejahtera', meta: 'Bukti transfer tidak valid', type: 'danger', time: '2026-06-03 15:10' },
  { id: 7, actor: 'admin@ewarung.id', action: 'update_plan_settings', target: 'Free Plan', meta: 'max_products: 30 → 50', type: 'warning', time: '2026-06-02 13:00' },
  { id: 8, actor: 'admin@ewarung.id', action: 'change_subscription', target: 'Toko Bu Rina', meta: 'pro → free (expired)', type: 'warning', time: '2026-06-01 00:00' },
  { id: 9, actor: 'admin@ewarung.id', action: 'approve_payment', target: 'Warung Bu Dewi', meta: 'Rp 99.000 disetujui', type: 'success', time: '2026-05-30 10:22' },
  { id: 10, actor: 'admin@ewarung.id', action: 'broadcast_sent', target: 'Free Tenant (15)', meta: 'Promo Upgrade Pro 50%', type: 'info', time: '2026-05-28 09:30' },
])

const actionConfig = {
  suspend_tenant:       { label: 'Suspend Tenant', icon: UserX, bg: 'bg-red-100', text: 'text-red-600' },
  activate_tenant:      { label: 'Aktifkan Tenant', icon: UserCheck, bg: 'bg-green-100', text: 'text-green-600' },
  change_subscription:  { label: 'Ganti Plan', icon: Crown, bg: 'bg-amber-100', text: 'text-amber-600' },
  approve_payment:      { label: 'Setujui Pembayaran', icon: Shield, bg: 'bg-green-100', text: 'text-green-600' },
  reject_payment:       { label: 'Tolak Pembayaran', icon: Shield, bg: 'bg-red-100', text: 'text-red-600' },
  broadcast_sent:       { label: 'Broadcast Dikirim', icon: Megaphone, bg: 'bg-blue-100', text: 'text-blue-600' },
  update_plan_settings: { label: 'Update Pengaturan Plan', icon: Settings, bg: 'bg-orange-100', text: 'text-orange-600' },
}

const typeColor = {
  success: 'bg-green-50 text-green-700 border-green-100',
  danger:  'bg-red-50 text-red-600 border-red-100',
  warning: 'bg-amber-50 text-amber-700 border-amber-100',
  info:    'bg-blue-50 text-blue-700 border-blue-100',
}

const filterOptions = [
  { value: 'all', label: 'Semua' },
  { value: 'danger', label: 'Suspend/Tolak' },
  { value: 'success', label: 'Approve/Aktif' },
  { value: 'info', label: 'Broadcast' },
  { value: 'warning', label: 'Perubahan' },
]

const filtered = computed(() => {
  return logs.value.filter(l => {
    const matchSearch = !search.value || l.target.toLowerCase().includes(search.value.toLowerCase()) || l.action.includes(search.value.toLowerCase())
    const matchType = filterType.value === 'all' || l.type === filterType.value
    return matchSearch && matchType
  })
})
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Audit Log</h1>
        <p class="text-slate-500 mt-1 font-medium">Riwayat semua aksi yang dilakukan admin.</p>
      </div>
      <div class="flex items-center gap-3 self-start flex-wrap">
        <!-- Filter type -->
        <div class="flex items-center gap-1.5 bg-slate-100/70 p-1.5 rounded-2xl">
          <button v-for="f in filterOptions" :key="f.value" @click="filterType = f.value"
            :class="['px-3 py-1.5 text-xs font-bold rounded-xl transition-all', filterType === f.value ? 'bg-white text-ink shadow-sm' : 'text-body hover:text-ink']">
            {{ f.label }}
          </button>
        </div>
        <!-- Search -->
        <div class="relative">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input v-model="search" type="text" placeholder="Cari aksi atau target..."
            class="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none w-56 transition-all" />
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-4 gap-4 mb-8">
      <div v-for="f in filterOptions.slice(1)" :key="f.value" class="bg-white rounded-2xl border border-hairline shadow-sm p-4 text-center">
        <p class="text-2xl font-black text-ink">{{ logs.filter(l => l.type === f.value).length }}</p>
        <p class="text-xs font-bold text-body mt-1">{{ f.label }}</p>
      </div>
    </div>

    <!-- Timeline log -->
    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
      <div class="px-8 py-5 border-b border-hairline flex items-center justify-between">
        <h2 class="text-sm font-black text-ink">{{ filtered.length }} entri</h2>
        <Filter class="w-4 h-4 text-slate-400" />
      </div>

      <div v-if="filtered.length === 0" class="px-8 py-20 text-center text-slate-400 text-sm">
        Tidak ada log ditemukan.
      </div>

      <div class="divide-y divide-slate-50">
        <div v-for="log in filtered" :key="log.id" class="px-8 py-5 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
          <!-- Icon -->
          <div :class="['w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5', actionConfig[log.action]?.bg ?? 'bg-slate-100']">
            <component :is="actionConfig[log.action]?.icon ?? Shield" class="w-4 h-4" :class="actionConfig[log.action]?.text ?? 'text-slate-500'" />
          </div>

          <!-- Content -->
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-sm font-bold text-ink">{{ actionConfig[log.action]?.label ?? log.action }}</p>
                <p class="text-sm text-slate-500 mt-0.5">Target: <span class="font-semibold text-ink">{{ log.target }}</span></p>
                <p class="text-xs text-slate-400 mt-1">{{ log.meta }}</p>
              </div>
              <div class="text-right shrink-0">
                <span :class="['inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase border', typeColor[log.type]]">
                  {{ log.type }}
                </span>
                <p class="text-xs text-slate-400 mt-2">{{ log.time }}</p>
              </div>
            </div>
            <p class="text-[11px] text-slate-400 mt-2">oleh {{ log.actor }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
