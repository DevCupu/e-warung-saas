<script setup>
import { onMounted, ref, computed } from 'vue'
import { useAdminStore } from '../../stores/admin'
import { useRouter } from 'vue-router'
import { Search, Crown, CheckCircle2, XCircle, Loader2, Users, Eye } from 'lucide-vue-next'

const router = useRouter()

const adminStore = useAdminStore()
const search = ref('')
const actionLoading = ref(null)

onMounted(() => adminStore.fetchTenants())

const filtered = computed(() => {
  if (!search.value) return adminStore.tenants
  const q = search.value.toLowerCase()
  return adminStore.tenants.filter(t =>
    t.store_name?.toLowerCase().includes(q) || t.email?.toLowerCase().includes(q)
  )
})

const toggle = async (tenant) => {
  actionLoading.value = tenant.id
  try {
    tenant.is_active ? await adminStore.suspendTenant(tenant.id) : await adminStore.activateTenant(tenant.id)
  } finally {
    actionLoading.value = null
  }
}

const toggleSub = async (tenant) => {
  actionLoading.value = `sub-${tenant.id}`
  try {
    await adminStore.changeSubscription(tenant.id, tenant.subscription_type === 'pro' ? 'free' : 'pro')
  } finally {
    actionLoading.value = null
  }
}

const formatDate = (d) => d
  ? new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
  : '-'
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Manajemen Tenant</h1>
        <p class="text-slate-500 mt-1 font-medium">{{ adminStore.tenants.length }} tenant terdaftar di platform.</p>
      </div>
      <div class="relative self-start">
        <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          v-model="search"
          type="text"
          placeholder="Cari nama atau email..."
          class="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none w-72"
        />
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden min-h-[400px] relative">
      <!-- Loading overlay -->
      <div v-if="adminStore.loading" class="absolute inset-0 bg-white/50 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center text-slate-400">
        <Loader2 class="w-10 h-10 animate-spin text-primary mb-2" />
        <p class="text-xs font-bold uppercase tracking-widest">Memuat Tenant...</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th class="px-8 py-6">Tenant</th>
              <th class="px-8 py-6">Bergabung</th>
              <th class="px-8 py-6">Plan</th>
              <th class="px-8 py-6">Status</th>
              <th class="px-8 py-6 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <!-- Empty -->
            <tr v-if="!adminStore.loading && filtered.length === 0">
              <td colspan="5" class="px-8 py-32 text-center">
                <div class="flex flex-col items-center justify-center text-slate-300">
                  <Users class="w-16 h-16 mb-4 opacity-20" />
                  <p class="text-sm font-medium">Tidak ada tenant ditemukan.</p>
                </div>
              </td>
            </tr>

            <tr
              v-for="t in filtered"
              :key="t.id"
              class="hover:bg-slate-50/50 transition-colors"
            >
              <!-- Tenant -->
              <td class="px-8 py-5">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-sm shrink-0">
                    {{ t.store_name?.charAt(0) }}
                  </div>
                  <div>
                    <p class="text-sm font-bold text-ink leading-none">{{ t.store_name }}</p>
                    <p class="text-xs text-slate-400 mt-0.5">{{ t.email }}</p>
                  </div>
                </div>
              </td>

              <!-- Join date -->
              <td class="px-8 py-5">
                <span class="text-sm text-slate-500 font-medium">{{ formatDate(t.created_at) }}</span>
              </td>

              <!-- Plan badge — klik untuk toggle -->
              <td class="px-8 py-5">
                <button
                  @click="toggleSub(t)"
                  :disabled="actionLoading === `sub-${t.id}`"
                  :class="[
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all',
                    t.subscription_type === 'pro'
                      ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  ]"
                >
                  <Loader2 v-if="actionLoading === `sub-${t.id}`" class="w-3 h-3 animate-spin" />
                  <Crown v-else-if="t.subscription_type === 'pro'" class="w-3 h-3" />
                  {{ t.subscription_type }}
                </button>
              </td>

              <!-- Status -->
              <td class="px-8 py-5">
                <span :class="[
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider border',
                  t.is_active
                    ? 'bg-green-50 text-green-700 border-green-100'
                    : 'bg-red-50 text-red-600 border-red-100'
                ]">
                  <CheckCircle2 v-if="t.is_active" class="w-3.5 h-3.5" />
                  <XCircle v-else class="w-3.5 h-3.5" />
                  {{ t.is_active ? 'Aktif' : 'Suspended' }}
                </span>
              </td>

              <!-- Aksi -->
              <td class="px-8 py-5 text-right">
                <div class="flex items-center justify-end gap-2">
                  <button @click="router.push(`/admin/tenants/${t.id}`)"
                    class="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-ink text-xs font-bold rounded-xl transition-all inline-flex items-center gap-1.5">
                    <Eye class="w-3.5 h-3.5" /> Detail
                  </button>
                  <button
                    @click="toggle(t)"
                    :disabled="actionLoading === t.id"
                    :class="[
                      'px-4 py-2 rounded-xl text-xs font-black transition-all',
                      t.is_active
                        ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-100'
                        : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-100'
                    ]"
                  >
                    <Loader2 v-if="actionLoading === t.id" class="w-3 h-3 animate-spin inline" />
                    <span v-else>{{ t.is_active ? 'Suspend' : 'Aktifkan' }}</span>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Footer -->
      <div class="p-6 border-t border-slate-100 bg-slate-50/30">
        <p class="text-xs font-bold text-slate-400">
          Menampilkan {{ filtered.length }} dari {{ adminStore.tenants.length }} tenant
        </p>
      </div>
    </div>
  </div>
</template>
