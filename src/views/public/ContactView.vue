<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { contactSchema, type ContactFormData } from '@/schemas/common'
import { toTypedSchema } from '@vee-validate/zod'
import { Mail, MapPin, Phone, Send } from 'lucide-vue-next'
import { useForm } from 'vee-validate'
import { ref } from 'vue'
import { toast } from 'vue-sonner'

const isSubmitting = ref(false)

const { defineField, handleSubmit, errors, resetForm } = useForm<ContactFormData>({
  validationSchema: toTypedSchema(contactSchema),
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [subject, subjectAttrs] = defineField('subject')
const [message, messageAttrs] = defineField('message')

const onSubmit = handleSubmit(async _values => {
  isSubmitting.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    toast.success('Message sent!', {
      description: "We'll get back to you as soon as possible.",
    })

    resetForm()
  } catch {
    toast.error('Failed to send message', {
      description: 'Please try again later.',
    })
  } finally {
    isSubmitting.value = false
  }
})

const contactInfo = [
  { name: 'Email', value: 'hello@vuestarter.com', icon: Mail },
  { name: 'Phone', value: '+1 (555) 123-4567', icon: Phone },
  { name: 'Address', value: '123 Tech Street, San Francisco, CA', icon: MapPin },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-muted/30">
      <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Contact Us</h1>
          <p class="mt-6 text-lg leading-8 text-muted-foreground">
            Have a question or want to work together? We'd love to hear from you.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Form & Info -->
    <section class="py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <!-- Contact Form -->
          <Card>
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form class="space-y-6" @submit="onSubmit">
                <div>
                  <Label for="name">Name</Label>
                  <Input
                    id="name"
                    v-model="name"
                    v-bind="nameAttrs"
                    placeholder="Your name"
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
                  <Label for="subject">Subject</Label>
                  <Input
                    id="subject"
                    v-model="subject"
                    v-bind="subjectAttrs"
                    placeholder="How can we help?"
                    class="mt-1"
                    :class="{ 'border-destructive': errors.subject }"
                  />
                  <p v-if="errors.subject" class="mt-1 text-sm text-destructive">
                    {{ errors.subject }}
                  </p>
                </div>

                <div>
                  <Label for="message">Message</Label>
                  <textarea
                    id="message"
                    v-model="message"
                    v-bind="messageAttrs"
                    rows="5"
                    placeholder="Your message..."
                    class="mt-1 flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    :class="{ 'border-destructive': errors.message }"
                  />
                  <p v-if="errors.message" class="mt-1 text-sm text-destructive">
                    {{ errors.message }}
                  </p>
                </div>

                <Button type="submit" class="w-full" :disabled="isSubmitting">
                  <Send class="mr-2 h-4 w-4" />
                  {{ isSubmitting ? 'Sending...' : 'Send Message' }}
                </Button>
              </form>
            </CardContent>
          </Card>

          <!-- Contact Info -->
          <div class="flex flex-col justify-center space-y-8">
            <div>
              <h2 class="text-2xl font-bold text-foreground">Get in touch</h2>
              <p class="mt-2 text-muted-foreground">
                Our team is here to help. Reach out through any of these channels.
              </p>
            </div>

            <div class="space-y-6">
              <div v-for="item in contactInfo" :key="item.name" class="flex items-start gap-4">
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
                >
                  <component :is="item.icon" class="h-5 w-5" />
                </div>
                <div>
                  <h3 class="font-medium text-foreground">{{ item.name }}</h3>
                  <p class="text-muted-foreground">{{ item.value }}</p>
                </div>
              </div>
            </div>

            <!-- Map placeholder -->
            <div class="aspect-video w-full rounded-lg bg-muted flex items-center justify-center">
              <span class="text-muted-foreground">Map placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
