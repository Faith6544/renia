export type ImageSlot = {
  file: string;
  alt: { fr: string; en: string };
  aspect: { mobile: string; desktop: string };
  focal: { mobile: string; desktop: string };
  sizes: string;
  priority?: boolean;
};

// Central image map (source of truth). Pages should read slots from here.
export const siteImages = {
  // Home
  heroHomepage: {
    file: "/images/home.png",
    alt: { fr: "Agent RENIA aspirant un salon lumineux et bien rangé", en: "RENIA cleaner vacuuming a bright, tidy living room" },
    aspect: { mobile: "4/3", desktop: "4/3" },
    focal: { mobile: "62% 50%", desktop: "62% 50%" },
    sizes: "(min-width: 1024px) 46vw, 100vw",
    priority: true,
  },
  homeCard: {
    file: "/images/home-card.webp",
    alt: { fr: "Intérieur de maison propre et lumineux", en: "Clean, bright home interior" },
    aspect: { mobile: "4/3", desktop: "4/3" },
    focal: { mobile: "50% 50%", desktop: "50% 50%" },
    sizes: "(min-width: 1024px) 45vw, 100vw",
  },
  proCard: {
    file: "/images/pro-card.jpg",
    alt: { fr: "Espace professionnel nettoyé", en: "Cleaned professional space" },
    aspect: { mobile: "4/3", desktop: "4/3" },
    focal: { mobile: "50% 50%", desktop: "50% 50%" },
    sizes: "(min-width: 1024px) 45vw, 100vw",
  },
  whyTeam: {
    file: "/images/why-team.jpg",
    alt: { fr: "Équipe de nettoyage professionnelle", en: "Professional cleaning team" },
    aspect: { mobile: "4/3", desktop: "3/2" },
    focal: { mobile: "50% 40%", desktop: "50% 40%" },
    sizes: "(min-width: 1024px) 40vw, 100vw",
  },
  how1: { file: "/images/how-1-request.jpg", alt: { fr: "Demande de devis", en: "Quote request" }, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },
  how2: { file: "/images/how-2-proposal.jpg", alt: { fr: "Proposition personnalisée", en: "Tailored proposal" }, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },
  how3: { file: "/images/how-3-confirm.jpg", alt: { fr: "Confirmation de l'intervention", en: "Service confirmation" }, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },
  how4: { file: "/images/how-4-enjoy.jpg", alt: { fr: "Intérieur propre après intervention", en: "Clean space after service" }, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },

  // Renia Home
  heroHome: { file: "/images/hero-home.jpg", alt:{fr:"Salon propre et lumineux", en:"Clean, bright living room"}, aspect:{mobile:"16/10",desktop:"16/9"}, focal:{mobile:"60% 45%",desktop:"45% 45%"}, sizes:"100vw", priority:true },
  includeKitchen: { file: "/images/include-kitchen.webp", alt:{fr:"Cuisine propre", en:"Clean kitchen"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" },
  includeIroning: { file: "/images/include-ironing.webp", alt:{fr:"Repassage du linge", en:"Ironing clothes"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" },
  deepClean: { file: "/images/deep.png", alt:{fr:"Équipe RENIA réalisant un grand nettoyage dans un salon lumineux", en:"RENIA team carrying out a thorough deep clean in a bright living room"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 45vw, 100vw" },
  includeBathroom: { file: "/images/include-bathroom.jpg", alt:{fr:"Salle de bain propre", en:"Clean bathroom"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" },
  includeBedroom: { file: "/images/include-bedroom.webp", alt:{fr:"Chambre propre", en:"Clean bedroom"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" },
  includeLiving: { file: "/images/include-living.webp", alt:{fr:"Salon propre", en:"Clean living room"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" },
  includeFloors: { file: "/images/include-floors.jpg", alt:{fr:"Sols propres", en:"Clean floors"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" },
  bin: { file: "/images/bin.jpg", alt:{fr:"Poubelle vidée et sac propre", en:"Emptied bin with clean bag"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" },

  // Renia Pro
  heroPro: { file: "/images/pro.png", alt:{fr:"Équipe RENIA nettoyant un bureau moderne et lumineux", en:"RENIA team cleaning a bright, modern office"}, aspect:{mobile:"16/10",desktop:"16/9"}, focal:{mobile:"42% 50%",desktop:"25% 50%"}, sizes:"100vw", priority:true },
  proTailorMade: { file: "/images/pro-tailor-made.jpg", alt:{fr:"Solution de nettoyage sur mesure", en:"Tailored cleaning solution"}, aspect:{mobile:"4/3",desktop:"3/2"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 40vw, 100vw" },
  method1: { file: "/images/method-1-assessment.jpg", alt:{fr:"Évaluation des besoins sur place", en:"On-site needs assessment"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },
  method2: { file: "/images/method-2-proposal.jpg", alt:{fr:"Proposition de prestation", en:"Service proposal"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },
  method3: { file: "/images/method-3-service.jpg", alt:{fr:"Prestation de nettoyage", en:"Cleaning service"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },
  method4: { file: "/images/method-4-followup.jpg", alt:{fr:"Suivi qualité", en:"Quality follow-up"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" },
  proOffices: { file: "/images/pro-offices.webp", alt:{fr:"Bureaux propres", en:"Clean offices"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  proPractices: { file: "/images/pro-practices.webp", alt:{fr:"Cabinet professionnel propre", en:"Clean professional practice"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  proShops: { file: "/images/pro-shops.jpg", alt:{fr:"Commerce propre", en:"Clean shop"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  proPropertyManagers: { file: "/images/pro-property-managers.webp", alt:{fr:"Parties communes propres", en:"Clean common areas"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  proAirbnb: { file: "/images/pro-airbnb.jpg", alt:{fr:"Location courte durée prête à accueillir", en:"Short-term rental ready for guests"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },

  // Airbnb
  airbnbHero: { file: "/images/airbnb-hero.jpg", alt:{fr:"Logement Airbnb prêt pour les voyageurs", en:"Airbnb property ready for guests"}, aspect:{mobile:"16/10",desktop:"16/9"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"100vw", priority:true },
  airbnbHostSpotless: { file: "/images/airbnb-host-spotless.jpg", alt:{fr:"Logement impeccable pour les hôtes", en:"Spotless property for hosts"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  airbnbHostTimeslots: { file: "/images/airbnb-host-timeslots.jpg", alt:{fr:"Préparation entre deux séjours", en:"Turnover between stays"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  airbnbHostTeam: { file: "/images/airbnb-host-team.jpg", alt:{fr:"Équipe de nettoyage pour locations courte durée", en:"Cleaning team for short-term rentals"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },

  // About
  aboutHero: { file: "/images/about.png", alt:{fr:"Conseillère RENIA HOME en rendez-vous chez une cliente", en:"RENIA HOME advisor meeting a client in her home"}, aspect:{mobile:"16/10",desktop:"16/9"}, focal:{mobile:"50% 30%",desktop:"50% 28%"}, sizes:"100vw", priority:true },
  aboutMission: { file: "/images/about-mission.jpg", alt:{fr:"Mission de nettoyage Renia", en:"Renia cleaning mission"}, aspect:{mobile:"4/3",desktop:"3/2"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 40vw, 100vw" },
  aboutVision: { file: "/images/about-vision.jpg", alt:{fr:"Vision de Renia Services", en:"Renia Services vision"}, aspect:{mobile:"4/3",desktop:"3/2"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 40vw, 100vw" },
  aboutStory: { file: "/images/about-story.jpg", alt:{fr:"Histoire de Renia Services", en:"Renia Services story"}, aspect:{mobile:"4/3",desktop:"3/2"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 40vw, 100vw" },

  // Contact
  contactHero: { file: "/images/contact-hero.jpg", alt:{fr:"Contactez Renia Services pour un devis", en:"Contact Renia Services for a quote"}, aspect:{mobile:"16/10",desktop:"16/9"}, focal:{mobile:"50% 45%",desktop:"50% 45%"}, sizes:"100vw", priority:true },
  contactWhatsapp: { file: "/images/contact-whatsapp.jpg", alt:{fr:"Contacter Renia Services sur WhatsApp", en:"Contact Renia Services on WhatsApp"}, aspect:{mobile:"4/3",desktop:"4/3"}, focal:{mobile:"50% 50%",desktop:"50% 50%"}, sizes:"(min-width: 1024px) 35vw, 100vw" },
} as const satisfies Record<string, ImageSlot>;

export type SiteImageKey = keyof typeof siteImages;
