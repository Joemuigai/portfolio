<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store built with Nuxt 3.',
    tags: ['Nuxt', 'Supabase', 'Stripe'],
  },
  {
    title: 'Task Management API',
    description: 'RESTful API for team collaboration tools.',
    tags: ['NestJS', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Portfolio OS',
    description: 'This very website! Windows 11 inspired interface.',
    tags: ['Vue 3', 'Pinia', 'Tailwind'],
  },
]
</script>

<template>
  <div class="h-full w-full p-6 bg-slate-50 dark:bg-slate-900 overflow-y-auto">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card
        v-for="project in projects"
        :key="project.title"
        class="hover:shadow-lg transition-shadow cursor-pointer"
      >
        <CardHeader>
          <CardTitle>{{ project.title }}</CardTitle>
          <CardDescription>{{ project.description }}</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex gap-2">
            <Badge v-for="tag in project.tags" :key="tag" variant="secondary">{{ tag }}</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
