<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Check } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

const billingCycle = ref<'monthly' | 'yearly'>('monthly')

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for side projects and learning.',
    price: { monthly: 0, yearly: 0 },
    features: [
      'All core components',
      'Basic authentication',
      'Community support',
      'MIT License',
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    name: 'Pro',
    description: 'For professional developers and small teams.',
    price: { monthly: 29, yearly: 290 },
    features: [
      'Everything in Starter',
      'Advanced components',
      'Priority support',
      'Premium templates',
      'API integrations',
      'Analytics dashboard',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with custom needs.',
    price: { monthly: 99, yearly: 990 },
    features: [
      'Everything in Pro',
      'Dedicated support',
      'Custom branding',
      'SSO/SAML',
      'SLA guarantee',
      'Onboarding assistance',
      'Priority feature requests',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const getPrice = (plan: typeof plans[0]) => {
  return billingCycle.value === 'monthly' ? plan.price.monthly : plan.price.yearly
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-muted/30">
      <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Simple, Transparent Pricing
          </h1>
          <p class="mt-6 text-lg leading-8 text-muted-foreground">
            Choose the plan that's right for you. Upgrade or downgrade anytime.
          </p>

          <!-- Billing Toggle -->
          <div class="mt-8 flex items-center justify-center gap-4">
            <span
              class="text-sm font-medium"
              :class="billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'"
            >
              Monthly
            </span>
            <button
              class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              role="switch"
              :aria-checked="billingCycle === 'yearly'"
              @click="billingCycle = billingCycle === 'monthly' ? 'yearly' : 'monthly'"
            >
              <span
                class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-primary shadow ring-0 transition-transform"
                :class="billingCycle === 'yearly' ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
            <span
              class="text-sm font-medium"
              :class="billingCycle === 'yearly' ? 'text-foreground' : 'text-muted-foreground'"
            >
              Yearly
              <span class="ml-1 text-xs text-primary">(Save 20%)</span>
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Cards -->
    <section class="py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <Card
            v-for="plan in plans"
            :key="plan.name"
            class="relative flex flex-col"
            :class="plan.popular ? 'border-primary shadow-lg' : ''"
          >
            <div
              v-if="plan.popular"
              class="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground"
            >
              Most Popular
            </div>

            <CardHeader>
              <CardTitle>{{ plan.name }}</CardTitle>
              <CardDescription>{{ plan.description }}</CardDescription>
            </CardHeader>

            <CardContent class="flex-1">
              <div class="mb-6">
                <span class="text-4xl font-bold text-foreground">
                  ${{ getPrice(plan) }}
                </span>
                <span class="text-muted-foreground">
                  /{{ billingCycle === 'monthly' ? 'month' : 'year' }}
                </span>
              </div>

              <ul class="space-y-3">
                <li
                  v-for="feature in plan.features"
                  :key="feature"
                  class="flex items-center text-sm text-muted-foreground"
                >
                  <Check class="mr-2 h-4 w-4 text-primary shrink-0" />
                  {{ feature }}
                </li>
              </ul>
            </CardContent>

            <CardFooter>
              <Button
                as-child
                class="w-full"
                :variant="plan.popular ? 'default' : 'outline'"
              >
                <RouterLink to="/register">{{ plan.cta }}</RouterLink>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  </div>
</template>
