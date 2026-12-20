import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "@/lib/site";

/**
 * Approved site copy — single source of truth.
 * All content follows docs/RENIA-SERVICES-website-content.docx.
 */
const en = {
  // Common
  slogan: "Healthy, serene and naturally welcoming spaces.",
  mainQuote: "Get a quote",
  menuHome: "Home",
  menuReniaHome: "RENIA HOME",
  menuReniaPro: "RENIA PRO",
  menuAbout: "About",
  menuContact: "Contact",
  footerDescription: `RENIA SERVICES, residential and professional cleaning. Service area: Yvelines (78). ${CONTACT_PHONE_DISPLAY} · ${CONTACT_EMAIL}.`,
  footerLinks: [
    "RENIA HOME",
    "RENIA PRO",
    "About",
    "Why Renia",
    "Contact",
    "Legal notice",
    "Privacy policy",
    "Cookie policy",
    "Terms of sale",
  ],

  // Homepage
  HeroTitle: "Healthy, clean and welcoming spaces.",
  HeroText:
    "Quality cleaning services for individuals and professionals.",
  HeroButtonPrimary: "Request a quote",
  HeroButtonSecondary: "Discover our services",
  YouAre: "You are:",
  AreasTitle: "Cleaning solutions adapted to every space",
  AreasSubtitle:
    "Whether you are an individual or a professional, RENIA SERVICES supports you with cleaning services adapted to your needs.",
  individualLabel: "Individual",
  individualService: "Home cleaning",
  homeAreaText:
    "Home cleaning and ironing. A clean, well-kept and comfortable home, with regular or one-off services adapted to your needs.",
  professionalLabel: "Professional",
  professionalService: "Premises and offices",
  proAreaText:
    "Cleaning and upkeep of professional premises. Offices, medical practices, shops and other premises, with tailor-made and reliable services.",
  HomeTitle: "RENIA HOME",
  ProTitle: "RENIA PRO",
  HomeButton: "Discover RENIA HOME",
  ProButton: "Discover RENIA PRO",
  QuoteCard: "Request a quote",

  whyEyebrow: "Our commitments",
  whyTitle: "Why choose RENIA SERVICES",
  whyIntro: "Service quality is at the heart of our commitments.",
  whyPillars: [
    {
      title: "Quality of service",
      body: "Services carried out with care.",
    },
    {
      title: "Tailored solutions",
      body: "Personalised services according to your needs.",
    },
    {
      title: "Reliability and trust",
      body: "A professional relationship built on seriousness and transparency.",
    },
    {
      title: "Flexibility and responsiveness",
      body: "Regular or one-off services, organised around your needs.",
    },
    {
      title: "Responsible practices",
      body: "Careful attention to the choice of products and their environmental impact.",
    },
  ],

  homeHow: {
    title: "How it works",
    intro: "Getting in touch with RENIA SERVICES is simple.",
    steps: [
      {
        title: "You contact us",
        body: "Tell us what you need through our form.",
      },
      {
        title: "You receive your proposal",
        body: "We send you a clear, tailored proposal.",
      },
      {
        title: "We carry out the service",
        body: "Once approved, we organise the service around your availability.",
      },
    ],
  },

  preFooterCta: {
    title: "Ready to Experience a Cleaner Space?",
    text: "At RENIA SERVICES, we offer tailored solutions to meet your cleaning needs, ensuring satisfaction and cleanliness every step of the way.",
    button: "Request a quote",
  },
  testimonials: {
    eyebrow: "Customer feedback",
    title: "What our customers say",
    note: "Sample testimonials shown for illustration until verified customer reviews are available.",
    items: [
      {
        quote:
          "I booked a deep clean before moving in and the flat was spotless. The team was punctual and careful with every detail.",
        name: "Claire",
        context: "Versailles",
      },
      {
        quote:
          "RENIA cleans our office twice a week. They're reliable, discreet, and the workspace is always ready before we arrive.",
        name: "Nadia",
        context: "Saint-Germain-en-Laye",
      },
      {
        quote:
          "They handle my Airbnb changeovers between guests. The place is fresh, tidy, and guests often mention the cleanliness.",
        name: "Julien",
        context: "Houilles",
      },
    ],
  },
  faqPage: {
    eyebrow: "Good to know",
    title: "Frequently asked questions.",
    intro:
      "Find answers to the most common questions here. If your question is not listed, contact us.",
    items: [
      {
        question: "What services does RENIA SERVICES offer?",
        answer:
          "RENIA SERVICES offers home cleaning and ironing for individuals, as well as cleaning and upkeep of professional premises for businesses.",
      },
      {
        question: "Do you offer regular and one-off services?",
        answer:
          "Yes. Our services can be regular or one-off, depending on your needs and your schedule.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Fill in our form or contact us directly. We review your request and send you a clear, tailored proposal.",
      },
      {
        question: "Do you work in the Yvelines?",
        answer:
          "Yes. RENIA SERVICES works in the Yvelines and surrounding areas, depending on the service and availability.",
      },
      {
        question: "Can I request a custom service?",
        answer:
          "Yes. Tell us what you need and we will study a tailored solution.",
      },
      {
        question: "Do you offer eco-friendly products?",
        answer:
          "Yes, eco-friendly cleaning products are available as an option. Mention it in your quote request.",
      },
    ],
    seeAll: "See all FAQs",
    stillTitle: "Another question?",
    stillText:
      "Write it in the “comments” field of your quote request.",
    stillCta: "Get a quote",
  },

  about: {
    eyebrow: "About us",
    title: "About RENIA SERVICES",
    intro:
      "A local cleaning company serving individuals and businesses in the Yvelines.",
    missionEyebrow: "Our mission",
    mission:
      "To look after your living and working spaces with care, so that you find healthy, serene and naturally welcoming places.",
    valuesTitle: "Our values",
    values: [
      {
        title: "Reliability",
        body: "We keep our commitments and our schedules.",
      },
      {
        title: "Professionalism",
        body: "Organised, supervised teams.",
      },
      {
        title: "Proximity",
        body: "A local company, in the Yvelines.",
      },
      {
        title: "Respect",
        body: "Respect for the customer, their home and our team.",
      },
      {
        title: "Environment",
        body: "Eco-friendly products offered as an option.",
      },
    ],
    // Reference-site figures: confirm before treating them as published claims.
    statsTitle: "Our commitments in numbers",
    stats: [
      { value: 15, label: "Years of experience" },
      { value: 250, label: "Happy clients" },
      { value: 100, label: "Employees" },
    ],
    visionEyebrow: "Our vision",
    visionBody:
      "In the medium term, RENIA SERVICES aims to become a recognised player in the cleaning sector in its local area, thanks to the quality of its services, customer loyalty and gradual growth in its activity.",
    brandEyebrow: "Our services",
    brandTitle: "One brand, two areas of expertise",
    brandHomeTitle: "RENIA HOME",
    brandHomeBody:
      "Home cleaning and ironing for individuals.",
    brandProTitle: "RENIA PRO",
    brandProBody:
      "Cleaning for offices, practices, shops, property managers and short-term rentals.",
    ctaEyebrow: "Your project",
    ctaTitle: "Let’s work together.",
    ctaText: "Tell us what you need and we will get back to you.",
    cta: "Get a quote",
  },

  contact: {
    eyebrow: "Get in touch",
    title: "Contact",
    intro: "A question, a quote request or a specific need? Write to us.",
    detailsEyebrow: "Practical information",
    detailsTitle: "Contact information",
    areaLabel: "Service area",
    areaValue:
      "Yvelines (78) and surrounding areas — including Ablis, Rambouillet, Versailles and Saint-Quentin-en-Yvelines. Availability depends on the service and the area.",
    phoneLabel: "Phone",
    phoneValue: CONTACT_PHONE_DISPLAY,
    emailLabel: "Email",
    emailValue: CONTACT_EMAIL,
    whatsappTitle: "Prefer WhatsApp?",
    whatsappText:
      "Send us a message on WhatsApp and we will reply as soon as possible.",
    whatsappButton: "Message us on WhatsApp",
    formEyebrow: "Write us",
    formTitle: "Tell us about your project.",
    formIntro:
      "Fill in the form and send us your request. We review it and come back with a tailored proposal.",
  },

  recruitment: {
    eyebrow: "Recruitment",
    title: "Join the RENIA team.",
    intro:
      "We are recruiting cleaning staff in the Yvelines, for work in private homes (RENIA HOME) and business premises (RENIA PRO).",
    lookingTitle: "What we are looking for",
    looking:
      "A taste for careful work and attention to detail; punctuality and reliability; good relations with customers; respect for instructions and the equipment entrusted to you.",
    cta: "Apply",
  },

  forms: {
    formTitle: "Get a free quote with no commitment",
    formIntro:
      "Tell us what you need. We review your request and get back to you with a tailored proposal.",
    youAre: "You are",
    individual: "Individual – RENIA HOME",
    professional: "Professional – RENIA PRO",
    contactDetails: "Your contact details",
    fullName: "Full name",
    namePlaceholder: "Jane Doe",
    phone: "Phone number",
    phonePlaceholder: "+33 6 12 34 56 78",
    phoneError: "Please enter a valid French phone number",
    email: "Email",
    emailPlaceholder: "jane@example.com",
    emailError: "Please enter a valid email address.",
    postalCode: "Postal code",
    postalCodePlaceholder: "78000",
    postalCodeError: "Please enter a valid 5-digit French postal code",
    city: "Town",
    cityPlaceholder: "Versailles",
    yourNeeds: "Your needs",
    organisationSection: "Organisation",
    premisesSection: "Premises",
    availabilitySection: "Frequency and availability",
    usefulSection: "Useful information",
    serviceType: "Type of service",
    services: ["Home cleaning", "Ironing", "Deep cleaning", "Other"],
    frequency: "Frequency",
    frequencies: [
      "Once",
      "Every week",
      "Every two weeks",
      "Once a month",
      "I don't know yet",
    ],
    comments: "Comments or additional information",
    commentsPlaceholder: "Anything useful (size, access, pets, frequency)…",
    ironingLabel: "I would also like ironing",
    homeServiceOther: "Please specify your need",
    ackTitle: "Consent",
    ackText:
      "I agree that RENIA SERVICES uses this information to reply to my quote request.",
    submitBtn: "Get my free quote",
    submitProBtn: "Request a professional quote",
    organisationName: "Organisation name",
    organisationPlaceholder: "Company name",
    sector: "Sector",
    sectors: [
      "Offices",
      "Shop",
      "Medical or paramedical practice",
      "Legal or accounting practice",
      "Property manager",
      "Airbnb / short-term rental",
      "Other",
    ],
    sectorOther: "Please specify your sector",
    sectorOtherPlaceholder: "Your sector",
    role: "Role",
    rolePlaceholder: "Manager",
    address: "Address",
    addressPlaceholder: "12 Rose Street",
    surfaceArea: "Approximate surface area (m²)",
    surfacePlaceholder: "120",
    proServices: [
      "Regular cleaning",
      "Preparing a property between stays (Airbnb)",
      "One-off cleaning",
      "Restoration or end-of-works cleaning",
      "Window cleaning",
      "Other or tailor-made",
    ],
    serviceOther: "Please specify the service",
    serviceOtherPlaceholder: "Your need",
    proFrequencies: [
      "One-off",
      "Weekly",
      "Several times a week",
      "Monthly",
      "To be agreed",
    ],
    startDate: "Preferred start date (optional)",
    hours: "Possible service hours",
    hoursPlaceholder: "E.g. before 8am, after 6pm",
    siteVisit: "Site visit",
    siteVisitLabel: "I would like a site visit",
    specialNeeds: "Special needs (optional)",
    specialNeedsPlaceholder: "Anything useful (access, constraints, expectations)…",
    requiredError: "Please complete all required fields.",
    consentError: "Please confirm your consent.",
    surfaceError: "Please enter a valid surface area.",
    choiceTitle: "You are:",
    choiceHome: "Individual (RENIA HOME)",
    choicePro: "Professional (RENIA PRO)",
    free: "The quote is free and with no commitment.",
    confirmation:
      "Thank you, your request has been received. The RENIA team is looking at your need and will come back with a tailored proposal.",
    yes: "Yes",
    no: "No",
    requestHome: "RENIA HOME quote request",
    requestPro: "RENIA PRO quote request",
    send: "Send",
    sending: "Sending…",
    error:
      "We could not send your request. Please try again or contact us directly.",
  },

  reniaHome: {
    eyebrow: "RENIA HOME",
    title: "RENIA HOME",
    intro:
      "Regular upkeep, one-off cleaning, deep cleaning and ironing for homes across the Yvelines, with a service organised around your needs and your routine.",
    heroPrimary: "Request a quote",
    heroSecondary: "See our services",
    servicesTitle: "Our services",
    servicesIntro:
      "A clear room-by-room list, so you know exactly what to expect.",
    services: [
      {
        title: "Kitchen",
        body: "Worktop, sink, outside of cabinets and appliances, hob and floors.",
        image: "/images/kit.jpg",
        icon: "kitchen" as const,
      },
      {
        title: "Bathroom and toilet",
        body: "Basin, shower or bath, mirrors, sanitary ware, tiles and floors.",
        image: "/images/bat.jpg",
        icon: "bathroom" as const,
      },
      {
        title: "Bedrooms",
        body: "Dusting, surfaces and furniture, floors, and airing the bed if agreed.",
        image: "/images/include-bedroom.png",
        icon: "bedroom" as const,
      },
      {
        title: "Living room and living areas",
        body: "Dusting, surfaces, accessible sofas and furniture, and floors.",
        image: "/images/include-living.png",
        icon: "living" as const,
      },
      {
        title: "Entrance and corridors",
        body: "Floors, accessible skirting boards, handles and switches.",
        image: "/images/ent.jpg",
        icon: "entrance" as const,
      },
      {
        title: "Bins",
        body: "Emptying the bins and putting in a clean bag.",
        image: "/images/bin.jpg",
        icon: "bins" as const,
      },
      {
        title: "Deep cleaning",
        body: "A more thorough clean adapted to your home, including areas that are hard to reach during routine cleaning. Quoted separately after a conversation with you.",
        image: "/images/deep.png",
        icon: "deep" as const,
      },
      {
        title: "Ironing",
        body: "Your laundry ironed with care, at your home. Add ironing to your cleaning by ticking the box in your quote request and giving the approximate amount in the comments.",
        image: "/images/include-ironing.png",
        icon: "ironing" as const,
      },
    ],
    extrasNote:
      "You can also ask for eco-friendly cleaning products, offered as an option, or a special request to be specified in your quote.",
    assessmentEyebrow: "Home assessment",
    assessmentTitle: "A home assessment tailored to your needs",
    assessmentIntro: "Personal support, right from the first contact.",
    assessmentBody:
      "To understand your expectations, a member of the RENIA SERVICES team can visit your home to discuss your needs.",
    assessmentBullets: [
      "Understand your routine and habits.",
      "Identify the services you want: home cleaning, ironing or regular upkeep.",
      "Assess the tasks involved and the time needed.",
      "Agree together on a clear plan suited to your home.",
      "Receive a personalised, no-obligation quote.",
    ],
    assessmentCommitmentLabel: "Our commitment:",
    assessmentCommitment:
      "A service that fits your daily life, with clarity, care and professionalism.",
    assessmentCta: "Request an assessment visit",
    benefitsTitle: "Why choose RENIA HOME?",
    benefits: [
      { label: "Organised, supervised teams", icon: "trust" as const },
      { label: "Eco-friendly products, optional on request", icon: "products" as const },
      { label: "A frequency that suits you", icon: "flexible" as const },
      { label: "A local company in the Yvelines", icon: "local" as const },
    ],
    faqEyebrow: "Good to know",
    faqTitle: "RENIA HOME FAQ",
    faqs: [
      {
        question: "What home services do you offer?",
        answer:
          "Home cleaning, regular or one-off cleaning, deep cleaning and ironing. If your need is different, tell us in the form: we review every request.",
      },
      {
        question: "Do you offer regular and one-off services?",
        answer:
          "Yes. We can organise regular visits or a one-off service, depending on your needs and your schedule.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Fill in our form or contact us directly. We review your request and send you a clear, tailored proposal.",
      },
      {
        question: "Do you work in the Yvelines?",
        answer:
          "Yes. RENIA HOME works in the Yvelines and surrounding areas, depending on the service and availability.",
      },
      {
        question: "Do you offer eco-friendly products?",
        answer:
          "Yes, eco-friendly cleaning products are available as an option. Mention it in your quote request.",
      },
    ],
    ctaEyebrow: "Your project",
    ctaTitle: "Ready to ask for your quote?",
    ctaText: "Tell us about your home and your needs.",
    cta: "Get a quote",
  },

  reniaPro: {
    title: "RENIA PRO",
    intro:
      "Professional cleaning of your premises, with complete confidence.",
    heroIntro2:
      "Quality services adapted to businesses and professionals in the Yvelines.",
    heroPrimary: "Request a quote",
    heroSecondary: "See our services",
    sectorsEyebrow: "Professional services",
    sectorsTitle: "Our sectors",
    sectors: [
      {
        title: "Offices and businesses",
        body: "Clean, pleasant workspaces that support performance.",
        image: "/images/pro-offices.png",
      },
      {
        title: "Medical and paramedical practices",
        body: "A healthy environment, compliant with hygiene requirements.",
        image: "/images/pro-practices.png",
      },
      {
        title: "Accommodation and professional residences",
        body: "An impeccable welcome for your clients and colleagues.",
        image: "/images/acc.jpg",
      },
      {
        title: "Legal and accounting practices",
        body: "A discreet service adapted to the constraints of your legal or accounting practice.",
        image: "/images/legal.jpeg",
      },
      {
        title: "Shops",
        body: "Clean premises to welcome your customers.",
        image: "/images/shop.jpeg",
      },
      {
        title: "Property managers and shared areas",
        body: "Regular upkeep of your shared spaces (buildings, receptions, halls, etc.).",
        image: "/images/pro-property-managers.png",
      },
      {
        title: "Airbnb and short-term rentals",
        body: "Preparing properties between stays.",
        image: "/images/airbnb.jpg",
        href: "/renia-pro/airbnb",
      },
      {
        title: "Other business premises",
        body: "A tailor-made solution to suit your needs.",
        image: "/images/bus.jpeg",
      },
    ],
    tailorEyebrow: "Why choose RENIA PRO",
    tailorTitle: "Built Specifically for You",
    tailorBody:
      "We adapt the frequency, the hours and the scope of the service to your premises and your constraints.",
    tailorBullets: [
      "Quality and professionalism: services carried out with care.",
      "More responsible products and practices.",
      "A frequency that suits you: one-off, weekly or several times a week.",
      "Hours that fit your activity: before opening, during the day or after closing.",
      "A site visit to prepare a precise quote.",
      "A dedicated contact for follow-up.",
    ],
    methodEyebrow: "Our method",
    methodTitle: "From first contact to follow-up",
    methodSteps: [
      {
        title: "Visit and assessment",
        body: "We visit your premises and assess your needs.",
      },
      {
        title: "Proposal",
        body: "You receive a tailored quote, with no commitment.",
      },
      {
        title: "Service",
        body: "We carry out the service according to the agreed schedule.",
      },
      {
        title: "Follow-up",
        body: "We stay available to adjust the service.",
      },
    ],
    ctaEyebrow: "Your project",
    ctaTitle: "A professional cleaning project?",
    ctaText:
      "Let’s talk about your needs and receive a personalised quote.",
    cta: "Request a quote",
    airbnbPage: {
      eyebrow: "For hosts and guests",
      title:
        "Airbnb and short-term rentals: properties ready for your next guests.",
      intro:
        "RENIA PRO prepares your property between stays, so every arrival goes well.",
      primary: "Request an Airbnb quote",
      secondary: "Back to RENIA PRO",
      hostEyebrow: "For hosts",
      hostTitle: "What matters to a host",
      hostItems: [
        {
          title: "A spotless property",
          body: "Careful preparation between each departure and arrival.",
          image: "/images/spotless.jpg",
        },
        {
          title: "Suitable time slots",
          body: "We organise around your departure and arrival times.",
          image: "/images/slot.jpeg",
        },
        {
          title: "A single contact",
          body: "A local team in the Yvelines that you can easily reach.",
          image: "/images/sing.jpeg",
        },
      ],
      servicesTitle: "Our services",
      services: [
        "Full preparation of the property between bookings.",
        "Restoring it before a first rental.",
        "Regular cleaning according to your booking rhythm.",
        "A tailor-made solution for your property.",
      ],
      howTitle: "How it works",
      howSteps: [
        "You describe your property.",
        "We study your need (a visit may be offered).",
        "You receive a proposal.",
        "We come between each stay.",
      ],
      formEyebrow: "Airbnb quote",
      formTitle: "Request a quote for your property.",
      formIntro:
        "Tell us about your property and your booking rhythm. We review your request and come back with a tailored proposal.",
      propertyTown: "Town of the property",
      propertyTownPlaceholder: "Versailles",
      propertyCount: "Number of properties",
      propertyCounts: ["1", "2 to 3", "4 or more"],
      propertySize: "Property size",
      propertySizes: [
        "Studio",
        "2 rooms",
        "3 rooms",
        "4 rooms or more",
        "House",
      ],
      propertyFrequency: "Frequency",
      propertyFrequencies: [
        "Between each stay",
        "Weekly",
        "One-off",
        "To be agreed",
      ],
      platform: "Platform (optional)",
      platforms: ["Airbnb", "Booking", "Several", "Other"],
      notesPlaceholder:
        "Arrival and departure times, access to the property, linen…",
      submit: "Get my Airbnb quote",
      requestLabel: "Airbnb quote request",
      ctaEyebrow: "Your next arrival",
      ctaTitle: "Let’s prepare your property.",
      ctaText: "A local team, ready to step in between bookings.",
      cta: "Request an Airbnb quote",
    },
  },

  gallery: {
    heroEyebrow: "RENIA SERVICES",
    eyebrow: "Our work",
    title: "Gallery",
    intro:
      "A look, in photos and video, at the cleaning work our teams carry out in homes and professional premises.",
    collectionEyebrow: "Photos & videos",
    collectionTitle: "Our work in pictures",
    collectionIntro:
      "Browse photos and videos from our residential and professional cleaning work. New media is added as jobs are completed.",
    browseLabel: "Browse the collection",
    categoryHomeTitle: "RENIA HOME",
    categoryHomeBody:
      "Residential cleaning: houses, apartments and everyday upkeep.",
    categoryProTitle: "RENIA PRO",
    categoryProBody:
      "Professional cleaning: offices, practices, shops and shared areas.",
    categoryMediaTitle: "Photos & videos",
    categoryMediaBody: "Photos, short clips and before / after pairs.",
    verifiedTitle: "Real work only",
    verifiedBody:
      "We publish photos and videos of work carried out by our own teams. No stock library images or staged scenes.",
    galleryComing:
      "Photos and videos will be added here as completed jobs come in.",
    playVideo: "Play video",
    categoryLabel: "Category",
    recentTitle: "Completed work",
    emptyTitle: "Photos of our work are on their way",
    emptyBody:
      "We publish photos of completed assignments only. New images of our teams’ work will appear here as jobs are completed.",
    viewAll: "View the gallery",
    empty: "New photos and videos are on their way.",
    close: "Close",
    previous: "Previous",
    next: "Next",
    videoLabel: "Video",
    imageLabel: "Photo",
    filterAll: "All",
    filterHome: "Home cleaning",
    filterPro: "Offices & Pro",
    filterShops: "Retail",
    filterWindows: "Windows",
    filterVideos: "Videos (Jobs)",
    before: "Before",
    after: "After",
    ctaEyebrow: "Your space next",
    ctaTitle: "Let’s make your space feel cared for.",
    ctaText:
      "Tell us about your space and we will suggest the right service, clearly and without obligation.",
    cta: "Request a quote",
    bandTitle: "Convinced by the quality of our work?",
    bandText: "Call on RENIA SERVICES for your spaces.",
    bandPrimary: "Request a free quote",
    bandSecondary: "Contact us",
    setup: "The gallery will appear once media is uploaded.",
  },
};

