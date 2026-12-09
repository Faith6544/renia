import { CONTACT_EMAIL } from "@/lib/site";

export type Language = "en" | "fr";

const en = {
  nav: {
    home: "Home",
    about: "About",
    reniaHome: "RENIA HOME",
    reniaPro: "RENIA PRO",
    gallery: "Gallery",
    services: "Our services",
    commitments: "Our commitments",
    faq: "FAQ",
    contact: "Contact",
    quote: "Get a quote",
    whyRenia: "Why Renia",
    language: "Language",
    brandHome: "Renia Services — Home",
    mainNavigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    eyebrow: "Cleaning services",
    title: "Your trusted partner for the upkeep of your living and working spaces.",
    subtitle:
      "Professional cleaning services tailored to your needs, for individuals and businesses.",
    quote: "Get a free quote",
  },
  form: {
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    serviceType: "You are",
    serviceHome: "Individual (RENIA HOME)",
    servicePro: "Professional (RENIA PRO)",
    message: "Message",
    namePlaceholder: "Your full name",
    emailPlaceholder: "you@example.com",
    phonePlaceholder: "+33 6 00 00 00 00",
    messagePlaceholder: "Tell us about your space and your needs.",
    consent: "The quote is free and with no commitment.",
    submit: "Send",
    sending: "Sending…",
    successEyebrow: "Thank you",
    successTitle: "Thank you",
    successBody:
      "Thank you, your request has been received. The RENIA team is looking at your need and will come back with a tailored proposal.",
    successAgain: "Send another request",
    errorGeneric: `We could not save your request. Please email us at ${CONTACT_EMAIL}.`,
    setup:
      "Online saving is not configured yet. Please email us directly.",
  },
  footer: {
    blurb:
      "RENIA SERVICES, residential and professional cleaning. Service area: Yvelines (78).",
    servicesTitle: "Services",
    companyTitle: "RENIA SERVICES",
    legalTitle: "Legal",
    home: "RENIA HOME",
    pro: "RENIA PRO",
    gallery: "Gallery",
    about: "About",
    commitments: "Our commitments",
    contact: "Contact",
    legalNotice: "Legal notice",
    privacy: "Privacy policy",
    cookies: "Cookie policy",
    terms: "Terms of sale",
    rights: "All rights reserved.",
    signature: "RENIA SERVICES",
    qrLabel: "Scan the QR code to visit the website.",
  },
};

const fr: typeof en = {
  nav: {
    home: "Accueil",
    about: "À propos",
    reniaHome: "RENIA HOME",
    reniaPro: "RENIA PRO",
    gallery: "Galerie",
    services: "Nos services",
    commitments: "Nos engagements",
    faq: "FAQ",
    contact: "Contact",
    quote: "Obtenir un devis",
    whyRenia: "Pourquoi Renia",
    language: "Langue",
    brandHome: "Renia Services — Accueil",
    mainNavigation: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  hero: {
    eyebrow: "Services de nettoyage",
    title:
      "Votre partenaire de confiance pour l’entretien de vos espaces de vie et de travail.",
    subtitle:
      "Des prestations de nettoyage professionnelles, adaptées à vos besoins, pour les particuliers comme pour les professionnels.",
    quote: "Obtenir un devis gratuit",
  },
  form: {
    fullName: "Nom complet",
    email: "Email",
    phone: "Téléphone",
    serviceType: "Vous êtes",
    serviceHome: "Particulier (RENIA HOME)",
    servicePro: "Professionnel (RENIA PRO)",
    message: "Message",
    namePlaceholder: "Votre nom complet",
    emailPlaceholder: "vous@exemple.com",
    phonePlaceholder: "+33 6 00 00 00 00",
    messagePlaceholder: "Parlez-nous de votre espace et de vos besoins.",
    consent: "Le devis est gratuit et sans engagement.",
    submit: "Envoyer",
    sending: "Envoi…",
    successEyebrow: "Merci",
    successTitle: "Merci",
    successBody:
      "Merci, votre demande est bien reçue. L’équipe RENIA étudie votre besoin et revient vers vous avec une proposition adaptée.",
    successAgain: "Envoyer une autre demande",
    errorGeneric: `Impossible d’enregistrer votre demande. Écrivez-nous à ${CONTACT_EMAIL}.`,
    setup:
      "L’enregistrement en ligne n’est pas encore configuré. Écrivez-nous directement.",
  },
  footer: {
    blurb:
      "RENIA SERVICES, nettoyage résidentiel et professionnel. Zone d’intervention : Yvelines (78).",
    servicesTitle: "Prestations",
    companyTitle: "RENIA SERVICES",
    legalTitle: "Informations légales",
    home: "RENIA HOME",
    pro: "RENIA PRO",
    gallery: "Galerie",
    about: "À propos",
    commitments: "Nos engagements",
    contact: "Contact",
    legalNotice: "Mentions légales",
    privacy: "Politique de confidentialité",
    cookies: "Politique de cookies",
    terms: "CGV",
    rights: "Tous droits réservés.",
    signature: "RENIA SERVICES",
    qrLabel: "Scannez le QR code pour visiter le site.",
  },
};

export type Dictionary = typeof en;

export const dictionary: Record<Language, Dictionary> = { en, fr };
