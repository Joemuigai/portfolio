<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Home, RefreshCw, Search } from 'lucide-vue-next'
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')

function handleSearch() {
  if (searchQuery.value.trim()) {
    // Navigate to search or home with query
    router.push({ name: 'home', query: { search: searchQuery.value } })
  }
}
</script>

<template>
  <div class="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl animate-pulse"
      />
      <div
        class="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-pulse delay-1000"
      />
    </div>

    <div class="relative mx-auto max-w-lg">
      <!-- Animated 404 Text -->
      <div class="relative mb-8">
        <h1
          class="text-[12rem] font-black leading-none tracking-tighter text-primary/10 select-none sm:text-[16rem]"
        >
          404
        </h1>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-center">
            <div class="mb-2 text-6xl">🔍</div>
            <p class="text-xl font-semibold text-foreground">Page Not Found</p>
          </div>
        </div>
      </div>

      <!-- Description -->
      <p class="mb-8 text-lg text-muted-foreground max-w-md mx-auto">
        Oops! The page you're looking for seems to have wandered off. It might have been moved,
        deleted, or perhaps it never existed.
      </p>

      <!-- Search Box -->
      <div class="mb-8 flex gap-2 max-w-sm mx-auto">
        <Input
          v-model="searchQuery"
          placeholder="Search for something..."
          class="flex-1"
          @keyup.enter="handleSearch"
        />
        <Button size="icon" variant="secondary" @click="handleSearch">
          <Search class="h-4 w-4" />
        </Button>
      </div>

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
        <Button variant="ghost" size="lg" class="gap-2" @click="$router.go(0)">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
      </div>

      <!-- Helpful Links -->
      <div class="mt-12 pt-8 border-t border-border">
        <p class="mb-4 text-sm font-medium text-muted-foreground">Popular Pages</p>
        <div class="flex flex-wrap justify-center gap-2">
          <Button as-child variant="link" size="sm">
            <RouterLink to="/about">About Us</RouterLink>
          </Button>
          <Button as-child variant="link" size="sm">
            <RouterLink to="/services">Services</RouterLink>
          </Button>
          <Button as-child variant="link" size="sm">
            <RouterLink to="/pricing">Pricing</RouterLink>
          </Button>
          <Button as-child variant="link" size="sm">
            <RouterLink to="/contact">Contact</RouterLink>
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.delay-1000 {
  animation-delay: 1s;
}
</style>
