<script setup lang="ts">
import { Github, Linkedin, Twitter } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const currentYear = new Date().getFullYear()

const navigation = {
  product: [
    { name: 'Features', href: '/services' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Documentation', href: '#' },
    { name: 'API Reference', href: '#' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
  social: [
    { name: 'GitHub', href: '#', icon: Github },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
  ],
}
</script>

<template>
  <footer class="border-t border-border bg-muted/30 min-h-[300px]">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div class="xl:grid xl:grid-cols-3 xl:gap-8">
        <!-- Brand -->
        <div class="space-y-4">
          <RouterLink to="/" class="text-xl font-bold text-foreground"> VueStarter </RouterLink>
          <p class="text-sm text-muted-foreground max-w-xs">
            A production-ready Vue 3 enterprise starter template for building modern web
            applications.
          </p>
          <div class="flex space-x-4">
            <a
              v-for="item in navigation.social"
              :key="item.name"
              :href="item.href"
              :aria-label="item.name"
              :title="item.name"
              class="text-muted-foreground hover:text-foreground transition-colors"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span class="sr-only">{{ item.name }}</span>
              <component :is="item.icon" class="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Navigation -->
        <div class="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
          <div class="md:grid md:grid-cols-2 md:gap-8">
            <div>
              <h3 class="text-sm font-semibold text-foreground">Product</h3>
              <ul class="mt-4 space-y-3">
                <li v-for="item in navigation.product" :key="item.name">
                  <RouterLink
                    :to="item.href"
                    class="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {{ item.name }}
                  </RouterLink>
                </li>
              </ul>
            </div>
            <div class="mt-10 md:mt-0">
              <h3 class="text-sm font-semibold text-foreground">Company</h3>
              <ul class="mt-4 space-y-3">
                <li v-for="item in navigation.company" :key="item.name">
                  <RouterLink
                    :to="item.href"
                    class="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {{ item.name }}
                  </RouterLink>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h3 class="text-sm font-semibold text-foreground">Legal</h3>
            <ul class="mt-4 space-y-3">
              <li v-for="item in navigation.legal" :key="item.name">
                <RouterLink
                  :to="item.href"
                  class="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {{ item.name }}
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="mt-12 border-t border-border pt-8">
        <p class="text-sm text-muted-foreground text-center">
          &copy; {{ currentYear }} VueStarter. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
