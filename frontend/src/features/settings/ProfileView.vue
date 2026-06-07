<script setup>
import { ref, onMounted, reactive } from 'vue'
import { useStoreProfile } from '../../stores/storeProfile'
import BaseInput from '../../components/ui/BaseInput.vue'
import Toast from '../../components/Toast.vue'
import { 
  User, Store, MapPin, Lock, Save, Loader2, ShieldCheck, Mail, Calendar, CreditCard
} from 'lucide-vue-next'

const storeProfile = useStoreProfile()
const toast = reactive({ show: false, message: '', type: 'success' })
const loadingProfile = ref(false)
const loadingPassword = ref(false)

const profileForm = reactive({
  store_name: '',
  owner_name: '',
  address: ''
})

const passwordForm = reactive({
  old_password: '',
  new_password: '',
  confirm_password: ''
})

onMounted(async () => {
  try {
    await storeProfile.fetchProfile()
    if (storeProfile.profile) {
      profileForm.store_name = storeProfile.profile.store_name
      profileForm.owner_name = storeProfile.profile.owner_name
      profileForm.address = storeProfile.profile.address
    }
  } catch (err) {
    showToast('Gagal memuat profil', 'error')
  }
})

const showToast = (message, type = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
}

const handleUpdateProfile = async () => {
  loadingProfile.value = true
  try {
    await storeProfile.updateProfile({
      store_name: profileForm.store_name,
      owner_name: profileForm.owner_name,
      address: profileForm.address
    })
    showToast('Profil berhasil diperbarui')
  } catch (err) {
    showToast(storeProfile.error || 'Gagal memperbarui profil', 'error')
  } finally {
    loadingProfile.value = false
  }
}

const handleChangePassword = async () => {
  if (passwordForm.new_password !== passwordForm.confirm_password) {
    showToast('Konfirmasi password tidak cocok', 'error')
    return
  }

  loadingPassword.value = true
  try {
    await storeProfile.changePassword({
      old_password: passwordForm.old_password,
      new_password: passwordForm.new_password
    })
    showToast('Password berhasil diganti')
    passwordForm.old_password = ''
    passwordForm.new_password = ''
    passwordForm.confirm_password = ''
  } catch (err) {
    showToast(storeProfile.error || 'Gagal mengganti password', 'error')
  } finally {
    loadingPassword.value = false
  }
}
</script>

