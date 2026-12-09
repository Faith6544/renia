import type { Metadata } from "next";

import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Galerie — RENIA SERVICES",
  description:
    "Photos des travaux de nettoyage réalisés par RENIA SERVICES à domicile et en locaux professionnels.",
};

export default function GalleryPage() {
  return <GalleryContent />;
}
