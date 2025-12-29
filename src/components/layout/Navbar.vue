<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/composables/useAuth'
import { useTheme } from '@/composables/useTheme'
import { Menu, Monitor, Moon, Sun, X } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const { mode, setTheme } = useTheme()
const { isAuthenticated } = useAuth()

const mobileMenuOpen = ref(false)

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact', href: '/contact' },
]

const isActive = (href: string) => {
  if (href === '/') return route.path === '/'
  return route.path.startsWith(href)
}

const themeIcon = computed(() => {
  if (mode.value === 'dark') return Moon
  if (mode.value === 'light') return Sun
  return Monitor
})
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full h-16 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
  >
    <nav class="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo -->
      <div class="flex lg:flex-1">
        <RouterLink to="/" class="-m-1.5 p-1.5">
          <span class="text-xl font-bold text-foreground">VueStarter</span>
        </RouterLink>
      </div>

      <!-- Mobile menu button -->
      <div class="flex lg:hidden">
        <Button variant="ghost" size="icon" @click="mobileMenuOpen = !mobileMenuOpen">
          <span class="sr-only">Toggle menu</span>
          <Menu v-if="!mobileMenuOpen" class="h-6 w-6" />
          <X v-else class="h-6 w-6" />
        </Button>
      </div>

      <!-- Desktop navigation -->
      <div class="hidden lg:flex lg:gap-x-8">
        <RouterLink
          v-for="item in navigation"
          :key="item.name"
          :to="item.href"
          class="text-sm font-medium transition-colors hover:text-primary"
          :class="isActive(item.href) ? 'text-primary' : 'text-muted-foreground'"
        >
          {{ item.name }}
        </RouterLink>
      </div>

      <!-- Right side actions -->
      <div class="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
        <!-- Theme toggle -->
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="ghost" size="icon">
              <component :is="themeIcon" class="h-5 w-5" />
              <span class="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem @click="setTheme('light')">
              <Sun class="mr-2 h-4 w-4" />
              Light
            </DropdownMenuItem>
            <DropdownMenuItem @click="setTheme('dark')">
              <Moon class="mr-2 h-4 w-4" />
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem @click="setTheme('auto')">
              <Monitor class="mr-2 h-4 w-4" />
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <!-- Auth buttons -->
        <template v-if="isAuthenticated">
          <Button as-child variant="ghost">
            <RouterLink to="/dashboard">Dashboard</RouterLink>
          </Button>
        </template>
        <template v-else>
          <Button as-child variant="ghost">
            <RouterLink to="/login">Log in</RouterLink>
          </Button>
          <Button as-child>
            <RouterLink to="/register">Get Started</RouterLink>
          </Button>
        </template>
      </div>
    </nav>

    <!-- Mobile menu -->
    <div v-show="mobileMenuOpen" class="lg:hidden">
      <div class="space-y-1 px-4 pb-3 pt-2">
        <RouterLink
          v-for="item in navigation"
          :key="item.name"
          :to="item.href"
          class="block rounded-md px-3 py-2 text-base font-medium"
          :class="
            isActive(item.href)
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground hover:bg-accent'
          "
          @click="mobileMenuOpen = false"
        >
          {{ item.name }}
        </RouterLink>
        <div class="mt-4 flex flex-col gap-2 border-t border-border pt-4">
          <template v-if="isAuthenticated">
            <Button as-child class="w-full">
              <RouterLink to="/dashboard" @click="mobileMenuOpen = false">Dashboard</RouterLink>
            </Button>
          </template>
          <template v-else>
            <Button as-child variant="outline" class="w-full">
              <RouterLink to="/login" @click="mobileMenuOpen = false">Log in</RouterLink>
            </Button>
            <Button as-child class="w-full">
              <RouterLink to="/register" @click="mobileMenuOpen = false">Get Started</RouterLink>
            </Button>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>
