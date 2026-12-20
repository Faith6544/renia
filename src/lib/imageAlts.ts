import type { Language } from "@/data/dictionary";

export type BilingualAlt = Record<Language, string>;

/**
 * Accessible descriptions for every site image, in both supported languages.
 * Keyed by the public path so pages and data files can share the same alt text.
 */
export const IMAGE_ALTS: Record<string, BilingualAlt> = {
  "/images/hero.jpg": {
    en: "RENIA cleaner vacuuming a bright, tidy living room",
    fr: "Agent RENIA aspirant un salon lumineux et bien rangé",
  },
  "/images/home.png": {
    en: "RENIA cleaner vacuuming a bright, tidy living room",
    fr: "Agent RENIA aspirant un salon lumineux et bien rangé",
  },
  "/images/hero-home.jpg": {
    en: "Bright, clean living space",
    fr: "Espace de vie propre et lumineux",
  },
  "/images/hero-pro.webp": {
    en: "Clean, modern professional workspace",
    fr: "Espace professionnel propre et moderne",
  },
  "/images/hero-pro.png": {
    en: "Clean, modern professional workspace",
    fr: "Espace professionnel propre et moderne",
  },
  "/images/pro.png": {
    en: "RENIA team cleaning a bright, modern office",
    fr: "Équipe RENIA nettoyant un bureau moderne et lumineux",
  },
  "/images/home-card.webp": {
    en: "Home cleaning service with a client",
    fr: "Prestation de ménage à domicile avec une cliente",
  },
  "/images/home-card.png": {
    en: "Home cleaning service with a client",
    fr: "Prestation de ménage à domicile avec une cliente",
  },
  "/images/pro.jpg": {
    en: "Professional cleaning team at work in an office",
    fr: "Équipe de nettoyage professionnel au travail dans un bureau",
  },
  "/images/acc.jpg": {
    en: "Bright, tidy serviced apartment ready for guests",
    fr: "Appartement propre et lumineux prêt à accueillir des hôtes",
  },
  "/images/pro-card.jpg": {
    en: "Clean professional premises",
    fr: "Locaux professionnels propres",
  },
  "/images/include-kitchen.webp": {
    en: "Clean, bright kitchen",
    fr: "Cuisine propre et lumineuse",
  },
  "/images/include-kitchen.png": {
    en: "Clean, bright kitchen",
    fr: "Cuisine propre et lumineuse",
  },
  "/images/kit.jpg": {
    en: "Clean, bright fitted kitchen",
    fr: "Cuisine aménagée propre et lumineuse",
  },
  "/images/bat.jpg": {
    en: "Clean modern bathroom with bath and shower",
    fr: "Salle de bain moderne et propre avec baignoire et douche",
  },
  "/images/ent.jpg": {
    en: "Clean, tidy entrance hallway",
    fr: "Entrée et couloir propres et rangés",
  },
  "/images/deep.jpg": {
    en: "Detailed deep cleaning of a home interior",
    fr: "Nettoyage approfondi d’un intérieur",
  },
  "/images/deep.png": {
    en: "RENIA team carrying out a thorough deep clean in a bright living room",
    fr: "Équipe RENIA réalisant un grand nettoyage dans un salon lumineux",
  },
  "/images/include-bathroom.jpg": {
    en: "Clean bathroom and toilet",
    fr: "Salle de bain et WC propres",
  },
  "/images/include-living.webp": {
    en: "Bright living room",
    fr: "Salon lumineux",
  },
  "/images/include-living.png": {
    en: "Bright living room",
    fr: "Salon lumineux",
  },
  "/images/living.jpeg": {
    en: "Bright living room",
    fr: "Salon lumineux",
  },
  "/images/include-bedroom.webp": {
    en: "Neat bedroom",
    fr: "Chambre soignée",
  },
  "/images/include-bedroom.png": {
    en: "Neat bedroom",
    fr: "Chambre soignée",
  },
  "/images/include-floors.jpg": {
    en: "Clean floors and hallway",
    fr: "Sols et couloir propres",
  },
  "/images/bin.jpg": {
    en: "Emptying the bin",
    fr: "Vidage de la poubelle",
  },
  "/images/bin.jpeg": {
    en: "Emptying the bin",
    fr: "Vidage de la poubelle",
  },
  "/images/include-ironing.webp": {
    en: "Folded laundry at home",
    fr: "Linge plié à domicile",
  },
  "/images/include-ironing.png": {
    en: "Folded laundry at home",
    fr: "Linge plié à domicile",
  },
  "/images/deep-clean.jpg": {
    en: "Thorough deep cleaning",
    fr: "Nettoyage approfondi",
  },
  "/images/pro-offices.webp": {
    en: "Clean, modern office workspace",
    fr: "Bureau propre et moderne",
  },
  "/images/pro-offices.png": {
    en: "Clean, modern office workspace",
    fr: "Bureau propre et moderne",
  },
  "/images/pro-practices.webp": {
    en: "Clean medical practice",
    fr: "Cabinet médical propre",
  },
  "/images/pro-practices.png": {
    en: "Clean medical practice",
    fr: "Cabinet médical propre",
  },
  "/images/pro-shops.jpg": {
    en: "Clean shop premises",
    fr: "Commerce propre",
  },
  "/images/shop.png": {
    en: "Clean shop premises",
    fr: "Commerce propre",
  },
  "/images/shop.jpg": {
    en: "Clean shop premises",
    fr: "Commerce propre",
  },
  "/images/shop.jpeg": {
    en: "Clean shop premises",
    fr: "Commerce propre",
  },
  "/images/pro-property-managers.webp": {
    en: "Clean building common area",
    fr: "Parties communes d'immeuble propres",
  },
  "/images/pro-property-managers.png": {
    en: "Clean building common area",
    fr: "Parties communes d'immeuble propres",
  },
  "/images/pro-airbnb.jpg": {
    en: "Comfortable short-term rental interior",
    fr: "Intérieur de location courte durée confortable",
  },
  "/images/rent.jpg": {
    en: "Comfortable short-term rental interior",
    fr: "Intérieur de location courte durée confortable",
  },
  "/images/airtop.jpeg": {
    en: "Comfortable short-term rental interior",
    fr: "Intérieur de location courte durée confortable",
  },
  "/images/airbnb.jpg": {
    en: "Short-term rental property prepared for guests",
    fr: "Logement de location courte durée préparé pour les voyageurs",
  },
  "/images/air.jpeg": {
    en: "Short-term rental property prepared for guests",
    fr: "Logement de location courte durée préparé pour les voyageurs",
  },
  "/images/legal.jpg": {
    en: "Clean legal or accounting office",
    fr: "Cabinet juridique ou comptable propre",
  },
  "/images/legal.jpeg": {
    en: "Clean legal or accounting office",
    fr: "Cabinet juridique ou comptable propre",
  },
  "/images/other.jpg.jpg": {
    en: "Clean professional premises",
    fr: "Locaux professionnels propres",
  },
  "/images/bus.jpeg": {
    en: "Clean professional premises",
    fr: "Locaux professionnels propres",
  },
  "/images/spotless.jpg": {
    en: "Spotless short-term rental interior",
    fr: "Intérieur de location courte durée impeccable",
  },
  "/images/depart.jpg": {
    en: "Short-term rental prepared between guest stays",
    fr: "Location courte durée préparée entre deux séjours",
  },
  "/images/single.jpg": {
    en: "Local RENIA team contact for short-term rental hosts",
    fr: "Interlocuteur local RENIA pour les hôtes de location courte durée",
  },
  "/images/sing.jpeg": {
    en: "Local RENIA team contact for short-term rental hosts",
    fr: "Interlocuteur local RENIA pour les hôtes de location courte durée",
  },
  "/images/slot.jpeg": {
    en: "Short-term rental interior between stays",
    fr: "Intérieur de location courte durée entre deux séjours",
  },
  "/images/about.webp": {
    en: "Home interior",
    fr: "Intérieur de maison",
  },
  "/images/about-hero.jpg": {
    en: "Bright, welcoming interior",
    fr: "Intérieur lumineux et accueillant",
  },
  "/images/about.png": {
    en: "RENIA HOME advisor meeting a client in her home",
    fr: "Conseillère RENIA HOME en rendez-vous chez une cliente",
  },
  "/images/about-mission.jpg": {
    en: "Careful home cleaning",
    fr: "Nettoyage soigné à domicile",
  },
  "/images/about-vision.jpg": {
    en: "Bright, serene home interior",
    fr: "Intérieur de maison lumineux et serein",
  },
  "/images/about-story.jpg": {
    en: "Welcoming home interior",
    fr: "Intérieur accueillant",
  },
  "/images/contact.jpeg": {
    en: "Welcoming interior",
    fr: "Intérieur accueillant",
  },
  "/images/contact-whatsapp.jpg": {
    en: "Messaging app on a smartphone",
    fr: "Application de messagerie sur un smartphone",
  },
  "/images/gallery.jpeg": {
    en: "RENIA SERVICES gallery - photos and videos of our cleaning work",
    fr: "Galerie RENIA SERVICES – photos et vidéos de nos travaux de nettoyage",
  },
  "/images/why-team.jpg": {
    en: "Cleaning team at work",
    fr: "Équipe de nettoyage au travail",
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
    en: "Short-term rental interior ready for guests",
    fr: "Intérieur de location courte durée prêt à accueillir les voyageurs",
  },
  "/images/airbnb-host-spotless.jpg": {
    en: "Spotless short-term rental interior",
    fr: "Intérieur de location courte durée impeccable",
  },
  "/images/airbnb-host-timeslots.jpg": {
    en: "Short-term rental interior between stays",
    fr: "Intérieur de location courte durée entre deux séjours",
  },
  "/images/airbnb-host-team.jpg": {
    en: "Comfortable short-term rental interior",
    fr: "Intérieur de location courte durée confortable",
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
