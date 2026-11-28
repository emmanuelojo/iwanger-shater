<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; subtitle?: string }>();
</script>

<template>
  <div class="mx-auto mb-14 max-w-2xl text-center">
    <p v-reveal class="eyebrow">{{ eyebrow }}</p>
    <h2 v-reveal="120" class="heading mt-4">{{ title }}</h2>
    <div v-reveal.line="240" class="divider my-6" />
    <p v-if="subtitle" v-reveal="360" class="leading-relaxed text-ink/70">{{ subtitle }}</p>
  </div>
</template>
