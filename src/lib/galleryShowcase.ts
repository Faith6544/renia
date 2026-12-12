import type { Language } from "@/data/dictionary";

export type GalleryShowcaseCategory = "home" | "pro" | "shops" | "windows";

export type GalleryShowcaseItem = {
  /** Photo shown in the card and opened in the lightbox. */
  src: string;
  alt: Record<Language, string>;
  /** Small caption label above the card title. */
  label: Record<Language, string>;
  title: Record<Language, string>;
  /** Service family used by the filter pills. */
  category: GalleryShowcaseCategory;
  /** Renders the play affordance used for video cards. */
  video?: boolean;
};

/**
 * Gallery showcase used by the reference layout.
 *
 * The photos are the site's existing service imagery. When genuine RENIA
 * SERVICES job photos and clips are available, replace `src` (and the matching
 * captions) here — the grid, filters and lightbox pick the change up
 * automatically.
 */
export const GALLERY_SHOWCASE: GalleryShowcaseItem[] = [
  {
    src: "/images/include-kitchen.png",
    category: "home",
    label: { en: "Home cleaning", fr: "Ménage à domicile" },
    title: {
      en: "Kitchen & living spaces",
      fr: "Cuisine & espaces de vie",
    },
    alt: {
      en: "Kitchen and living space kept clean by RENIA SERVICES",
      fr: "Cuisine et espace de vie entretenus par RENIA SERVICES",
    },
  },
  {
    src: "/images/pro-offices.png",
    category: "pro",
    video: true,
    label: { en: "VIDEO - PRO", fr: "VIDÉO - PRO" },
    title: {
      en: "Law office cleaning",
      fr: "Nettoyage de bureaux d'avocats",
    },
    alt: {
      en: "RENIA SERVICES team cleaning a law office",
      fr: "Équipe RENIA SERVICES nettoyant des bureaux d'avocats",
    },
  },
  {
    src: "/images/include-living.png",
    category: "home",
    label: { en: "Home cleaning", fr: "Ménage à domicile" },
    title: {
      en: "Living rooms & high-traffic interiors",
      fr: "Salon & intérieurs passage",
    },
    alt: {
      en: "Living room maintained by RENIA SERVICES",
      fr: "Salon entretenu par RENIA SERVICES",
    },
  },
  {
    src: "/images/shop.jpg",
    category: "shops",
    label: { en: "Retail", fr: "Commerces" },
    title: {
      en: "Boutique & retail - Saint-Germain",
      fr: "Boutique & commerce - Saint-Germain",
    },
    alt: {
      en: "Shop interior cleaned by RENIA SERVICES",
      fr: "Intérieur de boutique nettoyé par RENIA SERVICES",
    },
  },
  {
    src: "/images/deep-clean.jpg",
    category: "pro",
    label: { en: "Before / After", fr: "Avant / Après" },
    title: {
      en: "Technical kitchen cleaning",
      fr: "Nettoyage technique de cuisine",
    },
    alt: {
      en: "Technical deep clean of a professional kitchen",
      fr: "Nettoyage technique d'une cuisine professionnelle",
    },
  },
  {
    src: "/images/pro-shops.jpg",
    category: "windows",
    video: true,
    label: { en: "VIDEO - WINDOWS", fr: "VIDÉO - VITRES" },
    title: {
      en: "Window & glass-wall cleaning",
      fr: "Nettoyage de vitrages & baies vitrées",
    },
    alt: {
      en: "RENIA SERVICES cleaning windows and glass walls",
      fr: "Nettoyage de vitrages et baies vitrées par RENIA SERVICES",
    },
  },
  {
    src: "/images/pro-property-managers.png",
    category: "pro",
    label: { en: "Property managers", fr: "Copropriétés / Syndic" },
    title: {
      en: "Communal area upkeep",
      fr: "Entretien des parties communes",
    },
    alt: {
      en: "Communal areas maintained by RENIA SERVICES",
      fr: "Parties communes entretenues par RENIA SERVICES",
    },
  },
  {
    src: "/images/include-floors.jpg",
    category: "home",
    label: { en: "Floors", fr: "Sols" },
    title: {
      en: "Dusting & wood floor care",
      fr: "Dépoussiérage et soin des parquets",
    },
    alt: {
      en: "Wood floor dusting and care by RENIA SERVICES",
      fr: "Dépoussiérage et soin des parquets par RENIA SERVICES",
    },
  },
  {
    src: "/images/pro-airbnb.jpg",
    category: "home",
    label: { en: "Airbnb & Hosts", fr: "Airbnb & Hôtes" },
    title: {
      en: "Between-stay turnover",
      fr: "Préparation entre deux séjours",
    },
    alt: {
      en: "Airbnb property prepared between stays by RENIA SERVICES",
      fr: "Logement Airbnb préparé entre deux séjours par RENIA SERVICES",
    },
  },
];
