<script setup lang="ts">
import { AuthLayout, BlankLayout, DashboardLayout, PublicLayout } from '@/components/layout'
import { Toaster } from '@/components/ui/sonner'
import type { RouteMeta } from '@/types/router'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const layout = computed(() => {
  const meta = route.meta as RouteMeta
  switch (meta.layout) {
    case 'auth':
      return AuthLayout
    case 'dashboard':
      return DashboardLayout
    case 'blank':
      return BlankLayout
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
  <Toaster position="top-right" :toast-options="{ style: { zIndex: 99999 } }" />
</template>
