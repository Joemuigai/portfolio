<script setup lang="ts">
import { RouterView } from 'vue-router'
import Footer from './Footer.vue'
import Navbar from './Navbar.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-background">
    <Navbar />
    <!-- min-h reserves space so footer doesn't cause layout shift -->
    <main class="flex-1 min-h-[calc(100vh-64px-300px)]">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>
