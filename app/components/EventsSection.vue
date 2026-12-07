<script setup lang="ts">
const activeId = ref(weddingEvents[0]?.id);
const active = computed(() => weddingEvents.find((e) => e.id === activeId.value) ?? weddingEvents[0]);
</script>

<template>
  <section id="events" class="bg-pearl">
    <div class="section">
      <SectionHeader
        eyebrow="The celebrations"
        title="Order of the Day"
        subtitle="Two moments we would love to share with you. Tap an event to see it on the map."
      />

      <div class="grid gap-10 lg:grid-cols-5 lg:gap-8">
        <!-- Timeline -->
        <ol class="relative flex flex-col gap-6 lg:col-span-2">
          <!-- vertical line -->
          <!-- <span
            class="absolute bottom-6 left-[11px] top-6 w-px bg-gradient-to-b from-transparent via-sand to-transparent"
            aria-hidden="true"
          /> -->

          <li v-for="(e, i) in weddingEvents" :key="e.id" v-reveal.right="i * 150" class="relative pl-10">
            <!-- dot -->
            <!-- <span
              class="absolute left-0 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-linen bg-milk shadow-emboss"
              aria-hidden="true"
            >
              <span
                class="h-2 w-2 rounded-full transition"
                :class="activeId === e.id ? 'bg-gold shadow-pressed' : 'bg-sand'"
              />
            </span> -->

            <button
              type="button"
              class="card-paper w-full p-6 text-left transition duration-300 sm:p-8"
              :class="activeId === e.id ? 'pressed !rounded-2xl' : 'hover:-translate-y-0.5'"
              :aria-pressed="activeId === e.id"
              @click="activeId = e.id"
            >
              <div class="flex items-start justify-between gap-4">
                <p class="eyebrow">{{ e.title }}</p>
                <p class="foil whitespace-nowrap text-2xl sm:text-3xl text-grey-orange">{{ e.time }}</p>
              </div>

              <h3 class="mt-4 font-display text-2xl text-dark-grey-brown">{{ e.venue }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-dark-grey-brown/70">{{ e.address }}</p>
              <p v-if="e.note" class="mt-3 text-sm italic text-dark-grey-brown/60">{{ e.note }}</p>
            </button>

            <div class="mt-3 flex flex-wrap gap-3 pl-1">
              <a :href="mapDirectionsUrl(e.mapQuery)" target="_blank" rel="noopener" class="btn-gold !px-6 !py-2">
                Directions
              </a>
              <a :href="mapLinkUrl(e.mapQuery)" target="_blank" rel="noopener" class="btn-ghost !px-6 !py-2">
                Open in Maps
              </a>
            </div>
          </li>
        </ol>

        <!-- Map -->
        <div v-reveal.left class="card-paper overflow-hidden p-2 lg:col-span-3">
          <iframe
            :key="active.id"
            :src="mapEmbedUrl(active.mapQuery)"
            :title="`${active.title} location on Google Maps`"
            class="h-80 w-full rounded-xl border-0 sm:h-[28rem] lg:h-full lg:min-h-[32rem] [filter:grayscale(.35)_sepia(.12)_brightness(1.03)]"
            loading="lazy"
            allowfullscreen
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
</template>
