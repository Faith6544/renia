import type { Translation } from "@/lib/translations";

export type HomeWhatsAppData = {
  fullName: string;
  email: string;
  phone: string;
  postalCode: string;
  city: string;
  propertyType: "apartment" | "house" | "";
  surfaceArea: string;
  bathrooms: string;
  serviceIndex: number;
  frequencyIndex: number;
  comments: string;
  ironing: boolean;
};

export type ProWhatsAppData = {
  organisationName: string;
  sectorIndex: number;
  contactName: string;
  role: string;
  phone: string;
  email: string;
  address: string;
  postalCode: string;
  city: string;
  surfaceArea: string;
  serviceIndex: number;
  frequencyIndex: number;
  startDate: string;
  hours: string;
  siteVisit: boolean;
  specialNeeds: string;
};

type Forms = Translation["forms"];

const MAX_COMMENTS = 500;

function cleanText(value: string) {
  return value.trim();
}

function cleanComment(value: string) {
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_COMMENTS).trim();
}

function fill(template: string, values: Record<string, string>) {
  return template.replace(
    /\{(\w+)\}/g,
    (_, key: string) => values[key] ?? "",
  );
}

function normalize(message: string) {
  const lines = message.split("\n").map((line) => line.trimEnd());
  const kept: string[] = [];

  const nextContent = (start: number) => {
    for (let index = start; index < lines.length; index += 1) {
      if (lines[index].trim() !== "") return lines[index];
    }
    return "";
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const previous = kept[kept.length - 1];

    if (line === "") {
      // Drop blank lines left by empty optional bullets inside a list.
      if (previous?.startsWith("- ") && nextContent(index + 1).startsWith("- ")) {
        continue;
      }
      if (previous === "") continue;
    }

    kept.push(line);
  }

  return kept.join("\n").trim();
}

function optionalLine(template: string, value: string, key: string) {
  const cleaned = cleanText(value);
  return cleaned ? fill(template, { [key]: cleaned }) : "";
}

export function buildHomeWhatsAppMessage(
  data: HomeWhatsAppData,
  forms: Forms,
) {
  const whatsapp = forms.whatsapp;
  const serviceType =
    data.serviceIndex >= 0 ? (forms.services[data.serviceIndex] ?? "") : "";
  const frequency =
    data.frequencyIndex >= 0
      ? (forms.frequencies[data.frequencyIndex] ?? "")
      : "";
  const propertyType =
    data.propertyType === "apartment"
      ? forms.apartment
      : data.propertyType === "house"
        ? forms.house
        : "";
  const comments = cleanComment(data.comments);

  return normalize(
    fill(whatsapp.homeTemplate, {
      fullName: cleanText(data.fullName),
      email: cleanText(data.email),
      phone: cleanText(data.phone),
      serviceType,
      propertyType,
      city: cleanText(data.city),
      postalCode: cleanText(data.postalCode),
      surface: cleanText(data.surfaceArea),
      bathrooms: cleanText(data.bathrooms),
      frequency,
      ironingLine: data.ironing ? whatsapp.homeIroningLine : "",
      commentsLine: optionalLine(
        whatsapp.homeCommentsLine,
        comments,
        "comments",
      ),
    }),
  );
}

export function buildProWhatsAppMessage(data: ProWhatsAppData, forms: Forms) {
  const whatsapp = forms.whatsapp;
  const sector =
    data.sectorIndex >= 0 ? (forms.sectors[data.sectorIndex] ?? "") : "";
  const serviceType =
    data.serviceIndex >= 0 ? (forms.services[data.serviceIndex] ?? "") : "";
  const frequency =
    data.frequencyIndex >= 0
      ? (forms.frequencies[data.frequencyIndex] ?? "")
      : "";
  const role = cleanText(data.role);
  const specialNeeds = cleanComment(data.specialNeeds);

  return normalize(
    fill(whatsapp.proTemplate, {
      fullName: cleanText(data.contactName),
      role: role ? fill(whatsapp.proRole, { role }) : "",
      organisationName: cleanText(data.organisationName),
      sector,
      email: cleanText(data.email),
      phone: cleanText(data.phone),
      serviceType,
      address: cleanText(data.address),
      postalCode: cleanText(data.postalCode),
      city: cleanText(data.city),
      surface: cleanText(data.surfaceArea),
      frequency,
      startDateLine: optionalLine(
        whatsapp.proStartDateLine,
        data.startDate,
        "startDate",
      ),
      hoursLine: optionalLine(whatsapp.proHoursLine, data.hours, "hours"),
      siteVisitLine: fill(whatsapp.proSiteVisitLine, {
        siteVisit: data.siteVisit ? whatsapp.yes : whatsapp.no,
      }),
      specialNeedsLine: optionalLine(
        whatsapp.proSpecialNeedsLine,
        specialNeeds,
        "specialNeeds",
      ),
    }),
  );
}
