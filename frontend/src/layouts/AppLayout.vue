<script setup>
import { RouterView, RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  BarChart3,
  ChevronDown,
  PieChart,
  History,
  Boxes,
  Zap,
  Crown,
  Star
} from 'lucide-vue-next'
import { ref } from 'vue'
import SubscriptionModal from '../features/subscription/SubscriptionModal.vue'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const isSidebarOpen = ref(true)
const isMobileSidebarOpen = ref(false)
const isSubscriptionModalOpen = ref(false)
const expandedMenus = ref([]) // Start with all menus collapsed

const toggleMenu = (name) => {
  if (expandedMenus.value.includes(name)) {
    expandedMenus.value = expandedMenus.value.filter(m => m !== name)
  } else {
    expandedMenus.value.push(name)
  }
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Produk', href: '/dashboard/products', icon: Package },
  { name: 'Transaksi', href: '/dashboard/transaksi', icon: ShoppingCart },
  { 
    name: 'Laporan', 
    href: '/dashboard/laporan', 
    icon: BarChart3,
    children: [
      { name: 'Ringkasan', href: '/dashboard/laporan', icon: PieChart },
      { name: 'Riwayat Penjualan', href: '/dashboard/laporan/penjualan', icon: History },
      { name: 'Analisa Stok', href: '/dashboard/laporan/stok', icon: Boxes },
    ]
  },
  { name: 'Pelanggan', href: '#', icon: Users },
  { name: 'Langganan', href: '/dashboard/subscription', icon: Zap },
  { name: 'Pengaturan', href: '/dashboard/settings', icon: Settings },
]

const isLogoutModalOpen = ref(false)

