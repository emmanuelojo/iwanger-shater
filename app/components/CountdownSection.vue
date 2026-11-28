<script setup lang="ts">
const { visible, isOver, units } = useCountdown(wedding.date);
const pad = (n: number) => String(n).padStart(2, "0");
</script>

<template>
  <section v-if="visible" id="countdown" class="bg-ivory">
    <div class="section !py-20 text-center">
      <p class="eyebrow">{{ isOver ? "Today is the day" : "Counting down" }}</p>

      <h2 class="heading mt-4">
        {{ isOver ? "We said “I do”" : "Until we say “I do”" }}
      </h2>

      <div v-if="!isOver" class="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        <div
          v-for="(u, i) in units"
          :key="u.label"
          v-reveal.scale="i * 120"
          class="rounded-2xl border border-linen/70 bg-milk px-4 py-8 shadow-emboss"
        >
          <Transition name="tick" mode="out-in">
            <p :key="u.value" class="foil text-5xl tabular-nums sm:text-6xl">{{ pad(u.value) }}</p>
          </Transition>
          <p class="eyebrow mt-3 !text-ink/50">{{ u.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
