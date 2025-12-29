<script setup lang="ts">
import { Code, Server, Shield, Zap, Database, Cloud } from 'lucide-vue-next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const services = [
  {
    name: 'Frontend Development',
    description: 'Build beautiful, responsive user interfaces with Vue 3, TypeScript, and modern best practices.',
    icon: Code,
    features: ['Vue 3 + Composition API', 'TypeScript', 'Tailwind CSS', 'Component Libraries'],
  },
  {
    name: 'Backend Integration',
    description: 'Seamlessly connect to any backend API with our robust data fetching layer.',
    icon: Server,
    features: ['REST API Support', 'GraphQL Ready', 'Real-time Updates', 'Offline Support'],
  },
  {
    name: 'Authentication',
    description: 'Enterprise-grade security with JWT tokens, role-based access, and more.',
    icon: Shield,
    features: ['JWT Authentication', 'RBAC', 'Encrypted Storage', 'OAuth Support'],
  },
  {
    name: 'Performance',
    description: 'Optimized for speed with code splitting, lazy loading, and caching strategies.',
    icon: Zap,
    features: ['Code Splitting', 'Image Optimization', 'CDN Ready', 'PWA Support'],
  },
  {
    name: 'State Management',
    description: 'Powerful and simple state management with Pinia and TanStack Query.',
    icon: Database,
    features: ['Pinia Stores', 'Query Caching', 'Optimistic Updates', 'Persistence'],
  },
  {
    name: 'Deployment',
    description: 'Deploy anywhere with Docker, CI/CD pipelines, and cloud-ready configurations.',
    icon: Cloud,
    features: ['Docker Support', 'GitHub Actions', 'Vercel/Netlify', 'Preview Deploys'],
  },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-muted/30">
      <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Services
          </h1>
          <p class="mt-6 text-lg leading-8 text-muted-foreground">
            Everything you need to build, ship, and scale your web applications.
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card v-for="service in services" :key="service.name" class="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <component :is="service.icon" class="h-6 w-6" />
              </div>
              <CardTitle>{{ service.name }}</CardTitle>
              <CardDescription>{{ service.description }}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul class="space-y-2">
                <li
                  v-for="feature in service.features"
                  :key="feature"
                  class="flex items-center text-sm text-muted-foreground"
                >
                  <span class="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
                  {{ feature }}
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  </div>
</template>
