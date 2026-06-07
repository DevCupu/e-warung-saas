<script setup>
import { ref } from 'vue'
import { Save, Package, ShoppingCart, FileText, Image, CheckCircle2 } from 'lucide-vue-next'

const saved = ref(false)

const plans = ref({
  free: {
    label: 'Free Plan',
    color: 'slate',
    price: 0,
    limits: {
      max_products: 50,
      max_transactions_per_day: 30,
      max_staff: 1,
      can_export: false,
      can_upload_image: false,
      support: 'Community',
    }
  },
  pro: {
    label: 'Pro Plan',
    color: 'amber',
    price: 99000,
    limits: {
      max_products: 0,
      max_transactions_per_day: 0,
      max_staff: 5,
      can_export: true,
      can_upload_image: true,
      support: 'Priority',
    }
  }
})

const handleSave = () => {
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}

const formatCurrency = (v) => v === 0 ? 'Gratis' : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(v)
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">Pengaturan Plan</h1>
        <p class="text-slate-500 mt-1 font-medium">Atur batas fitur untuk tiap plan subscription.</p>
      </div>
      <button @click="handleSave" class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-2xl text-sm hover:bg-primary-active transition-all shadow-lg shadow-primary/20 self-start">
        <CheckCircle2 v-if="saved" class="w-4 h-4" />
        <Save v-else class="w-4 h-4" />
        {{ saved ? 'Tersimpan!' : 'Simpan Perubahan' }}
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div v-for="(plan, key) in plans" :key="key"
        :class="['bg-white rounded-[2.5rem] border shadow-sm overflow-hidden', key === 'pro' ? 'border-amber-200' : 'border-slate-100']">

        <!-- Plan header -->
        <div :class="['px-8 py-6 border-b', key === 'pro' ? 'bg-amber-50 border-amber-100' : 'bg-slate-50 border-slate-100']">
          <div class="flex items-center justify-between">
            <div>
              <h2 :class="['text-xl font-black', key === 'pro' ? 'text-amber-700' : 'text-ink']">{{ plan.label }}</h2>
              <p :class="['text-2xl font-black mt-1', key === 'pro' ? 'text-amber-600' : 'text-slate-500']">
                {{ formatCurrency(plan.price) }}
                <span v-if="plan.price > 0" class="text-sm font-medium text-slate-400">/bulan</span>
              </p>
            </div>
            <div :class="['w-12 h-12 rounded-2xl flex items-center justify-center', key === 'pro' ? 'bg-amber-200 text-amber-700' : 'bg-slate-200 text-slate-500']">
              <span class="text-lg font-black">{{ key === 'pro' ? '⭐' : '○' }}</span>
            </div>
          </div>
        </div>

        <!-- Limits -->
        <div class="px-8 py-6 space-y-6">
          <!-- Max Products -->
          <div>
            <label class="flex items-center gap-2 text-xs font-black text-body uppercase tracking-wider mb-3">
              <Package class="w-3.5 h-3.5" /> Maks. Produk
            </label>
            <div class="flex items-center gap-3">
              <input v-if="plan.limits.max_products > 0" v-model.number="plan.limits.max_products" type="number" min="1"
                class="w-24 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold text-ink focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none text-center" />
              <div v-else class="px-4 py-2 bg-green-50 border border-green-100 rounded-xl">
                <span class="text-sm font-black text-green-700">Tidak terbatas</span>
              </div>
            </div>
          </div>

          <!-- Max Transactions -->
          <div>
            <label class="flex items-center gap-2 text-xs font-black text-body uppercase tracking-wider mb-3">
              <ShoppingCart class="w-3.5 h-3.5" /> Maks. Transaksi / Hari
            </label>
            <div class="flex items-center gap-3">
              <input v-if="plan.limits.max_transactions_per_day > 0" v-model.number="plan.limits.max_transactions_per_day" type="number" min="1"
                class="w-24 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold text-ink focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none text-center" />
              <div v-else class="px-4 py-2 bg-green-50 border border-green-100 rounded-xl">
                <span class="text-sm font-black text-green-700">Tidak terbatas</span>
              </div>
            </div>
          </div>

          <!-- Max Staff -->
          <div>
            <label class="flex items-center gap-2 text-xs font-black text-body uppercase tracking-wider mb-3">
              <FileText class="w-3.5 h-3.5" /> Maks. Kasir / Staff
            </label>
            <input v-model.number="plan.limits.max_staff" type="number" min="1"
              class="w-24 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold text-ink focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none text-center" />
          </div>

          <!-- Feature toggles -->
          <div class="pt-2 border-t border-hairline space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <FileText class="w-4 h-4 text-slate-400" />
                <span class="text-sm font-medium text-body">Export Laporan</span>
              </div>
              <button @click="plan.limits.can_export = !plan.limits.can_export"
                :class="['w-11 h-6 rounded-full transition-all relative', plan.limits.can_export ? 'bg-primary' : 'bg-slate-200']">
                <span :class="['absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all', plan.limits.can_export ? 'left-[22px]' : 'left-0.5']" />
              </button>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Image class="w-4 h-4 text-slate-400" />
                <span class="text-sm font-medium text-body">Upload Foto Produk</span>
              </div>
              <button @click="plan.limits.can_upload_image = !plan.limits.can_upload_image"
                :class="['w-11 h-6 rounded-full transition-all relative', plan.limits.can_upload_image ? 'bg-primary' : 'bg-slate-200']">
                <span :class="['absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all', plan.limits.can_upload_image ? 'left-[22px]' : 'left-0.5']" />
              </button>
            </div>
          </div>

          <!-- Support -->
          <div>
            <label class="text-xs font-black text-body uppercase tracking-wider mb-3 block">Tipe Support</label>
            <div class="flex gap-2">
              <button v-for="s in ['Community', 'Email', 'Priority']" :key="s"
                @click="plan.limits.support = s"
                :class="['px-3 py-1.5 text-xs font-bold rounded-xl border transition-all', plan.limits.support === s ? 'bg-primary text-white border-primary' : 'bg-white text-body border-slate-200 hover:border-slate-300']">
                {{ s }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
