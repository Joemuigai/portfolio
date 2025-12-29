<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Eye, EyeOff, KeyRound } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { resetPasswordSchema, type ResetPasswordFormData } from '@/schemas/auth'
import { authService } from '@/services/auth.service'
import { toast } from 'vue-sonner'

const router = useRouter()
const route = useRoute()

const isSubmitting = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

const { defineField, handleSubmit, errors } = useForm<ResetPasswordFormData>({
  validationSchema: toTypedSchema(resetPasswordSchema),
  initialValues: {
    token: route.query.token as string || '',
    email: route.query.email as string || '',
    password: '',
    passwordConfirmation: '',
  },
})

const [password, passwordAttrs] = defineField('password')
const [passwordConfirmation, passwordConfirmationAttrs] = defineField('passwordConfirmation')

const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true

  try {
    await authService.resetPassword(values)

    toast.success('Password reset!', {
      description: 'You can now log in with your new password.',
    })

    router.push('/login')
  } catch {
    toast.error('Failed to reset password', {
      description: 'The reset link may have expired.',
    })
  } finally {
    isSubmitting.value = false
  }
})
</script>

<template>
  <Card>
    <CardHeader class="text-center">
      <RouterLink to="/" class="mx-auto mb-4 text-2xl font-bold text-foreground">
        VueStarter
      </RouterLink>
      <CardTitle>Reset your password</CardTitle>
      <CardDescription>
        Enter your new password below.
      </CardDescription>
    </CardHeader>

    <CardContent>
      <form class="space-y-4" @submit="onSubmit">
        <div>
          <Label for="password">New Password</Label>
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

        <Button type="submit" class="w-full" :disabled="isSubmitting">
          <KeyRound class="mr-2 h-4 w-4" />
          {{ isSubmitting ? 'Resetting...' : 'Reset password' }}
        </Button>
      </form>
    </CardContent>

    <CardFooter class="justify-center">
      <p class="text-sm text-muted-foreground">
        Remember your password?
        <RouterLink to="/login" class="text-primary hover:underline">
          Sign in
        </RouterLink>
      </p>
    </CardFooter>
  </Card>
</template>
