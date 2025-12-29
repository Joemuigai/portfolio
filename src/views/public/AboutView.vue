<script setup lang="ts">
import { Users, Target, Award, Lightbulb } from 'lucide-vue-next'
import { Card, CardContent } from '@/components/ui/card'

const values = [
  {
    name: 'Innovation',
    description: 'We constantly push the boundaries of what\'s possible with modern web technologies.',
    icon: Lightbulb,
  },
  {
    name: 'Quality',
    description: 'Every line of code is crafted with attention to detail and best practices.',
    icon: Award,
  },
  {
    name: 'Community',
    description: 'We believe in open source and giving back to the developer community.',
    icon: Users,
  },
  {
    name: 'Purpose',
    description: 'Our mission is to help developers build better applications faster.',
    icon: Target,
  },
]

const team = [
  { name: 'Alex Johnson', role: 'Founder & CEO', image: 'https://i.pravatar.cc/300?img=1' },
  { name: 'Sarah Chen', role: 'Lead Developer', image: 'https://i.pravatar.cc/300?img=5' },
  { name: 'Michael Brown', role: 'UX Designer', image: 'https://i.pravatar.cc/300?img=3' },
  { name: 'Emily Davis', role: 'DevOps Engineer', image: 'https://i.pravatar.cc/300?img=9' },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-muted/30">
      <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            About Us
          </h1>
          <p class="mt-6 text-lg leading-8 text-muted-foreground">
            We're a team of passionate developers building tools that help other developers
            create amazing applications.
          </p>
        </div>
      </div>
    </section>

    <!-- Story Section -->
    <section class="py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto grid max-w-2xl grid-cols-1 gap-x-16 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div>
            <h2 class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Story
            </h2>
            <p class="mt-6 text-lg leading-8 text-muted-foreground">
              Vue Starter was born out of frustration. Every new project meant setting up
              the same boilerplate code, configuring the same tools, and making the same
              architectural decisions.
            </p>
            <p class="mt-4 text-lg leading-8 text-muted-foreground">
              We created this starter template to solve that problem. It includes everything
              we've learned from building enterprise applications, packaged into a ready-to-use
              foundation that lets you focus on what matters: building great products.
            </p>
          </div>
          <div class="flex items-center justify-center">
            <div class="aspect-video w-full max-w-md rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <span class="text-4xl">🚀</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="bg-muted/30 py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Values
          </h2>
          <p class="mt-4 text-lg text-muted-foreground">
            The principles that guide everything we do.
          </p>
        </div>

        <div class="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card v-for="value in values" :key="value.name">
            <CardContent class="pt-6 text-center">
              <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <component :is="value.icon" class="h-6 w-6" />
              </div>
              <h3 class="text-lg font-semibold text-foreground">{{ value.name }}</h3>
              <p class="mt-2 text-sm text-muted-foreground">{{ value.description }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Meet the Team
          </h2>
          <p class="mt-4 text-lg text-muted-foreground">
            The people behind Vue Starter.
          </p>
        </div>

        <ul class="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="person in team" :key="person.name" class="text-center">
            <img
              :src="person.image"
              :alt="person.name"
              class="mx-auto h-24 w-24 rounded-full object-cover"
            />
            <h3 class="mt-4 text-base font-semibold text-foreground">{{ person.name }}</h3>
            <p class="text-sm text-muted-foreground">{{ person.role }}</p>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
