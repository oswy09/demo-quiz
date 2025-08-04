import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from './lib/supabase'

const routes = [
  {
    path: '/',
    component: () => import('./components/Auth.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/quiz',
    component: () => import('./App.vue'),
    meta: { requiresAuth: true, requiresApproval: true }
  },
  {
    path: '/admin',
    component: () => import('./components/Admin.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (to.meta.requiresGuest && session) {
    next('/quiz')
    return
  }

  if (to.meta.requiresAuth && !session) {
    next('/')
    return
  }

  if (session && to.meta.requiresAuth) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin, is_approved')
      .eq('id', session.user.id)
      .single()

    if (to.meta.requiresAdmin && !profile?.is_admin) {
      next('/quiz')
      return
    }

    if (to.meta.requiresApproval && !profile?.is_approved) {
      // TODO: Show pending approval message
      next('/')
      return
    }
  }

  next()
})

export default router