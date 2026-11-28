export const venueDetails = {
  // Replace with the exact address or lat,lng for a precise pin
  mapQuery: "GIM Guest House, Abuja, Nigeria", // "Villa Astor, Lake Como, Italy",
  address: "GIM Guest House, Abuja, Nigeria", // "Villa Astor, Lake Como, Italy", // TODO: full street address
  schedule: [
    { title: "Ceremony", time: "10:00 AM", note: "Please be seated by 9:45 AM" },
    { title: "Reception", time: "12:00 PM", note: "Dinner, music and dancing to follow" },
    { title: "Dress code", time: "Formal", note: "Soft neutrals welcome; please avoid white" },
  ],
};

export const mapEmbedUrl = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

export const mapLinkUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const mapDirectionsUrl = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
