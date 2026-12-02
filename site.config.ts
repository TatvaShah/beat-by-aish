import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "BeatbyAish",
  tagline: "Bridal, event, shoot and holiday makeup in Brampton.",
  category: "Makeup artist",
  schemaType: "BeautySalon",
  area: "Brampton, ON",
  siteUrl: "https://beat-by-aish-ca.vercel.app",

  theme: {
    preset: "salon-chic",
  },

  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Makeup artist in Brampton",
    headline: "Bridal, event, shoot and holiday makeup",
    subhead: "BeatbyAish is a Brampton makeup artist and beauty content creator offering bridal, glam, event and shoot makeup. A November 10 post said December availability is limited. Book through the booking page.",
    images: [
      { src: "/images/post-5.jpg", alt: "A holiday booking notice with a portrait from BeatbyAish", width: 1080, height: 1440 },
      { src: "/images/post-6.jpg", alt: "A glam makeup look being applied by BeatbyAish", width: 360, height: 640 },
      { src: "/images/post-11.jpg", alt: "A glam makeup look with styled hair from BeatbyAish", width: 360, height: 640 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Bridal, event and shoot makeup",
    "Holiday glam",
    "Brampton, ON",
    "Booking through the booking page",
  ],

  about: {
    title: "Welcome to BeatbyAish",
    body: [
      "BeatbyAish is a Brampton makeup artist and beauty content creator. The Instagram bio lists shoots, bridal, glam and events. Posts also include product reviews and hauls.",
      "A November 10 post said December availability is limited and that last minute accommodations are not guaranteed. Book through the booking page. For bridal inquiries, email Beatbyaish@gmail.com, as posted.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A holiday booking notice with a portrait from BeatbyAish", width: 1080, height: 1440 },
  },

  menu: {
    label: "Services",
    title: "Makeup services",
    variant: "list",
    showPrices: false,
    priceNote: "Services and pricing are on the booking page.",
    groups: [
      {
        title: "Services",
        items: [
          { name: "Bridal makeup", description: "For bridal inquiries, email Beatbyaish@gmail.com, as posted." },
          { name: "Event and holiday glam", description: "November and December appointments were opened in October, with limited slots." },
          { name: "Shoot makeup", description: "Listed in the Instagram bio." },
        ],
      },
    ],
    footnote: "Book through the booking page. Collaboration inquiries go to Beatbyaish@gmail.com, as listed in the bio.",
  },

  gallery: {
    title: "Recent posts",
    items: [
      { src: "/images/post-5.jpg", width: 1080, height: 1440, alt: "A holiday booking notice with a portrait from BeatbyAish", caption: "Holiday bookings", href: "https://www.instagram.com/p/Dfkqm9whz71/" },
      { src: "/images/post-6.jpg", width: 360, height: 640, alt: "A glam makeup look being applied by BeatbyAish", caption: "A glam look", href: "https://www.instagram.com/reel/Dfh1_JtogbX/" },
      { src: "/images/post-11.jpg", width: 360, height: 640, alt: "A glam makeup look with styled hair from BeatbyAish", caption: "A glam look with styled hair", href: "https://www.instagram.com/reel/DeXHGijxH55/" },
      { src: "/images/post-8.jpg", width: 360, height: 640, alt: "A booking graphic from BeatbyAish", caption: "Holiday booking graphic", href: "https://www.instagram.com/reel/De0P8qcNSxd/" },
      { src: "/images/post-9.jpg", width: 1024, height: 1365, alt: "A graphic of seven products from the BeatbyAish MUA kit", caption: "Seven products from the kit", href: "https://www.instagram.com/p/DexDIDfHCyx/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "beatbyaishh",
    embeds: ["https://www.instagram.com/p/Dfkqm9whz71/", "https://www.instagram.com/reel/Dfh1_JtogbX/", "https://www.instagram.com/reel/DeXHGijxH55/"],
  },

  order: {
    label: "How to book",
    title: "Book an appointment",
    intro: "Book through the booking page linked in the Instagram bio. For bridal and collaboration inquiries, email Beatbyaish@gmail.com.",
    headerCtaLabel: "Book now",
    dmMessage: "Hi BeatbyAish! I would like to inquire about makeup.\nDate and occasion:\nLocation:",
    links: [
      { label: "Book now", href: "https://book.heygoldie.com/BeatbyAish" },
      { label: "Message on Instagram", href: "https://ig.me/m/beatbyaishh" },
    ],
    note: "December availability was posted as limited.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use the booking page linked in the Instagram bio." },
    { q: "How do I ask about bridal makeup?", a: "A posted caption says to email Beatbyaish@gmail.com for bridal inquiries." },
    { q: "Is December availability open?", a: "A November 10 post said December availability is limited. Check the booking page." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    email: "Beatbyaish@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/beatbyaishh/" },
    ],
  },

  seo: {
    title: "BeatbyAish | Makeup artist in Brampton",
    description: "Brampton makeup artist offering bridal, glam, event and shoot makeup. Holiday availability is limited. Book online.",
    keywords: ["BeatbyAish", "Brampton makeup artist", "bridal makeup Brampton", "holiday glam"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
