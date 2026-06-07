<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { X, Upload, Loader2, Save, Info, AlertTriangle, ChevronDown, Plus, Check } from 'lucide-vue-next'
import { useProductStore } from '../../../stores/product'
import { formatRupiah } from '../../../composables/useFormat'
import { getImageUrl } from '../../../composables/useConfig'

const props = defineProps({
  isOpen: Boolean,
  product: Object,
})

const emit = defineEmits(['close', 'success'])
const productStore = useProductStore()
const fileInput = ref(null)


const form = reactive({
  name: '',
  category_id: '',
  stock: 0,
  price_buy: 0,
  price_sell: 0,
  unit: 'pcs',
})

const imageFile = ref(null)
const imagePreview = ref(null)
const loading = ref(false)
const error = ref('')
const isAddingCategory = ref(false)
const newCategoryName = ref('')
const categoryLoading = ref(false)

const displayImage = computed(() => {
  if (!imagePreview.value) return null
  if (imagePreview.value.startsWith('data:')) return imagePreview.value
  return getImageUrl(imagePreview.value)
})

const profit = computed(() => form.price_sell - form.price_buy)

const profitPercentage = computed(() => {
  if (form.price_buy === 0) return 0
  return Math.round((profit.value / form.price_buy) * 100)
})

const resetForm = () => {
  form.name = ''
  form.category_id = ''
  form.stock = 0
  form.price_buy = 0
  form.price_sell = 0
  form.unit = 'pcs'
  imageFile.value = null
  imagePreview.value = null
  error.value = ''
}

watch(() => props.product, (newVal) => {
  if (newVal) {
    form.name = newVal.name || ''
    form.category_id = newVal.category_id || ''
    form.stock = newVal.stock || 0
    form.price_buy = newVal.price_buy || 0
    form.price_sell = newVal.price_sell || 0
    form.unit = newVal.unit || 'pcs'
    imagePreview.value = newVal.image || null
  } else {
    resetForm()
  }
}, { immediate: true })

const handleImageChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    if (file.size > 2 * 1024 * 1024) {
      error.value = 'Ukuran gambar terlalu besar (Maks 2MB)'
      return
    }
    imageFile.value = file
    const reader = new FileReader()
    reader.onload = (e) => { imagePreview.value = e.target.result }
    reader.readAsDataURL(file)
  }
}

const handleSubmit = async () => {
  if (!form.category_id) {
    error.value = 'Silakan pilih kategori produk'
    return
  }

  loading.value = true
  error.value = ''

  const formData = new FormData()
  formData.append('name', form.name)
  formData.append('category_id', form.category_id)
  formData.append('stock', form.stock)
  formData.append('price_buy', form.price_buy)
  formData.append('price_sell', form.price_sell)
  formData.append('unit', form.unit)
  if (imageFile.value) formData.append('image', imageFile.value)

  try {
    let res
    if (props.product) {
      res = await productStore.updateProduct(props.product.id, formData)
    } else {
      res = await productStore.createProduct(formData)
    }
    emit('success', res.message)
    emit('close')
    resetForm()
  } catch (err) {
    const data = err.response?.data
    error.value = data?.error || data?.message || 'Gagal menyimpan produk'
  } finally {
    loading.value = false
  }
}