const fr: typeof en = {
  // Common
  slogan: "Des espaces sains, sereins et naturellement accueillants.",
  mainQuote: "Obtenir un devis",
  menuHome: "Accueil",
  menuReniaHome: "RENIA HOME",
  menuReniaPro: "RENIA PRO",
  menuAbout: "À propos",
  menuContact: "Contact",
  footerDescription: `RENIA SERVICES, nettoyage résidentiel et professionnel. Zone d’intervention : Yvelines (78). ${CONTACT_PHONE_DISPLAY} · ${CONTACT_EMAIL}.`,
  footerLinks: [
    "RENIA HOME",
    "RENIA PRO",
    "À propos",
    "Pourquoi Renia",
    "Contact",
    "Mentions légales",
    "Politique de confidentialité",
    "Politique de cookies",
    "CGV",
  ],

  // Homepage
  HeroTitle: "Des espaces sains, propres et accueillants.",
  HeroText:
    "Des prestations de nettoyage de qualité pour les particuliers et les professionnels.",
  HeroButtonPrimary: "Demander un devis",
  HeroButtonSecondary: "Découvrir nos services",
  YouAre: "Vous êtes :",
  AreasTitle: "Des solutions adaptées à chaque espace",
  AreasSubtitle:
    "Que vous soyez un particulier ou un professionnel, RENIA SERVICES vous accompagne avec des prestations d’entretien adaptées à vos attentes.",
  individualLabel: "Particulier",
  individualService: "Ménage à domicile",
  homeAreaText:
    "Ménage et repassage à domicile. Un intérieur propre, soigné et confortable, avec des prestations régulières ou ponctuelles, adaptées à vos besoins.",
  professionalLabel: "Professionnel",
  professionalService: "Locaux et bureaux",
  proAreaText:
    "Entretien et nettoyage des locaux professionnels. Bureaux, cabinets médicaux, commerces et autres locaux, avec des prestations sur mesure et fiables.",
  HomeTitle: "RENIA HOME",
  ProTitle: "RENIA PRO",
  HomeButton: "Découvrir RENIA HOME",
  ProButton: "Découvrir RENIA PRO",
  QuoteCard: "Demander un devis",

  whyEyebrow: "Nos engagements",
  whyTitle: "Pourquoi choisir RENIA SERVICES ?",
  whyIntro: "La qualité du service, au cœur de nos engagements.",
  whyPillars: [
    {
      title: "Qualité de service",
      body: "Des prestations réalisées avec soin.",
    },
    {
      title: "Solutions adaptées",
      body: "Des interventions personnalisées selon vos besoins.",
    },
    {
      title: "Fiabilité et confiance",
      body: "Une relation professionnelle fondée sur le sérieux et la transparence.",
    },
    {
      title: "Souplesse et réactivité",
      body: "Des prestations régulières ou ponctuelles, organisées selon vos attentes.",
    },
    {
      title: "Pratiques responsables",
      body: "Une attention portée au choix des produits et à leur impact environnemental.",
    },
  ],

  homeHow: {
    title: "Comment ça marche ?",
    intro: "Faire appel à RENIA SERVICES, c’est simple.",
    steps: [
      {
        title: "Vous nous contactez",
        body: "Présentez-nous votre besoin via notre formulaire.",
      },
      {
        title: "Vous recevez votre proposition",
        body: "Nous vous transmettons une proposition adaptée et claire.",
      },
      {
        title: "Nous intervenons",
        body: "Après validation, nous organisons la prestation selon vos disponibilités.",
      },
    ],
  },

  preFooterCta: {
    title: "Prêt à profiter d’un espace plus propre ?",
    text: "Chez RENIA SERVICES, nous proposons des solutions adaptées à vos besoins de nettoyage, pour vous offrir satisfaction et propreté à chaque étape.",
    button: "Demander un devis",
  },
  testimonials: {
    eyebrow: "Avis clients",
    title: "Ce que disent nos clients",
    note: "Exemples de t\u00e9moignages pr\u00e9sent\u00e9s \u00e0 titre illustratif, en attendant de vrais avis clients v\u00e9rifi\u00e9s.",
    items: [
      {
        quote:
          "J'ai demand\u00e9 un grand nettoyage avant mon emm\u00e9nagement et l'appartement \u00e9tait impeccable. L'\u00e9quipe \u00e9tait ponctuelle et tr\u00e8s soigneuse.",
        name: "Claire",
        context: "Versailles",
      },
      {
        quote:
          "RENIA entretient nos bureaux deux fois par semaine. C'est toujours fiable, discret, et les locaux sont pr\u00eats avant notre arriv\u00e9e.",
        name: "Nadia",
        context: "Saint-Germain-en-Laye",
      },
      {
        quote:
          "Ils s'occupent des remises en \u00e9tat de mon Airbnb entre chaque s\u00e9jour. Le logement est propre, net, et les voyageurs le remarquent.",
        name: "Julien",
        context: "Houilles",
      },
    ],
  },
  faqPage: {
    eyebrow: "Bon à savoir",
    title: "Questions fréquentes.",
    intro:
      "Retrouvez ici les réponses aux questions les plus courantes. Si votre question n’est pas listée, contactez-nous.",
    items: [
      {
        question: "Quels types de prestations propose RENIA SERVICES ?",
        answer:
          "RENIA SERVICES propose le ménage et le repassage à domicile pour les particuliers, ainsi que l’entretien et le nettoyage des locaux professionnels pour les entreprises.",
      },
      {
        question: "Proposez-vous des prestations régulières et ponctuelles ?",
        answer:
          "Oui. Nos prestations peuvent être régulières ou ponctuelles, selon vos besoins et vos disponibilités.",
      },
      {
        question: "Comment obtenir un devis ?",
        answer:
          "Remplissez notre formulaire ou contactez-nous directement. Nous étudions votre demande et vous transmettons une proposition adaptée et claire.",
      },
      {
        question: "Intervenez-vous dans les Yvelines ?",
        answer:
          "Oui. RENIA SERVICES intervient dans les Yvelines et les secteurs environnants, selon la nature du service et les disponibilités.",
      },
      {
        question: "Puis-je demander une prestation personnalisée ?",
        answer:
          "Oui. Présentez-nous votre besoin et nous étudierons une solution sur mesure.",
      },
      {
        question: "Proposez-vous des produits écologiques ?",
        answer:
          "Oui, des produits d’entretien écologiques sont disponibles en option. Précisez-le dans votre demande de devis.",
      },
    ],
    seeAll: "Voir toutes les questions",
    stillTitle: "Une autre question ?",
    stillText:
      "Écrivez-la dans le champ « commentaires » de votre demande de devis.",
    stillCta: "Obtenir un devis",
  },

  about: {
    eyebrow: "À propos",
    title: "À propos de RENIA SERVICES",
    intro:
      "Une entreprise de nettoyage locale, au service des particuliers et des professionnels des Yvelines.",
    missionEyebrow: "Notre mission",
    mission:
      "Entretenir vos espaces de vie et de travail avec sérieux, pour que vous retrouviez des lieux sains, sereins et naturellement accueillants.",
    valuesTitle: "Nos valeurs",
    values: [
      {
        title: "Fiabilité",
        body: "Nous tenons nos engagements et nos horaires.",
      },
      {
        title: "Professionnalisme",
        body: "Des équipes organisées et encadrées.",
      },
      {
        title: "Proximité",
        body: "Une entreprise locale, dans les Yvelines.",
      },
      {
        title: "Respect",
        body: "Le respect du client, de son lieu de vie et de notre équipe.",
      },
      {
        title: "Environnement",
        body: "Des produits écologiques proposés en option.",
      },
    ],
    // Chiffres issus du site de référence : à confirmer avant publication.
    statsTitle: "Nos engagements en chiffres",
    stats: [
      { value: 15, label: "Années d’expérience" },
      { value: 250, label: "Clients satisfaits" },
      { value: 100, label: "Collaborateurs" },
    ],
    visionEyebrow: "Notre vision",
    visionBody:
      "À moyen terme, RENIA SERVICES ambitionne de devenir un acteur reconnu du secteur du nettoyage sur son territoire d’implantation, grâce à la qualité de ses prestations, à la fidélisation de sa clientèle et à une croissance progressive de son activité.",
    brandEyebrow: "Nos services",
    brandTitle: "Une marque, deux savoir-faire",
    brandHomeTitle: "RENIA HOME",
    brandHomeBody:
      "Ménage et repassage à domicile pour les particuliers.",
    brandProTitle: "RENIA PRO",
    brandProBody:
      "Nettoyage de bureaux, cabinets, commerces, syndics et locations courte durée.",
    ctaEyebrow: "Votre projet",
    ctaTitle: "Travaillons ensemble.",
    ctaText: "Décrivez-nous votre besoin et nous reviendrons vers vous.",
    cta: "Obtenir un devis",
  },

  contact: {
    eyebrow: "Nous contacter",
    title: "Contact",
    intro:
      "Une question, une demande de devis ou un besoin particulier ? Écrivez-nous.",
    detailsEyebrow: "Informations pratiques",
    detailsTitle: "Coordonnées",
    areaLabel: "Zone d’intervention",
    areaValue:
      "Yvelines (78) et secteurs environnants — notamment Ablis, Rambouillet, Versailles et Saint-Quentin-en-Yvelines. Les disponibilités dépendent de la prestation et du secteur.",
    phoneLabel: "Téléphone",
    phoneValue: CONTACT_PHONE_DISPLAY,
    emailLabel: "Email",
    emailValue: CONTACT_EMAIL,
    whatsappTitle: "Vous préférez WhatsApp ?",
    whatsappText:
      "Envoyez-nous un message sur WhatsApp et nous vous répondrons dans les meilleurs délais.",
    whatsappButton: "Écrivez-nous sur WhatsApp",
    formEyebrow: "Écrivez-nous",
    formTitle: "Parlez-nous de votre projet.",
    formIntro:
      "Remplissez le formulaire et envoyez-nous votre demande. Nous l’étudions et revenons vers vous avec une proposition adaptée.",
  },

  recruitment: {
    eyebrow: "Recrutement",
    title: "Rejoignez l’équipe RENIA.",
    intro:
      "Nous recrutons des agents d’entretien dans les Yvelines, pour des interventions chez des particuliers (RENIA HOME) et dans des locaux professionnels (RENIA PRO).",
    lookingTitle: "Ce que nous recherchons",
    looking:
      "Le goût du travail soigné et le souci du détail ; de la ponctualité et de la fiabilité ; un bon relationnel avec les clients ; le respect des consignes et du matériel confié.",
    cta: "Postuler",
  },

  forms: {
    formTitle: "Obtenir un devis gratuit et sans engagement",
    formIntro:
      "Dites-nous ce dont vous avez besoin. Nous étudions votre demande et revenons vers vous avec une proposition adaptée.",
    youAre: "Vous êtes",
    individual: "Particulier – RENIA HOME",
    professional: "Professionnel – RENIA PRO",
    contactDetails: "Vos coordonnées",
    fullName: "Nom et prénom",
    namePlaceholder: "Marie Dupont",
    phone: "Numéro de téléphone",
    phonePlaceholder: "06 12 34 56 78",
    phoneError:
      "Veuillez saisir un numéro de téléphone français valide (ex. 06 14 38 36 56 ou +33 6 14 38 36 56).",
    email: "Email",
    emailPlaceholder: "marie@exemple.fr",
    emailError: "Veuillez saisir une adresse email valide.",
    postalCode: "Code postal",
    postalCodePlaceholder: "78000",
    postalCodeError:
      "Veuillez saisir un code postal français valide à 5 chiffres (ex. 78000).",
    city: "Commune",
    cityPlaceholder: "Versailles",
    yourNeeds: "Vos besoins",
    organisationSection: "Organisation",
    premisesSection: "Locaux",
    availabilitySection: "Fréquence et disponibilités",
    usefulSection: "Informations utiles",
    serviceType: "Type de service",
    services: [
      "Ménage à domicile",
      "Repassage",
      "Grand nettoyage",
      "Autre",
    ],
    frequency: "Fréquence",
    frequencies: [
      "Une seule fois",
      "Chaque semaine",
      "Toutes les deux semaines",
      "Une fois par mois",
      "Je ne sais pas encore",
    ],
    comments: "Commentaires ou informations complémentaires",
    commentsPlaceholder: "Précisions utiles (surface, accès, animaux, fréquence)…",
    ironingLabel: "Je souhaite aussi du repassage",
    homeServiceOther: "Précisez votre besoin",
    ackTitle: "Consentement",
    ackText:
      "J’accepte que RENIA SERVICES utilise ces informations pour répondre à ma demande de devis.",
    submitBtn: "Obtenir mon devis gratuit",
    submitProBtn: "Demander un devis professionnel",
    organisationName: "Nom de l’organisation",
    organisationPlaceholder: "Nom de l’entreprise",
    sector: "Secteur",
    sectors: [
      "Bureaux",
      "Commerce",
      "Cabinet médical ou paramédical",
      "Cabinet juridique ou comptable",
      "Syndic",
      "Airbnb / location courte durée",
      "Autre",
    ],
    sectorOther: "Précisez votre secteur",
    sectorOtherPlaceholder: "Votre secteur",
    role: "Fonction",
    rolePlaceholder: "Gérante",
    address: "Adresse",
    addressPlaceholder: "12 rue des Lilas",
    surfaceArea: "Surface approximative (m²)",
    surfacePlaceholder: "120",
    proServices: [
      "Entretien régulier",
      "Préparation de logement entre deux séjours (Airbnb)",
      "Nettoyage ponctuel",
      "Remise en état ou fin de chantier",
      "Vitrerie",
      "Autre ou sur mesure",
    ],
    serviceOther: "Précisez la prestation",
    serviceOtherPlaceholder: "Votre besoin",
    proFrequencies: [
      "Ponctuel",
      "Chaque semaine",
      "Plusieurs fois par semaine",
      "Chaque mois",
      "À définir ensemble",
    ],
    startDate: "Date de démarrage souhaitée (facultatif)",
    hours: "Horaires d’intervention possibles",
    hoursPlaceholder: "Ex. avant 8h, après 18h",
    siteVisit: "Visite sur site",
    siteVisitLabel: "Je souhaite une visite sur site",
    specialNeeds: "Besoins particuliers (facultatif)",
    specialNeedsPlaceholder: "Précisions utiles (accès, contraintes, attentes)…",
    requiredError: "Veuillez remplir tous les champs obligatoires.",
    consentError: "Veuillez confirmer votre consentement.",
    surfaceError: "Veuillez saisir une superficie valide.",
    choiceTitle: "Vous êtes :",
    choiceHome: "Particulier (RENIA HOME)",
    choicePro: "Professionnel (RENIA PRO)",
    free: "Le devis est gratuit et sans engagement.",
    confirmation:
      "Merci, votre demande est bien reçue. L’équipe RENIA étudie votre besoin et revient vers vous avec une proposition adaptée.",
    yes: "Oui",
    no: "Non",
    requestHome: "Demande de devis RENIA HOME",
    requestPro: "Demande de devis RENIA PRO",
    send: "Envoyer",
    sending: "Envoi…",
    error:
      "Impossible d’envoyer votre demande. Veuillez réessayer ou nous contacter directement.",
  },

  reniaHome: {
    eyebrow: "RENIA HOME",
    title: "RENIA HOME",
    intro:
      "Entretien régulier, entretien ponctuel, grand nettoyage et repassage pour les logements des Yvelines, avec une prestation organisée selon vos besoins et votre quotidien.",
    heroPrimary: "Demander un devis",
    heroSecondary: "Voir nos services",
    servicesTitle: "Nos services",
    servicesIntro:
      "Une liste claire, pièce par pièce, pour savoir exactement à quoi vous attendre.",
    services: [
      {
        title: "Cuisine",
        body: "Plan de travail, évier, extérieur des meubles et de l’électroménager, plaques de cuisson et sols.",
        image: "/images/kit.jpg",
        icon: "kitchen" as const,
      },
      {
        title: "Salle de bain et WC",
        body: "Lavabo, douche ou baignoire, miroirs, sanitaires, carrelage et sols.",
        image: "/images/bat.jpg",
        icon: "bathroom" as const,
      },
      {
        title: "Chambres",
        body: "Dépoussiérage, surfaces et meubles, sols, et aération du lit si convenu.",
        image: "/images/include-bedroom.png",
        icon: "bedroom" as const,
      },
      {
        title: "Séjour et pièces de vie",
        body: "Dépoussiérage, surfaces, canapés et meubles accessibles, et sols.",
        image: "/images/include-living.png",
        icon: "living" as const,
      },
      {
        title: "Entrée et couloirs",
        body: "Sols, plinthes accessibles, poignées et interrupteurs.",
        image: "/images/ent.jpg",
        icon: "entrance" as const,
      },
      {
        title: "Poubelles",
        body: "Vidage des poubelles et remise en place d’un sac propre.",
        image: "/images/bin.jpg",
        icon: "bins" as const,
      },
      {
        title: "Grand nettoyage",
        body: "Un nettoyage plus approfondi adapté à votre logement, y compris les zones peu accessibles lors d’un entretien courant. Prestation chiffrée à part, après échange avec vous.",
        image: "/images/deep.png",
        icon: "deep" as const,
      },
      {
        title: "Repassage",
        body: "Votre linge repassé avec soin, chez vous. Ajoutez le repassage à votre ménage en cochant la case dans votre demande de devis et en précisant la quantité approximative dans les commentaires.",
        image: "/images/include-ironing.png",
        icon: "ironing" as const,
      },
    ],
    extrasNote:
      "Vous pouvez aussi demander des produits d’entretien écologiques, proposés en option, ou une demande particulière à préciser dans votre devis.",
    assessmentEyebrow: "Évaluation à domicile",
    assessmentTitle: "Évaluation de vos besoins à domicile",
    assessmentIntro: "Un accompagnement personnalisé, dès le premier contact.",
    assessmentBody:
      "Pour bien comprendre vos attentes, un membre de l’équipe RENIA SERVICES peut se déplacer à votre domicile afin d’échanger avec vous sur vos besoins.",
    assessmentBullets: [
      "Comprendre votre organisation et vos habitudes.",
      "Identifier les prestations souhaitées : ménage, repassage ou entretien régulier.",
      "Évaluer les tâches à réaliser et le temps nécessaire.",
      "Définir ensemble un cahier des charges adapté à votre logement.",
      "Vous proposer un devis personnalisé et sans engagement.",
    ],
    assessmentCommitmentLabel: "Notre engagement :",
    assessmentCommitment:
      "Vous proposer un service adapté à votre quotidien, avec clarté, écoute et professionnalisme.",
    assessmentCta: "Demander une visite d’évaluation",
    benefitsTitle: "Pourquoi choisir RENIA HOME ?",
    benefits: [
      { label: "Des équipes organisées et encadrées", icon: "trust" as const },
      {
        label: "Des produits écologiques, en option sur demande",
        icon: "products" as const,
      },
      { label: "Une fréquence qui vous convient", icon: "flexible" as const },
      {
        label: "Une entreprise locale dans les Yvelines",
        icon: "local" as const,
      },
    ],
    faqEyebrow: "Bon à savoir",
    faqTitle: "FAQ RENIA HOME",
    faqs: [
      {
        question: "Quels services proposez-vous à domicile ?",
        answer:
          "Ménage à domicile, entretien régulier ou ponctuel, grand nettoyage et repassage. Si votre besoin est différent, indiquez-le dans le formulaire : nous étudions chaque demande.",
      },
      {
        question: "Proposez-vous des prestations régulières et ponctuelles ?",
        answer:
          "Oui. Nous organisons des passages réguliers ou une prestation ponctuelle, selon vos besoins et vos disponibilités.",
      },
      {
        question: "Comment obtenir un devis ?",
        answer:
          "Remplissez notre formulaire ou contactez-nous directement. Nous étudions votre demande et vous transmettons une proposition adaptée et claire.",
      },
      {
        question: "Intervenez-vous dans les Yvelines ?",
        answer:
          "Oui. RENIA HOME intervient dans les Yvelines et les secteurs environnants, selon la prestation et les disponibilités.",
      },
      {
        question: "Proposez-vous des produits écologiques ?",
        answer:
          "Oui, des produits d’entretien écologiques sont disponibles en option. Précisez-le dans votre demande de devis.",
      },
    ],
    ctaEyebrow: "Votre projet",
    ctaTitle: "Prêt à demander votre devis ?",
    ctaText: "Décrivez-nous votre logement et vos besoins.",
    cta: "Obtenir un devis",
  },

  reniaPro: {
    title: "RENIA PRO",
    intro:
      "Le nettoyage professionnel de vos espaces, en toute confiance.",
    heroIntro2:
      "Des prestations de qualité, adaptées aux entreprises et aux professionnels dans les Yvelines.",
    heroPrimary: "Demander un devis",
    heroSecondary: "Voir nos services",
    sectorsEyebrow: "Prestations professionnelles",
    sectorsTitle: "Nos secteurs",
    sectors: [
      {
        title: "Bureaux et entreprises",
        body: "Des espaces de travail propres, agréables et propices à la performance.",
        image: "/images/pro-offices.png",
      },
      {
        title: "Cabinets médicaux et paramédicaux",
        body: "Un environnement sain, conforme aux exigences d’hygiène.",
        image: "/images/pro-practices.png",
      },
      {
        title: "Hébergements et résidences professionnelles",
        body: "Un accueil impeccable pour vos clients et collaborateurs.",
        image: "/images/acc.jpg",
      },
      {
        title: "Cabinets juridiques et comptables",
        body: "Une intervention discrète, adaptée aux contraintes de votre cabinet juridique ou comptable.",
        image: "/images/legal.jpeg",
      },
      {
        title: "Commerces",
        body: "Des locaux propres pour accueillir vos clients.",
        image: "/images/shop.jpeg",
      },
      {
        title: "Syndics et parties communes",
        body: "L’entretien régulier de vos espaces partagés (immeubles, accueils, halls, etc.).",
        image: "/images/pro-property-managers.png",
      },
      {
        title: "Airbnb et locations courte durée",
        body: "Préparation des logements entre deux séjours.",
        image: "/images/airbnb.jpg",
        href: "/renia-pro/airbnb",
      },
      {
        title: "Autres locaux professionnels",
        body: "Une solution sur mesure adaptée à votre besoin.",
        image: "/images/bus.jpeg",
      },
    ],
    tailorEyebrow: "Pourquoi choisir RENIA PRO",
    tailorTitle: "Conçu spécialement pour vous",
    tailorBody:
      "Nous adaptons la fréquence, les horaires et le périmètre de la prestation à vos locaux et à vos contraintes.",
    tailorBullets: [
      "Qualité et professionnalisme : des prestations réalisées avec soin.",
      "Des produits et des pratiques plus responsables.",
      "Une fréquence adaptée : ponctuelle, hebdomadaire ou plusieurs fois par semaine.",
      "Des horaires adaptés à votre activité : avant l’ouverture, en journée ou après la fermeture.",
      "Une visite sur site pour établir un devis précis.",
      "Un interlocuteur dédié pour le suivi.",
    ],
    methodEyebrow: "Notre méthode",
    methodTitle: "Du premier contact au suivi",
    methodSteps: [
      {
        title: "Visite et évaluation",
        body: "Nous visitons vos locaux et évaluons vos besoins.",
      },
      {
        title: "Proposition",
        body: "Vous recevez un devis adapté, sans engagement.",
      },
      {
        title: "Intervention",
        body: "Nous réalisons la prestation selon le planning convenu.",
      },
      {
        title: "Suivi",
        body: "Nous restons à votre écoute pour ajuster la prestation.",
      },
    ],
    ctaEyebrow: "Votre projet",
    ctaTitle: "Un projet de nettoyage professionnel ?",
    ctaText:
      "Parlons de vos besoins et recevez un devis personnalisé.",
    cta: "Demander un devis",
    airbnbPage: {
      eyebrow: "Pour les hôtes et les voyageurs",
      title:
        "Airbnb et locations courte durée : des logements prêts pour vos prochains voyageurs.",
      intro:
        "RENIA PRO prépare votre logement entre deux séjours, pour que chaque arrivée se passe bien.",
      primary: "Demander un devis Airbnb",
      secondary: "Retour à RENIA PRO",
      hostEyebrow: "Pour les hôtes",
      hostTitle: "Ce qui compte pour un hôte",
      hostItems: [
        {
          title: "Un logement impeccable",
          body: "Une préparation soignée entre chaque départ et chaque arrivée.",
          image: "/images/spotless.jpg",
        },
        {
          title: "Des créneaux adaptés",
          body: "Nous nous organisons autour de vos horaires de départ et d’arrivée.",
          image: "/images/slot.jpeg",
        },
        {
          title: "Un interlocuteur unique",
          body: "Une équipe locale, dans les Yvelines, que vous pouvez joindre facilement.",
          image: "/images/sing.jpeg",
        },
      ],
      servicesTitle: "Nos prestations",
      services: [
        "Remise en état complète du logement entre deux réservations.",
        "Remise en état avant une première mise en location.",
        "Entretien régulier selon votre rythme de réservations.",
        "Solution sur mesure selon votre logement.",
      ],
      howTitle: "Comment ça marche",
      howSteps: [
        "Vous décrivez votre logement.",
        "Nous étudions votre besoin (une visite peut être proposée).",
        "Vous recevez une proposition.",
        "Nous intervenons entre chaque séjour.",
      ],
      formEyebrow: "Devis Airbnb",
      formTitle: "Demandez un devis pour votre logement.",
      formIntro:
        "Décrivez-nous votre logement et votre rythme de réservations. Nous étudions votre demande et revenons vers vous avec une proposition adaptée.",
      propertyTown: "Commune du logement",
      propertyTownPlaceholder: "Versailles",
      propertyCount: "Nombre de logements",
      propertyCounts: ["1", "2 à 3", "4 ou plus"],
      propertySize: "Taille du logement",
      propertySizes: [
        "Studio",
        "2 pièces",
        "3 pièces",
        "4 pièces ou plus",
        "Maison",
      ],
      propertyFrequency: "Fréquence",
      propertyFrequencies: [
        "Entre chaque séjour",
        "Chaque semaine",
        "Ponctuel",
        "À définir ensemble",
      ],
      platform: "Plateforme (facultatif)",
      platforms: ["Airbnb", "Booking", "Plusieurs", "Autre"],
      notesPlaceholder:
        "Horaires d’arrivée et de départ, accès au logement, linge…",
      submit: "Obtenir mon devis Airbnb",
      requestLabel: "Demande de devis Airbnb",
      ctaEyebrow: "Votre prochaine arrivée",
      ctaTitle: "Préparons votre logement.",
      ctaText: "Une équipe locale, prête à intervenir entre deux séjours.",
      cta: "Demander un devis Airbnb",
    },
  },

  gallery: {
    heroEyebrow: "RENIA SERVICES",
    eyebrow: "Nos réalisations",
    title: "Galerie",
    intro:
      "Un aperçu, en photos et en vidéos, des travaux de nettoyage réalisés par nos équipes à domicile et en locaux professionnels.",
    collectionEyebrow: "Photos & vidéos",
    collectionTitle: "Nos réalisations en images",
    collectionIntro:
      "Parcourez les photos et vidéos de nos interventions à domicile et en locaux professionnels. De nouveaux médias sont ajoutés au fil des prestations.",
    browseLabel: "Parcourir la galerie",
    categoryHomeTitle: "RENIA HOME",
    categoryHomeBody:
      "Nettoyage résidentiel : maisons, appartements et entretien du quotidien.",
    categoryProTitle: "RENIA PRO",
    categoryProBody:
      "Nettoyage professionnel : bureaux, cabinets, commerces et parties communes.",
    categoryMediaTitle: "Photos & vidéos",
    categoryMediaBody: "Photos, courtes vidéos et comparaisons avant / après.",
    verifiedTitle: "Uniquement de vraies prestations",
    verifiedBody:
      "Nous publions des photos et vidéos de prestations réalisées par nos propres équipes. Aucune image de banque d’images ni mise en scène.",
    galleryComing:
      "Des photos et vidéos seront ajoutées ici au fil des interventions réalisées.",
    playVideo: "Lire la vidéo",
    categoryLabel: "Catégorie",
    recentTitle: "Réalisations",
    emptyTitle: "Les photos de nos réalisations arrivent",
    emptyBody:
      "Nous publions uniquement des photos de prestations réellement effectuées. De nouvelles images du travail de nos équipes apparaîtront ici au fil des interventions.",
    viewAll: "Voir la galerie",
    empty: "De nouvelles photos et vidéos arrivent bientôt.",
    close: "Fermer",
    previous: "Précédent",
    next: "Suivant",
    videoLabel: "Vidéo",
    imageLabel: "Photo",
    filterAll: "Tout (All)",
    filterHome: "Ménage à domicile",
    filterPro: "Bureaux & Pro",
    filterShops: "Commerces",
    filterWindows: "Vitres",
    filterVideos: "Vidéos (Interventions)",
    before: "Avant",
    after: "Après",
    ctaEyebrow: "Votre espace, ensuite",
    ctaTitle: "Faisons de votre espace un lieu dont on prend soin.",
    ctaText:
      "Parlez-nous de votre espace et nous vous proposerons la prestation adaptée, clairement et sans engagement.",
    cta: "Demander un devis",
    bandTitle: "Convaincu par la qualité de notre travail ?",
    bandText: "Faites appel à RENIA SERVICES pour vos espaces.",
    bandPrimary: "Demander un devis gratuit",
    bandSecondary: "Nous contacter",
    setup: "La galerie apparaîtra dès que des médias seront ajoutés.",
  },
};

export type Translation = typeof en;

export const translations: Record<"en" | "fr", Translation> = { en, fr };
