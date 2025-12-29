<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Toaster } from '@/components/ui/sonner'
import { PublicLayout, AuthLayout, DashboardLayout } from '@/components/layout'
import type { RouteMeta } from '@/types/router'

const route = useRoute()

const layout = computed(() => {
  const meta = route.meta as RouteMeta
  switch (meta.layout) {
    case 'auth':
      return AuthLayout
    case 'dashboard':
      return DashboardLayout
    case 'public':
    default:
      return PublicLayout
  }
})
</script>

<template>
  <component :is="layout">
    <template #default>
      <RouterView />
    </template>
  </component>
  <Toaster />
</template>