const handleLogout = () => {
  isLogoutModalOpen.value = true
}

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
      <!-- Sidebar Header -->
      <div class="h-[72px] flex items-center justify-between px-6 border-b border-hairline shrink-0">
        <RouterLink to="/dashboard" class="flex items-center gap-3 overflow-hidden" v-show="isSidebarOpen">
          <div class="flex items-end gap-1 pb-0.5 shrink-0">
            <div class="w-2.5 h-4 bg-signature-coral rounded-[3px]"></div>
            <div class="w-2.5 h-6 bg-primary rounded-[3px]"></div>
            <div class="w-2.5 h-3 bg-amber-500 rounded-[3px]"></div>
          </div>
          <span class="text-ink font-bold text-xl tracking-tight truncate">Warung Daeng</span>
        </RouterLink>
        <div v-show="!isSidebarOpen" class="w-full flex justify-center">
          <div class="flex items-end gap-1 pb-0.5">
            <div class="w-2 h-3 bg-signature-coral rounded-[2px]"></div>
            <div class="w-2 h-5 bg-primary rounded-[2px]"></div>
            <div class="w-2 h-2 bg-amber-500 rounded-[2px]"></div>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
        <template v-for="item in navigation" :key="item.name">
          <!-- Main Menu Item -->
          <div class="flex flex-col">
            <div 
              @click="item.children ? toggleMenu(item.name) : router.push(item.href)"
              :class="[
                'flex items-center justify-between px-3 py-3 rounded-xl transition-all group cursor-pointer relative',
                route.path === item.href || (item.href !== '#' && route.path.startsWith(item.href) && item.href !== '/dashboard' && !item.children) ? 'bg-primary/10 text-primary font-semibold' : 'text-body hover:bg-slate-50 hover:text-ink'
              ]"
              :title="!isSidebarOpen ? item.name : ''"
            >
              <div class="flex items-center gap-3">
                <component :is="item.icon" class="w-5 h-5 shrink-0" :class="route.path === item.href ? 'text-primary' : 'text-slate-400 group-hover:text-ink'" />
                <span v-show="isSidebarOpen" class="truncate">{{ item.name }}</span>
              </div>
              <ChevronDown 
                v-if="item.children && isSidebarOpen" 
                class="w-4 h-4 transition-transform duration-200" 
                :class="expandedMenus.includes(item.name) ? 'rotate-180' : ''"
              />
            </div>

            <!-- Sub Menu Items -->
            <div 
              v-if="item.children && isSidebarOpen && expandedMenus.includes(item.name)" 
              class="mt-1 ml-4 pl-4 border-l-2 border-slate-100 space-y-1 animate-in slide-in-from-top-2 duration-200"
            >
              <RouterLink 
                v-for="sub in item.children" 
                :key="sub.name"
                :to="sub.href"
                :class="[
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                  route.path === sub.href ? 'text-primary bg-primary/5' : 'text-slate-500 hover:text-ink hover:bg-slate-50'
                ]"
              >
                <component :is="sub.icon" class="w-4 h-4" />
                <span>{{ sub.name }}</span>
              </RouterLink>
            </div>
          </div>
        </template>
      </nav>

      <!-- User Info & Logout -->
      <div class="p-4 border-t border-hairline shrink-0">
        <div class="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-50 border border-slate-100 mb-2" v-show="isSidebarOpen">
          <div class="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0">
            {{ authStore.store?.store_name?.charAt(0).toUpperCase() || 'W' }}
          </div>
          <div class="overflow-hidden">
            <p class="text-sm font-semibold text-ink truncate">{{ authStore.store?.store_name }}</p>
            <p class="text-xs text-body truncate">{{ authStore.store?.email }}</p>
          </div>
        </div>
        <button 
          @click="handleLogout"
          class="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
          :class="!isSidebarOpen ? 'justify-center' : ''"
          :title="!isSidebarOpen ? 'Keluar' : ''"
        >
          <LogOut class="w-5 h-5 shrink-0" />
          <span v-show="isSidebarOpen" class="font-medium">Keluar</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
      <!-- Topbar -->
      <header class="h-[72px] bg-white border-b border-hairline flex items-center justify-between px-4 md:px-6 sticky top-0 z-10 shrink-0">
        <div class="flex items-center gap-4">
          <!-- Mobile Sidebar Toggle -->
          <button 
            @click="isMobileSidebarOpen = true"
            class="md:hidden p-2 rounded-lg text-body hover:bg-slate-100 transition-colors"
          >
            <Menu class="w-5 h-5" />
          </button>

          <!-- Desktop Sidebar Toggle -->
          <button 
            @click="isSidebarOpen = !isSidebarOpen"
            class="hidden md:block p-2 rounded-lg text-body hover:bg-slate-100 transition-colors"
          >
            <Menu class="w-5 h-5" />
          </button>
          
          <!-- Mobile Logo (Shows when sidebar is hidden) -->
          <RouterLink to="/dashboard" class="md:hidden flex items-center gap-2 overflow-hidden">
            <div class="flex items-end gap-0.5 pb-0.5 shrink-0">
              <div class="w-2 h-3 bg-signature-coral rounded-[2px]"></div>
              <div class="w-2 h-5 bg-primary rounded-[2px]"></div>
              <div class="w-2 h-2 bg-amber-500 rounded-[2px]"></div>
            </div>
            <span class="text-ink font-bold text-lg tracking-tight truncate">Warung Daeng</span>
          </RouterLink>

          <!-- Desktop Search -->
          <div class="hidden lg:flex items-center gap-2 relative ml-4">
            <Search class="w-4 h-4 text-slate-400 absolute left-3" />
            <input 
              type="text" 
              placeholder="Cari transaksi, produk..." 
              class="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none w-[300px] transition-all"
            >
          </div>
        </div>

        <div class="flex items-center gap-2 md:gap-4">
          <!-- Upgrade Button (Promotional & Elegant) -->
          <button 
            @click="isSubscriptionModalOpen = true"
            class="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-orange-500/20 group"
          >
            <div class="relative">
              <Star class="w-3.5 h-3.5 fill-current" />
              <span class="absolute inset-0 animate-ping bg-white/40 rounded-full"></span>
            </div>
            Dapatkan Akses Pro
          </button>

          <!-- Mobile Search Toggle -->
          <button class="lg:hidden p-2 text-body hover:bg-slate-100 rounded-lg transition-colors">
            <Search class="w-5 h-5" />
          </button>

          <button class="relative p-2 text-body hover:bg-slate-100 rounded-lg transition-colors">
            <Bell class="w-5 h-5" />
            <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          <!-- Mobile Logout -->
          <button 
            @click="handleLogout"
            class="md:hidden p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut class="w-5 h-5" />
          </button>
        </div>
      </header>

      <!-- Main Scrollable Content -->
      <main class="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-24 md:pb-8 custom-scrollbar">
        <div class="max-w-7xl mx-auto h-full">
          <RouterView />
        </div>
      </main>
    </div>

    <!-- Mobile Sidebar Drawer -->
    <div 
      v-if="isMobileSidebarOpen" 
      class="fixed inset-0 z-[60] md:hidden"
    >
      <!-- Backdrop -->
      <div 
        class="absolute inset-0 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-300"
        @click="isMobileSidebarOpen = false"
      ></div>
      
      <!-- Sidebar Panel -->
      <aside 
        class="absolute inset-y-0 left-0 w-[280px] bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300"
      >
        <!-- Sidebar Header -->
        <div class="h-[72px] flex items-center justify-between px-6 border-b border-hairline shrink-0">
          <RouterLink to="/dashboard" class="flex items-center gap-3 overflow-hidden" @click="isMobileSidebarOpen = false">
            <div class="flex items-end gap-1 pb-0.5 shrink-0">
              <div class="w-2.5 h-4 bg-signature-coral rounded-[3px]"></div>
              <div class="w-2.5 h-6 bg-primary rounded-[3px]"></div>
              <div class="w-2.5 h-3 bg-amber-500 rounded-[3px]"></div>
            </div>
            <span class="text-ink font-bold text-xl tracking-tight truncate">Warung Daeng</span>
          </RouterLink>
          <button @click="isMobileSidebarOpen = false" class="p-2 -mr-2 text-slate-400 hover:text-ink">
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
          <template v-for="item in navigation" :key="item.name">
            <div class="flex flex-col">
              <div 
                @click="() => {
                  if (item.children) {
                    toggleMenu(item.name)
                  } else {
                    router.push(item.href)
                    isMobileSidebarOpen = false
                  }
                }"
                :class="[
                  'flex items-center justify-between px-3 py-3 rounded-xl transition-all group cursor-pointer relative',
                  route.path === item.href || (item.href !== '#' && route.path.startsWith(item.href) && item.href !== '/dashboard' && !item.children) ? 'bg-primary/10 text-primary font-semibold' : 'text-body hover:bg-slate-50 hover:text-ink'
                ]"
              >
                <div class="flex items-center gap-3">
                  <component :is="item.icon" class="w-5 h-5 shrink-0" :class="route.path === item.href ? 'text-primary' : 'text-slate-400 group-hover:text-ink'" />
                  <span class="truncate">{{ item.name }}</span>
                </div>
                <ChevronDown 
                  v-if="item.children" 
                  class="w-4 h-4 transition-transform duration-200" 
                  :class="expandedMenus.includes(item.name) ? 'rotate-180' : ''"
                />
              </div>

              <!-- Sub Menu Items -->
              <div 
                v-if="item.children && expandedMenus.includes(item.name)" 
                class="mt-1 ml-4 pl-4 border-l-2 border-slate-100 space-y-1"
              >
                <RouterLink 
                  v-for="sub in item.children" 
                  :key="sub.name"
                  :to="sub.href"
                  @click="isMobileSidebarOpen = false"
                  :class="[
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all',
                    route.path === sub.href ? 'text-primary bg-primary/5' : 'text-slate-500 hover:text-ink hover:bg-slate-50'
                  ]"
                >
                  <component :is="sub.icon" class="w-3.5 h-3.5" />
                  <span>{{ sub.name }}</span>
                </RouterLink>
              </div>
            </div>
          </template>
        </nav>

        <!-- User Info -->
        <div class="p-4 border-t border-hairline shrink-0">
          <div class="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-50 border border-slate-100 mb-2">
            <div class="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0">
              {{ authStore.store?.store_name?.charAt(0).toUpperCase() || 'W' }}
            </div>
            <div class="overflow-hidden">
              <p class="text-sm font-semibold text-ink truncate">{{ authStore.store?.store_name }}</p>
              <p class="text-xs text-body truncate">{{ authStore.store?.email }}</p>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <!-- Mobile Bottom Navigation -->
    <nav class="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-hairline z-50 px-2 pb-safe pt-1 flex justify-around items-center shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
      <RouterLink 
        v-for="item in navigation.filter(i => !['Laporan', 'Langganan', 'Pengaturan'].includes(i.name))" 
        :key="item.name" 
        :to="item.href"
        class="flex flex-col items-center justify-center w-full py-2 relative"
        :class="route.path === item.href || (item.href !== '#' && route.path.startsWith(item.href) && item.href !== '/dashboard') ? 'text-primary' : 'text-slate-400'"
      >
        <!-- Active Indicator Line -->
        <div 
          v-if="route.path === item.href || (item.href !== '#' && route.path.startsWith(item.href) && item.href !== '/dashboard')"
          class="absolute top-0 inset-x-4 h-0.5 bg-primary rounded-b-full"
        ></div>
        
        <component 
          :is="item.icon" 
          class="w-6 h-6 mb-1 transition-transform" 
          :class="route.path === item.href || (item.href !== '#' && route.path.startsWith(item.href) && item.href !== '/dashboard') ? 'scale-110' : ''"
        />
        <span class="text-[10px] font-bold truncate w-full text-center">{{ item.name }}</span>
      </RouterLink>
      
      <!-- More Button for Mobile Sidebar -->
      <button 
        @click="isMobileSidebarOpen = true"
        class="flex flex-col items-center justify-center w-full py-2 text-slate-400"
      >
        <Menu class="w-6 h-6 mb-1" />
        <span class="text-[10px] font-bold">Lainnya</span>
      </button>
    </nav>

    <!-- Subscription Modal (Elegant Pop-up) -->
    <SubscriptionModal 
      :is-open="isSubscriptionModalOpen" 
      @close="isSubscriptionModalOpen = false" 
    />

    <!-- Logout Confirmation Modal -->
    <div v-if="isLogoutModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-ink/60 backdrop-blur-sm" @click="isLogoutModalOpen = false"></div>
      <div class="bg-white rounded-3xl w-full max-w-sm relative z-10 shadow-2xl p-6 animate-in zoom-in-95 duration-200">
        <div class="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 mx-auto border border-red-100">
          <LogOut class="w-8 h-8 text-red-500" />
        </div>
        <h3 class="text-xl font-black text-ink text-center">Yakin ingin keluar?</h3>
        <p class="text-sm text-slate-500 text-center mt-2 mb-8">Anda perlu masuk kembali untuk mengakses dashboard Warung Daeng.</p>
        
        <div class="flex gap-3">
          <button @click="isLogoutModalOpen = false" class="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-ink font-bold rounded-2xl transition-all">
            Batal
          </button>
          <button @click="confirmLogout" class="flex-1 py-3 px-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-200">
            Ya, Keluar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pb-safe {
  padding-bottom: env(safe-area-inset-bottom, 16px);
}
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
</style>
