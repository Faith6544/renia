import type { Metadata } from "next";

import AirbnbContent from "./AirbnbContent";

export const metadata: Metadata = {
  title: "Airbnb et locations courte durée — RENIA PRO",
  description:
    "Préparation des logements entre deux séjours, remise en état et entretien régulier pour les hôtes Airbnb et les locations courte durée dans les Yvelines.",
};

export default function AirbnbPage() {
  return <AirbnbContent />;
}
