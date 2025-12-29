<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Bell, Clock, Construction, Home } from 'lucide-vue-next'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { toast } from 'vue-sonner'

const email = ref('')
const isSubscribed = ref(false)

function handleNotify() {
  if (email.value) {
    isSubscribed.value = true
    toast.success("You'll be notified!", {
      description: "We'll send you an email when this page is ready.",
    })
  }
}
</script>

<template>
  <div class="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-1/4 left-1/3 h-72 w-72 rounded-full bg-yellow-500/5 blur-3xl animate-pulse"
      />
      <div
        class="absolute bottom-1/4 right-1/3 h-80 w-80 rounded-full bg-yellow-500/5 blur-3xl animate-pulse delay-700"
      />
    </div>

    <div class="relative mx-auto max-w-lg">
      <!-- Animated Icon -->
      <div class="relative mb-8">
        <div
          class="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-yellow-500/10 ring-8 ring-yellow-500/5"
        >
          <div class="flex h-20 w-20 items-center justify-center rounded-full bg-yellow-500/20">
            <Construction class="h-10 w-10 text-yellow-600 dark:text-yellow-500" />
          </div>
        </div>
        <!-- Animated clock -->
        <Clock class="absolute top-0 right-4 h-6 w-6 text-yellow-500/40 animate-pulse" />
      </div>

      <!-- Title -->
      <h1 class="mb-2 text-3xl font-bold text-foreground">Under Maintenance</h1>
      <h2 class="mb-4 text-xl text-muted-foreground">We'll Be Back Soon!</h2>

      <!-- Description -->
      <p class="mb-8 text-base text-muted-foreground max-w-md mx-auto">
        We're currently performing scheduled maintenance to improve your experience. We apologize
        for any inconvenience.
      </p>

      <!-- Estimated Time -->
      <div class="mb-8 rounded-lg border border-border bg-card p-4 max-w-sm mx-auto">
        <div class="flex items-center justify-center gap-3">
          <Clock class="h-5 w-5 text-muted-foreground" />
          <div class="text-left">
            <p class="text-sm font-medium text-foreground">Estimated Downtime</p>
            <p class="text-xs text-muted-foreground">About 2 hours remaining</p>
          </div>
        </div>
      </div>

      <!-- Notify Form -->
      <div v-if="!isSubscribed" class="mb-8 max-w-sm mx-auto">
        <p class="mb-3 text-sm text-muted-foreground">Get notified when we're back:</p>
        <div class="flex gap-2">
          <Input v-model="email" type="email" placeholder="your@email.com" class="flex-1" />
          <Button class="gap-2" @click="handleNotify">
            <Bell class="h-4 w-4" />
            Notify Me
          </Button>
        </div>
      </div>

      <div
        v-else
        class="mb-8 rounded-lg bg-green-500/10 border border-green-500/20 p-4 max-w-sm mx-auto"
      >
        <p class="text-sm text-green-600 dark:text-green-400">
          ✓ You'll receive an email when we're back online!
        </p>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button as-child size="lg" variant="outline" class="gap-2">
          <RouterLink to="/">
            <Home class="h-4 w-4" />
            Go Home
          </RouterLink>
        </Button>
        <Button variant="ghost" size="lg" class="gap-2" @click="$router.back()">
          <ArrowLeft class="h-4 w-4" />
          Go Back
        </Button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.delay-700 {
  animation-delay: 0.7s;
}
</style>
