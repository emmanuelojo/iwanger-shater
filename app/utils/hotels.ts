export interface Hotel {
  name: string;
  area: string;
  tier: "€€" | "€€€" | "€€€€";
  description: string;
  distance?: string; // e.g. '20 min drive'
  bookingUrl?: string; // falls back to a Google Maps link
  groupCode?: string; // shown with a copy button
  image?: string; // /images/hotels/xyz.jpg
}

export const hotels: Hotel[] = [
  {
    name: "Grand Hotel Tremezzo",
    area: "Tremezzina",
    tier: "€€€€",
    description: "Lakefront Belle Époque landmark with a floating pool and terraced gardens.",
  },
  {
    name: "Villa Flori",
    area: "Como",
    tier: "€€€",
    description: "Elegant villa hotel on the water, a short walk from Como’s old town.",
  },
  {
    name: "Hotel Villa Cipressi",
    area: "Varenna",
    tier: "€€",
    description: "Charming lakeside stay with botanical gardens, close to the Varenna ferry.",
  },
];

export const hotelMapLink = (h: Hotel) =>
  h.bookingUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.name} ${h.area} Lake Como`)}`;
