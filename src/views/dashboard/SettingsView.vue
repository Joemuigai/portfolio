<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { useTheme } from '@/composables/useTheme'
import { Bell, Palette, Shield } from 'lucide-vue-next'
import { ref } from 'vue'
import { toast } from 'vue-sonner'

const { mode, setTheme } = useTheme()

const notifications = ref({
  email: true,
  push: false,
  marketing: false,
})

const privacy = ref({
  profilePublic: true,
  showEmail: false,
  allowAnalytics: true,
})

function saveSettings() {
  toast.success('Settings saved!', {
    description: 'Your preferences have been updated.',
  })
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">Settings</h1>
      <p class="mt-1 text-muted-foreground">Manage your application preferences.</p>
    </div>

    <div class="grid gap-6">
      <!-- Appearance -->
      <Card>
        <CardHeader>
          <div class="flex items-center gap-2">
            <Palette class="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look and feel</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div>
              <Label class="text-base">Theme</Label>
              <p class="text-sm text-muted-foreground mb-3">Select your preferred theme</p>
              <div class="flex gap-2">
                <Button
                  variant="outline"
                  :class="{ 'border-primary bg-primary/10': mode === 'light' }"
                  @click="setTheme('light')"
                >
                  Light
                </Button>
                <Button
                  variant="outline"
                  :class="{ 'border-primary bg-primary/10': mode === 'dark' }"
                  @click="setTheme('dark')"
                >
                  Dark
                </Button>
                <Button
                  variant="outline"
                  :class="{ 'border-primary bg-primary/10': mode === 'auto' }"
                  @click="setTheme('auto')"
                >
                  System
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Notifications -->
      <Card>
        <CardHeader>
          <div class="flex items-center gap-2">
            <Bell class="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Manage how you receive notifications</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <Label class="text-base">Email Notifications</Label>
                <p class="text-sm text-muted-foreground">Receive notifications via email</p>
              </div>
              <button
                class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                :class="notifications.email ? 'bg-primary' : 'bg-muted'"
                role="switch"
                :aria-checked="notifications.email"
                @click="notifications.email = !notifications.email"
              >
                <span
                  class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition-transform"
                  :class="notifications.email ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <Label class="text-base">Push Notifications</Label>
                <p class="text-sm text-muted-foreground">
                  Receive push notifications in your browser
                </p>
              </div>
              <button
                class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                :class="notifications.push ? 'bg-primary' : 'bg-muted'"
                role="switch"
                :aria-checked="notifications.push"
                @click="notifications.push = !notifications.push"
              >
                <span
                  class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition-transform"
                  :class="notifications.push ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <Label class="text-base">Marketing Emails</Label>
                <p class="text-sm text-muted-foreground">Receive updates about new features</p>
              </div>
              <button
                class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                :class="notifications.marketing ? 'bg-primary' : 'bg-muted'"
                role="switch"
                :aria-checked="notifications.marketing"
                @click="notifications.marketing = !notifications.marketing"
              >
                <span
                  class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition-transform"
                  :class="notifications.marketing ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Privacy -->
      <Card>
        <CardHeader>
          <div class="flex items-center gap-2">
            <Shield class="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle>Privacy</CardTitle>
              <CardDescription>Control your privacy settings</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <Label class="text-base">Public Profile</Label>
                <p class="text-sm text-muted-foreground">Make your profile visible to others</p>
              </div>
              <button
                class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                :class="privacy.profilePublic ? 'bg-primary' : 'bg-muted'"
                role="switch"
                :aria-checked="privacy.profilePublic"
                @click="privacy.profilePublic = !privacy.profilePublic"
              >
                <span
                  class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition-transform"
                  :class="privacy.profilePublic ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <Label class="text-base">Usage Analytics</Label>
                <p class="text-sm text-muted-foreground">Help us improve by sharing usage data</p>
              </div>
              <button
                class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                :class="privacy.allowAnalytics ? 'bg-primary' : 'bg-muted'"
                role="switch"
                :aria-checked="privacy.allowAnalytics"
                @click="privacy.allowAnalytics = !privacy.allowAnalytics"
              >
                <span
                  class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition-transform"
                  :class="privacy.allowAnalytics ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Save Button -->
      <div class="flex justify-end">
        <Button @click="saveSettings">Save Settings</Button>
      </div>
    </div>
  </div>
</template>
