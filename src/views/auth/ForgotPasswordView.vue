<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Mail, ArrowLeft } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/schemas/auth'
import { authService } from '@/services/auth.service'
import { toast } from 'vue-sonner'

const isSubmitting = ref(false)
const isSuccess = ref(false)

const { defineField, handleSubmit, errors } = useForm<ForgotPasswordFormData>({
  validationSchema: toTypedSchema(forgotPasswordSchema),
})

const [email, emailAttrs] = defineField('email')

const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true

  try {
    await authService.forgotPassword(values)
    isSuccess.value = true

    toast.success('Email sent!', {
      description: 'Check your inbox for password reset instructions.',
    })
  } catch {
    toast.error('Failed to send email', {
      description: 'Please try again later.',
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
      <CardTitle>Forgot your password?</CardTitle>
      <CardDescription>
        Enter your email and we'll send you a reset link.
      </CardDescription>
    </CardHeader>

    <CardContent>
      <div v-if="isSuccess" class="text-center">
        <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Mail class="h-6 w-6" />
        </div>
        <h3 class="text-lg font-semibold text-foreground">Check your email</h3>
        <p class="mt-2 text-sm text-muted-foreground">
          We've sent a password reset link to your email address.
        </p>
      </div>

      <form v-else class="space-y-4" @submit="onSubmit">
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

        <Button type="submit" class="w-full" :disabled="isSubmitting">
          <Mail class="mr-2 h-4 w-4" />
          {{ isSubmitting ? 'Sending...' : 'Send reset link' }}
        </Button>
      </form>
    </CardContent>

    <CardFooter class="justify-center">
      <RouterLink
        to="/login"
        class="flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft class="mr-2 h-4 w-4" />
        Back to login
      </RouterLink>
    </CardFooter>
  </Card>
</template>
