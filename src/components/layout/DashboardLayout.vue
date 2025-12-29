<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useAuth } from '@/composables/useAuth'
import { useTheme } from '@/composables/useTheme'
import {
  Bell,
  ChevronLeft,
  LayoutDashboard,
  LogOut,
  Menu,
  Monitor,
  Moon,
  Settings,
  Sun,
  User,
} from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
const { user, logout } = useAuth()
const { mode, setTheme } = useTheme()

const sidebarCollapsed = ref(false)
const mobileOpen = ref(false)

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

const isActive = (href: string) => route.path === href

const themeIcon = computed(() => {
  if (mode.value === 'dark') return Moon
  if (mode.value === 'light') return Sun
  return Monitor
})

async function handleLogout() {
  await logout()
}
</script>

<template>
  <div class="flex min-h-screen bg-muted/30">
    <!-- Desktop Sidebar -->
    <aside
      class="hidden lg:flex lg:flex-col border-r border-border bg-card transition-all duration-300"
      :class="sidebarCollapsed ? 'w-16' : 'w-64'"
    >
      <!-- Logo -->
      <div class="flex h-16 items-center justify-between border-b border-border px-4">
        <RouterLink
          v-if="!sidebarCollapsed"
          to="/dashboard"
          class="text-lg font-bold text-foreground"
        >
          VueStarter
        </RouterLink>
        <Button variant="ghost" size="icon" @click="sidebarCollapsed = !sidebarCollapsed">
          <ChevronLeft
            class="h-5 w-5 transition-transform"
            :class="{ 'rotate-180': sidebarCollapsed }"
          />
        </Button>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 space-y-1 p-2">
        <RouterLink
          v-for="item in navigation"
          :key="item.name"
          :to="item.href"
          class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors"
          :class="
            isActive(item.href)
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
          "
        >
          <component :is="item.icon" class="h-5 w-5 shrink-0" />
          <span v-if="!sidebarCollapsed">{{ item.name }}</span>
        </RouterLink>
      </nav>

      <!-- User section -->
      <div class="border-t border-border p-2">
        <button
          class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          @click="handleLogout"
        >
          <LogOut class="h-5 w-5 shrink-0" />
          <span v-if="!sidebarCollapsed">Logout</span>
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <div class="flex flex-1 flex-col">
      <!-- Top header -->
      <header
        class="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-background px-4 lg:px-6"
      >
        <!-- Mobile menu trigger -->
        <Sheet v-model:open="mobileOpen">
          <SheetTrigger as-child>
            <Button variant="ghost" size="icon" class="lg:hidden">
              <Menu class="h-6 w-6" />
              <span class="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" class="w-64 p-0">
            <div class="flex h-16 items-center border-b border-border px-4">
              <RouterLink to="/dashboard" class="text-lg font-bold text-foreground">
                VueStarter
              </RouterLink>
            </div>
            <nav class="space-y-1 p-2">
              <RouterLink
                v-for="item in navigation"
                :key="item.name"
                :to="item.href"
                class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors"
                :class="
                  isActive(item.href)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                "
                @click="mobileOpen = false"
              >
                <component :is="item.icon" class="h-5 w-5" />
                {{ item.name }}
              </RouterLink>
            </nav>
          </SheetContent>
        </Sheet>

        <div class="flex-1" />

        <!-- Right side actions -->
        <div class="flex items-center gap-2">
          <!-- Notifications -->
          <Button variant="ghost" size="icon">
            <Bell class="h-5 w-5" />
            <span class="sr-only">Notifications</span>
          </Button>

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
                <Sun class="mr-2 h-4 w-4" /> Light
              </DropdownMenuItem>
              <DropdownMenuItem @click="setTheme('dark')">
                <Moon class="mr-2 h-4 w-4" /> Dark
              </DropdownMenuItem>
              <DropdownMenuItem @click="setTheme('auto')">
                <Monitor class="mr-2 h-4 w-4" /> System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <!-- User menu -->
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <Button variant="ghost" class="gap-2">
                <div class="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                  <span class="text-sm font-medium text-primary-foreground">
                    {{ user?.name?.charAt(0).toUpperCase() || 'U' }}
                  </span>
                </div>
                <span class="hidden sm:inline-block">{{ user?.name || 'User' }}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" class="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem as-child>
                <RouterLink to="/dashboard/profile" class="flex items-center">
                  <User class="mr-2 h-4 w-4" /> Profile
                </RouterLink>
              </DropdownMenuItem>
              <DropdownMenuItem as-child>
                <RouterLink to="/dashboard/settings" class="flex items-center">
                  <Settings class="mr-2 h-4 w-4" /> Settings
                </RouterLink>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem class="text-destructive" @click="handleLogout">
                <LogOut class="mr-2 h-4 w-4" /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-4 lg:p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
