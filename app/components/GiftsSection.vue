<script setup lang="ts">
const config = useRuntimeConfig();

const currency = ref<Currency>("NGN");
const account = computed(() => giftAccounts[currency.value]);

const amount = ref<number | null>(null);
const giver = reactive({ name: "", email: "" });

const state = ref<"idle" | "loading" | "success" | "error">("idle");
const message = ref("");

watch(currency, () => (amount.value = null)); // reset amount when currency changes

const fmt = (n: number) =>
  new Intl.NumberFormat(currency.value === "NGN" ? "en-NG" : "en-US", {
    style: "currency",
    currency: currency.value,
    maximumFractionDigits: 0,
  }).format(n);

function loadPaystack(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.PaystackPop) return resolve();
    const s = document.createElement("script");
    s.src = "https://js.paystack.co/v2/inline.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load Paystack. Check your connection."));
    document.head.appendChild(s);
  });
}

async function pay() {
  message.value = "";
  const min = minAmount[currency.value];

  if (!giver.name.trim() || !/^\S+@\S+\.\S+$/.test(giver.email)) {
    state.value = "error";
    message.value = "Please enter your name and a valid email.";
    return;
  }
  if (!amount.value || amount.value < min) {
    state.value = "error";
    message.value = `The minimum gift is ${fmt(min)}.`;
    return;
  }
  if (!config.public.paystackPublicKey) {
    state.value = "error";
    message.value = "Online payment is not available yet. Please use the account details.";
    return;
  }

  state.value = "loading";
  try {
    await loadPaystack();
    const popup = new window.PaystackPop();
    popup.newTransaction({
      key: config.public.paystackPublicKey as string,
      email: giver.email.trim(),
      amount: Math.round(amount.value * 100),
      currency: currency.value,
      ref: `wedding-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      metadata: { giver_name: giver.name.trim(), purpose: "wedding-gift" },
      onSuccess: async (tx) => {
        // try {
        //   const res = await $fetch<{ success: boolean }>("/api/paystack/verify", {
        //     query: { reference: tx.reference },
        //   });
        //   state.value = res.success ? "success" : "error";
        //   message.value = res.success ? "" : "We could not confirm your payment. Please contact us.";
        // } catch {
        //   state.value = "error";
        //   message.value = "Payment went through but we could not verify it. We will confirm on our side.";
        // }
        state.value = "success";
        message.value = "";
      },
      onCancel: () => {
        state.value = "idle";
      },
      onError: (e) => {
        state.value = "error";
        message.value = e.message;
      },
    });
  } catch (e: any) {
    state.value = "error";
    message.value = e.message ?? "Something went wrong.";
  }
}

const rows = computed(() => [
  { label: "Bank", value: account.value.bankName },
  { label: "Account name", value: account.value.accountName },
  { label: "Account number", value: account.value.accountNumber },
  ...(account.value.extras ?? []),
]);
</script>

<template>
  <section id="gifts" class="bg-pearl">
    <div class="section">
      <SectionHeader
        eyebrow="Gifts"
        title="With Gratitude"
        subtitle="Your presence is our gift! However, should you wish to bless us with a gift, we would kindly appreciate a monetary gift due to post-wedding travel logistics. Thank you for your love and generosity!"
      />

      <!-- Currency switch -->
      <div v-reveal class="mx-auto mb-10 flex w-fit rounded-full border border-linen bg-milk p-1 shadow-emboss">
        <button
          v-for="c in ['NGN', 'USD'] as const"
          :key="c"
          type="button"
          class="rounded-full px-8 py-2 font-display text-sm uppercase tracking-invite transition"
          :class="currency === c ? 'pressed' : 'text-ink/60 hover:text-gold'"
          @click="currency = c"
        >
          {{ c === "NGN" ? "₦ Naira" : "$ Dollars" }}
        </button>
      </div>

      <!-- grid gap-8 lg:grid-cols-2 no paystack for now -->
      <div class="w-full max-w-[400px] mx-auto">
        <!-- Bank transfer -->
        <div v-reveal.left class="card-paper p-6 sm:p-10">
          <p class="eyebrow">Bank transfer</p>
          <h3 class="mt-3 font-display text-3xl text-ink">{{ currency }} account</h3>
          <div class="divider !mx-0 my-6" />

          <dl class="space-y-5">
            <div v-for="r in rows" :key="r.label" class="flex items-center justify-between gap-4">
              <div class="min-w-0">
                <dt class="text-xs uppercase tracking-widest text-ink/50">{{ r.label }}</dt>
                <dd class="mt-1 break-words font-display text-xl text-ink">{{ r.value }}</dd>
              </div>
              <CopyButton :value="r.value" :label="r.label" />
            </div>
          </dl>
        </div>

        <!-- Paystack -->
        <!-- <div v-reveal.right="150" class="card-paper p-6 sm:p-10">
          <p class="eyebrow">Pay online</p>
          <h3 class="mt-3 font-display text-3xl text-ink">Card or bank via Paystack</h3>
          <div class="divider !mx-0 my-6" />

          <div v-if="state === 'success'" class="py-8 text-center">
            <p class="foil text-3xl">Thank you</p>
            <p class="mt-4 text-ink/70">Your gift has been received. We are so grateful.</p>
            <button
              class="btn-ghost mt-6 !py-2.5"
              @click="
                state = 'idle';
                amount = null;
              "
            >
              Send another
            </button>
          </div>

          <form v-else class="space-y-5" @submit.prevent="pay">
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label class="label" for="g-name">Your name</label>
                <input id="g-name" v-model="giver.name" class="field" type="text" autocomplete="name" />
              </div>
              <div>
                <label class="label" for="g-email">Email</label>
                <input id="g-email" v-model="giver.email" class="field" type="email" autocomplete="email" />
              </div>
            </div>

            <div>
              <span class="label">Amount ({{ currency }})</span>
              <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <button
                  v-for="p in presetAmounts[currency]"
                  :key="p"
                  type="button"
                  class="rounded-xl border px-2 py-3 text-sm transition"
                  :class="amount === p ? 'pressed' : 'border-linen bg-milk text-ink/70 hover:border-gold/50'"
                  @click="amount = p"
                >
                  {{ fmt(p) }}
                </button>
              </div>
              <div class="relative mt-3">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-ink/50">{{ account.symbol }}</span>
                <input
                  v-model.number="amount"
                  class="field !pl-9"
                  type="number"
                  inputmode="decimal"
                  :min="minAmount[currency]"
                  placeholder="Other amount"
                />
              </div>
            </div>

            <p v-if="state === 'error'" class="rounded-xl bg-cream px-4 py-3 text-sm text-gold-dark" role="alert">
              {{ message }}
            </p>

            <button type="submit" class="btn-gold w-full disabled:opacity-60" :disabled="state === 'loading'">
              {{ state === "loading" ? "Opening…" : `Give ${amount ? fmt(amount) : ""}` }}
            </button>
            <p class="text-center text-xs text-ink/50">Secured by Paystack</p>
          </form>
        </div> -->
      </div>
    </div>
  </section>
</template>
