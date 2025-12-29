import { useColorMode } from '@vueuse/core'
import { computed } from 'vue'

export type Theme = 'light' | 'dark' | 'auto'

/**
 * Theme composable using VueUse
 * Manages light/dark/system theme with persistence
 */
export function useTheme() {
  const mode = useColorMode({
    attribute: 'class',
    modes: {
      light: '',
      dark: 'dark',
      auto: '',
    },
    storageKey: 'app-theme',
    initialValue: 'auto',
  })

  const isDark = computed(() =>
    mode.value === 'dark' ||
    (mode.value === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches),
  )

  const isLight = computed(() => !isDark.value)
  const isSystem = computed(() => mode.value === 'auto')

  function setTheme(theme: Theme) {
    mode.value = theme
  }

  function toggleTheme() {
    if (mode.value === 'dark') {
      mode.value = 'light'
    } else {
      mode.value = 'dark'
    }
  }

  function setSystemTheme() {
    mode.value = 'auto'
  }

  return {
    mode,
    isDark,
    isLight,
    isSystem,
    setTheme,
    toggleTheme,
    setSystemTheme,
  }
}
