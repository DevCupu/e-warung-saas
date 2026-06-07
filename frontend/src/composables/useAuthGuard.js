import { useAuthStore } from '../stores/auth'

export function authMiddleware(to, from, next) {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const isAdmin = authStore.store?.is_admin === true

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'login' })
  }

  if (to.meta.requiresAdmin && !isAdmin) {
    return next({ name: 'dashboard' })
  }

  if (to.meta.guestOnly && isAuthenticated) {
    // Admin langsung ke admin panel
    return next(isAdmin ? { name: 'admin-dashboard' } : { name: 'dashboard' })
  }

  next()
}
