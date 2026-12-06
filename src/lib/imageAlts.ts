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
  "/images/hero-pro.webp": {
    en: "Professional space being cleaned by a RENIA Services employee",
    fr: "Espace professionnel nettoyé par une employée RENIA Services",
  },
  "/images/home-card.webp": {
    en: "RENIA Services employee with a client in a clean, bright home",
    fr: "Employée RENIA Services avec une cliente dans un intérieur propre et lumineux",
  },
  "/images/pro-card.jpg": {
    en: "Clean professional premises maintained by Renia Services",
    fr: "Locaux professionnels propres entretenus par Renia Services",
  },
  "/images/include-kitchen.webp": {
    en: "RENIA Services employee cleaning a bright kitchen",
    fr: "Employée RENIA Services nettoyant une cuisine lumineuse",
  },
  "/images/include-bathroom.jpg": {
    en: "Clean bathroom and toilet maintained by Renia Services",
    fr: "Salle de bain et WC propres entretenus par Renia Services",
  },
  "/images/include-living.webp": {
    en: "RENIA Services employee caring for a bright living room",
    fr: "Employée RENIA Services prenant soin d'un salon lumineux",
  },
  "/images/include-bedroom.webp": {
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
  "/images/include-ironing.webp": {
    en: "RENIA employee folding laundry with a client",
    fr: "Employée RENIA pliant du linge avec une cliente",
  },
  "/images/deep-clean.jpg": {
    en: "Thorough deep cleaning carried out by Renia Services",
    fr: "Nettoyage approfondi réalisé par Renia Services",
  },
  "/images/pro-offices.webp": {
    en: "RENIA Services employee cleaning a modern office",
    fr: "Employée RENIA Services nettoyant un bureau moderne",
  },
  "/images/pro-practices.webp": {
    en: "RENIA Services employee cleaning a professional practice",
    fr: "Employée RENIA Services nettoyant un cabinet professionnel",
  },
  "/images/pro-shops.jpg": {
    en: "Clean shop premises maintained by Renia Services",
    fr: "Commerce propre entretenu par Renia Services",
  },
  "/images/pro-property-managers.webp": {
    en: "RENIA Services employee maintaining a building common area for property managers",
    fr: "Employée RENIA Services entretenant les parties communes d'un immeuble pour un syndic",
  },
  "/images/pro-airbnb.jpg": {
    en: "Short-term rental property prepared by Renia Services",
    fr: "Logement de location courte durée préparé par Renia Services",
  },
  "/images/about.webp": {
    en: "Home interior maintained by Renia Services",
    fr: "Intérieur de maison entretenu par Renia Services",
  },
  "/images/about-hero.jpg": {
    en: "Renia Services team ready to help with a smile",
    fr: "Équipe Renia Services souriante et prête à vous accompagner",
  },
  "/images/about-mission.jpg": {
    en: "Renia Services employee delivering careful home cleaning",
    fr: "Employée Renia Services réalisant un nettoyage soigné à domicile",
  },
  "/images/about-vision.jpg": {
    en: "Bright, serene home reflecting Renia Services' vision of well-being",
    fr: "Intérieur lumineux et serein illustrant la vision de bien-être de Renia Services",
  },
  "/images/about-story.jpg": {
    en: "Renia Services founder and team member in a welcoming home",
    fr: "Fondatrice et membre de l'équipe Renia Services dans un intérieur accueillant",
  },
  "/images/contact-hero.jpg": {
    en: "Friendly Renia Services contact person ready to answer your request",
    fr: "Conseillère Renia Services souriante, prête à répondre à votre demande",
  },
  "/images/contact-whatsapp.jpg": {
    en: "Contact Renia Services easily on WhatsApp",
    fr: "Contactez facilement Renia Services sur WhatsApp",
  },
  "/images/why-team.jpg": {
    en: "Trusted Renia Services cleaning team",
    fr: "Équipe de nettoyage Renia Services de confiance",
  },
  "/images/how-1-request.jpg": {
    en: "Customer sending a cleaning quote request",
    fr: "Client envoyant une demande de devis de nettoyage",
  },
  "/images/how-2-proposal.jpg": {
    en: "Personalised cleaning proposal prepared for a client",
    fr: "Proposition de nettoyage personnalisée préparée pour un client",
  },
  "/images/how-3-confirm.jpg": {
    en: "Cleaning service appointment confirmed",
    fr: "Rendez-vous de prestation de nettoyage confirmé",
  },
  "/images/how-4-enjoy.jpg": {
    en: "Clean, fresh home ready to enjoy after the service",
    fr: "Intérieur propre et frais prêt à profiter après la prestation",
  },
  "/images/pro-tailor-made.jpg": {
    en: "Tailored professional cleaning plan discussed on site",
    fr: "Plan de nettoyage professionnel sur mesure défini sur place",
  },
  "/images/method-1-assessment.jpg": {
    en: "On-site assessment of professional cleaning needs",
    fr: "Évaluation des besoins de nettoyage professionnel sur place",
  },
  "/images/method-2-proposal.jpg": {
    en: "Clear professional cleaning proposal",
    fr: "Proposition de prestation de nettoyage professionnelle claire",
  },
  "/images/method-3-service.jpg": {
    en: "Professional cleaning service being carried out",
    fr: "Prestation de nettoyage professionnel en cours",
  },
  "/images/method-4-followup.jpg": {
    en: "Quality follow-up after a professional cleaning service",
    fr: "Suivi qualité après une prestation de nettoyage professionnel",
  },
  "/images/airbnb-hero.jpg": {
    en: "Airbnb property prepared and ready for guests",
    fr: "Logement Airbnb préparé et prêt à accueillir les voyageurs",
  },
  "/images/airbnb-host-spotless.jpg": {
    en: "Spotless short-term rental for arriving guests",
    fr: "Logement de location courte durée impeccable pour l'arrivée des voyageurs",
  },
  "/images/airbnb-host-timeslots.jpg": {
    en: "Flexible turnover cleaning between guest stays",
    fr: "Nettoyage de rotation flexible entre deux séjours",
  },
  "/images/airbnb-host-team.jpg": {
    en: "Dedicated Renia team for short-term rental hosts",
    fr: "Équipe Renia dédiée aux hôtes de locations courte durée",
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
