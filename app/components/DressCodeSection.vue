<script setup lang="ts">
import { whites } from "~/utils/wedding";
</script>

<template>
  <section id="dress-code"" class="bg-milk">
    <div class="section">
      <SectionHeader
        eyebrow="Dress code"
        title="Strictly Shades of White"
        subtitle="Please come dressed in white or a shade of white only. No other colours."
      />

      <ul class="mt-10 flex flex-wrap justify-center gap-6">
        <li v-for="w in whites" :key="w.name">
          <span
            class="mx-auto block h-20 w-20 rounded-full border border-ink/25 shadow-sm"
            :style="{ backgroundColor: w.hex }"
          />
          <span class="mt-3 block text-xs text-center uppercase tracking-widest">{{ w.name }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
