<script setup lang="ts">
export interface Pendant {
  length: number;
  size: number;
  delay: number;
  hideOnMobile?: boolean;
}

const props = defineProps<{ bulbs: Pendant[] }>();

const lit = ref<boolean[]>(props.bulbs.map(() => false));

function toggle(i: number, e: MouseEvent) {
  lit.value[i] = !lit.value[i];

  // Restart the "kick" animation on this bulb's cord
  const el = (e.currentTarget as HTMLElement).closest(".swing") as HTMLElement | null;
  if (!el) return;
  el.classList.remove("kick");
  void el.offsetWidth; // force reflow so the animation can replay
  el.classList.add("kick");
}
</script>

<template>
  <!-- The wrapper ignores taps; only the bulbs themselves are tappable -->
  <div class="pointer-events-none absolute top-0 z-10 flex items-start gap-5 sm:gap-8">
    <div
      v-for="(b, i) in bulbs"
      :key="i"
      class="swing flex flex-col items-center"
      :class="b.hideOnMobile && 'hidden sm:flex'"
      :style="{ animationDelay: `${b.delay}s` }"
    >
      <div class="drop flex flex-col items-center" :style="{ '--d': `${400 + i * 250}ms` }">
        <span
          class="block w-px bg-gradient-to-b from-sand to-gold-light/70"
          :style="{ height: `${b.length}px` }"
          aria-hidden="true"
        />
        <LightBulb :size="b.size" :delay="b.delay" :lit="lit[i]" @toggle="toggle(i, $event)" />
      </div>
    </div>
  </div>
</template>
