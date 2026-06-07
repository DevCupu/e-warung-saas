<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-vue-next'
import AuthLayout from '../../layouts/AuthLayout.vue'
import BaseInput from '../../components/ui/BaseInput.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  if (!form.email || !form.password) {
    error.value = 'Email dan password harus diisi'
    return
  }

  loading.value = true
  error.value = ''

  try {
    await authStore.login({ email: form.email, password: form.password })
    router.push(authStore.store?.is_admin ? '/admin' : '/dashboard')
  } catch (err) {
    error.value = err.response?.data?.message || 'Email atau password salah'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout title="Selamat Datang" subtitle="Masuk ke dashboard Warung Daeng Anda" side-type="dark">
    <form @submit.prevent="handleLogin" class="space-y-5">
      <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded-xl text-sm border border-red-100 animate-in fade-in slide-in-from-top-2 duration-300">
        {{ error }}
      </div>

      <BaseInput v-model="form.email" type="email" label="Email" placeholder="nama@email.com" :icon="Mail" required />

      <BaseInput v-model="form.password" type="password" label="Password" placeholder="••••••••" :icon="Lock" required>
        <template #label-right>
          <a href="#" class="text-xs text-link hover:underline">Lupa password?</a>
        </template>
      </BaseInput>

      <button type="submit" :disabled="loading"
        class="w-full bg-primary text-white font-semibold py-4 rounded-2xl hover:bg-primary-active active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary/20">
        <Loader2 v-if="loading" class="w-5 h-5 animate-spin" />
        <span v-else>Masuk Sekarang</span>
        <ArrowRight v-if="!loading" class="w-5 h-5" />
      </button>
    </form>

    <div class="mt-8 text-center md:text-left">
      <p class="text-[14px] text-body">
        Belum punya akun?
        <router-link to="/register" class="text-link font-semibold hover:underline">Daftar gratis</router-link>
      </p>
    </div>
  </AuthLayout>
</template>
