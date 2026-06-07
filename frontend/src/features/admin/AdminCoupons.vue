<script setup>
import { ref, computed } from 'vue'
import { Plus, Copy, Trash2, Tag, X, CheckCircle2 } from 'lucide-vue-next'

const showForm = ref(false)
const copied = ref(null)
const saved = ref(false)

const form = ref({ code: '', discount: 50, type: 'percent', maxUse: 10, expiry: '', plan: 'pro' })

const coupons = ref([
  { id: 1, code: 'LAUNCH50', discount: 50, type: 'percent', used: 8, maxUse: 20, expiry: '2026-07-01', plan: 'pro', active: true },
  { id: 2, code: 'GRATIS1BLN', discount: 99000, type: 'fixed', used: 3, maxUse: 10, expiry: '2026-06-30', plan: 'pro', active: true },
  { id: 3, code: 'UPGRADE30', discount: 30, type: 'percent', used: 5, maxUse: 5, expiry: '2026-06-15', plan: 'pro', active: false },
  { id: 4, code: 'WELCOME20', discount: 20, type: 'percent', used: 12, maxUse: 50, expiry: '2026-12-31', plan: 'pro', active: true },
])

const isExpired = (d) => new Date(d) < new Date()
const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
const formatDiscount = (c) => c.type === 'percent' ? `${c.discount}%` : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(c.discount)

const copy = (code) => {
  navigator.clipboard.writeText(code)
  copied.value = code
  setTimeout(() => { copied.value = null }, 1500)
}

const remove = (id) => { coupons.value = coupons.value.filter(c => c.id !== id) }

const toggleActive = (c) => { c.active = !c.active }

const generateCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  form.value.code = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

const handleSave = () => {
  if (!form.value.code || !form.value.expiry) return
  coupons.value.unshift({
    id: Date.now(),
    ...form.value,
    used: 0,
    active: true,
  })
  form.value = { code: '', discount: 50, type: 'percent', maxUse: 10, expiry: '', plan: 'pro' }
  showForm.value = false
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}

