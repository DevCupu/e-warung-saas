<script setup>
import { ref, onMounted, computed } from 'vue'
import { usePosStore } from '../../stores/pos'
import { Search, PackageOpen, Minus, Plus, Trash2, ShoppingBag, CreditCard, Loader2, X, ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { formatCurrency } from '../../utils/format'

const posStore = usePosStore()

// Modals State
const isCartOpen = ref(false)
const isCheckoutOpen = ref(false)
const isSuccessOpen = ref(false)

// Checkout Form State
const paymentMethod = ref('cash')
const customerName = ref('')
const totalPaid = ref(0)
const paymentOptions = [
  { id: 'cash', label: 'Tunai' },
  { id: 'qris', label: 'QRIS' },
  { id: 'transfer', label: 'Transfer' }
]

onMounted(() => {
  posStore.fetchProducts()
})

const changeAmount = computed(() => {
  return totalPaid.value - posStore.cartTotal
})

const handleCheckout = async () => {
  if (totalPaid.value < posStore.cartTotal) return
  
  const success = await posStore.processCheckout({
    total_paid: Number(totalPaid.value),
    payment_method: paymentMethod.value,
    customer_name: customerName.value
  })

  if (success) {
    isCheckoutOpen.value = false
    isSuccessOpen.value = true
    totalPaid.value = 0
    customerName.value = ''
    paymentMethod.value = 'cash'
  }
}

const proceedToCheckout = () => {
  if (posStore.cart.length === 0) return
  isCartOpen.value = false
  totalPaid.value = posStore.cartTotal
  isCheckoutOpen.value = true
}

const addToCartAndAnimate = (product) => {
  posStore.addToCart(product)
}
</script>

<template>
  <!-- Main Wrapper: Adaptive Layout -->
  <div class="flex flex-col lg:flex-row gap-6 items-start h-full min-h-[calc(100vh-140px)]">
    
    <!-- LEFT: Product Catalog Card -->
    <div class="flex-1 w-full bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[80vh] lg:h-[calc(100vh-140px)]">
      
      <!-- Search & Category Header -->
      <div class="p-4 md:p-6 border-b border-slate-100 shrink-0 bg-white">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
          <!-- Search -->
          <div class="md:col-span-7 xl:col-span-8 relative">
            <Search class="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input 
              v-model="posStore.searchQuery"
              type="text" 
              placeholder="Cari produk atau SKU..." 
              class="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-ink focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-inner"
            >
          </div>

          <!-- Category Dropdown (Same as Product List) -->
          <div class="md:col-span-5 xl:col-span-4 relative group">
            <div class="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
              <PackageOpen class="w-4 h-4 text-slate-400" />
            </div>
            <select 
              v-model="posStore.selectedCategory"
              class="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-ink outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all appearance-none cursor-pointer shadow-inner"
            >
              <option value="All">Semua Kategori</option>
              <option v-for="cat in posStore.categories" :key="cat.id" :value="cat.name">{{ cat.name }}</option>
            </select>
            <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Product Grid Scrollable Area -->
      <div class="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50/50 custom-scrollbar relative">
        <div v-if="posStore.loading && posStore.products.length === 0" class="flex flex-col items-center justify-center py-20 text-slate-400">
          <Loader2 class="w-10 h-10 animate-spin mb-4 text-primary" />
          <p class="font-medium text-sm">Memuat katalog produk...</p>
        </div>
        
        <div v-else-if="posStore.filteredProducts.length === 0" class="flex flex-col items-center justify-center py-20 text-slate-400 text-center">
          <div class="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
            <PackageOpen class="w-10 h-10 opacity-50" />
          </div>
          <p class="text-lg font-bold text-ink mb-1">Produk Tidak Ditemukan</p>
          <p class="text-sm">Kata kunci pencarian tidak cocok dengan produk apapun.</p>
        </div>

        <div v-else class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-5 pb-20 lg:pb-0">
          <button 
            v-for="product in posStore.filteredProducts" 
            :key="product.id"
            @click="addToCartAndAnimate(product)"
            :disabled="product.stock <= 0"
            class="bg-white border rounded-2xl p-3 md:p-4 text-left transition-all group flex flex-col h-full focus:outline-none relative overflow-hidden shadow-sm hover:shadow-md"
            :class="[
              product.stock > 0 
                ? 'border-slate-200 hover:border-primary active:scale-[0.97]' 
                : 'border-slate-100 opacity-60 cursor-not-allowed'
            ]"
          >
            <!-- Selected Badge — O(1) lookup via cartMap -->
            <div v-if="posStore.cartMap[product.id]"
                 class="absolute top-2 right-2 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md z-10 ring-2 ring-white">
              {{ posStore.cartMap[product.id].qty }}
            </div>

            <!-- Image Area -->
            <div class="w-full aspect-square bg-slate-100 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-200 transition-colors">
              <img v-if="product.image" :src="product.image" :alt="product.name" class="w-full h-full object-cover mix-blend-multiply" />
              <PackageOpen v-else class="w-8 h-8 text-slate-300" />
              
              <div v-if="product.stock <= 0" class="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                <span class="bg-red-500 text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">Habis</span>
              </div>
            </div>
            
            <!-- Info Area -->
            <h3 class="text-xs md:text-sm font-bold text-ink leading-snug mb-1.5 flex-1 line-clamp-2 group-hover:text-primary transition-colors">{{ product.name }}</h3>
            
            <div class="w-full mt-auto border-t border-slate-100 pt-2">
              <p class="text-sm md:text-[15px] text-ink font-black mb-1">{{ formatCurrency(product.price_sell) }}</p>
              <div class="flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full" :class="product.stock > 10 ? 'bg-green-500' : 'bg-amber-500'"></span>
                <p class="text-[10px] md:text-xs font-semibold text-slate-500">Stok: {{ product.stock }}</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- RIGHT: Desktop Cart Sidebar (Hidden on Mobile) -->
    <div class="hidden lg:flex w-[380px] xl:w-[420px] bg-white rounded-3xl shadow-sm border border-slate-200 flex-col h-[calc(100vh-140px)] shrink-0 overflow-hidden sticky top-0">
      
      <!-- Cart Header -->
      <div class="p-6 border-b border-slate-100 bg-white shrink-0 flex items-center justify-between">
        <h2 class="text-xl font-black text-ink flex items-center gap-2">
          <ShoppingBag class="w-5 h-5 text-primary" /> Pesanan Baru
        </h2>
        <button 
          v-if="posStore.cart.length > 0"
          @click="posStore.clearCart()"
          class="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-xl transition-colors"
        >
          Kosongkan
        </button>
      </div>

      <!-- Cart Items -->
      <div class="flex-1 overflow-y-auto p-6 bg-slate-50/30 custom-scrollbar space-y-3">
        
        <!-- Empty State -->
        <div v-if="posStore.cart.length === 0" class="h-full flex flex-col items-center justify-center text-slate-400">
          <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100 border-dashed">
            <ShoppingBag class="w-8 h-8 opacity-20" />
          </div>
          <p class="font-bold text-ink text-base">Keranjang Kosong</p>
          <p class="text-xs mt-1 text-center max-w-[200px]">Pilih produk dari katalog di sebelah kiri untuk memulai.</p>
        </div>

        <!-- Populated State -->
        <div 
          v-for="item in posStore.cart" 
          :key="item.id"
          class="flex gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-primary/30 transition-colors group relative"
        >
          <!-- Delete Button (Hover) -->
          <button @click="posStore.removeFromCart(item.id)" class="absolute -top-2 -right-2 w-7 h-7 bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm z-10">
             <Trash2 class="w-3.5 h-3.5" />
          </button>

          <!-- Thumb -->
          <div class="w-16 h-16 rounded-xl bg-slate-50 flex items-center justify-center overflow-hidden shrink-0 border border-slate-100">
             <img v-if="item.image" :src="item.image" class="w-full h-full object-cover" />
             <PackageOpen v-else class="w-6 h-6 text-slate-300" />
          </div>

          <!-- Detail -->
          <div class="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <p class="text-sm font-bold text-ink leading-tight truncate pr-4">{{ item.name }}</p>
              <p class="text-xs text-slate-500 mt-0.5">{{ formatCurrency(item.price_sell) }}</p>
            </div>
            
            <div class="flex items-end justify-between mt-3">
              <!-- Qty Control -->
              <div class="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-0.5 shadow-inner">
                <button @click="posStore.updateQuantity(item.id, item.qty - 1)" class="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white transition-all text-ink"><Minus class="w-3.5 h-3.5" /></button>
                <span class="text-xs font-black w-6 text-center text-ink">{{ item.qty }}</span>
                <button @click="posStore.updateQuantity(item.id, item.qty + 1)" :disabled="item.qty >= item.stock" class="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white transition-all text-ink disabled:opacity-30"><Plus class="w-3.5 h-3.5" /></button>
              </div>

              <!-- Subtotal -->
              <p class="text-[15px] font-black text-primary">{{ formatCurrency(item.price_sell * item.qty) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Checkout Actions -->
      <div class="p-6 border-t border-slate-100 bg-white shrink-0 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
        <div class="flex justify-between items-center mb-6">
          <span class="text-sm font-semibold text-slate-500">Total Tagihan</span>
          <span class="text-3xl font-black text-ink">{{ formatCurrency(posStore.cartTotal) }}</span>
        </div>
        
        <button 
          @click="proceedToCheckout"
          :disabled="posStore.cart.length === 0"
          class="w-full bg-ink text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:bg-slate-300 hover:bg-slate-800 active:scale-[0.98] shadow-lg group"
        >
          Bayar Pesanan <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>

    <!-- MOBILE FAB -->
    <div 
      v-if="posStore.cartItemCount > 0"
      class="lg:hidden fixed z-40 transition-all duration-300 bottom-24 right-4"
    >
      <button 
        @click="isCartOpen = true"
        class="bg-ink text-white p-1.5 pr-6 rounded-full flex items-center gap-4 shadow-2xl active:scale-95 transition-transform"
      >
        <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center relative">
          <ShoppingBag class="w-5 h-5 text-white" />
          <div class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 border-2 border-white text-white text-[10px] font-black rounded-full flex items-center justify-center">
            {{ posStore.cartItemCount }}
          </div>
        </div>
        <div class="flex flex-col items-start">
          <span class="text-[10px] text-slate-300 font-bold uppercase tracking-widest leading-none mb-1">Pesanan</span>
          <span class="text-sm font-black">{{ formatCurrency(posStore.cartTotal) }}</span>
        </div>
      </button>
    </div>

    <!-- MOBILE CART MODAL -->
    <div v-if="isCartOpen" class="lg:hidden fixed inset-0 z-[60] flex items-end justify-center">
      <div class="absolute inset-0 bg-ink/50 backdrop-blur-sm" @click="isCartOpen = false"></div>
      
      <div class="bg-white w-full rounded-t-[2rem] shadow-2xl relative z-10 flex flex-col max-h-[85vh] animate-in slide-in-from-bottom-full duration-300">
        <div class="p-5 border-b border-slate-100 flex items-center justify-between bg-white rounded-t-[2rem]">
          <h2 class="text-lg font-black text-ink">Keranjang Anda</h2>
          <button @click="isCartOpen = false" class="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-full text-slate-500"><X class="w-4 h-4" /></button>
        </div>
        
        <div class="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50 custom-scrollbar">
          <div v-for="item in posStore.cart" :key="item.id" class="flex gap-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
             <div class="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center overflow-hidden shrink-0 border border-slate-100">
               <img v-if="item.image" :src="item.image" class="w-full h-full object-cover" />
               <PackageOpen v-else class="w-6 h-6 text-slate-300" />
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-between">
              <div class="flex justify-between items-start gap-2">
                <p class="text-xs font-bold text-ink truncate">{{ item.name }}</p>
                <button @click="posStore.removeFromCart(item.id)" class="text-slate-300"><Trash2 class="w-3.5 h-3.5" /></button>
              </div>
              <div class="flex items-center justify-between mt-2">
                <div class="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                  <button @click="posStore.updateQuantity(item.id, item.qty - 1)" class="w-7 h-7 flex items-center justify-center rounded"><Minus class="w-3.5 h-3.5" /></button>
                  <span class="text-xs font-black w-6 text-center">{{ item.qty }}</span>
                  <button @click="posStore.updateQuantity(item.id, item.qty + 1)" :disabled="item.qty >= item.stock" class="w-7 h-7 flex items-center justify-center rounded disabled:opacity-30"><Plus class="w-3.5 h-3.5" /></button>
                </div>
                <p class="text-sm font-black text-primary">{{ formatCurrency(item.price_sell * item.qty) }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="p-6 border-t border-slate-100 bg-white pb-safe">
          <div class="flex justify-between items-center mb-5">
            <span class="text-sm font-bold text-slate-500">Total</span>
            <span class="text-2xl font-black text-ink">{{ formatCurrency(posStore.cartTotal) }}</span>
          </div>
          <button @click="proceedToCheckout" class="w-full bg-ink text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-transform">
            Lanjut Pembayaran <ArrowRight class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>

    <!-- GLOBAL PAYMENT MODAL -->
    <div v-if="isCheckoutOpen" class="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-ink/60 backdrop-blur-sm" @click="isCheckoutOpen = false"></div>
      
      <div class="bg-white w-full max-w-[480px] rounded-3xl relative z-10 shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200 overflow-hidden">
        <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 class="text-xl font-black text-ink">Pembayaran</h3>
            <p class="text-xs text-slate-500 font-medium mt-1">Selesaikan transaksi pesanan ini</p>
          </div>
          <button @click="isCheckoutOpen = false" class="w-10 h-10 flex items-center justify-center hover:bg-slate-200 rounded-full transition-colors bg-white border border-slate-200"><X class="w-5 h-5 text-slate-500" /></button>
        </div>
        
        <div class="p-6 space-y-6 overflow-y-auto custom-scrollbar bg-slate-50/30">
          
          <!-- Highlighted Total -->
          <div class="bg-white border border-primary/20 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden">
            <div class="absolute -right-6 -top-6 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
            <span class="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 relative z-10">Total Tagihan</span>
            <span class="text-4xl font-black text-primary tracking-tight relative z-10">{{ formatCurrency(posStore.cartTotal) }}</span>
          </div>

          <!-- Input Sections -->
          <div class="space-y-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div>
              <label class="block text-xs font-black text-ink uppercase tracking-wider mb-3">Metode Bayar</label>
              <div class="grid grid-cols-3 gap-3">
                <button v-for="opt in paymentOptions" :key="opt.id" @click="paymentMethod = opt.id" class="py-3 px-2 border-2 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2" :class="paymentMethod === opt.id ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 bg-white text-slate-500'">
                  <CheckCircle2 v-if="paymentMethod === opt.id" class="w-3.5 h-3.5" />
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-ink uppercase tracking-wider mb-2">Uang Diterima</label>
              <div class="relative">
                <span class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">Rp</span>
                <input v-model="totalPaid" type="number" class="w-full pl-14 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xl font-black text-ink focus:bg-white focus:border-primary outline-none transition-all shadow-inner">
              </div>
              <div class="flex gap-2 mt-3 overflow-x-auto pb-1 custom-scrollbar">
                <button @click="totalPaid = posStore.cartTotal" class="shrink-0 px-4 py-2 bg-primary/10 text-primary hover:bg-primary hover:text-white border border-primary/20 text-xs font-black rounded-xl transition-colors">Uang Pas</button>
                <button @click="totalPaid = 50000" class="shrink-0 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-ink text-xs font-black rounded-xl transition-colors">50.000</button>
                <button @click="totalPaid = 100000" class="shrink-0 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-ink text-xs font-black rounded-xl transition-colors">100.000</button>
              </div>
            </div>

            <div v-if="changeAmount > 0" class="flex justify-between items-center pt-5 border-t border-dashed border-slate-200">
              <span class="text-sm font-bold text-slate-500">Kembalian</span>
              <span class="text-2xl font-black text-green-500">{{ formatCurrency(changeAmount) }}</span>
            </div>
            <div v-else-if="changeAmount < 0" class="flex justify-between items-center pt-5 border-t border-dashed border-slate-200">
              <span class="text-sm font-bold text-slate-500">Kekurangan</span>
              <span class="text-sm font-black text-red-500">{{ formatCurrency(Math.abs(changeAmount)) }}</span>
            </div>
          </div>
          
        </div>
        
        <!-- Action Footer -->
        <div class="p-6 border-t border-slate-100 bg-white">
          <button @click="handleCheckout" :disabled="posStore.loading || totalPaid < posStore.cartTotal" class="w-full bg-primary text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:bg-slate-300 hover:bg-primary-active active:scale-[0.98] shadow-xl shadow-primary/20">
            <Loader2 v-if="posStore.loading" class="w-5 h-5 animate-spin" />
            <template v-else>
              <CheckCircle2 class="w-5 h-5" />
              Selesaikan Transaksi
            </template>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- SUCCESS MODAL -->
  <div v-if="isSuccessOpen" class="fixed inset-0 z-[200] flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-ink/80 backdrop-blur-md" @click="isSuccessOpen = false"></div>
    <div class="bg-white rounded-[2.5rem] w-full max-w-sm relative z-10 shadow-2xl p-8 flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
      <div class="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 relative">
        <div class="absolute inset-0 bg-green-200 rounded-full animate-ping opacity-20"></div>
        <CheckCircle2 class="w-12 h-12 text-green-500 relative z-10" />
      </div>
      
      <h3 class="text-2xl font-black text-ink mb-2">Transaksi Berhasil!</h3>
      <p class="text-slate-500 text-sm mb-8">Pembayaran telah diterima dan stok produk otomatis diperbarui.</p>
      
      <div class="w-full space-y-3">
        <button @click="isSuccessOpen = false" class="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-active active:scale-95 transition-all">
          Transaksi Baru
        </button>
        <button @click="isSuccessOpen = false" class="w-full py-4 bg-slate-100 text-ink font-bold rounded-2xl hover:bg-slate-200 transition-all">
          Cetak Struk
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
.pb-safe { padding-bottom: max(env(safe-area-inset-bottom), 1.5rem); }
</style>