const handleCreateCategory = async () => {
  if (!newCategoryName.value.trim()) return
  
  categoryLoading.value = true
  try {
    const newCat = await productStore.createCategory(newCategoryName.value)
    form.category_id = newCat.id
    isAddingCategory.value = false
    newCategoryName.value = ''
  } catch (err) {
    error.value = 'Gagal membuat kategori baru'
  } finally {
    categoryLoading.value = false
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-[60] flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-ink/70 backdrop-blur-md" @click="emit('close')"></div>
    
    <div class="relative bg-white w-full max-w-[650px] rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 flex flex-col max-h-[95vh] border border-hairline">
      <div class="px-10 py-8 border-b border-hairline flex justify-between items-center shrink-0 bg-slate-50/50">
        <div>
          <h2 class="text-2xl font-black text-ink">{{ product ? 'Edit Produk' : 'Tambah Produk' }}</h2>
          <p class="text-xs text-body font-medium mt-1">Lengkapi informasi untuk stok warung Anda.</p>
        </div>
        <button @click="emit('close')" class="p-3 hover:bg-white hover:shadow-sm rounded-2xl transition-all group">
          <X class="w-6 h-6 text-slate-400 group-hover:text-ink" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="p-10 overflow-y-auto flex-1 custom-scrollbar">
        <div v-if="error" class="mb-8 p-5 bg-red-50 text-red-700 rounded-3xl text-sm border border-red-100 flex items-center gap-3">
          <AlertTriangle class="w-5 h-5 shrink-0" />
          <span class="font-bold">{{ error }}</span>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <!-- Image -->
          <div class="md:col-span-2">
            <div class="flex items-center gap-2 mb-3 ml-1">
              <label class="text-sm font-black text-ink">Foto Produk</label>
              <span class="text-[10px] font-bold text-slate-400 px-1.5 py-0.5 bg-slate-100 rounded">Opsional</span>
            </div>
            <div 
              class="relative w-full h-48 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center bg-slate-50 hover:bg-white hover:border-primary transition-all cursor-pointer group overflow-hidden shadow-inner"
              @click="fileInput.click()"
            >
              <img v-if="displayImage" :src="displayImage" class="absolute inset-0 w-full h-full object-contain p-4" />
              <div v-else class="flex flex-col items-center">
                <div class="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform">
                  <Upload class="w-6 h-6 text-primary" />
                </div>
                <p class="text-sm text-ink font-bold">Pilih atau Seret Foto</p>
                <p class="text-[11px] text-slate-400 mt-1">JPG, PNG, WEBP (Maks 2MB)</p>
              </div>
              <input ref="fileInput" type="file" class="hidden" accept="image/*" @change="handleImageChange">
            </div>
          </div>

          <!-- Name -->
          <div class="md:col-span-2 space-y-3">
            <label class="text-sm font-black text-ink ml-1">Nama Produk</label>
            <input v-model="form.name" type="text" placeholder="Misal: Minyak Goreng Bimoli 1L"
              class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all font-bold text-ink" required>
          </div>

          <!-- Category -->
          <div class="space-y-3">
            <div class="flex items-center justify-between ml-1">
              <label class="text-sm font-black text-ink">Kategori</label>
              <button 
                type="button" 
                @click="isAddingCategory = !isAddingCategory"
                class="text-[11px] font-bold text-primary hover:underline flex items-center gap-1"
              >
                <Plus v-if="!isAddingCategory" class="w-3 h-3" />
                {{ isAddingCategory ? 'Batal' : 'Tambah Baru' }}
              </button>
            </div>
            
            <div v-if="isAddingCategory" class="flex gap-2 animate-in slide-in-from-top-2 duration-200">
              <input 
                v-model="newCategoryName" 
                type="text" 
                placeholder="Nama kategori..."
                class="flex-1 px-4 py-3 bg-slate-50 border border-primary rounded-xl outline-none font-bold text-sm"
                @keyup.enter="handleCreateCategory"
              >
              <button 
                type="button" 
                @click="handleCreateCategory"
                :disabled="categoryLoading || !newCategoryName"
                class="px-3 bg-primary text-white rounded-xl hover:bg-primary-active transition-all disabled:opacity-50"
              >
                <Loader2 v-if="categoryLoading" class="w-4 h-4 animate-spin" />
                <Check v-else class="w-4 h-4" />
              </button>
            </div>

            <div v-else class="relative">
              <select v-model="form.category_id"
                class="w-full pl-6 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] outline-none focus:bg-white focus:border-primary transition-all appearance-none font-bold text-ink" required>
                <option value="" disabled>Pilih Kategori</option>
                <option v-for="cat in productStore.categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
              <ChevronDown class="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <!-- Unit -->
          <div class="space-y-3">
            <label class="text-sm font-black text-ink ml-1">Satuan</label>
            <input v-model="form.unit" type="text" placeholder="pcs, botol, sachet..."
              class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] outline-none focus:bg-white focus:border-primary transition-all font-bold text-ink" required>
          </div>

          <!-- Price Buy -->
          <div class="space-y-3">
            <label class="text-sm font-black text-ink ml-1">Harga Beli</label>
            <div class="relative group">
              <span class="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400 group-focus-within:text-primary">Rp</span>
              <input v-model.number="form.price_buy" type="number"
                class="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] outline-none focus:bg-white focus:border-primary transition-all font-black text-ink" required>
            </div>
          </div>

          <!-- Price Sell -->
          <div class="space-y-3">
            <label class="text-sm font-black text-ink ml-1">Harga Jual</label>
            <div class="relative group">
              <span class="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400 group-focus-within:text-primary">Rp</span>
              <input v-model.number="form.price_sell" type="number"
                class="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] outline-none focus:bg-white focus:border-primary transition-all font-black text-primary" required>
            </div>
          </div>

          <!-- Profit Card -->
          <div class="md:col-span-2 bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <Info class="w-4 h-4 text-primary" />
                <span class="text-xs font-black text-ink uppercase tracking-wider">Estimasi Keuntungan</span>
              </div>
              <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter"
                :class="profit > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
                {{ profitPercentage }}% Margin
              </span>
            </div>
            <p class="text-3xl font-black" :class="profit > 0 ? 'text-green-600' : 'text-red-600'">
              {{ formatRupiah(profit) }}
              <span class="text-xs text-body font-bold block mt-1">Keuntungan per {{ form.unit }}</span>
            </p>
          </div>

          <!-- Stock -->
          <div class="md:col-span-2 space-y-3">
            <label class="text-sm font-black text-ink ml-1">Stok Awal</label>
            <input v-model.number="form.stock" type="number"
              class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] outline-none focus:bg-white focus:border-primary transition-all font-black text-ink" required>
          </div>
        </div>

        <div class="mt-12 flex gap-4">
          <button type="button" @click="emit('close')"
            class="flex-1 py-4 text-sm font-black text-muted border border-hairline rounded-2xl hover:bg-slate-50 transition-all">
            Batal
          </button>
          <button type="submit" :disabled="loading"
            class="flex-[2] py-4 bg-primary text-white text-sm font-black rounded-2xl hover:bg-primary-active transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/20 disabled:opacity-70 active:scale-[0.98]">
            <Loader2 v-if="loading" class="w-5 h-5 animate-spin" />
            <Save v-else class="w-5 h-5" />
            {{ product ? 'Simpan Perubahan' : 'Terbitkan Produk' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
</style>
