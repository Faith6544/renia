import type { Translation } from "@/lib/translations";

export type HomeWhatsAppData = {
  fullName: string;
  email: string;
  phone: string;
  postalCode: string;
  city: string;
  serviceIndex: number;
  serviceOther: string;
  frequencyIndex: number;
  comments: string;
  ironing: boolean;
  taxAdvantageIndex: number;
};

export type AirbnbWhatsAppData = {
  fullName: string;
  phone: string;
  email: string;
  propertyTown: string;
  propertyCountIndex: number;
  propertySizeIndex: number;
  propertyFrequencyIndex: number;
  platformIndex: number;
  notes: string;
};

export type ProWhatsAppData = {
  organisationName: string;
  sectorIndex: number;
  sectorOther: string;
  contactName: string;
  role: string;
  phone: string;
  email: string;
  address: string;
  postalCode: string;
  city: string;
  surfaceArea: string;
  serviceIndex: number;
  serviceOther: string;
  frequencyIndex: number;
  startDate: string;
  hours: string;
  siteVisit: boolean;
  specialNeeds: string;
};

type Forms = Translation["forms"];
type AirbnbPage = Translation["reniaPro"]["airbnbPage"];

const MAX_COMMENTS = 700;

function cleanText(value: string) {
  return value.trim();
}

function cleanComment(value: string) {
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_COMMENTS).trim();
}

function pick(list: readonly string[], index: number) {
  return index >= 0 ? (list[index] ?? "") : "";
}

function line(label: string, value: string) {
  const cleaned = cleanText(value);
  return cleaned ? `${label}: ${cleaned}` : "";
}

function block(title: string, lines: string[]) {
  const kept = lines.filter(Boolean);
  return kept.length > 0 ? [title, ...kept].join("\n") : "";
}

function isLast(index: number, list: readonly string[]) {
  return index === list.length - 1;
}

export function buildHomeWhatsAppMessage(data: HomeWhatsAppData, forms: Forms) {
  const service = pick(forms.services, data.serviceIndex);
  const frequency = pick(forms.frequencies, data.frequencyIndex);
  const taxAdvantage =
    data.taxAdvantageIndex >= 0
      ? pick(forms.taxAdvantages, data.taxAdvantageIndex)
      : "";
  const comments = cleanComment(data.comments);
  const serviceIsOther = isLast(data.serviceIndex, forms.services);

  const contact = block(forms.contactDetails, [
    line(forms.fullName, data.fullName),
    line(forms.phone, data.phone),
    line(forms.email, data.email),
    line(forms.postalCode, data.postalCode),
    line(forms.city, data.city),
  ]);

  const needs = block(forms.yourNeeds, [
    line(forms.serviceType, service),
    serviceIsOther ? line(forms.homeServiceOther, data.serviceOther) : "",
    line(forms.frequency, frequency),
    `${forms.ironingLabel}: ${data.ironing ? forms.yes : forms.no}`,
    taxAdvantage ? line(forms.taxAdvantage, taxAdvantage) : "",
    comments ? line(forms.comments, comments) : "",
  ]);

  return [forms.requestHome, contact, needs].filter(Boolean).join("\n\n");
}

export function buildAirbnbWhatsAppMessage(
  data: AirbnbWhatsAppData,
  forms: Forms,
  page: AirbnbPage,
) {
  const platform =
    data.platformIndex >= 0 ? pick(page.platforms, data.platformIndex) : "";
  const notes = cleanComment(data.notes);

  const contact = block(forms.contactDetails, [
    line(forms.fullName, data.fullName),
    line(forms.phone, data.phone),
    line(forms.email, data.email),
  ]);

  const property = block(page.formEyebrow, [
    line(page.propertyTown, data.propertyTown),
    line(page.propertyCount, pick(page.propertyCounts, data.propertyCountIndex)),
    line(page.propertySize, pick(page.propertySizes, data.propertySizeIndex)),
    line(
      page.propertyFrequency,
      pick(page.propertyFrequencies, data.propertyFrequencyIndex),
    ),
    platform ? line(page.platform, platform) : "",
    notes ? line(forms.comments, notes) : "",
  ]);

  return [page.requestLabel, contact, property].filter(Boolean).join("\n\n");
}

export function buildProWhatsAppMessage(data: ProWhatsAppData, forms: Forms) {
  const sector = pick(forms.sectors, data.sectorIndex);
  const service = pick(forms.proServices, data.serviceIndex);
  const frequency = pick(forms.proFrequencies, data.frequencyIndex);
  const sectorIsOther = isLast(data.sectorIndex, forms.sectors);
  const serviceIsOther = isLast(data.serviceIndex, forms.proServices);
  const specialNeeds = cleanComment(data.specialNeeds);

  const organisation = block(forms.organisationSection, [
    line(forms.organisationName, data.organisationName),
    line(forms.sector, sector),
    sectorIsOther ? line(forms.sectorOther, data.sectorOther) : "",
  ]);

  const contact = block(forms.contactDetails, [
    line(forms.fullName, data.contactName),
    line(forms.role, data.role),
    line(forms.phone, data.phone),
    line(forms.email, data.email),
  ]);

  const premises = block(forms.premisesSection, [
    line(forms.address, data.address),
    line(forms.postalCode, data.postalCode),
    line(forms.city, data.city),
    line(forms.surfaceArea, data.surfaceArea),
    line(forms.serviceType, service),
    serviceIsOther ? line(forms.serviceOther, data.serviceOther) : "",
  ]);

  const availability = block(forms.availabilitySection, [
    line(forms.frequency, frequency),
    line(forms.startDate, data.startDate),
    line(forms.hours, data.hours),
    line(forms.siteVisit, data.siteVisit ? forms.yes : forms.no),
  ]);

  const useful = block(forms.usefulSection, [
    line(forms.specialNeeds, specialNeeds),
  ]);

  return [
    forms.requestPro,
    organisation,
    contact,
    premises,
    availability,
    useful,
  ]
    .filter(Boolean)
    .join("\n\n");
}
