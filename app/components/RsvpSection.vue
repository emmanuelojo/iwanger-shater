<script setup lang="ts">
type Attending = "yes" | "no" | "";

const form = reactive({
  name: "",
  email: "",
  attending: "" as Attending,
  guests: 1,
  dietary: "",
  message: "",
  website: "", // honeypot
});

const status = ref<"idle" | "loading" | "success" | "error">("idle");
const errorMsg = ref("");

async function submit() {
  if (!form.attending) {
    errorMsg.value = "Please tell us if you can attend.";
    status.value = "error";
    return;
  }
  status.value = "loading";
  errorMsg.value = "";
  try {
    await $fetch("/api/rsvp", { method: "POST", body: form });
    status.value = "success";
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage ?? "Something went wrong. Please try again.";
    status.value = "error";
  }
}
</script>

<template>
  <section id="rsvp" class="bg-pearl">
    <div class="section">
      <SectionHeader
        eyebrow="Kindly reply"
        title="RSVP"
        subtitle="We would be honoured to celebrate with you. Please let us know if you can make it."
      />

      <div v-reveal.scale class="card-paper mx-auto max-w-2xl p-6 sm:p-10">
        <!-- Success state -->

        <div v-if="status === 'success'" class="py-10 text-center">
          <p class="foil text-gold text-4xl">Thank you</p>
          <div class="divider my-6" />
          <p class="text-ink">
            {{
              form.attending === "yes"
                ? "Your RSVP has been received. We can't wait to celebrate with you."
                : "We're sorry you can't make it, and thank you for letting us know."
            }}
          </p>
        </div>

        <form v-else class="space-y-6" novalidate @submit.prevent="submit">
          <div class="grid gap-6 sm:grid-cols-2">
            <div>
              <label class="label" for="name">Full name</label>
              <input
                id="name"
                v-model="form.name"
                class="field"
                type="text"
                required
                autocomplete="name"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label class="label" for="email">Email</label>
              <input
                id="email"
                v-model="form.email"
                class="field"
                type="email"
                required
                autocomplete="email"
                placeholder="john@mail.com"
              />
            </div>
          </div>

          <!-- Attending -->
          <fieldset>
            <legend class="label">Will you attend?</legend>
            <div class="grid grid-cols-2 gap-3">
              <label
                v-for="opt in [
                  { v: 'yes', t: 'Joyfully accepts' },
                  { v: 'no', t: 'Regretfully declines' },
                ]"
                :key="opt.v"
                class="cursor-pointer rounded-xl border px-4 py-3 text-center font-display text-sm uppercase tracking-[0.18em] transition"
                :class="form.attending === opt.v ? 'pressed' : 'border-linen bg-milk text-ink/70 hover:border-gold/50'"
              >
                <input v-model="form.attending" type="radio" name="attending" :value="opt.v" class="sr-only" />
                {{ opt.t }}
              </label>
            </div>
          </fieldset>

          <template v-if="form.attending === 'yes'">
            <div>
              <label class="label" for="guests">Number of guests (including you)</label>
              <select id="guests" v-model.number="form.guests" class="field">
                <option v-for="n in 6" :key="n" :value="n">{{ n }}</option>
              </select>
            </div>
            <div>
              <label class="label" for="dietary">Dietary requirements</label>
              <input
                id="dietary"
                v-model="form.dietary"
                class="field"
                type="text"
                placeholder="Allergies, vegetarian, etc."
              />
            </div>
          </template>

          <div>
            <label class="label" for="message">A note for the couple (optional)</label>
            <textarea id="message" v-model="form.message" rows="4" class="field resize-none" />
          </div>

          <!-- Honeypot: hidden from humans -->
          <input
            v-model="form.website"
            type="text"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
            class="absolute left-[-9999px] h-0 w-0 opacity-0"
          />

          <p v-if="status === 'error'" class="rounded-xl bg-cream px-4 py-3 text-sm text-gold-dark" role="alert">
            {{ errorMsg }}
          </p>

          <button type="submit" class="btn-gold w-full disabled:opacity-60" :disabled="status === 'loading'">
            {{ status === "loading" ? "Sending…" : "Send RSVP" }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
