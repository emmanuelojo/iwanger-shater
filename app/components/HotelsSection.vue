<script setup lang="ts"></script>

<template>
  <section id="stay" class="bg-ivory">
    <div class="section">
      <SectionHeader
        eyebrow="Where to stay"
        title="Accommodation"
        subtitle="GIM Guest House is busy in March, so we recommend booking early. Here are a few places we love."
      />

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div v-for="(h, i) in hotels" :key="h.name" v-reveal="i * 140">
          <article class="card-paper flex flex-col overflow-hidden transition duration-500 hover:-translate-y-1">
            <!-- Image, or a soft white gradient if none supplied -->
            <div class="h-44 w-full bg-gradient-to-br from-cream via-ivory to-milk">
              <img v-if="h.image" :src="h.image" :alt="h.name" class="h-full w-full object-cover" loading="lazy" />
            </div>

            <div class="flex flex-1 flex-col p-6">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h3 class="font-display text-2xl text-ink">{{ h.name }}</h3>
                  <p class="eyebrow mt-1 !text-[11px]">{{ h.area }}</p>
                </div>
                <span class="font-display text-gold">{{ h.tier }}</span>
              </div>

              <!-- <p class="mt-4 flex-1 text-sm leading-relaxed text-ink/70">{{ h.description }}</p> -->

              <p v-if="h.distance" class="mt-4 text-xs uppercase tracking-widest text-ink/50">
                {{ h.distance }} to venue
              </p>

              <div v-if="h.groupCode" class="mt-4 flex items-center justify-between rounded-xl bg-ivory px-4 py-3">
                <span class="text-sm text-ink/70">
                  Code: <strong class="font-medium">{{ h.groupCode }}</strong></span
                >
                <CopyButton :value="h.groupCode" label="group code" />
              </div>

              <a
                :href="mapLinkUrl('GIM Guest House, Plot CL2, AA3 Layout, Yakubu Chagwa Street, Kuje, Abuja, Nigeria')"
                target="_blank"
                rel="noopener"
                class="btn-ghost mt-6 !py-2.5"
              >
                View hotel
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
