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
  "/images/hero-pro.png": {
    en: "Professional space being cleaned by a RENIA Services employee",
    fr: "Espace professionnel nettoyé par une employée RENIA Services",
  },
  "/images/home-card.png": {
    en: "RENIA Services employee with a client in a clean, bright home",
    fr: "Employée RENIA Services avec une cliente dans un intérieur propre et lumineux",
  },
  "/images/pro-card.jpg": {
    en: "Clean professional premises maintained by Renia Services",
    fr: "Locaux professionnels propres entretenus par Renia Services",
  },
  "/images/include-kitchen.png": {
    en: "RENIA Services employee cleaning a bright kitchen",
    fr: "Employée RENIA Services nettoyant une cuisine lumineuse",
  },
  "/images/include-bathroom.jpg": {
    en: "Clean bathroom and toilet maintained by Renia Services",
    fr: "Salle de bain et WC propres entretenus par Renia Services",
  },
  "/images/include-living.png": {
    en: "RENIA Services employee caring for a bright living room",
    fr: "Employée RENIA Services prenant soin d'un salon lumineux",
  },
  "/images/include-bedroom.png": {
    en: "RENIA Services employee preparing a neat bedroom",
    fr: "Employée RENIA Services préparant une chambre soignée",
  },
  "/images/include-floors.jpg": {
    en: "Clean floors and hallway maintained by Renia Services",
    fr: "Sols et couloir propres entretenus par Renia Services",
  },
  "/images/bin.jpg": {
    en: "Emptying the bin",
    fr: "Vidage de la poubelle",
  },
  "/images/include-ironing.png": {
    en: "RENIA employee folding laundry with a client",
    fr: "Employée RENIA pliant du linge avec une cliente",
  },
  "/images/deep-clean.jpg": {
    en: "Thorough deep cleaning carried out by Renia Services",
    fr: "Nettoyage approfondi réalisé par Renia Services",
  },
  "/images/pro-offices.png": {
    en: "RENIA Services employee cleaning a modern office",
    fr: "Employée RENIA Services nettoyant un bureau moderne",
  },
  "/images/pro-practices.png": {
    en: "RENIA Services employee cleaning a professional practice",
    fr: "Employée RENIA Services nettoyant un cabinet professionnel",
  },
  "/images/pro-shops.jpg": {
    en: "Clean shop premises maintained by Renia Services",
    fr: "Commerce propre entretenu par Renia Services",
  },
  "/images/pro-property-managers.png": {
    en: "RENIA Services employee maintaining a building common area for property managers",
    fr: "Employée RENIA Services entretenant les parties communes d'un immeuble pour un syndic",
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
  "/images/qrcode.png": {
    en: "QR code to visit the Renia Services website",
    fr: "QR code pour visiter le site Renia Services",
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
