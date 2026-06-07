<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { Mail, Lock, Loader2, ArrowRight, Store, User, CheckCircle2 } from 'lucide-vue-next'
import AuthLayout from '../../layouts/AuthLayout.vue'
import BaseInput from '../../components/ui/BaseInput.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
  store_name: '',
  owner_name: '',
})

const loading = ref(false)
const error = ref('')
const success = ref(false)

const handleRegister = async () => {
  if (!form.email || !form.password || !form.store_name) {
    error.value = 'Mohon lengkapi data yang wajib diisi'
    return
  }

  loading.value = true
  error.value = ''
  
  try {
    await authStore.register({
      email: form.email,
      password: form.password,
      store_name: form.store_name,
      owner_name: form.owner_name
    })
    
    // Auto login after register
    await authStore.login({
      email: form.email,
      password: form.password
    })

    success.value = true
    setTimeout(() => {
      router.push('/dashboard')
    }, 2000)
  } catch (err) {
    error.value = err.response?.data?.message || 'Gagal mendaftar. Silakan coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout 
    title="Buat Akun Baru" 
    subtitle="Mulai kelola warung Anda dengan cara modern."
    side-type="primary"
  >
    <!-- Custom Side Content for Register -->
    <template #side-content>
      <h2 class="text-[32px] font-medium text-white mb-8 leading-[1.15] tracking-tight">
        Gabung dengan ribuan pemilik warung <span class="text-white/60 font-light">lainnya</span>.
      </h2>
      <ul class="space-y-6">
        <li class="flex items-start gap-4 text-white/80 group">
          <div class="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-white/20 transition-all">
            <Store class="w-4 h-4 text-white" />
          </div>
          <div>
            <p class="font-medium text-white mb-0.5">Modernisasi Warung</p>
            <p class="text-sm text-white/60">Ganti buku manual Anda dengan sistem digital.</p>
          </div>
        </li>
      </ul>
    </template>

    <div v-if="success" class="text-center py-12 animate-in zoom-in duration-500">
      <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
        <CheckCircle2 class="w-10 h-10" />
      </div>
      <h2 class="text-2xl font-bold text-ink mb-2">Pendaftaran Berhasil!</h2>
      <p class="text-body mb-8">Selamat datang! Menyiapkan dashboard untuk warung Anda...</p>
    </div>

    <form v-else @submit.prevent="handleRegister" class="grid md:grid-cols-2 gap-x-6 gap-y-5">
      <div v-if="error" class="md:col-span-2 bg-red-50 text-red-600 p-3 rounded-xl text-sm border border-red-100">
        {{ error }}
      </div>

      <div class="md:col-span-2">
        <BaseInput v-model="form.store_name" type="text" label="Nama Warung" placeholder="Contoh: Warung Sejahtera" :icon="Store" required />
      </div>

      <div>
        <BaseInput v-model="form.owner_name" type="text" label="Nama Pemilik" placeholder="Nama lengkap Anda" :icon="User" />
      </div>

      <div>
        <BaseInput v-model="form.email" type="email" label="Email" placeholder="nama@email.com" :icon="Mail" required />
      </div>

      <div class="md:col-span-2">
        <BaseInput v-model="form.password" type="password" label="Password" placeholder="Minimal 6 karakter" :icon="Lock" required />
      </div>

      <div class="md:col-span-2 pt-2">
        <button 
          type="submit"
          :disabled="loading"
          class="w-full bg-primary text-white font-semibold py-4 rounded-2xl hover:bg-primary-active transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-primary/20"
        >
          <Loader2 v-if="loading" class="w-5 h-5 animate-spin" />
          <span v-else>Daftar Sekarang</span>
          <ArrowRight v-if="!loading" class="w-5 h-5" />
        </button>
      </div>
    </form>

    <div class="mt-8 text-center md:text-left">
      <p class="text-[14px] text-body">
        Sudah punya akun? 
        <router-link to="/login" class="text-link font-semibold hover:underline">Masuk di sini</router-link>
      </p>
    </div>
  </AuthLayout>
</template>
