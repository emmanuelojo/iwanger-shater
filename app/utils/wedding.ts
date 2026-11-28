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
  groom: "Shater",
  date: "2027-03-13T15:00:00+02:00", // Lake Como = CEST in October
  displayDate: "13 . 03 . 27",
  venue: { name: "GIM Guest House", city: "Abuja", country: "Nigeria" },
};

export const navLinks = [
  { label: "Venue", href: "#venue" },
  { label: "Stay", href: "#stay" },
  { label: "RSVP", href: "#rsvp" },
  { label: "Gifts", href: "#gifts" },
] as const;
