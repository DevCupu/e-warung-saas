<script setup>
import { ref, computed } from 'vue'
import { Send, Users, Crown, Bell, CheckCircle2 } from 'lucide-vue-next'

const title = ref('')
const message = ref('')
const targetGroup = ref('all')
const sending = ref(false)
const sentCount = ref(null)

const history = ref([
  { id: 1, title: 'Fitur Laporan PDF Baru!', target: 'all', sent: 24, date: '2026-06-01 10:00' },
  { id: 2, title: 'Promo Upgrade Pro 50%', target: 'free', sent: 18, date: '2026-05-28 09:30' },
  { id: 3, title: 'Update Sistem - 30 Juni', target: 'all', sent: 24, date: '2026-05-20 14:00' },
])

const groups = [
  { value: 'all', label: 'Semua Tenant', count: 24, icon: Users },
  { value: 'pro', label: 'Pro Only', count: 9, icon: Crown },
  { value: 'free', label: 'Free Only', count: 15, icon: Bell },
]

const selectedGroup = computed(() => groups.find(g => g.value === targetGroup.value))
const canSend = computed(() => title.value.trim() && message.value.trim())

const handleSend = async () => {
  if (!canSend.value) return
  sending.value = true
  await new Promise(r => setTimeout(r, 1500))
  history.value.unshift({
    id: Date.now(),
    title: title.value,
    target: targetGroup.value,
    sent: selectedGroup.value.count,
    date: new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })
  })
  sentCount.value = selectedGroup.value.count
  title.value = ''
  message.value = ''
  sending.value = false
  setTimeout(() => { sentCount.value = null }, 3000)
}

const targetLabel = (t) => ({ all: 'Semua', pro: 'Pro', free: 'Free' })[t]
const targetStyle = (t) => ({
  all: 'bg-primary/10 text-primary',
  pro: 'bg-amber-100 text-amber-700',
  free: 'bg-slate-100 text-slate-600'
})[t]
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8">
    <div class="mb-8">
      <h1 class="text-3xl font-black text-ink tracking-tight">Broadcast Notifikasi</h1>
      <p class="text-slate-500 mt-1 font-medium">Kirim pengumuman atau notifikasi ke tenant.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <!-- Compose -->
      <div class="lg:col-span-3 space-y-6">
        <!-- Success toast -->
        <div v-if="sentCount !== null" class="flex items-center gap-3 px-5 py-4 bg-green-50 border border-green-100 rounded-2xl animate-in slide-in-from-top-2 duration-300">
          <CheckCircle2 class="w-5 h-5 text-green-600 shrink-0" />
          <p class="text-sm font-bold text-green-700">Berhasil dikirim ke {{ sentCount }} tenant!</p>
        </div>

        <!-- Target group selector -->
        <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-6">
          <h2 class="text-sm font-black text-ink uppercase tracking-wider mb-4">Target Penerima</h2>
          <div class="grid grid-cols-3 gap-3">
            <button v-for="g in groups" :key="g.value" @click="targetGroup = g.value"
              :class="['flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all', targetGroup === g.value ? 'border-primary bg-primary/5' : 'border-slate-100 bg-slate-50 hover:border-slate-200']">
              <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', targetGroup === g.value ? 'bg-primary/10 text-primary' : 'bg-slate-200 text-slate-400']">
                <component :is="g.icon" class="w-5 h-5" />
              </div>
              <p :class="['text-xs font-black text-center leading-tight', targetGroup === g.value ? 'text-primary' : 'text-body']">{{ g.label }}</p>
              <span :class="['text-[10px] font-bold px-2 py-0.5 rounded-full', targetGroup === g.value ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500']">{{ g.count }} tenant</span>
            </button>
          </div>
        </div>

        <!-- Message form -->
        <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-6 space-y-5">
          <h2 class="text-sm font-black text-ink uppercase tracking-wider">Pesan</h2>
          <div>
            <label class="block text-xs font-bold text-body mb-2">Judul Notifikasi</label>
            <input v-model="title" type="text" placeholder="cth: Update Fitur Terbaru v2.0"
              class="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all" />
          </div>
          <div>
            <label class="block text-xs font-bold text-body mb-2">Isi Pesan</label>
            <textarea v-model="message" rows="5" placeholder="Tulis pesan yang akan dikirim ke tenant..."
              class="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all resize-none" />
            <p class="text-xs text-slate-400 mt-1.5 text-right">{{ message.length }} karakter</p>
          </div>

          <!-- Preview -->
          <div v-if="title || message" class="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-3">Preview Notifikasi</p>
            <div class="flex gap-3">
              <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0">
                <Bell class="w-5 h-5 text-white" />
              </div>
              <div>
                <p class="text-sm font-bold text-ink">{{ title || 'Judul notifikasi...' }}</p>
                <p class="text-xs text-slate-500 mt-0.5 leading-relaxed">{{ message || 'Isi pesan...' }}</p>
              </div>
            </div>
          </div>

          <button @click="handleSend" :disabled="!canSend || sending"
            :class="['w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold transition-all', canSend && !sending ? 'bg-primary text-white hover:bg-primary-active shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-400 cursor-not-allowed']">
            <div v-if="sending" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <Send v-else class="w-4 h-4" />
            {{ sending ? 'Mengirim...' : `Kirim ke ${selectedGroup?.count} Tenant` }}
          </button>
        </div>
      </div>

      <!-- History -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden sticky top-6">
          <div class="px-6 py-5 border-b border-hairline">
            <h2 class="text-sm font-black text-ink uppercase tracking-wider">Riwayat Broadcast</h2>
          </div>
          <div class="divide-y divide-slate-50 max-h-[560px] overflow-y-auto">
            <div v-if="history.length === 0" class="px-6 py-12 text-center text-slate-400 text-sm">Belum ada broadcast.</div>
            <div v-for="h in history" :key="h.id" class="px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <div class="flex items-start justify-between gap-3 mb-2">
                <p class="text-sm font-bold text-ink leading-snug">{{ h.title }}</p>
                <span :class="['text-[10px] font-black px-2 py-0.5 rounded-full shrink-0', targetStyle(h.target)]">{{ targetLabel(h.target) }}</span>
              </div>
              <div class="flex items-center justify-between">
                <p class="text-xs text-slate-400">{{ h.date }}</p>
                <p class="text-xs font-bold text-slate-500">{{ h.sent }} terkirim</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
