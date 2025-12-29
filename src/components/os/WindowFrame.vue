<script setup lang="ts">
import { useOsStore } from '@/stores/os.store'
import type { OsWindow } from '@/types/os'
import { useDraggable, useWindowSize } from '@vueuse/core'
import { Maximize2, Minus, X } from 'lucide-vue-next'
import { computed, ref } from 'vue'

const props = defineProps<{
  window: OsWindow
}>()

const store = useOsStore()
const windowRef = ref<HTMLElement | null>(null)
const handleRef = ref<HTMLElement | null>(null)

// Window position state (local to component for drag performance, sync optional)
const x = ref(props.window.position.x)
const y = ref(props.window.position.y)

const { width: screenWidth, height: screenHeight } = useWindowSize()
const isMobile = computed(() => store.isMobile)

useDraggable(windowRef, {
  initialValue: { x: x.value, y: y.value },
  handle: handleRef,
  preventDefault: true,
  disabled: isMobile,
  onEnd: position => {
    // Constrain to screen
    x.value = Math.max(0, Math.min(position.x, screenWidth.value - 100))
    y.value = Math.max(0, Math.min(position.y, screenHeight.value - 40))
  },
})

// Styles for positioning and z-index
const windowStyle = computed(() => {
  if (props.window.state === 'maximized' || isMobile.value) {
    return {
      top: '0px',
      left: '0px',
      width: '100%',
      height: 'calc(100vh - 48px)', // Subtract taskbar height
      zIndex: props.window.zIndex,
      transform: 'none',
      position: 'fixed' as const,
      borderRadius: '0px',
    }
  }

  return {
    left: `${x.value}px`,
    top: `${y.value}px`,
    width: `${props.window.size.width}px`,
    height: `${props.window.size.height}px`,
    zIndex: props.window.zIndex,
    display: props.window.state === 'minimized' ? 'none' : 'block',
    position: 'fixed' as const,
  }
})

const isFocused = computed(() => props.window.isFocused)

function handleFocus() {
  store.focusWindow(props.window.id)
}
</script>

<template>
  <div
    ref="windowRef"
    class="fixed rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-200 ease-out border border-white/20"
    :class="[
      isFocused ? 'ring-1 ring-white/30 shadow-primary/10' : 'opacity-95',
      window.state === 'maximized' ? 'rounded-none' : '',
    ]"
    :style="windowStyle"
    @mousedown="handleFocus"
  >
    <!-- Window Title Bar -->
    <div
      ref="handleRef"
      class="h-10 bg-background/90 backdrop-blur-md flex items-center justify-between px-4 select-none cursor-default border-b border-border/40"
      @dblclick="store.maximizeWindow(window.id)"
    >
      <div class="flex items-center space-x-3">
        <component :is="window.icon" class="w-4 h-4 text-primary" />
        <span class="text-sm font-medium text-foreground/80">{{ window.title }}</span>
      </div>

      <div class="flex items-center space-x-2">
        <button
          class="p-1.5 hover:bg-muted rounded-md transition-colors"
          @click.stop="store.minimizeWindow(window.id)"
        >
          <Minus class="w-3.5 h-3.5 text-muted-foreground" />
        </button>
        <button
          class="p-1.5 hover:bg-muted rounded-md transition-colors"
          @click.stop="store.maximizeWindow(window.id)"
        >
          <Maximize2 class="w-3.5 h-3.5 text-muted-foreground" />
        </button>
        <button
          class="p-1.5 hover:bg-destructive hover:text-destructive-foreground rounded-md transition-colors group"
          @click.stop="store.closeWindow(window.id)"
        >
          <X class="w-3.5 h-3.5 text-muted-foreground group-hover:text-current" />
        </button>
      </div>
    </div>

    <!-- Window Content -->
    <div class="flex-1 bg-background/95 backdrop-blur-xl overflow-auto relative">
      <slot></slot>
    </div>
  </div>
</template>
