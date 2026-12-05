<script setup lang="ts">
const { mapQuery, address, schedule } = venueDetails;
</script>

<template>
  <section id="venue">
    <div class="section">
      <SectionHeader
        eyebrow="The venue"
        :title="wedding.venue.name"
        :subtitle="`${wedding.venue.city}, ${wedding.venue.country}`"
      />

      <div class="grid gap-8 lg:grid-cols-5">
        <!-- Map -->
        <div v-reveal.left class="card-paper overflow-hidden p-2 lg:col-span-3">
          <iframe
            :src="mapEmbedUrl(mapQuery)"
            title="Venue location on Google Maps"
            class="h-80 w-full rounded-xl border-0 sm:h-[26rem] lg:h-full lg:min-h-[26rem] [filter:grayscale(.35)_sepia(.12)_brightness(1.03)]"
            loading="lazy"
            allowfullscreen
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>

        <!-- Details -->
        <div class="flex flex-col gap-4 lg:col-span-2">
          <div v-reveal.right class="card-paper p-6">
            <p class="eyebrow">Address</p>
            <p class="mt-3 leading-relaxed text-dark-grey-brown">{{ address }}</p>
            <div class="mt-5 flex flex-wrap gap-3">
              <a :href="mapDirectionsUrl(mapQuery)" target="_blank" rel="noopener" class="btn-gold !px-6 !py-2.5">
                Directions
              </a>
              <a :href="mapLinkUrl(mapQuery)" target="_blank" rel="noopener" class="btn-ghost !px-6 !py-2.5">
                Open in Maps
              </a>
            </div>
          </div>

          <div v-for="item in schedule" :key="item.title" class="card-paper flex items-start justify-between gap-4 p-6">
            <div>
              <p class="eyebrow">{{ item.title }}</p>
              <p class="mt-2 text-sm text-dark-grey-brown">{{ item.note }}</p>
            </div>
            <p class="whitespace-nowrap text-xl text-dark-grey-brown/40">{{ item.time }}</p>
          </div>

          <AddToCalendar v-reveal.right="500" />
        </div>
      </div>
    </div>
  </section>
</template>
