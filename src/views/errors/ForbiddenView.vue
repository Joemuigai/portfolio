<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { useAuth } from '@/composables/useAuth'
import { ArrowLeft, Home, Lock, Mail, ShieldX } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const { isAuthenticated, user } = useAuth()
</script>

<template>
  <div class="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-1/3 left-1/3 h-72 w-72 rounded-full bg-destructive/5 blur-3xl animate-pulse"
      />
      <div
        class="absolute bottom-1/3 right-1/3 h-80 w-80 rounded-full bg-destructive/5 blur-3xl animate-pulse delay-700"
      />
    </div>

    <div class="relative mx-auto max-w-lg">
      <!-- Icon with animated ring -->
      <div class="relative mb-8">
        <div
          class="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-destructive/10 ring-8 ring-destructive/5"
        >
          <div class="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/20">
            <ShieldX class="h-10 w-10 text-destructive" />
          </div>
        </div>
        <!-- Animated lock icons -->
        <Lock
          class="absolute -top-2 -right-2 h-6 w-6 text-destructive/40 animate-bounce"
          style="animation-delay: 0.2s"
        />
        <Lock
          class="absolute -bottom-2 -left-2 h-5 w-5 text-destructive/30 animate-bounce"
          style="animation-delay: 0.5s"
        />
      </div>

      <!-- Error Code -->
      <h1 class="mb-2 text-7xl font-black tracking-tighter text-foreground">403</h1>
      <h2 class="mb-4 text-2xl font-bold text-foreground">Access Denied</h2>

      <!-- Description -->
      <p class="mb-8 text-lg text-muted-foreground max-w-md mx-auto">
        {{
          isAuthenticated
            ? `Sorry ${user?.name?.split(' ')[0] || 'there'}, you don't have permission to access this page. Contact your administrator if you believe this is an error.`
            : 'You need to be logged in and have the appropriate permissions to access this page.'
        }}
      </p>

      <!-- Action Buttons -->
      <div class="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button as-child size="lg" class="gap-2">
          <RouterLink to="/">
            <Home class="h-4 w-4" />
            Go Home
          </RouterLink>
        </Button>
        <Button variant="outline" size="lg" class="gap-2" @click="$router.back()">
          <ArrowLeft class="h-4 w-4" />
          Go Back
        </Button>
        <Button v-if="!isAuthenticated" as-child variant="secondary" size="lg" class="gap-2">
          <RouterLink to="/login">
            <Lock class="h-4 w-4" />
            Log In
          </RouterLink>
        </Button>
      </div>

      <!-- Help Section -->
      <div class="mt-12 pt-8 border-t border-border">
        <p class="mb-4 text-sm text-muted-foreground">Think this is a mistake?</p>
        <Button as-child variant="link" class="gap-2">
          <RouterLink to="/contact">
            <Mail class="h-4 w-4" />
            Contact Support
          </RouterLink>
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
