import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type Theme = 'light' | 'dark' | 'system'

/**
 * Application-wide store
 * Manages global UI state like sidebar, theme, etc.
 */
export const useAppStore = defineStore('app', () => {
  // State
  const sidebarOpen = ref(true)
  const sidebarCollapsed = ref(false)
  const isMobile = ref(false)
  const theme = ref<Theme>('system')

  // Computed
  const effectiveTheme = computed(() => {
    if (theme.value === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return theme.value
  })

  // Actions
  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  function setSidebarOpen(open: boolean) {
    sidebarOpen.value = open
  }

  function toggleSidebarCollapse() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setMobile(mobile: boolean) {
    isMobile.value = mobile
    if (mobile) {
      sidebarOpen.value = false
    }
  }

  function setTheme(newTheme: Theme) {
    theme.value = newTheme
    localStorage.setItem('app-theme', newTheme)

    // Apply theme to document
    if (newTheme === 'dark' || (newTheme === 'system' && effectiveTheme.value === 'dark')) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  function initTheme() {
    const stored = localStorage.getItem('app-theme') as Theme | null
    if (stored) {
      setTheme(stored)
    } else {
      setTheme('system')
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (theme.value === 'system') {
        setTheme('system')
      }
    })
  }

  return {
    // State
    sidebarOpen,
    sidebarCollapsed,
    isMobile,
    theme,

    // Computed
    effectiveTheme,

    // Actions
    toggleSidebar,
    setSidebarOpen,
    toggleSidebarCollapse,
    setMobile,
    setTheme,
    initTheme,
  }
})
