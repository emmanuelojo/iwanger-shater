export interface WeddingConfig {
  bride: string;
  groom: string;
  /** ISO string with timezone. Ceremony time is a placeholder, so update it. */
  date: string;
  displayDate: string;
  venue: { name: string; city: string; country: string };
  hashtag?: string;
}

export const wedding: WeddingConfig = {
  bride: "Iwanger",
  groom: "DondoShater",
  date: "2027-03-13T15:00:00+02:00", // Lake Como = CEST in October
  displayDate: "13th March, 2027",
  venue: { name: "GIM Guest House", city: "Kuje, Abuja", country: "Nigeria" },
};

export const navLinks = [
  { id: "welcome", label: "Welcome" },
  { id: "story", label: "Our Story" },
  { id: "rsvp", label: "RSVP" },
  { id: "ceremony", label: "Ceremony" },
  { id: "stay", label: "Where to Stay" },
  { id: "faq", label: "Q&A" },
  { id: "gifts", label: "Gift List" },
  { id: "dress-code", label: "Dress Code" },
  { id: "gallery", label: "Gallery" },
] as const;

export const categories = ["All", "Together", "Pre-wedding", "Family"] as const;
export type Category = (typeof categories)[number];

export interface Photo {
  src: string;
  caption: string;
  alt: string;
  category: Exclude<Category, "All">;
}

const photo = (n: string, caption: string, alt: string, category: Photo["category"]): Photo => ({
  src: `/images/gallery/${n}.jpg`,
  caption,
  alt,
  category,
});

// CHECK the category of each photo against the old site.
export const photos: Photo[] = [
  photo("01", "Where it all began", "The couple laughing together", "Together"),
  photo("02", "Golden hour", "Holding hands at sunset", "Together"),
  photo("03", "Quiet, certain, ours", "A quiet moment", "Together"),
  photo("04", "The yes", "The ring", "Pre-wedding"),
  photo("05", "Every road leads here", "Walking together", "Together"),
  photo("06", "Our people", "With family", "Family"),
  photo("07", "Dance like the lights are on", "Dancing", "Pre-wedding"),
  photo("08", "Blessed beyond words", "Family portrait", "Family"),
  photo("09", "Joy, unposed", "A candid smile", "Pre-wedding"),
  photo("10", "In your light", "Looking at each other", "Pre-wedding"),
];

export const contacts = [
  { name: "SAI", display: "08109913850", tel: "+2348109913850" },
  { name: "DOOSE", display: "08125487060", tel: "+2348125487060" },
  { name: "KAMSHI", display: "08039098763", tel: "+2348039098763" },
];

export const faqs = [
  { q: "When and where is the wedding?", a: `13th March, 2027 at 12PM, ${wedding.venue.name}, Kuje, Abuja.` },
  { q: "Where is the reception?", a: "Reception follows after at the same location" },
  { q: "What is the dress code?", a: "Strictly shades of white." },
  { q: "How do I RSVP?", a: "Use the form in the RSVP section." },
  { q: "What about gifts?", a: "Your presence is our gift. If you wish to bless us, see the Gift List section." },
  { q: "Who can I contact?", a: contacts.map((c) => `${c.name}: ${c.display}`).join(", ") },
];

export const whites = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Off-white", hex: "#FAF9F6" },
  { name: "Ivory", hex: "#FFFFF0" },
  { name: "Pearl", hex: "#F0EDE5" },
  { name: "Eggshell", hex: "#F0EAD6" },
];
