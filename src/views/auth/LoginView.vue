<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Eye, EyeOff, LogIn } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { loginSchema, type LoginFormData } from '@/schemas/auth'
import { useAuth } from '@/composables/useAuth'
import { toast } from 'vue-sonner'

const router = useRouter()
const route = useRoute()
const { login, isLoading, error, clearError } = useAuth()

const showPassword = ref(false)

const { defineField, handleSubmit, errors } = useForm<LoginFormData>({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    email: '',
    password: '',
    remember: false,
  },
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')
const [remember, rememberAttrs] = defineField('remember')

const onSubmit = handleSubmit(async (values) => {
  clearError()

  try {
    await login(values)

    toast.success('Welcome back!', {
      description: 'You have successfully logged in.',
    })

    // Redirect to intended route or dashboard
    const redirect = route.query.redirect as string || '/dashboard'
    router.push(redirect)
  } catch {
    toast.error('Login failed', {
      description: error.value || 'Please check your credentials.',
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
      <CardTitle>Welcome back</CardTitle>
      <CardDescription>Enter your credentials to access your account</CardDescription>
    </CardHeader>

    <CardContent>
      <form class="space-y-4" @submit="onSubmit">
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
          <div class="flex items-center justify-between">
            <Label for="password">Password</Label>
            <RouterLink
              to="/forgot-password"
              class="text-sm text-primary hover:underline"
            >
              Forgot password?
            </RouterLink>
          </div>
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

        <div class="flex items-center gap-2">
          <input
            id="remember"
            v-model="remember"
            v-bind="rememberAttrs"
            type="checkbox"
            class="h-4 w-4 rounded border-input text-primary focus:ring-primary"
          />
          <Label for="remember" class="text-sm font-normal">Remember me</Label>
        </div>

        <Button type="submit" class="w-full" :disabled="isLoading">
          <LogIn class="mr-2 h-4 w-4" />
          {{ isLoading ? 'Signing in...' : 'Sign in' }}
        </Button>
      </form>
    </CardContent>

    <CardFooter class="justify-center">
      <p class="text-sm text-muted-foreground">
        Don't have an account?
        <RouterLink to="/register" class="text-primary hover:underline">
          Sign up
        </RouterLink>
      </p>
    </CardFooter>
  </Card>
</template>
