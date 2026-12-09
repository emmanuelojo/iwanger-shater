export interface Hotel {
  name: string;
  area: string;
  tier: string;
  description: string;
  distance?: string; // e.g. '20 min drive'
  bookingUrl?: string; // falls back to a Google Maps link
  groupCode?: string; // shown with a copy button
  image?: string; // /images/hotels/xyz.jpg
}

export const hotels: Hotel[] = [
  {
    name: "Standard",
    area: "Abuja",
    tier: "₦35,000",
    description: "Elegant villa hotel on the water, a short walk from Como’s old town.",
    image:
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/932602885.jpg?k=b66859751e9adfeb1baa621e969a1a227027d7e729a6339a22523eaf391d5634&o=",
  },
  {
    name: "Deluxe",
    area: "Abuja",
    tier: "₦45,000",
    description: "Charming lakeside stay with botanical gardens, close to the Varenna ferry.",
    image:
      "https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Executive",
    area: "Abuja",
    tier: "₦50,000",
    description: "Charming lakeside stay with botanical gardens, close to the Varenna ferry.",
    image:
      "https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

export const hotelMapLink = (h: Hotel) =>
  h.bookingUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.name} ${h.area} Lake Como`)}`;
