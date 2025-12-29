<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Home, RefreshCw, WifiOff, Zap } from 'lucide-vue-next'
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const isOnline = ref(navigator.onLine)
const isChecking = ref(false)

function updateOnlineStatus() {
  isOnline.value = navigator.onLine
  if (isOnline.value) {
    // Redirect to home or previous page when back online
    window.location.reload()
  }
}

function checkConnection() {
  isChecking.value = true
  setTimeout(() => {
    updateOnlineStatus()
    isChecking.value = false
  }, 1500)
}

onMounted(() => {
  window.addEventListener('online', updateOnlineStatus)
  window.addEventListener('offline', updateOnlineStatus)
})

onUnmounted(() => {
  window.removeEventListener('online', updateOnlineStatus)
  window.removeEventListener('offline', updateOnlineStatus)
})
</script>

<template>
  <div class="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-1/3 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-muted/50 blur-3xl animate-pulse"
      />
    </div>

    <div class="relative mx-auto max-w-lg">
      <!-- Animated Wifi Icon -->
      <div class="relative mb-8">
        <div
          class="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-muted ring-8 ring-muted/50"
        >
          <div
            class="flex h-20 w-20 items-center justify-center rounded-full bg-muted-foreground/10"
          >
            <WifiOff class="h-10 w-10 text-muted-foreground" />
          </div>
        </div>
        <!-- Signal waves animation -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div
            class="absolute h-40 w-40 rounded-full border-2 border-muted-foreground/10 animate-ping"
            style="animation-duration: 2s"
          />
          <div
            class="absolute h-48 w-48 rounded-full border-2 border-muted-foreground/5 animate-ping"
            style="animation-duration: 2.5s"
          />
        </div>
      </div>

      <!-- Title -->
      <h1 class="mb-2 text-3xl font-bold text-foreground">You're Offline</h1>
      <h2 class="mb-4 text-xl text-muted-foreground">No Internet Connection</h2>

      <!-- Description -->
      <p class="mb-8 text-base text-muted-foreground max-w-md mx-auto">
        It looks like you've lost your internet connection. Check your connection and try again.
      </p>

      <!-- Connection Tips -->
      <div class="mb-8 rounded-lg border border-border bg-card p-4 max-w-sm mx-auto text-left">
        <h3 class="mb-3 text-sm font-semibold text-foreground flex items-center gap-2">
          <Zap class="h-4 w-4 text-primary" />
          Quick Tips
        </h3>
        <ul class="space-y-2 text-sm text-muted-foreground">
          <li class="flex items-start gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
            Check your Wi-Fi or mobile data
          </li>
          <li class="flex items-start gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
            Try restarting your router
          </li>
          <li class="flex items-start gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
            Move closer to your access point
          </li>
        </ul>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button size="lg" class="gap-2" :disabled="isChecking" @click="checkConnection">
          <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': isChecking }" />
          {{ isChecking ? 'Checking...' : 'Try Again' }}
        </Button>
        <Button as-child variant="outline" size="lg" class="gap-2">
          <RouterLink to="/">
            <Home class="h-4 w-4" />
            Go Home
          </RouterLink>
        </Button>
      </div>

      <!-- Status Indicator -->
      <div class="mt-8 flex items-center justify-center gap-2">
        <div
          class="h-2 w-2 rounded-full"
          :class="isOnline ? 'bg-green-500' : 'bg-red-500 animate-pulse'"
        />
        <span class="text-sm text-muted-foreground">
          {{ isOnline ? 'Connected' : 'Offline' }}
        </span>
      </div>
    </div>
  </div>
</template>
