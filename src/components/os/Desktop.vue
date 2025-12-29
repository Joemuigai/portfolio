<script setup lang="ts">
import { useOsStore } from '@/stores/os.store'
import DesktopIcon from './DesktopIcon.vue'
import StartMenu from './StartMenu.vue'
import Taskbar from './Taskbar.vue'
import WindowFrame from './WindowFrame.vue'

// App Components
import AboutApp from './apps/AboutApp.vue'
import ContactApp from './apps/ContactApp.vue'
import ProjectsApp from './apps/ProjectsApp.vue'

import type { Component } from 'vue'

const store = useOsStore()

const componentMap: Record<string, Component> = {
  AboutApp,
  ProjectsApp,
  ContactApp,
}

function handleDesktopClick() {
  if (store.startMenuOpen) {
    store.closeStartMenu()
  }
}
</script>

<template>
  <div
    class="relative w-screen h-screen overflow-hidden bg-cover bg-center font-sans select-none"
    style="background-image: url('/wallpaper.png')"
    @click="handleDesktopClick"
  >
    <!-- Overlay for better text contrast if needed -->
    <div class="absolute inset-0 bg-black/10"></div>

    <!-- Desktop Icons Grid -->
    <div
      class="absolute top-0 left-0 p-4 h-[calc(100vh-48px)] flex flex-row flex-wrap content-start items-start gap-4 z-0 md:flex-col md:overflow-y-auto"
    >
      <DesktopIcon
        v-for="app in store.apps"
        :key="app.id"
        :app="app"
        @click.stop
        @launch="id => store.launchApp(id)"
      />
    </div>

    <!-- Windows Layer -->
    <div class="absolute inset-0 pointer-events-none z-10">
      <WindowFrame
        v-for="window in store.windows"
        :key="window.id"
        :window="window"
        class="pointer-events-auto"
      >
        <component :is="componentMap[window.component]" />
      </WindowFrame>
    </div>

    <!-- Start Menu Layer -->
    <StartMenu @click.stop />

    <!-- Notification Layer -->
    <NotificationToast />

    <!-- Taskbar (Fixed z-index inside component, but placed here semantically) -->
    <Taskbar @click.stop />
  </div>
</template>
