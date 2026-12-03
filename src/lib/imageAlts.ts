import type { Language } from "@/data/dictionary";

export type BilingualAlt = Record<Language, string>;

/**
 * Accessible descriptions for every site image, in both supported languages.
 * Keyed by the public path so pages and data files can share the same alt text.
 */
export const IMAGE_ALTS: Record<string, BilingualAlt> = {
  "/images/hero.jpg.png": {
    en: "Bright, clean living space maintained by Renia Services",
    fr: "Espace de vie propre et lumineux entretenu par Renia Services",
  },
  "/images/hero-home.jpg": {
    en: "Bright, clean living space maintained by Renia Services",
    fr: "Espace de vie propre et lumineux entretenu par Renia Services",
  },
  "/images/hero-pro.jpg": {
    en: "Bright, clean professional office maintained by Renia Services",
    fr: "Bureau professionnel propre et lumineux entretenu par Renia Services",
  },
  "/images/home-card.jpg": {
    en: "Clean, well-maintained home interior by Renia Services",
    fr: "Intérieur de maison propre et entretenu par Renia Services",
  },
  "/images/pro-card.jpg": {
    en: "Clean professional premises maintained by Renia Services",
    fr: "Locaux professionnels propres entretenus par Renia Services",
  },
  "/images/include-kitchen.jpg": {
    en: "Clean kitchen maintained by Renia Services",
    fr: "Cuisine propre entretenue par Renia Services",
  },
  "/images/include-bathroom.jpg": {
    en: "Clean bathroom and toilet maintained by Renia Services",
    fr: "Salle de bain et WC propres entretenus par Renia Services",
  },
  "/images/include-living.jpg": {
    en: "Clean living room maintained by Renia Services",
    fr: "Séjour propre entretenu par Renia Services",
  },
  "/images/include-bedroom.jpg": {
    en: "Clean bedroom maintained by Renia Services",
    fr: "Chambre propre entretenue par Renia Services",
  },
  "/images/include-floors.jpg": {
    en: "Clean floors and hallway maintained by Renia Services",
    fr: "Sols et couloir propres entretenus par Renia Services",
  },
  "/images/bin.jpg": {
    en: "Emptying the bin",
    fr: "Vidage de la poubelle",
  },
  "/images/include-ironing.jpg": {
    en: "Laundry carefully ironed by Renia Services",
    fr: "Linge repassé avec soin par Renia Services",
  },
  "/images/deep-clean.jpg": {
    en: "Thorough deep cleaning carried out by Renia Services",
    fr: "Nettoyage approfondi réalisé par Renia Services",
  },
  "/images/pro-offices.jpg": {
    en: "Clean office workspace maintained by Renia Services",
    fr: "Espace de travail bureau propre entretenu par Renia Services",
  },
  "/images/pro-practices.jpg": {
    en: "Clean professional practice premises maintained by Renia Services",
    fr: "Locaux de cabinet professionnel propres entretenus par Renia Services",
  },
  "/images/pro-shops.jpg": {
    en: "Clean shop premises maintained by Renia Services",
    fr: "Commerce propre entretenu par Renia Services",
  },
  "/images/pro-property-managers.jpg": {
    en: "Clean shared areas maintained by Renia Services for property managers",
    fr: "Parties communes propres entretenues par Renia Services pour les syndics",
  },
  "/images/pro-airbnb.jpg": {
    en: "Short-term rental property prepared by Renia Services",
    fr: "Logement de location courte durée préparé par Renia Services",
  },
  "/images/about.png": {
    en: "Home interior maintained by Renia Services",
    fr: "Intérieur de maison entretenu par Renia Services",
  },
  "/images/logo.png": {
    en: "Renia Services",
    fr: "Renia Services",
  },
  "/images/logo-footer.png": {
    en: "Renia Services",
    fr: "Renia Services",
  },
  "/images/flyer-1.jpg": {
    en: "Renia Services cleaning services flyer",
    fr: "Flyer des prestations de nettoyage Renia Services",
  },
  "/images/flyer-2.jpg": {
    en: "Renia Services contact flyer",
    fr: "Flyer de contact Renia Services",
  },
};

export function getImageAlt(
  path: string,
  language: Language,
  fallback?: string,
): string {
  const entry = IMAGE_ALTS[path];
  if (entry) return entry[language];

  return fallback ?? path.split("/").pop() ?? "Renia Services";
}
