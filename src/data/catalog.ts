// Fade House Barbers — demo data. All names, prices and copy are our own;
// nothing here is copied from any other barbershop's site.

export type Barber = {
  id: string;
  name: string;
  speciality: string;
  blurb: string;
  img: string;
};

export type Service = {
  id: string;
  name: string;
  price: number;
  minutes: number;
  blurb: string;
};

export type Product = {
  id: string;
  name: string;
  vendor: string;
  tagline: string;
  price: number;
  wasPrice?: number;
  rating: number;
  reviews: number;
  img: string;
  imgAlt: string;
};

export const SHOP = {
  name: "Fade House Barbers",
  locality: "Jayanagar, Bengaluru",
  address: "1st Main Road, Jayanagar 8th Block, Bengaluru – 560 041",
  phoneDisplay: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsappHref:
    "https://wa.me/919000000000?text=Hi%20Fade%20House%20Barbers%2C%20I%20want%20to%20book%20a%20chair.",
  hours: "10:00 AM – 9:00 PM, every day",
  lastSlot: "Last booking 8:00 PM",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jayanagar+8th+Block+Bengaluru",
  // OpenStreetMap embed centred on Jayanagar 8th Block (12.9416, 77.5856)
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=77.5656%2C12.9316%2C77.6056%2C12.9516&layer=mapnik&marker=12.9416%2C77.5856",
};

export const BARBERS: Barber[] = [
  {
    id: "arjun",
    name: "Arjun",
    speciality: "Fades",
    blurb: "Skin fades, tapers and sharp line-ups. The chair to book when the fade has to be flawless.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "ravi",
    name: "Ravi",
    speciality: "Beard & Shave",
    blurb: "Hot-lather shaves, beard sculpting and straight-razor finishes. Old-school, done properly.",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "kabir",
    name: "Kabir",
    speciality: "Classic Cuts",
    blurb: "Side parts, textured crops and timeless cuts that still look right a month later.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
  },
];

export const SERVICES: Service[] = [
  { id: "haircut", name: "Haircut", price: 299, minutes: 30, blurb: "Wash, cut and style. Finished with a hot-towel neck clean-up." },
  { id: "beard", name: "Beard Trim", price: 199, minutes: 20, blurb: "Shape, line-up and beard oil. Sharp edges, soft finish." },
  { id: "combo", name: "Haircut + Beard", price: 449, minutes: 50, blurb: "The full works — cut, beard sculpt and hot-towel finish." },
  { id: "massage", name: "Head Massage", price: 249, minutes: 25, blurb: "Slow, relaxing head and neck massage. Best after a cut." },
  { id: "kids", name: "Kids Cut", price: 199, minutes: 25, blurb: "Patient, gentle cuts for the little gentlemen. Under 12." },
];

export const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
];

export const CATEGORIES = [
  { id: "hair", label: "HAIR", img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop" },
  { id: "face", label: "FACE", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop" },
  { id: "shaving", label: "SHAVING", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop" },
  { id: "beard", label: "BEARD", img: "https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4?q=80&w=800&auto=format&fit=crop" },
  { id: "body", label: "BODY", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop" },
  { id: "tools", label: "TOOLS", img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop" },
  { id: "apparel", label: "APPAREL", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop" },
];

export const PRODUCTS: Product[] = [
  {
    id: "tonic",
    name: "Fade House Tonic",
    vendor: "Fade House",
    tagline: "Our signature post-shave refresh.",
    price: 349,
    rating: 4.8,
    reviews: 25,
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
    imgAlt: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "matte-clay",
    name: "Matte Clay",
    vendor: "Fade House",
    tagline: "Natural matte hold, all-day texture.",
    price: 299,
    rating: 4.7,
    reviews: 18,
    img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop",
    imgAlt: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "tonic-travel",
    name: "Tonic — Travel Size",
    vendor: "Fade House",
    tagline: "The signature tonic, pocket-sized.",
    price: 199,
    rating: 4.6,
    reviews: 12,
    img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=800&auto=format&fit=crop",
    imgAlt: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "pomade-firm",
    name: "Firm Hold Pomade",
    vendor: "Fade House",
    tagline: "Strong hold, clean shine, easy wash-out.",
    price: 279,
    rating: 4.8,
    reviews: 31,
    img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop",
    imgAlt: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "beard-wash",
    name: "Beard Wash",
    vendor: "Fade House",
    tagline: "Gentle daily wash for beard and skin.",
    price: 249,
    rating: 4.5,
    reviews: 9,
    img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
    imgAlt: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "shave-prep",
    name: "Shave Prep",
    vendor: "Fade House",
    tagline: "Softens the beard, lifts the whiskers.",
    price: 229,
    rating: 4.9,
    reviews: 22,
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop",
    imgAlt: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
  },
];

export const ROUTINE_STEPS = [
  {
    n: 1,
    title: "The Prep",
    name: "Shave Prep",
    desc: "Wet the face with warm water, then work a dollop of prep over the beard. It softens the hair and lifts the whiskers so the blade glides instead of dragging.",
  },
  {
    n: 2,
    title: "The Lather",
    name: "Shave Cream",
    desc: "A rich lather over every spot you plan to shave. Reapply as you go — a dry face is where nicks happen.",
  },
  {
    n: 3,
    title: "The Straightedge Pass",
    name: "Straight Razor",
    desc: "Short, steady strokes with a sharp blade, always with the grain first. Rinse the blade often and let the weight of the razor do the work.",
  },
  {
    n: 4,
    title: "The Finish",
    name: "Barbershop Tonic",
    desc: "Pat the tonic over face and neck. It closes the pores, cools the skin and leaves the shop's signature scent behind.",
  },
];

export const GUIDES = [
  {
    title: "How to keep a fade sharp between visits",
    excerpt: "The two-minute routine that keeps the lines clean for an extra week.",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "The easiest way to wash your beard",
    excerpt: "Most men wash it wrong. Warm water, a little wash, and no scrubbing.",
    img: "https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Pomade, clay or cream — which one is yours?",
    excerpt: "Hold, shine and hair type, explained in plain words.",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop",
  },
];

export const COMING_SOON = ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield", "Malleshwaram"];

export const HERO_VIDEO =
  "https://assets.mixkit.co/videos/43223/43223-720.mp4"; // Mixkit free stock: barber working with a client
export const HERO_POSTER =
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1600&auto=format&fit=crop";
export const HANDSOME_IMG =
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1600&auto=format&fit=crop";
export const STORY_IMG_TALL =
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=900&auto=format&fit=crop";
export const STORY_IMG_WIDE =
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop";
export const ROUTINE_IMG =
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop";
export const SOON_IMG_1 =
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=900&auto=format&fit=crop";
export const SOON_IMG_2 =
  "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?q=80&w=900&auto=format&fit=crop";
