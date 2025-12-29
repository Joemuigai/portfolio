<script setup lang="ts">
import { ref } from 'vue'
import { Camera, Mail, User as UserIcon } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/composables/useAuth'
import { toast } from 'vue-sonner'

const { user } = useAuth()

const isEditing = ref(false)
const isSaving = ref(false)

const formData = ref({
  name: user.value?.name || '',
  email: user.value?.email || '',
})

async function handleSave() {
  isSaving.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    toast.success('Profile updated!', {
      description: 'Your changes have been saved.',
    })

    isEditing.value = false
  } catch {
    toast.error('Failed to update profile')
  } finally {
    isSaving.value = false
  }
}

function handleCancel() {
  formData.value = {
    name: user.value?.name || '',
    email: user.value?.email || '',
  }
  isEditing.value = false
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">Profile</h1>
      <p class="mt-1 text-muted-foreground">
        Manage your account settings and preferences.
      </p>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <!-- Profile Card -->
      <Card class="lg:col-span-1">
        <CardContent class="pt-6">
          <div class="text-center">
            <div class="relative mx-auto h-24 w-24">
              <div class="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-primary-foreground text-3xl font-bold">
                {{ user?.name?.charAt(0).toUpperCase() || 'U' }}
              </div>
              <button class="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-background border border-border shadow-sm hover:bg-accent">
                <Camera class="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            <h2 class="mt-4 text-xl font-semibold text-foreground">
              {{ user?.name || 'User' }}
            </h2>
            <p class="text-sm text-muted-foreground">
              {{ user?.email || 'user@example.com' }}
            </p>
            <p class="mt-2 text-xs text-muted-foreground capitalize">
              {{ user?.role || 'User' }}
            </p>
          </div>
        </CardContent>
      </Card>

      <!-- Edit Form -->
      <Card class="lg:col-span-2">
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </div>
            <Button
              v-if="!isEditing"
              variant="outline"
              @click="isEditing = true"
            >
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form class="space-y-4" @submit.prevent="handleSave">
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <Label for="name">
                  <UserIcon class="mr-2 inline-block h-4 w-4" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  v-model="formData.name"
                  :disabled="!isEditing"
                  class="mt-1"
                />
              </div>
              <div>
                <Label for="email">
                  <Mail class="mr-2 inline-block h-4 w-4" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  :disabled="!isEditing"
                  class="mt-1"
                />
              </div>
            </div>

            <div v-if="isEditing" class="flex gap-2 pt-4">
              <Button type="submit" :disabled="isSaving">
                {{ isSaving ? 'Saving...' : 'Save Changes' }}
              </Button>
              <Button
                type="button"
                variant="outline"
                @click="handleCancel"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
