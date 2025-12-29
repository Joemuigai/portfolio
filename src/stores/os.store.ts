import type { OsApp, OsWindow } from '@/types/os'
import { useWindowSize } from '@vueuse/core'
import { Briefcase, Mail, User } from 'lucide-vue-next'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useOsStore = defineStore('os', () => {
  // State
  const windows = ref<OsWindow[]>([])
  const startMenuOpen = ref(false)
  const nextZIndex = ref(100)

  // Mobile detection
  const { width } = useWindowSize()
  const isMobile = computed(() => width.value < 768)

  // Define available apps registry
  const apps: OsApp[] = [
    {
      id: 'about',
      title: 'About Me',
      icon: User,
      component: 'AboutApp',
      defaultWidth: 600,
      defaultHeight: 500,
    },
    {
      id: 'projects',
      title: 'My Projects',
      icon: Briefcase,
      component: 'ProjectsApp',
      defaultWidth: 800,
      defaultHeight: 600,
    },
    {
      id: 'contact',
      title: 'Contact',
      icon: Mail,
      component: 'ContactApp',
      defaultWidth: 500,
      defaultHeight: 450,
    },
  ]

  // Getters
  const activeWindowId = computed(() => {
    const active = windows.value.reduce(
      (prev, current) => {
        return (prev?.zIndex || 0) > current.zIndex ? prev : current
      },
      null as OsWindow | null,
    )
    return active?.id
  })

  // Actions
  function launchApp(appId: string) {
    const app = apps.find(a => a.id === appId)
    if (!app) return

    // Check if window already exists
    const existingWindow = windows.value.find(w => w.appId === appId)
    if (existingWindow) {
      focusWindow(existingWindow.id)
      if (existingWindow.state === 'minimized') {
        existingWindow.state = 'normal'
      }
      return
    }

    // Create new window
    const newWindow: OsWindow = {
      id: crypto.randomUUID(),
      appId: app.id,
      title: app.title,
      icon: app.icon, // Store the icon component/reference
      component: app.component,
      zIndex: nextZIndex.value++,
      state: isMobile.value ? 'maximized' : 'normal',
      position: { x: 50 + windows.value.length * 20, y: 50 + windows.value.length * 20 }, // Cascade effect
      size: { width: app.defaultWidth || 600, height: app.defaultHeight || 500 },
      isFocused: true,
    }

    windows.value.push(newWindow)
    startMenuOpen.value = false // Close start menu on launch
  }

  function closeWindow(windowId: string) {
    windows.value = windows.value.filter(w => w.id !== windowId)
  }

  function focusWindow(windowId: string) {
    const window = windows.value.find(w => w.id === windowId)
    if (window) {
      window.zIndex = nextZIndex.value++
      window.isFocused = true
    }
  }

  function minimizeWindow(windowId: string) {
    const window = windows.value.find(w => w.id === windowId)
    if (window) {
      window.state = 'minimized'
      window.isFocused = false
    }
  }

  function maximizeWindow(windowId: string) {
    const window = windows.value.find(w => w.id === windowId)
    if (window) {
      if (window.state === 'maximized') {
        window.state = 'normal'
      } else {
        window.state = 'maximized'
        focusWindow(windowId)
      }
    }
  }

  function toggleStartMenu() {
    startMenuOpen.value = !startMenuOpen.value
  }

  function closeStartMenu() {
    startMenuOpen.value = false
  }

  return {
    windows,
    startMenuOpen,
    isMobile,
    apps,
    activeWindowId,
    launchApp,
    closeWindow,
    focusWindow,
    minimizeWindow,
    maximizeWindow,
    toggleStartMenu,
    closeStartMenu,
  }
})
