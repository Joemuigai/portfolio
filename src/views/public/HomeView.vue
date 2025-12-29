<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Code, Layers, Rocket, Shield, Sparkles, Zap } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const features = [
  {
    name: 'TypeScript First',
    description: 'Built with TypeScript for better developer experience and type safety.',
    icon: Code,
  },
  {
    name: 'Modern Stack',
    description: 'Vue 3, Vite, Pinia, and TanStack Query for optimal performance.',
    icon: Zap,
  },
  {
    name: 'Beautiful UI',
    description: 'shadcn-vue components with Tailwind CSS for stunning interfaces.',
    icon: Sparkles,
  },
  {
    name: 'Enterprise Security',
    description: 'JWT authentication, RBAC, and security best practices built-in.',
    icon: Shield,
  },
  {
    name: 'Scalable Architecture',
    description: 'Feature-based structure designed for large-scale applications.',
    icon: Layers,
  },
  {
    name: 'Production Ready',
    description: 'Testing, error monitoring, and CI/CD configurations included.',
    icon: Rocket,
  },
]

const stats = [
  { label: 'Components', value: '50+' },
  { label: 'TypeScript Coverage', value: '100%' },
  { label: 'Bundle Size', value: '<100KB' },
  { label: 'Lighthouse Score', value: '95+' },
]
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
      <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Build Enterprise Apps
            <span class="text-primary">Faster</span>
          </h1>
          <p class="mt-6 text-lg leading-8 text-muted-foreground">
            A production-ready Vue 3 starter template with everything you need to build modern,
            scalable web applications. TypeScript, Tailwind, and best practices included.
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-4">
            <Button as-child size="lg">
              <RouterLink to="/register">
                Get Started
                <ArrowRight class="ml-2 h-4 w-4" />
              </RouterLink>
            </Button>
            <Button as-child variant="outline" size="lg">
              <RouterLink to="/about">About Us</RouterLink>
            </Button>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="border-y border-border bg-muted/30">
      <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <dl class="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <dt class="text-sm font-medium text-muted-foreground">{{ stat.label }}</dt>
            <dd class="mt-1 text-3xl font-bold tracking-tight text-foreground">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything You Need
          </h2>
          <p class="mt-4 text-lg text-muted-foreground">
            A complete toolkit for building modern web applications with confidence.
          </p>
        </div>

        <div
          class="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-3"
        >
          <Card
            v-for="feature in features"
            :key="feature.name"
            class="group hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <div
                class="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              >
                <component :is="feature.icon" class="h-5 w-5" />
              </div>
              <CardTitle>{{ feature.name }}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{{ feature.description }}</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-primary">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div class="text-center">
          <h2 class="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to Get Started?
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
            Join thousands of developers building amazing applications with Vue Starter.
          </p>
          <div class="mt-8 flex justify-center gap-4">
            <Button as-child size="lg" variant="secondary">
              <RouterLink to="/register">Start Building</RouterLink>
            </Button>
            <Button
              as-child
              size="lg"
              variant="outline"
              class="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <RouterLink to="/pricing">View Pricing</RouterLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