const stats = computed(() => ({
  total: coupons.value.length,
  active: coupons.value.filter(c => c.active && !isExpired(c.expiry)).length,
  totalUsed: coupons.value.reduce((s, c) => s + c.used, 0),
}))
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Kupon & Promo</h1>
        <p class="text-slate-500 mt-1 font-medium">Kelola kode diskon untuk tenant.</p>
      </div>
      <button @click="showForm = true" class="inline-flex items-center gap-2 px-5 py-3 bg-primary text-white font-bold rounded-2xl text-sm hover:bg-primary-active transition-all shadow-lg shadow-primary/20 self-start">
        <Plus class="w-4 h-4" /> Buat Kupon
      </button>
    </div>

    <!-- Success toast -->
    <div v-if="saved" class="flex items-center gap-3 px-5 py-4 bg-green-50 border border-green-100 rounded-2xl mb-6 animate-in slide-in-from-top-2 duration-300">
      <CheckCircle2 class="w-5 h-5 text-green-600" />
      <p class="text-sm font-bold text-green-700">Kupon berhasil dibuat!</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-3 gap-4 mb-8">
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-2">Total Kupon</p>
        <p class="text-2xl font-black text-ink">{{ stats.total }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-2">Aktif</p>
        <p class="text-2xl font-black text-green-600">{{ stats.active }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-2">Total Digunakan</p>
        <p class="text-2xl font-black text-ink">{{ stats.totalUsed }}x</p>
      </div>
    </div>

    <!-- Coupons grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div v-for="c in coupons" :key="c.id"
        :class="['bg-white rounded-3xl border shadow-sm overflow-hidden transition-all', !c.active || isExpired(c.expiry) ? 'opacity-60 border-slate-100' : 'border-slate-100 hover:shadow-md']">

        <!-- Top bar -->
        <div :class="['px-6 pt-5 pb-4 border-b', c.active && !isExpired(c.expiry) ? 'border-slate-100' : 'border-slate-50']">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', c.active && !isExpired(c.expiry) ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400']">
                <Tag class="w-5 h-5" />
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <p class="text-lg font-black text-ink tracking-widest">{{ c.code }}</p>
                  <button @click="copy(c.code)" class="text-slate-400 hover:text-primary transition-colors">
                    <CheckCircle2 v-if="copied === c.code" class="w-4 h-4 text-green-500" />
                    <Copy v-else class="w-4 h-4" />
                  </button>
                </div>
                <p class="text-xs text-slate-400 mt-0.5">Untuk upgrade plan <span class="font-bold uppercase">{{ c.plan }}</span></p>
              </div>
            </div>
            <div class="text-right shrink-0">
              <p class="text-2xl font-black text-primary">{{ formatDiscount(c) }}</p>
              <p class="text-xs text-slate-400">{{ c.type === 'percent' ? 'diskon' : 'potongan' }}</p>
            </div>
          </div>
        </div>

        <!-- Bottom info -->
        <div class="px-6 py-4 flex items-center justify-between gap-4">
          <div class="flex items-center gap-4 text-xs text-slate-400 font-medium">
            <span>{{ c.used }}/{{ c.maxUse }} digunakan</span>
            <span>·</span>
            <span :class="isExpired(c.expiry) ? 'text-red-500 font-bold' : ''">
              {{ isExpired(c.expiry) ? 'Expired' : 'Exp' }} {{ formatDate(c.expiry) }}
            </span>
          </div>
          <div class="flex items-center gap-2">
            <!-- Usage bar -->
            <div class="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-primary rounded-full transition-all" :style="{ width: (c.used / c.maxUse * 100) + '%' }"></div>
            </div>
            <!-- Toggle active -->
            <button @click="toggleActive(c)"
              :class="['w-9 h-5 rounded-full transition-all relative shrink-0', c.active ? 'bg-primary' : 'bg-slate-200']">
              <span :class="['absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all', c.active ? 'left-[18px]' : 'left-0.5']" />
            </button>
            <button @click="remove(c.id)" class="p-1.5 text-slate-300 hover:text-red-400 hover:bg-red-50 rounded-lg transition-all">
              <Trash2 class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Modal -->
    <div v-if="showForm" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-ink/60 backdrop-blur-sm" @click="showForm = false" />
      <div class="bg-white rounded-3xl w-full max-w-md relative z-10 shadow-2xl p-6 animate-in zoom-in-95 duration-200">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-black text-ink">Buat Kupon Baru</h3>
          <button @click="showForm = false" class="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200">
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-body mb-2">Kode Kupon</label>
            <div class="flex gap-2">
              <input v-model="form.code" type="text" placeholder="cth: PROMO50" maxlength="12"
                class="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold uppercase focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none tracking-widest" />
              <button @click="generateCode" class="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold rounded-xl transition-all">Generate</button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-body mb-2">Tipe Diskon</label>
              <div class="flex gap-2">
                <button v-for="t in ['percent', 'fixed']" :key="t" @click="form.type = t"
                  :class="['flex-1 py-2 text-xs font-bold rounded-xl border transition-all', form.type === t ? 'bg-primary text-white border-primary' : 'bg-white text-body border-slate-200']">
                  {{ t === 'percent' ? '% Persen' : 'Rp Nominal' }}
                </button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-body mb-2">{{ form.type === 'percent' ? 'Diskon (%)' : 'Potongan (Rp)' }}</label>
              <input v-model.number="form.discount" type="number" :min="1" :max="form.type === 'percent' ? 100 : undefined"
                class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none text-center" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-body mb-2">Maks. Penggunaan</label>
              <input v-model.number="form.maxUse" type="number" min="1"
                class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none text-center" />
            </div>
            <div>
              <label class="block text-xs font-bold text-body mb-2">Tanggal Expired</label>
              <input v-model="form.expiry" type="date"
                class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none" />
            </div>
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button @click="showForm = false" class="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-ink font-bold rounded-2xl text-sm transition-all">Batal</button>
          <button @click="handleSave" :disabled="!form.code || !form.expiry"
            class="flex-1 py-3 bg-primary text-white font-bold rounded-2xl text-sm transition-all hover:bg-primary-active shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed">
            Buat Kupon
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
