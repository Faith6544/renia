# Image map

Source of truth: `src/lib/siteImages.ts` (alts/focal/sizes) and `src/lib/images.ts` (hardcoded paths, real extensions).

## Home
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| heroHomepage (top hero) | `/images/home.png` | Agent RENIA aspirant un salon lumineux et bien rangé | RENIA cleaner vacuuming a bright, tidy living room |
| homeCard | `/images/home-card.webp` | Intérieur de maison propre et lumineux | Clean, bright home interior |
| proCard | `/images/pro-card.jpg` | Espace professionnel nettoyé | Cleaned professional space |
| whyTeam | `/images/why-team.jpg` | Équipe de nettoyage professionnelle | Professional cleaning team |
| how1 | `/images/how-1-request.jpg` | Demande de devis | Quote request |
| how2 | `/images/how-2-proposal.jpg` | Proposition personnalisée | Tailored proposal |
| how3 | `/images/how-3-confirm.jpg` | Confirmation de l'intervention | Service confirmation |
| how4 | `/images/how-4-enjoy.jpg` | Intérieur propre après intervention | Clean space after service |

## Renia Home
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| heroHome (top hero, unchanged) | `/images/hero-home.jpg` | Salon propre et lumineux | Clean, bright living room |
| includeKitchen | `/images/include-kitchen.webp` | Cuisine propre | Clean kitchen |
| includeIroning | `/images/include-ironing.webp` | Repassage du linge | Ironing clothes |
| homeCard (service card) | `/images/home-card.webp` | Intérieur de maison propre et lumineux | Clean, bright home interior |
| deepClean | `/images/deep.png` | Équipe RENIA réalisant un grand nettoyage dans un salon lumineux | RENIA team carrying out a thorough deep clean in a bright living room |
| includeBathroom | `/images/include-bathroom.jpg` | Salle de bain propre | Clean bathroom |
| includeBedroom | `/images/include-bedroom.webp` | Chambre propre | Clean bedroom |
| includeLiving | `/images/include-living.webp` | Salon propre | Clean living room |
| includeFloors | `/images/include-floors.jpg` | Sols propres | Clean floors |
| bin | `/images/bin.jpg` | Poubelle vidée et sac propre | Emptied bin with clean bag |

## Renia Pro
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| heroPro | `/images/pro.png` | Équipe RENIA nettoyant un bureau moderne et lumineux | RENIA team cleaning a bright, modern office |
| proTailorMade | `/images/pro-tailor-made.jpg` | Solution de nettoyage sur mesure | Tailored cleaning solution |
| method1 | `/images/method-1-assessment.jpg` | Évaluation des besoins sur place | On-site needs assessment |
| method2 | `/images/method-2-proposal.jpg` | Proposition de prestation | Service proposal |
| method3 | `/images/method-3-service.jpg` | Prestation de nettoyage | Cleaning service |
| method4 | `/images/method-4-followup.jpg` | Suivi qualité | Quality follow-up |
| proOffices | `/images/pro-offices.webp` | Bureaux propres | Clean offices |
| proPractices | `/images/pro-practices.webp` | Cabinet professionnel propre | Clean professional practice |
| proShops | `/images/pro-shops.jpg` | Commerce propre | Clean shop |
| proPropertyManagers | `/images/pro-property-managers.webp` | Parties communes propres | Clean common areas |
| proAirbnb | `/images/pro-airbnb.jpg` | Location courte durée prête à accueillir | Short-term rental ready for guests |

## Airbnb (section on Renia Pro)
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| airbnbHero | `/images/airbnb-hero.jpg` | Logement Airbnb prêt pour les voyageurs | Airbnb property ready for guests |
| airbnbHostSpotless | `/images/airbnb-host-spotless.jpg` | Logement impeccable pour les hôtes | Spotless property for hosts |
| airbnbHostTimeslots | `/images/airbnb-host-timeslots.jpg` | Préparation entre deux séjours | Turnover between stays |
| airbnbHostTeam | `/images/airbnb-host-team.jpg` | Équipe de nettoyage pour locations courte durée | Cleaning team for short-term rentals |

## About
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| aboutHero | `/images/about.png` | Conseillère RENIA HOME en rendez-vous chez une cliente | RENIA HOME advisor meeting a client in her home |
| aboutMission | `/images/about-mission.jpg` | Mission de nettoyage Renia | Renia cleaning mission |
| aboutVision | `/images/about-vision.jpg` | Vision de Renia Services | Renia Services vision |
| aboutStory | `/images/about-story.jpg` | Histoire de Renia Services | Renia Services story |
| photo strip: homeCard | `/images/home-card.webp` | Service à domicile Renia | Renia home service |
| photo strip: proCard | `/images/pro-card.jpg` | Service professionnel Renia | Renia business service |
| photo strip: airbnbHostSpotless | `/images/airbnb-host-spotless.jpg` | Service locations courte durée Renia | Renia short-term rental service |

## Contact
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| contactHero (top hero, replaced) | `/images/contact-hero.jpg` | Conseillère Renia Services souriante, prête à répondre à votre demande | Friendly Renia Services contact person ready to answer your request |
| contactWhatsapp | `/images/contact-whatsapp.jpg` | Contacter Renia Services sur WhatsApp | Contact Renia Services on WhatsApp |
| qrcode ("Let's stay in touch" block) | `/images/qrcode.png` | QR code pour visiter le site Renia Services | QR code to visit the Renia Services website |

## FAQ
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| heroHome | `/images/hero-home.jpg` | Salon propre et lumineux | Clean, bright living room |

## Gallery
| Slot | File | Alt (FR) | Alt (EN) |
|---|---|---|---|
| heroPro | `/images/hero-pro.webp` | Nettoyage de locaux professionnels | Professional premises cleaning |
| grid | All photo files listed in `src/lib/media.ts` (every photo once) | Per-image (see `src/lib/imageAlts.ts`) | Per-image (see `src/lib/imageAlts.ts`) |

## Notes
- The main home hero uses `/images/home.png`.
- Logos (`logo.png`, `logo-footer.png`) and the QR code are not gallery photos.
- `npm run check:images` validates that referenced images exist and that `public/images` has no untracked files.
