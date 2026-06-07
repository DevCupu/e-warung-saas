<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Package, ShoppingCart, Crown, CheckCircle2, XCircle, TrendingUp } from 'lucide-vue-next'
import { formatCurrency } from '../../utils/format'

const router = useRouter()

const tenant = ref({
  id: 1,
  store_name: 'Warung Pak Budi',
  email: 'budi@gmail.com',
  phone: '0812-3456-7890',
  address: 'Jl. Merdeka No. 12, Makassar',
  subscription_type: 'pro',
  is_active: true,
  created_at: '2025-11-15T09:00:00Z',
  total_products: 48,
  total_transactions: 312,
  total_revenue: 18750000,
})

const products = ref([
  { id: 1, name: 'Indomie Goreng', stock: 200, price: 3500, sold: 89 },
  { id: 2, name: 'Aqua 600ml', stock: 150, price: 4000, sold: 67 },
  { id: 3, name: 'Teh Botol Sosro', stock: 80, price: 5000, sold: 45 },
  { id: 4, name: 'Roti Tawar Sari Roti', stock: 30, price: 15000, sold: 32 },
  { id: 5, name: 'Susu Ultra 200ml', stock: 60, price: 7000, sold: 28 },
])

const transactions = ref([
  { id: 'TRX-0312', total: 45000, items: 5, method: 'Cash', date: '2026-06-05 14:32' },
  { id: 'TRX-0311', total: 28500, items: 3, method: 'QRIS', date: '2026-06-05 11:20' },
  { id: 'TRX-0310', total: 72000, items: 8, method: 'Transfer', date: '2026-06-04 16:05' },
  { id: 'TRX-0309', total: 15500, items: 2, method: 'Cash', date: '2026-06-04 09:47' },
  { id: 'TRX-0308', total: 53000, items: 6, method: 'QRIS', date: '2026-06-03 13:22' },
])

const activeTab = ref('products')

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
</script>

<template>
  <div class="animate-in fade-in duration-500 pb-8">
    <!-- Back + header -->
    <div class="flex items-center gap-4 mb-8">
      <button @click="router.back()" class="w-10 h-10 bg-white border border-hairline rounded-xl flex items-center justify-center text-body hover:text-ink hover:border-slate-300 transition-all shadow-sm">
        <ArrowLeft class="w-4 h-4" />
      </button>
      <div>
        <h1 class="text-3xl font-black text-ink tracking-tight">{{ tenant.store_name }}</h1>
        <p class="text-slate-500 mt-0.5 font-medium">{{ tenant.email }}</p>
      </div>
      <div class="ml-auto flex items-center gap-2">
        <span :class="['text-xs font-black px-3 py-1.5 rounded-xl uppercase tracking-wider inline-flex items-center gap-1.5', tenant.subscription_type === 'pro' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500']">
          <Crown v-if="tenant.subscription_type === 'pro'" class="w-3.5 h-3.5" /> {{ tenant.subscription_type }}
        </span>
        <span :class="['text-xs font-black px-3 py-1.5 rounded-full uppercase border inline-flex items-center gap-1.5', tenant.is_active ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-600 border-red-100']">
          <CheckCircle2 v-if="tenant.is_active" class="w-3.5 h-3.5" />
          <XCircle v-else class="w-3.5 h-3.5" />
          {{ tenant.is_active ? 'Aktif' : 'Suspended' }}
        </span>
      </div>
    </div>

    <!-- Info cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="w-9 h-9 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3"><Package class="w-4 h-4" /></div>
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-1">Total Produk</p>
        <p class="text-2xl font-black text-ink">{{ tenant.total_products }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="w-9 h-9 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-3"><ShoppingCart class="w-4 h-4" /></div>
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-1">Transaksi</p>
        <p class="text-2xl font-black text-ink">{{ tenant.total_transactions }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <div class="w-9 h-9 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-3"><TrendingUp class="w-4 h-4" /></div>
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-1">Total Revenue</p>
        <p class="text-xl font-black text-ink">{{ formatCurrency(tenant.total_revenue) }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-hairline shadow-sm p-5">
        <p class="text-xs font-bold text-body uppercase tracking-wider mb-3">Info</p>
        <p class="text-xs text-slate-500 mb-1">{{ tenant.phone }}</p>
        <p class="text-xs text-slate-500">Bergabung {{ formatDate(tenant.created_at) }}</p>
        <p class="text-xs text-slate-400 mt-1 truncate">{{ tenant.address }}</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2 mb-6 bg-slate-100/70 p-1.5 rounded-2xl w-fit">
      <button v-for="tab in ['products', 'transactions']" :key="tab"
        @click="activeTab = tab"
        :class="['px-5 py-2.5 text-sm font-bold rounded-xl transition-all capitalize', activeTab === tab ? 'bg-white text-ink shadow-sm' : 'text-body hover:text-ink']">
        {{ tab === 'products' ? 'Produk' : 'Transaksi' }}
      </button>
    </div>

    <!-- Products tab -->
    <div v-if="activeTab === 'products'" class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th class="px-8 py-5">Produk</th>
              <th class="px-8 py-5">Stok</th>
              <th class="px-8 py-5">Harga Jual</th>
              <th class="px-8 py-5">Terjual</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="p in products" :key="p.id" class="hover:bg-slate-50/50 transition-colors">
              <td class="px-8 py-4 text-sm font-bold text-ink">{{ p.name }}</td>
              <td class="px-8 py-4">
                <span :class="['text-sm font-bold', p.stock < 20 ? 'text-red-500' : 'text-ink']">{{ p.stock }}</span>
                <span v-if="p.stock < 20" class="ml-2 text-[10px] font-black text-red-400 bg-red-50 px-2 py-0.5 rounded-full">Hampir habis</span>
              </td>
              <td class="px-8 py-4 text-sm font-medium text-slate-600">{{ formatCurrency(p.price) }}</td>
              <td class="px-8 py-4 text-sm font-bold text-primary">{{ p.sold }} unit</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Transactions tab -->
    <div v-if="activeTab === 'transactions'" class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th class="px-8 py-5">ID Transaksi</th>
              <th class="px-8 py-5">Total</th>
              <th class="px-8 py-5">Item</th>
              <th class="px-8 py-5">Metode</th>
              <th class="px-8 py-5">Waktu</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="t in transactions" :key="t.id" class="hover:bg-slate-50/50 transition-colors">
              <td class="px-8 py-4 text-sm font-bold text-ink">{{ t.id }}</td>
              <td class="px-8 py-4 text-sm font-black text-primary">{{ formatCurrency(t.total) }}</td>
              <td class="px-8 py-4 text-sm text-slate-600 font-medium">{{ t.items }} item</td>
              <td class="px-8 py-4"><span class="text-xs font-bold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">{{ t.method }}</span></td>
              <td class="px-8 py-4 text-sm text-slate-400">{{ t.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
