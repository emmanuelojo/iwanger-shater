interface RsvpBody {
  name?: string;
  email?: string;
  attending?: "yes" | "no";
  guests?: number;
  dietary?: string;
  message?: string;
  website?: string; // honeypot
}

export default defineEventHandler(async (event) => {
  const body = await readBody<RsvpBody>(event);

  // Honeypot: pretend success so bots don't retry
  if (body.website) return { ok: true };

  const name = body.name?.trim();
  const email = body.email?.trim();
  if (!name || name.length > 120) throw createError({ statusCode: 400, statusMessage: "Please enter your name." });
  if (!email || !/^\S+@\S+\.\S+$/.test(email))
    throw createError({ statusCode: 400, statusMessage: "Please enter a valid email." });
  if (body.attending !== "yes" && body.attending !== "no")
    throw createError({ statusCode: 400, statusMessage: "Please tell us if you can attend." });

  const payload = {
    name,
    email,
    attending: body.attending,
    guests: body.attending === "yes" ? Math.min(Math.max(Number(body.guests) || 1, 1), 10) : 0,
    dietary: (body.dietary ?? "").slice(0, 300),
    message: (body.message ?? "").slice(0, 1000),
  };

  const { rsvpWebhookUrl } = useRuntimeConfig(event);
  if (!rsvpWebhookUrl) {
    console.warn("[rsvp] NUXT_RSVP_WEBHOOK_URL not set. Logging only:", payload);
    return { ok: true };
  }

  try {
    await $fetch(rsvpWebhookUrl, { method: "POST", body: payload });
  } catch (e) {
    console.error("[rsvp] webhook failed", e);
    throw createError({ statusCode: 502, statusMessage: "We could not save your RSVP. Please try again." });
  }
  return { ok: true };
});
