import type { RouteRecordRaw } from 'vue-router'

/**
 * Public routes (no authentication required)
 */
const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/public/HomeView.vue'),
    meta: { title: 'Home', layout: 'public' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/public/AboutView.vue'),
    meta: { title: 'About Us', layout: 'public' },
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('@/views/public/ServicesView.vue'),
    meta: { title: 'Services', layout: 'public' },
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: () => import('@/views/public/PricingView.vue'),
    meta: { title: 'Pricing', layout: 'public' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/public/ContactView.vue'),
    meta: { title: 'Contact', layout: 'public' },
  },
]

/**
 * Auth routes (guest only)
 */
const authRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { title: 'Login', layout: 'auth', guestOnly: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/RegisterView.vue'),
    meta: { title: 'Register', layout: 'auth', guestOnly: true },
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('@/views/auth/ForgotPasswordView.vue'),
    meta: { title: 'Forgot Password', layout: 'auth', guestOnly: true },
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: () => import('@/views/auth/ResetPasswordView.vue'),
    meta: { title: 'Reset Password', layout: 'auth', guestOnly: true },
  },
]

/**
 * Dashboard routes (authentication required)
 */
const dashboardRoutes: RouteRecordRaw[] = [
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/dashboard/DashboardView.vue'),
    meta: { title: 'Dashboard', layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/dashboard/profile',
    name: 'profile',
    component: () => import('@/views/dashboard/ProfileView.vue'),
    meta: { title: 'Profile', layout: 'dashboard', requiresAuth: true },
  },
  {
    path: '/dashboard/settings',
    name: 'settings',
    component: () => import('@/views/dashboard/SettingsView.vue'),
    meta: { title: 'Settings', layout: 'dashboard', requiresAuth: true },
  },
]

/**
 * Error routes
 */
const errorRoutes: RouteRecordRaw[] = [
  {
    path: '/403',
    name: 'forbidden',
    component: () => import('@/views/errors/ForbiddenView.vue'),
    meta: { title: 'Access Denied', layout: 'public' },
  },
  {
    path: '/500',
    name: 'server-error',
    component: () => import('@/views/errors/ServerErrorView.vue'),
    meta: { title: 'Server Error', layout: 'public' },
  },
  {
    path: '/offline',
    name: 'offline',
    component: () => import('@/views/errors/OfflineView.vue'),
    meta: { title: 'Offline', layout: 'public' },
  },
  {
    path: '/maintenance',
    name: 'maintenance',
    component: () => import('@/views/errors/MaintenanceView.vue'),
    meta: { title: 'Maintenance', layout: 'public' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/errors/NotFoundView.vue'),
    meta: { title: 'Page Not Found', layout: 'public' },
  },
]

/**
 * All routes
 */
export const routes: RouteRecordRaw[] = [
  ...publicRoutes,
  ...authRoutes,
  ...dashboardRoutes,
  ...errorRoutes,
]
