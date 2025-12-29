<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { AlertTriangle, Clock, Home, RefreshCw, Wrench } from 'lucide-vue-next'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const isRefreshing = ref(false)

function handleRefresh() {
  isRefreshing.value = true
  setTimeout(() => {
    window.location.reload()
  }, 500)
}
</script>

<template>
  <div class="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-1/4 right-1/4 h-80 w-80 rounded-full bg-orange-500/5 blur-3xl animate-pulse"
      />
      <div
        class="absolute bottom-1/4 left-1/4 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-pulse delay-500"
      />
    </div>

    <div class="relative mx-auto max-w-lg">
      <!-- Animated Icon -->
      <div class="relative mb-8">
        <div
          class="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-orange-500/10 ring-8 ring-orange-500/5"
        >
          <div
            class="flex h-20 w-20 items-center justify-center rounded-full bg-orange-500/20 animate-pulse"
          >
            <AlertTriangle class="h-10 w-10 text-orange-500" />
          </div>
        </div>
        <!-- Animated icons around -->
        <Wrench
          class="absolute top-0 right-0 h-6 w-6 text-orange-500/40 animate-spin"
          style="animation-duration: 3s"
        />
        <Clock class="absolute bottom-0 left-0 h-5 w-5 text-orange-500/30 animate-pulse" />
      </div>

      <!-- Error Code -->
      <h1 class="mb-2 text-7xl font-black tracking-tighter text-foreground">500</h1>
      <h2 class="mb-4 text-2xl font-bold text-foreground">Internal Server Error</h2>

      <!-- Description -->
      <p class="mb-6 text-lg text-muted-foreground max-w-md mx-auto">
        Something went wrong on our end. Our team has been notified and is working to fix the issue.
      </p>

      <!-- Status Card -->
      <div class="mb-8 rounded-lg border border-border bg-card p-4 max-w-sm mx-auto">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10">
            <Wrench class="h-5 w-5 text-orange-500" />
          </div>
          <div class="text-left">
            <p class="text-sm font-medium text-foreground">We're on it!</p>
            <p class="text-xs text-muted-foreground">Our engineers have been alerted</p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button size="lg" class="gap-2" :disabled="isRefreshing" @click="handleRefresh">
          <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': isRefreshing }" />
          {{ isRefreshing ? 'Refreshing...' : 'Try Again' }}
        </Button>
        <Button as-child variant="outline" size="lg" class="gap-2">
          <RouterLink to="/">
            <Home class="h-4 w-4" />
            Go Home
          </RouterLink>
        </Button>
      </div>

      <!-- Technical Details (optional) -->
      <details class="mt-8 text-left max-w-sm mx-auto">
        <summary class="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
          Technical details
        </summary>
        <div class="mt-2 rounded-md bg-muted p-3 text-xs font-mono text-muted-foreground">
          <p>Error Code: 500</p>
          <p>Timestamp: {{ new Date().toISOString() }}</p>
          <p>Request ID: {{ Math.random().toString(36).substring(7) }}</p>
        </div>
      </details>
    </div>
  </div>
</template>

<style scoped>
.delay-500 {
  animation-delay: 0.5s;
}
</style>
