<script setup>
import { ref, computed } from 'vue'
import { CheckCircle2, XCircle, Clock, Search, Eye, X } from 'lucide-vue-next'
import { formatCurrency } from '../../utils/format'

const search = ref('')
const selected = ref(null)
const showModal = ref(false)

const payments = ref([
  { id: 1, store: 'Warung Pak Budi', email: 'budi@gmail.com', plan: 'Pro', amount: 99000, method: 'Transfer BCA', date: '2026-06-05', proof: null, status: 'pending' },
  { id: 2, store: 'Toko Sari Jaya', email: 'sari@gmail.com', plan: 'Pro', amount: 99000, method: 'Transfer BRI', date: '2026-06-04', proof: null, status: 'pending' },
  { id: 3, store: 'Warung Bu Dewi', email: 'dewi@gmail.com', plan: 'Pro', amount: 99000, method: 'QRIS', date: '2026-06-03', proof: null, status: 'approved' },
  { id: 4, store: 'Toko Maju Jaya', email: 'maju@gmail.com', plan: 'Pro', amount: 99000, method: 'Transfer Mandiri', date: '2026-06-02', proof: null, status: 'rejected' },
  { id: 5, store: 'Warung Ceria', email: 'ceria@gmail.com', plan: 'Pro', amount: 99000, method: 'Transfer BCA', date: '2026-06-01', proof: null, status: 'approved' },
])

const filtered = computed(() => {
  if (!search.value) return payments.value
  const q = search.value.toLowerCase()
  return payments.value.filter(p => p.store.toLowerCase().includes(q) || p.email.toLowerCase().includes(q))
})

const openDetail = (p) => { selected.value = p; showModal.value = true }

const approve = (p) => { p.status = 'approved'; showModal.value = false }
const reject = (p) => { p.status = 'rejected'; showModal.value = false }

const statusStyle = (s) => ({
  pending:  'bg-amber-50 text-amber-700 border-amber-100',
  approved: 'bg-green-50 text-green-700 border-green-100',
  rejected: 'bg-red-50 text-red-600 border-red-100',
})[s]

const statusLabel = (s) => ({ pending: 'Menunggu', approved: 'Disetujui', rejected: 'Ditolak' })[s]

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Konfirmasi Pembayaran</h1>
        <p class="text-slate-500 mt-1 font-medium">Verifikasi pembayaran subscription dari tenant.</p>
      </div>
      <div class="relative self-start">
        <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Cari tenant..."
          class="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none w-64 transition-all" />
      </div>
    </div>

    <!-- Summary cards -->
    <div class="grid grid-cols-3 gap-4 mb-8">
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-9 h-9 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center"><Clock class="w-4 h-4" /></div>
          <p class="text-xs font-bold text-body uppercase tracking-wider">Menunggu</p>
        </div>
        <p class="text-2xl font-black text-ink">{{ payments.filter(p => p.status === 'pending').length }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-9 h-9 bg-green-100 text-green-600 rounded-xl flex items-center justify-center"><CheckCircle2 class="w-4 h-4" /></div>
          <p class="text-xs font-bold text-body uppercase tracking-wider">Disetujui</p>
        </div>
        <p class="text-2xl font-black text-ink">{{ payments.filter(p => p.status === 'approved').length }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-9 h-9 bg-red-100 text-red-500 rounded-xl flex items-center justify-center"><XCircle class="w-4 h-4" /></div>
          <p class="text-xs font-bold text-body uppercase tracking-wider">Ditolak</p>
        </div>
        <p class="text-2xl font-black text-ink">{{ payments.filter(p => p.status === 'rejected').length }}</p>
      </div>
    </div>

    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th class="px-8 py-6">Tenant</th>
              <th class="px-8 py-6">Plan</th>
              <th class="px-8 py-6">Nominal</th>
              <th class="px-8 py-6">Metode</th>
              <th class="px-8 py-6">Tanggal</th>
              <th class="px-8 py-6">Status</th>
              <th class="px-8 py-6 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="p in filtered" :key="p.id" class="hover:bg-slate-50/50 transition-colors">
              <td class="px-8 py-5">
                <p class="text-sm font-bold text-ink">{{ p.store }}</p>
                <p class="text-xs text-slate-400">{{ p.email }}</p>
              </td>
              <td class="px-8 py-5"><span class="text-xs font-black px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 uppercase">{{ p.plan }}</span></td>
              <td class="px-8 py-5 text-sm font-black text-ink">{{ formatCurrency(p.amount) }}</td>
              <td class="px-8 py-5 text-sm text-slate-500 font-medium">{{ p.method }}</td>
              <td class="px-8 py-5 text-sm text-slate-500">{{ formatDate(p.date) }}</td>
              <td class="px-8 py-5">
                <span :class="['inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black uppercase border', statusStyle(p.status)]">
                  {{ statusLabel(p.status) }}
                </span>
              </td>
              <td class="px-8 py-5 text-right">
                <button @click="openDetail(p)" class="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-ink text-xs font-bold rounded-xl transition-all">
                  <Eye class="w-3.5 h-3.5" /> Detail
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detail Modal -->
    <div v-if="showModal && selected" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-ink/60 backdrop-blur-sm" @click="showModal = false" />
      <div class="bg-white rounded-3xl w-full max-w-md relative z-10 shadow-2xl p-6 animate-in zoom-in-95 duration-200">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-black text-ink">Detail Pembayaran</h3>
          <button @click="showModal = false" class="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200"><X class="w-4 h-4" /></button>
        </div>
        <div class="space-y-3 mb-6">
          <div class="flex justify-between py-3 border-b border-hairline">
            <span class="text-sm text-body">Tenant</span>
            <span class="text-sm font-bold text-ink">{{ selected.store }}</span>
          </div>
          <div class="flex justify-between py-3 border-b border-hairline">
            <span class="text-sm text-body">Nominal</span>
            <span class="text-sm font-black text-primary">{{ formatCurrency(selected.amount) }}</span>
          </div>
          <div class="flex justify-between py-3 border-b border-hairline">
            <span class="text-sm text-body">Metode</span>
            <span class="text-sm font-bold text-ink">{{ selected.method }}</span>
          </div>
          <div class="flex justify-between py-3 border-b border-hairline">
            <span class="text-sm text-body">Tanggal</span>
            <span class="text-sm font-bold text-ink">{{ formatDate(selected.date) }}</span>
          </div>
          <div class="flex justify-between py-3">
            <span class="text-sm text-body">Bukti Transfer</span>
            <span class="text-sm font-bold text-slate-400 italic">Belum diupload</span>
          </div>
        </div>
        <div v-if="selected.status === 'pending'" class="flex gap-3">
          <button @click="reject(selected)" class="flex-1 py-3 bg-red-50 text-red-600 hover:bg-red-100 font-bold rounded-2xl text-sm transition-all border border-red-100">Tolak</button>
          <button @click="approve(selected)" class="flex-1 py-3 bg-primary text-white hover:bg-primary-active font-bold rounded-2xl text-sm transition-all shadow-lg shadow-primary/20">Setujui</button>
        </div>
        <div v-else class="py-3 text-center">
          <span :class="['text-sm font-bold', selected.status === 'approved' ? 'text-green-600' : 'text-red-500']">
            {{ selected.status === 'approved' ? '✓ Sudah disetujui' : '✗ Sudah ditolak' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
