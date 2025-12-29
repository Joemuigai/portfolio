<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
</script>

<template>
  <div class="h-full w-full flex flex-col bg-background">
    <!-- Mail Header -->
    <div class="p-4 border-b flex items-center gap-4 bg-muted/20">
      <div class="text-sm text-muted-foreground">To:</div>
      <div class="font-medium">contact@example.com</div>
    </div>

    <!-- Mail Body -->
    <div class="flex-1 p-6 space-y-4 overflow-y-auto">
      <div class="space-y-2">
        <Label>Subject</Label>
        <Input placeholder="Project Inquiry" />
      </div>

      <div class="space-y-2">
        <Label>Message</Label>
        <textarea
          class="min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Hi, I'd like to discuss a project..."
        />
      </div>

      <div class="pt-4 flex justify-end">
        <Button>Send Message</Button>
      </div>
    </div>
  </div>
</template>
