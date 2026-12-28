<script setup lang="ts">
import { photos } from "~/utils/wedding";
const img = useImage();
const moments = photos.slice(0, 5);
</script>

<template>
  <section id="story" class="bg-milk">
    <div class="section">
      <SectionHeader
        eyebrow="Journey in light"
        title="Our Story, So Far"
        subtitle="A few frames from the road that led us here."
      />

      <ol class="space-y-14">
        <li v-for="(p, i) in moments" :key="p.src" class="grid items-center gap-6 sm:grid-cols-2">
          <img
            :src="img(p.src)"
            :alt="p.alt"
            loading="lazy"
            class="aspect-[4/5] w-full object-cover"
            :class="{ 'sm:order-2': i % 2 }"
          />
          <p class="text-center font-serif text-3xl">{{ p.caption }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
