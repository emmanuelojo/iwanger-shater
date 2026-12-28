<script setup lang="ts"></script>

<template>
  <section id="faq" class="bg-milk">
    <div class="section">
      <SectionHeader eyebrow="Good to know" title="Q&A" />

      <details v-for="f in faqs" :key="f.q" class="group border-b border-ink/10">
        <summary class="flex cursor-pointer list-none justify-between gap-4 py-5 font-serif text-xl">
          {{ f.q }} <span class="text-gold group-open:rotate-45">+</span>
        </summary>
        <p class="pb-5 text-muted">{{ f.a }}</p>
      </details>
    </div>
  </section>
</template>
