export interface WeddingConfig {
  bride: string;
  brideOtherNames: string;
  groom: string;
  groomOtherNames: string;
  /** ISO string with timezone. Ceremony time is a placeholder, so update it. */
  date: string;
  displayDate: string;
  venue: { name: string; city: string; country: string };
  hashtag?: string;
}

export const wedding: WeddingConfig = {
  bride: "Iwanger",
  brideOtherNames: "E. Adzer",
  groom: "Shater",
  groomOtherNames: "Iorlamen",
  date: "2027-03-13T15:00:00+02:00", // Lake Como = CEST in October
  displayDate: "13 . 03 . 27",
  venue: { name: "GIM Guest House", city: "Abuja", country: "Nigeria" },
};

export const navLinks = [
  { label: "Events", href: "#events" },
  { label: "Stay", href: "#stay" },
  { label: "Gifts", href: "#gifts" },
  { label: "RSVP", href: "#rsvp" },
] as const;
