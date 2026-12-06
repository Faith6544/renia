/**
 * Hardcoded image paths (real extensions). Single source of truth for pages.
 * No scanning, no manifest, no dynamic name building.
 */
export const IMG = {
  // core / already-live
  heroHome: "/images/hero-home.jpg",
  heroPro: "/images/hero-pro.png",
  heroHomeJpg: "/images/hero.jpg.png", // main home hero (do not touch usage)
  homeCard: "/images/home-card.png",
  proCard: "/images/pro-card.jpg",

  // Renia Home
  includeKitchen: "/images/include-kitchen.png",
  includeBathroom: "/images/include-bathroom.jpg",
  includeLiving: "/images/include-living.png",
  includeBedroom: "/images/include-bedroom.png",
  includeFloors: "/images/include-floors.jpg",
  includeIroning: "/images/include-ironing.png",
  deepClean: "/images/deep-clean.jpg",
  bin: "/images/bin.jpg",

  // Renia Pro
  proTailorMade: "/images/pro-tailor-made.jpg",
  method1: "/images/method-1-assessment.jpg",
  method2: "/images/method-2-proposal.jpg",
  method3: "/images/method-3-service.jpg",
  method4: "/images/method-4-followup.jpg",
  proOffices: "/images/pro-offices.png",
  proPractices: "/images/pro-practices.png",
  proShops: "/images/pro-shops.jpg",
  proPropertyManagers: "/images/pro-property-managers.png",
  proAirbnb: "/images/pro-airbnb.jpg",

  // Airbnb
  airbnbHero: "/images/airbnb-hero.jpg",
  airbnbHostSpotless: "/images/airbnb-host-spotless.jpg",
  airbnbHostTimeslots: "/images/airbnb-host-timeslots.jpg",
  airbnbHostTeam: "/images/airbnb-host-team.jpg",

  // Home
  whyTeam: "/images/why-team.jpg",
  how1: "/images/how-1-request.jpg",
  how2: "/images/how-2-proposal.jpg",
  how3: "/images/how-3-confirm.jpg",
  how4: "/images/how-4-enjoy.jpg",

  // About
  aboutHero: "/images/about-hero.jpg",
  aboutMission: "/images/about-mission.jpg",
  aboutVision: "/images/about-vision.jpg",
  aboutStory: "/images/about-story.jpg",

  // Contact
  contactHero: "/images/contact-hero.jpg",
  contactWhatsapp: "/images/contact-whatsapp.jpg",
  qrcode: "/images/qrcode.png",
} as const;

export type ImgKey = keyof typeof IMG;
