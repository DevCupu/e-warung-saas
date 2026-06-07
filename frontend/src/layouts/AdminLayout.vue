<script setup>
import { RouterView, RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { LayoutDashboard, Users, LogOut, Shield, Menu, X, CreditCard, Settings, Megaphone, BarChart2, ScrollText, Tag } from 'lucide-vue-next'
import { ref } from 'vue'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()
const isSidebarOpen = ref(true)
const isMobileOpen = ref(false)
const isLogoutModalOpen = ref(false)

const nav = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart2 },
  { name: 'Manajemen Tenant', href: '/admin/tenants', icon: Users },
  { name: 'Konfirmasi Bayar', href: '/admin/payments', icon: CreditCard },
  { name: 'Kupon & Promo', href: '/admin/coupons', icon: Tag },
  { name: 'Broadcast', href: '/admin/broadcast', icon: Megaphone },
  { name: 'Audit Log', href: '/admin/audit', icon: ScrollText },
  { name: 'Pengaturan Plan', href: '/admin/settings', icon: Settings },
]

const confirmLogout = () => {
  authStore.logout()
  router.push('/login')
  isLogoutModalOpen.value = false
}
</script>

<template>
  <div class="min-h-screen bg-canvas flex">
    <!-- Desktop Sidebar -->
    <aside
      :class="[
        'hidden md:flex bg-white border-r border-hairline flex-col transition-all duration-300 z-20 sticky top-0 h-screen',
        isSidebarOpen ? 'w-[280px]' : 'w-[80px]'
      ]"
    >
      <!-- Header -->
      <div class="h-[72px] flex items-center justify-between px-6 border-b border-hairline shrink-0">
        <RouterLink to="/admin" class="flex items-center gap-3 overflow-hidden" v-show="isSidebarOpen">
          <div class="w-8 h-8 bg-primary rounded-xl flex items-center justify-center shrink-0">
            <Shield class="w-4 h-4 text-white" />
          </div>
          <div class="overflow-hidden">
            <p class="text-ink font-bold text-sm leading-none truncate">Super Admin</p>
            <p class="text-slate-400 text-[10px] mt-0.5">e-Warung SaaS</p>
          </div>
        </RouterLink>
        <div v-show="!isSidebarOpen" class="w-full flex justify-center">
          <div class="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
            <Shield class="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <RouterLink
          v-for="item in nav"
          :key="item.name"
          :to="item.href"
          :title="!isSidebarOpen ? item.name : ''"
          :class="[
            'flex items-center gap-3 px-3 py-3 rounded-xl transition-all group',
            route.path === item.href
              ? 'bg-primary/10 text-primary font-semibold'
              : 'text-body hover:bg-slate-50 hover:text-ink'
          ]"
        >
          <component
            :is="item.icon"
            class="w-5 h-5 shrink-0"
            :class="route.path === item.href ? 'text-primary' : 'text-slate-400 group-hover:text-ink'"
          />
          <span v-show="isSidebarOpen" class="truncate text-sm">{{ item.name }}</span>
        </RouterLink>
      </nav>

      <!-- User -->
      <div class="p-4 border-t border-hairline shrink-0">
        <div class="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-50 border border-slate-100 mb-2" v-show="isSidebarOpen">
          <div class="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0 text-sm">
            A
          </div>
          <div class="overflow-hidden">
            <p class="text-sm font-semibold text-ink truncate">Super Admin</p>
            <p class="text-xs text-body truncate">{{ authStore.store?.email }}</p>
          </div>
        </div>
        <button
          @click="isLogoutModalOpen = true"
          class="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
          :class="!isSidebarOpen ? 'justify-center' : ''"
          :title="!isSidebarOpen ? 'Keluar' : ''"
        >
          <LogOut class="w-5 h-5 shrink-0" />
          <span v-show="isSidebarOpen" class="font-medium text-sm">Keluar</span>
        </button>
      </div>
    </aside>

    <!-- Main -->
    <div class="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
      <!-- Topbar -->
      <header class="h-[72px] bg-white border-b border-hairline flex items-center justify-between px-4 md:px-6 sticky top-0 z-10 shrink-0">
        <div class="flex items-center gap-4">
          <button
            @click="isMobileOpen = true"
            class="md:hidden p-2 rounded-lg text-body hover:bg-slate-100 transition-colors"
          >
            <Menu class="w-5 h-5" />
          </button>
          <button
            @click="isSidebarOpen = !isSidebarOpen"
            class="hidden md:block p-2 rounded-lg text-body hover:bg-slate-100 transition-colors"
          >
            <Menu class="w-5 h-5" />
          </button>
          <div class="hidden md:flex items-center gap-2">
            <div class="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
              <Shield class="w-3 h-3 text-white" />
            </div>
            <span class="text-sm font-bold text-ink">Admin Panel</span>
            <span class="text-slate-300 mx-1">·</span>
            <span class="text-sm text-body">e-Warung SaaS</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-primary/5 border border-primary/10 rounded-xl">
            <div class="w-2 h-2 bg-green-500 rounded-full"></div>
            <span class="text-xs font-bold text-primary">Super Admin</span>
          </div>
        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-8 custom-scrollbar">
        <div class="max-w-7xl mx-auto">
          <RouterView />
        </div>
      </main>
    </div>

    <!-- Mobile Drawer -->
    <div v-if="isMobileOpen" class="fixed inset-0 z-[60] md:hidden">
      <div class="absolute inset-0 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-300" @click="isMobileOpen = false" />
      <aside class="absolute inset-y-0 left-0 w-[280px] bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
        <div class="h-[72px] flex items-center justify-between px-6 border-b border-hairline shrink-0">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
              <Shield class="w-4 h-4 text-white" />
            </div>
            <span class="text-ink font-bold text-sm">Super Admin</span>
          </div>
          <button @click="isMobileOpen = false" class="p-2 -mr-2 text-slate-400 hover:text-ink">
            <X class="w-5 h-5" />
          </button>
        </div>
        <nav class="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <RouterLink
            v-for="item in nav"
            :key="item.name"
            :to="item.href"
            @click="isMobileOpen = false"
            :class="[
              'flex items-center gap-3 px-3 py-3 rounded-xl transition-all group text-sm',
              route.path === item.href
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-body hover:bg-slate-50 hover:text-ink'
            ]"
          >
            <component :is="item.icon" class="w-5 h-5 shrink-0" :class="route.path === item.href ? 'text-primary' : 'text-slate-400'" />
            {{ item.name }}
          </RouterLink>
        </nav>
        <div class="p-4 border-t border-hairline shrink-0">
          <button @click="isLogoutModalOpen = true; isMobileOpen = false" class="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors text-sm font-medium">
            <LogOut class="w-5 h-5" /> Keluar
          </button>
        </div>
      </aside>
    </div>

    <!-- Logout Modal -->
    <div v-if="isLogoutModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-ink/60 backdrop-blur-sm" @click="isLogoutModalOpen = false" />
      <div class="bg-white rounded-3xl w-full max-w-sm relative z-10 shadow-2xl p-6 animate-in zoom-in-95 duration-200">
        <div class="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 mx-auto border border-red-100">
          <LogOut class="w-8 h-8 text-red-500" />
        </div>
        <h3 class="text-xl font-black text-ink text-center">Yakin ingin keluar?</h3>
        <p class="text-sm text-slate-500 text-center mt-2 mb-8">Sesi admin akan diakhiri.</p>
        <div class="flex gap-3">
          <button @click="isLogoutModalOpen = false" class="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-ink font-bold rounded-2xl transition-all">Batal</button>
          <button @click="confirmLogout" class="flex-1 py-3 px-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-200">Ya, Keluar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
</style>
