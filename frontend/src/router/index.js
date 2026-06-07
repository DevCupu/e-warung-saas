import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { authMiddleware } from '../composables/useAuthGuard'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/LandingLayout.vue'),
      children: [
        { path: '', name: 'home', component: () => import('../views/HomeView.vue') }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../features/auth/LoginView.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../features/auth/RegisterView.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/dashboard',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'dashboard', component: () => import('../views/DashboardView.vue') },
        { path: 'products', name: 'product-list', component: () => import('../features/inventory/ProductListView.vue') },
        { path: 'settings', name: 'settings', component: () => import('../features/settings/ProfileView.vue') },
        { path: 'subscription', name: 'subscription', component: () => import('../features/subscription/SubscriptionView.vue') },
        { path: 'transaksi', name: 'transaksi', component: () => import('../features/pos/PosView.vue') },
        { path: 'laporan', name: 'laporan', component: () => import('../features/reports/ReportsView.vue') },
        { path: 'laporan/penjualan', name: 'laporan-penjualan', component: () => import('../features/reports/ReportsSalesView.vue') },
        { path: 'laporan/stok', name: 'laporan-stok', component: () => import('../features/reports/ReportsStockView.vue') },
      ]
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true, requiresAdmin: true },
      children: [
        { path: '', name: 'admin-dashboard', component: () => import('../features/admin/AdminDashboard.vue') },
        { path: 'tenants', name: 'admin-tenants', component: () => import('../features/admin/AdminTenants.vue') },
        { path: 'tenants/:id', name: 'admin-tenant-detail', component: () => import('../features/admin/AdminTenantDetail.vue') },
        { path: 'analytics', name: 'admin-analytics', component: () => import('../features/admin/AdminAnalytics.vue') },
        { path: 'payments', name: 'admin-payments', component: () => import('../features/admin/AdminPayments.vue') },
        { path: 'coupons', name: 'admin-coupons', component: () => import('../features/admin/AdminCoupons.vue') },
        { path: 'broadcast', name: 'admin-broadcast', component: () => import('../features/admin/AdminBroadcast.vue') },
        { path: 'audit', name: 'admin-audit', component: () => import('../features/admin/AdminAuditLog.vue') },
        { path: 'settings', name: 'admin-settings', component: () => import('../features/admin/AdminSettings.vue') },
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue')
    }
  ],
})

router.beforeEach(authMiddleware)

export default router
