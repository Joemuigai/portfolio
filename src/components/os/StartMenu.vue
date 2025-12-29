<script setup lang="ts">
import { Card } from '@/components/ui/card'
import { useOsStore } from '@/stores/os.store'
import { Power, Search, User } from 'lucide-vue-next'
import { ref } from 'vue'

const store = useOsStore()
const searchQuery = ref('')
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="transform translate-y-10 opacity-0 scale-95"
    enter-to-class="transform translate-y-0 opacity-100 scale-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="transform translate-y-0 opacity-100 scale-100"
    leave-to-class="transform translate-y-10 opacity-0 scale-95"
  >
    <Card
      v-if="store.startMenuOpen"
      class="fixed bottom-12 left-0 right-0 top-12 w-full mx-0 rounded-none border-x-0 border-b-0 h-auto md:h-162.5 md:w-160 md:bottom-14 md:left-1/2 md:-translate-x-1/2 md:top-auto md:rounded-xl md:border z-9998 flex flex-col overflow-hidden bg-background/80 backdrop-blur-3xl shadow-2xl border-white/10 dark:border-white/10"
    >
      <!-- Search Bar -->
      <div class="p-6 pb-2">
        <div class="relative">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search for apps, settings, and documents"
            class="w-full bg-muted/50 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 outline-none placeholder:text-muted-foreground/70"
          />
        </div>
      </div>

      <!-- Pinned Section -->
      <div class="flex-1 p-6 pt-2 overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-semibold text-foreground/90 ml-4">Pinned</h3>
          <button class="text-xs text-primary hover:bg-muted/50 px-2 py-1 rounded">
            All apps &gt;
          </button>
        </div>

        <div class="grid grid-cols-6 gap-y-4">
          <button
            v-for="app in store.apps"
            :key="app.id"
            class="flex flex-col items-center gap-2 p-2 hover:bg-white/10 rounded-lg transition-colors group"
            @click="store.launchApp(app.id)"
          >
            <div
              class="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-lg text-primary group-hover:scale-105 transition-transform duration-200"
            >
              <component :is="app.icon" class="w-6 h-6" />
            </div>
            <span class="text-xs text-center text-muted-foreground font-medium w-full truncate">{{
              app.title
            }}</span>
          </button>
        </div>

        <div class="flex items-center justify-between mt-8 mb-4">
          <h3 class="text-sm font-semibold text-foreground/90 ml-4">Recommended</h3>
          <button class="text-xs text-primary hover:bg-muted/50 px-2 py-1 rounded">
            More &gt;
          </button>
        </div>

        <div class="space-y-1">
          <button
            class="w-full flex items-center gap-3 px-4 py-2 hover:bg-white/10 rounded-lg transition-colors text-left group"
          >
            <div
              class="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-500"
            >
              <span class="font-bold text-xs">CV</span>
            </div>
            <div class="flex flex-col">
              <span class="text-sm font-medium">Resume.pdf</span>
              <span class="text-xs text-muted-foreground">Recently added</span>
            </div>
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="h-14 bg-muted/30 border-t border-white/5 flex items-center justify-between px-8">
        <div
          class="flex items-center gap-3 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <div
            class="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold"
          >
            <User class="w-4 h-4" />
          </div>
          <span class="text-sm font-medium">Guest User</span>
        </div>

        <button class="p-2 hover:bg-white/10 rounded-md text-foreground transition-colors">
          <Power class="w-5 h-5" />
        </button>
      </div>
    </Card>
  </Transition>
</template>
