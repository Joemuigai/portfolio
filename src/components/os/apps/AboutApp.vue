<script setup lang="ts"></script>

<template>
  <div class="h-full w-full p-8 overflow-y-auto bg-background text-foreground">
    <div class="max-w-2xl mx-auto space-y-6">
      <h1 class="text-4xl font-bold tracking-tight">About Me</h1>
      <p class="text-lg text-muted-foreground leading-relaxed">
        Hello! I'm a passionate full-stack developer who loves building beautiful, intuitive
        interfaces. I specialize in Vue.js, TypeScript, and creating unique user experiences.
      </p>

      <hr class="border-border" />

      <div class="grid gap-6">
        <section>
          <h2 class="text-2xl font-semibold mb-3">Experience</h2>
          <div class="space-y-4">
            <div class="border-l-2 border-primary pl-4">
              <h3 class="font-medium">Senior Frontend Engineer</h3>
              <p class="text-sm text-muted-foreground">TechCorp • 2021 - Present</p>
              <p class="mt-2 text-sm">
                Leading the frontend team in building scalable web applications.
              </p>
            </div>
            <div class="border-l-2 border-muted pl-4">
              <h3 class="font-medium">Web Developer</h3>
              <p class="text-sm text-muted-foreground">CreativeAgency • 2018 - 2021</p>
              <p class="mt-2 text-sm">Developed award-winning websites for various clients.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-semibold mb-3">Skills</h2>
          <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Vue.js</span>
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
              >TypeScript</span
            >
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
              >Tailwind CSS</span
            >
            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Node.js</span>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
