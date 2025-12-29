<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Eye, EyeOff, UserPlus } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { registerSchema, type RegisterFormData } from '@/schemas/auth'
import { useAuth } from '@/composables/useAuth'
import { toast } from 'vue-sonner'

const router = useRouter()
const { register, isLoading, error, clearError } = useAuth()

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const { defineField, handleSubmit, errors } = useForm<RegisterFormData>({
  validationSchema: toTypedSchema(registerSchema),
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')
const [passwordConfirmation, passwordConfirmationAttrs] = defineField('passwordConfirmation')

const onSubmit = handleSubmit(async (values) => {
  clearError()

  try {
    await register(values)

    toast.success('Account created!', {
      description: 'Welcome to VueStarter. Your account is ready.',
    })

    router.push('/dashboard')
  } catch {
    toast.error('Registration failed', {
      description: error.value || 'Please try again.',
    })
  }
})
</script>

<template>
  <Card>
    <CardHeader class="text-center">
      <RouterLink to="/" class="mx-auto mb-4 text-2xl font-bold text-foreground">
        VueStarter
      </RouterLink>
      <CardTitle>Create an account</CardTitle>
      <CardDescription>Enter your details to get started</CardDescription>
    </CardHeader>

    <CardContent>
      <form class="space-y-4" @submit="onSubmit">
        <div>
          <Label for="name">Name</Label>
          <Input
            id="name"
            v-model="name"
            v-bind="nameAttrs"
            placeholder="John Doe"
            class="mt-1"
            :class="{ 'border-destructive': errors.name }"
          />
          <p v-if="errors.name" class="mt-1 text-sm text-destructive">
            {{ errors.name }}
          </p>
        </div>

        <div>
          <Label for="email">Email</Label>
          <Input
            id="email"
            v-model="email"
            v-bind="emailAttrs"
            type="email"
            placeholder="you@example.com"
            class="mt-1"
            :class="{ 'border-destructive': errors.email }"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-destructive">
            {{ errors.email }}
          </p>
        </div>

        <div>
          <Label for="password">Password</Label>
          <div class="relative mt-1">
            <Input
              id="password"
              v-model="password"
              v-bind="passwordAttrs"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="pr-10"
              :class="{ 'border-destructive': errors.password }"
            />
            <button
              type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              @click="showPassword = !showPassword"
            >
              <Eye v-if="!showPassword" class="h-4 w-4" />
              <EyeOff v-else class="h-4 w-4" />
            </button>
          </div>
          <p v-if="errors.password" class="mt-1 text-sm text-destructive">
            {{ errors.password }}
          </p>
        </div>

        <div>
          <Label for="passwordConfirmation">Confirm Password</Label>
          <div class="relative mt-1">
            <Input
              id="passwordConfirmation"
              v-model="passwordConfirmation"
              v-bind="passwordConfirmationAttrs"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="pr-10"
              :class="{ 'border-destructive': errors.passwordConfirmation }"
            />
            <button
              type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <Eye v-if="!showConfirmPassword" class="h-4 w-4" />
              <EyeOff v-else class="h-4 w-4" />
            </button>
          </div>
          <p v-if="errors.passwordConfirmation" class="mt-1 text-sm text-destructive">
            {{ errors.passwordConfirmation }}
          </p>
        </div>

        <Button type="submit" class="w-full" :disabled="isLoading">
          <UserPlus class="mr-2 h-4 w-4" />
          {{ isLoading ? 'Creating account...' : 'Create account' }}
        </Button>
      </form>
    </CardContent>

    <CardFooter class="justify-center">
      <p class="text-sm text-muted-foreground">
        Already have an account?
        <RouterLink to="/login" class="text-primary hover:underline">
          Sign in
        </RouterLink>
      </p>
    </CardFooter>
  </Card>
</template>
