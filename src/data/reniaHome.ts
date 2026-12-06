import type { Language } from "@/data/dictionary";

export type ServiceIcon = "cleaning" | "ironing" | "support" | "deep";
export type BenefitIcon = "trust" | "products" | "flexible" | "local";

type ServiceItem = {
  title: string;
  body: string;
  image: string;
  icon: ServiceIcon;
};

type BenefitItem = {
  label: string;
  icon: BenefitIcon;
};

export type ReniaHomeCopy = {
  hero: {
    titleLead: string;
    titleAccent: string;
    description: string;
    support: string;
    primary: string;
    badges: string[];
  };
  services: {
    title: string;
    items: ServiceItem[];
  };
  benefits: {
    title: string;
    items: BenefitItem[];
  };
  cta: {
    title: string;
    text: string;
    button: string;
  };
};

const en: ReniaHomeCopy = {
  hero: {
    titleLead: "RENIA",
    titleAccent: "HOME",
    description:
      "Home services for a clean, comfortable and serene home.",
    support:
      "Cleaning, ironing and day-to-day support, provided by a trusted team in the Yvelines.",
    primary: "Request a quote",
    badges: ["Cleaning", "Ironing", "Day-to-day support"],
  },
  services: {
    title: "Our home services",
    items: [
      {
        title: "Regular or one-off cleaning",
        body: "A clean and pleasant home, at the pace that suits you.",
        image: "/images/include-kitchen.webp",
        icon: "cleaning",
      },
      {
        title: "Ironing",
        body: "Carefully finished linen, ready to wear.",
        image: "/images/include-ironing.webp",
        icon: "ironing",
      },
      {
        title: "Day-to-day assistance",
        body: "Kind support for older people (at home, shopping, small errands).",
        image: "/images/home-card.webp",
        icon: "support",
      },
      {
        title: "Deep cleaning and end of tenancy",
        body: "A thorough clean for a spotless property (moving in or out, Airbnb).",
        image: "/images/deep-clean.jpg",
        icon: "deep",
      },
    ],
  },
  benefits: {
    title: "Why choose RENIA HOME?",
    items: [
      { label: "A trusted team", icon: "trust" },
      { label: "Respectful products", icon: "products" },
      { label: "Flexible services", icon: "flexible" },
      { label: "A local service in the Yvelines", icon: "local" },
    ],
  },
  cta: {
    title: "Make your everyday life simpler today!",
    text: "Contact us for a personalised quote with no commitment.",
    button: "Request a quote",
  },
};

const fr: ReniaHomeCopy = {
  hero: {
    titleLead: "RENIA",
    titleAccent: "HOME",
    description:
      "Des services à domicile pour un intérieur propre, confortable et serein.",
    support:
      "Ménage, repassage et accompagnement du quotidien, réalisés par une équipe de confiance dans les Yvelines.",
    primary: "Demander un devis",
    badges: ["Ménage", "Repassage", "Assistance"],
  },
  services: {
    title: "Nos services à domicile",
    items: [
      {
        title: "Ménage régulier ou ponctuel",
        body: "Un intérieur propre et agréable, selon votre rythme.",
        image: "/images/include-kitchen.webp",
        icon: "cleaning",
      },
      {
        title: "Repassage",
        body: "Un linge soigné et prêt à l'emploi.",
        image: "/images/include-ironing.webp",
        icon: "ironing",
      },
      {
        title: "Assistance au quotidien",
        body: "Une aide bienveillante pour les personnes âgées (domicile, courses, petits services).",
        image: "/images/home-card.webp",
        icon: "support",
      },
      {
        title: "Grand nettoyage et fin de location",
        body: "Un nettoyage en profondeur pour un logement impeccable (emménagement, déménagement, Airbnb).",
        image: "/images/deep-clean.jpg",
        icon: "deep",
      },
    ],
  },
  benefits: {
    title: "Pourquoi choisir RENIA HOME ?",
    items: [
      { label: "Une équipe de confiance", icon: "trust" },
      { label: "Des produits respectueux", icon: "products" },
      { label: "Des prestations flexibles", icon: "flexible" },
      {
        label: "Un service de proximité dans les Yvelines",
        icon: "local",
      },
    ],
  },
  cta: {
    title: "Simplifiez votre quotidien dès aujourd'hui !",
    text: "Contactez-nous pour un devis personnalisé et sans engagement.",
    button: "Demander un devis",
  },
};

export const reniaHomeCopy: Record<Language, ReniaHomeCopy> = { en, fr };
