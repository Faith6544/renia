"use client";

import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import { useLanguage } from "@/context/LanguageContext";

type ServiceImageLightboxProps = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

/**
 * Shared service-photo viewer with localised labels. Renders nothing until an
 * image has been selected, so pages can keep a simple `number | null` state.
 */
export default function ServiceImageLightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: ServiceImageLightboxProps) {
  const { t } = useLanguage();

  if (index === null) return null;

  return (
    <ImageLightbox
      items={items}
      index={index}
      labels={{
        close: t.gallery.close,
        previous: t.gallery.previous,
        next: t.gallery.next,
        counter: (current, total) => `${current} / ${total}`,
      }}
      onClose={onClose}
      onIndexChange={onIndexChange}
    />
  );
}