<template>
  <div class="max-w-5xl mx-auto space-y-8 pb-12">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-ink mb-1 tracking-tight">Pengaturan Akun</h1>
      <p class="text-body text-sm">Kelola informasi warung dan keamanan akun Anda.</p>
    </div>

    <div class="grid lg:grid-cols-3 gap-8">
      <!-- Left: Quick Info Card -->
      <div class="space-y-6">
        <div class="bg-white rounded-[2rem] border border-hairline shadow-sm overflow-hidden">
          <div class="h-32 bg-primary relative">
             <div class="absolute inset-0 opacity-20">
                <div class="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-3xl -mr-16 -mt-16"></div>
             </div>
          </div>
          <div class="px-8 pb-8">
            <div class="relative -mt-12 mb-6">
              <div class="w-24 h-24 rounded-[2rem] bg-white border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
                <div class="w-full h-full bg-slate-100 flex items-center justify-center text-primary">
                  <Store class="w-10 h-10" />
                </div>
              </div>
            </div>
            
            <div class="space-y-4">
              <div>
                <h3 class="text-xl font-bold text-ink">{{ storeProfile.profile?.store_name }}</h3>
                <p class="text-sm text-body">{{ storeProfile.profile?.email }}</p>
              </div>

              <div class="pt-4 space-y-3 border-t border-hairline">
                <div class="flex items-center gap-3 text-sm">
                  <div class="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Calendar class="w-4 h-4" />
                  </div>
                  <div>
                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">Terdaftar Sejak</p>
                    <p class="font-bold text-ink">{{ storeProfile.profile ? new Date(storeProfile.profile.created_at).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }) : '-' }}</p>
                  </div>
                </div>
                
                <div class="flex items-center gap-3 text-sm">
                  <div class="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <CreditCard class="w-4 h-4" />
                  </div>
                  <div>
                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">Paket Langganan</p>
                    <span class="px-2 py-0.5 bg-primary/10 text-primary rounded-lg text-[11px] font-black uppercase tracking-tight">
                      {{ storeProfile.profile?.subscription_type || 'FREE' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-indigo-50 rounded-[2rem] p-8 border border-indigo-100">
          <div class="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
            <ShieldCheck class="w-6 h-6" />
          </div>
          <h4 class="font-bold text-indigo-900 mb-2">Keamanan Terjamin</h4>
          <p class="text-sm text-indigo-700/80 leading-relaxed">Pastikan password Anda kuat dan unik untuk melindungi data transaksi warung.</p>
        </div>
      </div>

      <!-- Right: Forms -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Profile Form -->
        <div class="bg-white rounded-[2rem] border border-hairline shadow-sm overflow-hidden">
          <div class="px-10 py-8 border-b border-hairline bg-slate-50/50 flex items-center justify-between">
            <div>
              <h2 class="text-xl font-bold text-ink">Profil Warung</h2>
              <p class="text-xs text-body mt-1">Informasi dasar mengenai operasional warung Anda.</p>
            </div>
            <User class="w-6 h-6 text-slate-300" />
          </div>
          
          <form @submit.prevent="handleUpdateProfile" class="p-10 space-y-6">
            <div class="grid md:grid-cols-2 gap-6">
              <BaseInput 
                v-model="profileForm.store_name" 
                label="Nama Warung" 
                placeholder="Contoh: Warung Berkah" 
                :icon="Store" 
                required 
              />
              <BaseInput 
                v-model="profileForm.owner_name" 
                label="Nama Pemilik" 
                placeholder="Nama lengkap pemilik" 
                :icon="User" 
              />
            </div>

            <div class="space-y-2">
              <label class="text-sm font-medium text-ink ml-1">Alamat Lengkap</label>
              <div class="relative group">
                <MapPin class="absolute left-4 top-4 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <textarea 
                  v-model="profileForm.address"
                  rows="3"
                  placeholder="Jl. Merdeka No. 123, Jakarta"
                  class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm"
                ></textarea>
              </div>
            </div>

            <div class="flex justify-end pt-4">
              <button 
                type="submit" 
                :disabled="loadingProfile"
                class="px-8 py-3.5 bg-primary text-white font-bold rounded-2xl hover:bg-primary-active transition-all flex items-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-70"
              >
                <Loader2 v-if="loadingProfile" class="w-4 h-4 animate-spin" />
                <Save v-else class="w-4 h-4" />
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>

        <!-- Password Form -->
        <div class="bg-white rounded-[2rem] border border-hairline shadow-sm overflow-hidden">
          <div class="px-10 py-8 border-b border-hairline bg-slate-50/50 flex items-center justify-between">
            <div>
              <h2 class="text-xl font-bold text-ink">Ganti Password</h2>
              <p class="text-xs text-body mt-1">Perbarui keamanan akun Anda secara berkala.</p>
            </div>
            <Lock class="w-6 h-6 text-slate-300" />
          </div>
          
          <form @submit.prevent="handleChangePassword" class="p-10 space-y-6">
            <BaseInput 
              v-model="passwordForm.old_password" 
              type="password"
              label="Password Saat Ini" 
              placeholder="••••••••" 
              :icon="Lock" 
              required 
            />
            
            <div class="grid md:grid-cols-2 gap-6">
              <BaseInput 
                v-model="passwordForm.new_password" 
                type="password"
                label="Password Baru" 
                placeholder="Minimal 6 karakter" 
                :icon="Lock" 
                required 
              />
              <BaseInput 
                v-model="passwordForm.confirm_password" 
                type="password"
                label="Konfirmasi Password Baru" 
                placeholder="Ketik ulang password baru" 
                :icon="ShieldCheck" 
                required 
              />
            </div>

            <div class="flex justify-end pt-4">
              <button 
                type="submit" 
                :disabled="loadingPassword"
                class="px-8 py-3.5 bg-slate-100 text-ink font-bold rounded-2xl hover:bg-slate-200 transition-all flex items-center gap-2 disabled:opacity-70 border border-slate-200"
              >
                <Loader2 v-if="loadingPassword" class="w-4 h-4 animate-spin" />
                <Lock v-else class="w-4 h-4" />
                Perbarui Keamanan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <Toast 
      v-if="toast.show" 
      :message="toast.message" 
      :type="toast.type" 
      @close="toast.show = false" 
    />
  </div>
</template>
