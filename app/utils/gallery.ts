export type GallerySpan = "normal" | "tall" | "wide" | "big";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span?: GallerySpan;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "g01",
    src: "/images/gallery/01.jpg",
    alt: "Kealiah and Jacob laughing together",
    caption: "Where it all began",
    category: "Together",
    span: "big",
  },
  {
    id: "g02",
    src: "/images/gallery/02.jpg",
    alt: "Holding hands at sunset",
    caption: "Golden hour",
    category: "Pre-wedding",
  },
  {
    id: "g03",
    src: "/images/gallery/03.jpg",
    alt: "A quiet moment",
    caption: "Quiet, certain, ours",
    category: "Together",
    span: "tall",
  },
  { id: "g04", src: "/images/gallery/04.jpg", alt: "The ring", caption: "The yes", category: "Pre-wedding" },
  {
    id: "g05",
    src: "/images/gallery/05.jpg",
    alt: "Walking together",
    caption: "Every road leads here",
    category: "Pre-wedding",
    span: "wide",
  },
  { id: "g06", src: "/images/gallery/06.jpg", alt: "With family", caption: "Our people", category: "Family" },
  {
    id: "g07",
    src: "/images/gallery/07.jpg",
    alt: "Dancing",
    caption: "Dance like the lights are on",
    category: "Together",
    span: "tall",
  },
  {
    id: "g08",
    src: "/images/gallery/08.jpg",
    alt: "Family portrait",
    caption: "Blessed beyond words",
    category: "Family",
    span: "wide",
  },
  { id: "g09", src: "/images/gallery/09.jpg", alt: "A candid smile", caption: "Joy, unposed", category: "Together" },
  {
    id: "g10",
    src: "/images/gallery/10.jpg",
    alt: "Looking at each other",
    caption: "In your light",
    category: "Pre-wedding",
  },
];

export const galleryCategories = ["All", ...Array.from(new Set(galleryItems.map((i) => i.category)))];

// Optional: a shared album link where guests can upload their own photos
export const gallerySharePhotosUrl = "";
