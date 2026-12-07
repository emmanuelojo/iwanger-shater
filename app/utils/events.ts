export interface WeddingEvent {
  id: string;
  title: string;
  time: string;
  venue: string;
  address: string;
  mapQuery: string; // what Google Maps searches for
  note?: string;
}

export const weddingEvents: WeddingEvent[] = [
  // {
  //   id: "dowry",
  //   title: "Dowry Ceremony",
  //   time: "8:00 AM",
  //   venue: "New Hope International School",
  //   address: "Behind New Hope International School, Kuje, Abuja.",
  //   mapQuery: "New Hope International School, Kuje, Abuja, Nigeria",
  // },
  {
    id: "joining",
    title: "Christian Joining",
    time: "12:00 PM",
    venue: "GIM Guest House",
    address: "GIM Guest House, Plot CL2, AA3 Layout, Yakubu Chagwa Street off Koma Hills Street, Kuje, Abuja, Nigeria.",
    mapQuery: "GIM Guest House, Plot CL2, AA3 Layout, Yakubu Chagwa Street, Kuje, Abuja, Nigeria",
  },
];
