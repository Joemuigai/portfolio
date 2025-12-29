<script setup lang="ts">
import type { OsApp } from '@/types/os'

defineProps<{
  app: OsApp
}>()

const emit = defineEmits<{
  (e: 'launch', appId: string): void
}>()
</script>

<template>
  <button
    class="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm transition-all group w-24 gap-2 focus:outline-none focus:ring-1 focus:ring-white/20"
    @click="emit('launch', app.id)"
  >
    <div
      class="w-14 h-14 flex items-center justify-center text-white drop-shadow-xl filter transform group-hover:scale-110 transition-transform duration-200"
    >
      <component :is="app.icon" class="w-full h-full" stroke-width="1.5" />
    </div>
    <span
      class="text-sm font-semibold text-white text-center line-clamp-2 px-2 py-0.5 rounded-sm"
      style="text-shadow: 0 2px 4px rgba(0, 0, 0, 0.9)"
    >
      {{ app.title }}
    </span>
  </button>
</template>
