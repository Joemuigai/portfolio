<script setup lang="ts">
import { Bell, X } from 'lucide-vue-next'
import { onMounted, ref } from 'vue'

const visible = ref(false)

onMounted(() => {
  // Delay slightly to ensure smooth entry after desktop loads
  setTimeout(() => {
    visible.value = true
  }, 1500)

  // Auto dismiss
  setTimeout(() => {
    visible.value = false
  }, 8000)
})

function close() {
  visible.value = false
}
</script>

<template>
  <Transition
    enter-active-class="transform ease-out duration-500 transition-all"
    enter-from-class="translate-x-full opacity-0"
    enter-to-class="translate-x-0 opacity-100"
    leave-active-class="transition ease-in duration-300"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0 translate-x-full"
  >
    <div
      v-if="visible"
      class="fixed top-4 right-4 z-[99999] w-80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-lg overflow-hidden pointer-events-auto"
    >
      <div class="p-4 flex items-start gap-4">
        <div
          class="mt-1 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary"
        >
          <Bell class="w-5 h-5" />
        </div>
        <div class="flex-1">
          <div class="flex items-center justify-between">
            <h4 class="font-semibold text-sm">Portfolio OS</h4>
            <button
              @click="close"
              class="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
          <p class="text-xs text-muted-foreground mt-1">
            Welcome! Click on the icons or the Start Menu to explore my work.
          </p>
        </div>
      </div>
      <!-- Progress/Timer bar (optional visual flair) -->
      <div class="h-0.5 bg-primary/20 w-full">
        <div
          class="h-full bg-primary animate-[progress_8s_linear_forwards] w-full origin-left"
        ></div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
@keyframes progress {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}
</style>
