<script setup lang="ts">
import { Users, DollarSign, Activity, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-vue-next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/composables/useAuth'

const { user } = useAuth()

const stats = [
  {
    name: 'Total Users',
    value: '2,543',
    change: '+12.5%',
    trend: 'up',
    icon: Users,
  },
  {
    name: 'Revenue',
    value: '$45,231',
    change: '+8.2%',
    trend: 'up',
    icon: DollarSign,
  },
  {
    name: 'Active Sessions',
    value: '1,234',
    change: '-3.1%',
    trend: 'down',
    icon: Activity,
  },
  {
    name: 'Conversion Rate',
    value: '3.2%',
    change: '+0.4%',
    trend: 'up',
    icon: TrendingUp,
  },
]

const recentActivity = [
  { id: 1, user: 'John Doe', action: 'Created a new project', time: '2 min ago' },
  { id: 2, user: 'Jane Smith', action: 'Updated profile settings', time: '5 min ago' },
  { id: 3, user: 'Bob Wilson', action: 'Uploaded a document', time: '10 min ago' },
  { id: 4, user: 'Alice Brown', action: 'Completed a task', time: '15 min ago' },
  { id: 5, user: 'Charlie Davis', action: 'Left a comment', time: '20 min ago' },
]
</script>

<template>
  <div class="space-y-6">
    <!-- Welcome -->
    <div>
      <h1 class="text-3xl font-bold text-foreground">
        Welcome back, {{ user?.name || 'User' }}!
      </h1>
      <p class="mt-1 text-muted-foreground">
        Here's what's happening with your account today.
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card v-for="stat in stats" :key="stat.name">
        <CardHeader class="flex flex-row items-center justify-between pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">
            {{ stat.name }}
          </CardTitle>
          <component :is="stat.icon" class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-foreground">{{ stat.value }}</div>
          <p class="mt-1 flex items-center text-xs">
            <span
              class="flex items-center"
              :class="stat.trend === 'up' ? 'text-green-600' : 'text-red-600'"
            >
              <ArrowUpRight v-if="stat.trend === 'up'" class="mr-1 h-3 w-3" />
              <ArrowDownRight v-else class="mr-1 h-3 w-3" />
              {{ stat.change }}
            </span>
            <span class="ml-1 text-muted-foreground">from last month</span>
          </p>
        </CardContent>
      </Card>
    </div>

    <!-- Activity & Charts -->
    <div class="grid gap-6 lg:grid-cols-2">
      <!-- Recent Activity -->
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest actions from your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div
              v-for="activity in recentActivity"
              :key="activity.id"
              class="flex items-center gap-4"
            >
              <div class="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span class="text-sm font-medium">
                  {{ activity.user.charAt(0) }}
                </span>
              </div>
              <div class="flex-1 space-y-1">
                <p class="text-sm font-medium text-foreground">
                  {{ activity.user }}
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ activity.action }}
                </p>
              </div>
              <p class="text-xs text-muted-foreground">
                {{ activity.time }}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Chart placeholder -->
      <Card>
        <CardHeader>
          <CardTitle>Analytics Overview</CardTitle>
          <CardDescription>Your performance this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex h-[300px] items-center justify-center rounded-lg bg-muted">
            <p class="text-muted-foreground">Chart placeholder</p>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
