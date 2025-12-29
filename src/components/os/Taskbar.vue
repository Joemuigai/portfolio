<script setup lang="ts">
import { useOsStore } from '@/stores/os.store'
import { format } from 'date-fns'
import { Battery, LayoutGrid, Volume2, Wifi } from 'lucide-vue-next'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const store = useOsStore()
const currentTime = ref(new Date())

// Clock
let timer: any
onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = new Date()
  }, 1000)
})
onUnmounted(() => {
  clearInterval(timer)
})

const timeString = computed(() => format(currentTime.value, 'h:mm a'))
const dateString = computed(() => format(currentTime.value, 'M/d/yyyy'))

// Taskbar apps: Unique open apps + shortcuts
// For this portfolio, we just show open windows or active shortcuts.
// Let's list active windows.
const openWindows = computed(() => store.windows)
</script>

<template>
  <div
    class="fixed bottom-0 left-0 right-0 h-12 bg-white/70 dark:bg-black/70 backdrop-blur-2xl border-t border-white/20 flex items-center justify-between px-4 z-[9999]"
  >
    <!-- Empty left spacer to help center the middle section -->
    <div class="hidden sm:flex w-24"></div>

    <!-- Center: Start & Dock -->
    <div class="flex items-center gap-1">
      <!-- Start Button -->
      <button
        @click="store.toggleStartMenu()"
        class="p-2 rounded-md hover:bg-white/40 active:scale-95 transition-all group"
        :class="{ 'bg-white/40': store.startMenuOpen }"
      >
        <LayoutGrid
          class="w-6 h-6 text-primary group-hover:text-primary/80"
          fill="currentColor"
          fill-opacity="0.2"
        />
      </button>

      <div class="h-6 w-[1px] bg-foreground/10 mx-2"></div>

      <!-- Open Apps -->
      <button
        v-for="window in openWindows"
        :key="window.id"
        @click="
          window.state === 'minimized' || !window.isFocused
            ? store.focusWindow(window.id)
            : store.minimizeWindow(window.id)
        "
        class="p-2 rounded-md hover:bg-white/40 active:scale-95 transition-all relative group"
        :class="{ 'bg-white/30': window.isFocused }"
      >
        <component :is="window.icon" class="w-5 h-5 text-foreground/80" />
        <!-- Helper Dot -->
        <span
          class="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary transition-all duration-300"
          :class="window.state === 'minimized' ? 'w-2 bg-muted-foreground' : 'w-1'"
        ></span>

        <!-- Tooltip (Simple) -->
        <div
          class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity"
        >
          {{ window.title }}
        </div>
      </button>
    </div>

    <!-- Tray -->
    <div class="flex items-center gap-3">
      <div
        class="flex items-center gap-2 px-2 py-1 hover:bg-white/20 rounded-md transition-colors cursor-default"
      >
        <Volume2 class="w-4 h-4 text-xs" />
        <Wifi class="w-4 h-4" />
        <Battery class="w-4 h-4" />
      </div>

      <div
        class="hidden sm:flex flex-col items-end leading-none px-2 py-1 hover:bg-white/20 rounded-md transition-colors cursor-default"
      >
        <span class="text-xs font-medium">{{ timeString }}</span>
        <span class="text-[10px] text-muted-foreground">{{ dateString }}</span>
      </div>
    </div>
  </div>
</template>
