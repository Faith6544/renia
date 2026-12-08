"use client";

import { useState } from "react";

import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/site";
import {
  buildProWhatsAppMessage,
  type ProWhatsAppData,
} from "@/lib/whatsappMessage";

const PHONE_REGEX = /^(?:\+33[ .-]?|0)[1-9](?:[ .-]?\d{2}){4}$/;
const POSTAL_CODE_REGEX = /^\d{5}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ProFormState = ProWhatsAppData & { consent: boolean };

const initialForm: ProFormState = {
  organisationName: "",
  sectorIndex: -1,
  sectorOther: "",
  contactName: "",
  role: "",
  phone: "",
  email: "",
  address: "",
  postalCode: "",
  city: "",
  surfaceArea: "",
  serviceIndex: -1,
  serviceOther: "",
  frequencyIndex: -1,
  startDate: "",
  hours: "",
  siteVisit: false,
  specialNeeds: "",
  consent: false,
};

export default function ProForm({
  initialSectorIndex = -1,
}: {
  initialSectorIndex?: number;
}) {
  const { t } = useLanguage();
  const [form, setForm] = useState<ProFormState>({
    ...initialForm,
    sectorIndex: initialSectorIndex,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [emailFailed, setEmailFailed] = useState(false);

  const updateField = <K extends keyof ProFormState>(
    field: K,
    value: ProFormState[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const sectorIsOther = form.sectorIndex === t.forms.sectors.length - 1;
  const serviceIsOther = form.serviceIndex === t.forms.proServices.length - 1;

  const handleSend = async () => {
    const requiredFieldsComplete =
      form.organisationName.trim() &&
      form.sectorIndex >= 0 &&
      (!sectorIsOther || form.sectorOther.trim()) &&
      form.contactName.trim() &&
      form.phone.trim() &&
      form.email.trim() &&
      form.address.trim() &&
      form.postalCode.trim() &&
      form.city.trim() &&
      form.surfaceArea.trim() &&
      form.serviceIndex >= 0 &&
      (!serviceIsOther || form.serviceOther.trim()) &&
      form.frequencyIndex >= 0;

    if (!requiredFieldsComplete) {
      alert(t.forms.requiredError);
      return;
    }

    if (!PHONE_REGEX.test(form.phone.trim())) {
      alert(t.forms.phoneError);
      return;
    }

    if (!POSTAL_CODE_REGEX.test(form.postalCode.trim())) {
      alert(t.forms.postalCodeError);
      return;
    }

    if (!EMAIL_REGEX.test(form.email.trim())) {
      alert(t.forms.emailError);
      return;
    }

    if (Number(form.surfaceArea) <= 0) {
      alert(t.forms.surfaceError);
      return;
    }

    if (!form.consent) {
      alert(t.forms.consentError);
      return;
    }

    setStatus("sending");
    setEmailFailed(false);

    const submittedForm = form;
    const message = buildProWhatsAppMessage(submittedForm, t.forms);
    let emailSent = false;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: submittedForm.contactName.trim(),
          email: submittedForm.email.trim(),
          phone: submittedForm.phone.trim(),
          subject: t.forms.requestPro,
          message,
        }),
      });
      emailSent = response.ok;
    } catch {
      emailSent = false;
    }

    const url = buildWhatsAppUrl(message);

    setEmailFailed(!emailSent);
    setWhatsAppUrl(url);
    setStatus("sent");
  };

  return (
    <form
      noValidate
      onSubmit={(event) => event.preventDefault()}
      className="min-w-0"
    >
      <fieldset className="border-0 p-0">
        <legend className="eyebrow mb-5">
          {t.forms.organisationSection}
        </legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="pro-organisation" className="field-label">
              {t.forms.organisationName}{" "}
              <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-organisation"
              name="organisationName"
              type="text"
              autoComplete="organization"
              required
              value={form.organisationName}
              onChange={(event) =>
                updateField("organisationName", event.target.value)
              }
              className="field-input"
              placeholder={t.forms.organisationPlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-sector" className="field-label">
              {t.forms.sector} <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="pro-sector"
              name="sector"
              required
              value={form.sectorIndex}
              onChange={(event) =>
                updateField("sectorIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.sectorIndex < 0 ? "text-muted" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {t.forms.sector}
              </option>
              {t.forms.sectors.map((sector, index) => (
                <option key={sector} value={index}>
                  {sector}
                </option>
              ))}
            </select>
          </div>

          {sectorIsOther ? (
            <div className="sm:col-span-2">
              <label htmlFor="pro-sector-other" className="field-label">
                {t.forms.sectorOther}{" "}
                <span className="font-semibold text-ink">*</span>
              </label>
              <input
                id="pro-sector-other"
                name="sectorOther"
                type="text"
                required
                value={form.sectorOther}
                onChange={(event) =>
                  updateField("sectorOther", event.target.value)
                }
                className="field-input"
                placeholder={t.forms.sectorOtherPlaceholder}
              />
            </div>
          ) : null}
        </div>
      </fieldset>

      <fieldset className="mt-10 border-0 p-0">
        <legend className="eyebrow mb-5">{t.forms.contactDetails}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="pro-contact-name" className="field-label">
              {t.forms.fullName} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-contact-name"
              name="contactName"
              type="text"
              autoComplete="name"
              required
              value={form.contactName}
              onChange={(event) => updateField("contactName", event.target.value)}
              className="field-input"
              placeholder={t.forms.namePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-role" className="field-label">
              {t.forms.role}
            </label>
            <input
              id="pro-role"
              name="role"
              type="text"
              value={form.role}
              onChange={(event) => updateField("role", event.target.value)}
              className="field-input"
              placeholder={t.forms.rolePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-phone" className="field-label">
              {t.forms.phone} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              className="field-input"
              placeholder={t.forms.phonePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-email" className="field-label">
              {t.forms.email} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              className="field-input"
              placeholder={t.forms.emailPlaceholder}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-10 border-0 p-0">
        <legend className="eyebrow mb-5">{t.forms.premisesSection}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="pro-address" className="field-label">
              {t.forms.address} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-address"
              name="address"
              type="text"
              autoComplete="street-address"
              required
              value={form.address}
              onChange={(event) => updateField("address", event.target.value)}
              className="field-input"
              placeholder={t.forms.addressPlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-postal-code" className="field-label">
              {t.forms.postalCode} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-postal-code"
              name="postalCode"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              required
              value={form.postalCode}
              onChange={(event) =>
                updateField("postalCode", event.target.value.replace(/\D/g, ""))
              }
              className="field-input"
              placeholder={t.forms.postalCodePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-city" className="field-label">
              {t.forms.city} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              required
              value={form.city}
              onChange={(event) => updateField("city", event.target.value)}
              className="field-input"
              placeholder={t.forms.cityPlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-surface" className="field-label">
              {t.forms.surfaceArea}{" "}
              <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-surface"
              name="surfaceArea"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              required
              value={form.surfaceArea}
              onChange={(event) => updateField("surfaceArea", event.target.value)}
              className="field-input"
              placeholder={t.forms.surfacePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-service" className="field-label">
              {t.forms.serviceType}{" "}
              <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="pro-service"
              name="serviceType"
              required
              value={form.serviceIndex}
              onChange={(event) =>
                updateField("serviceIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.serviceIndex < 0 ? "text-muted" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {t.forms.serviceType}
              </option>
              {t.forms.proServices.map((service, index) => (
                <option key={service} value={index}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          {serviceIsOther ? (
            <div className="sm:col-span-2">
              <label htmlFor="pro-service-other" className="field-label">
                {t.forms.serviceOther}{" "}
                <span className="font-semibold text-ink">*</span>
              </label>
              <input
                id="pro-service-other"
                name="serviceOther"
                type="text"
                required
                value={form.serviceOther}
                onChange={(event) =>
                  updateField("serviceOther", event.target.value)
                }
                className="field-input"
                placeholder={t.forms.serviceOtherPlaceholder}
              />
            </div>
          ) : null}
        </div>
      </fieldset>

      <fieldset className="mt-10 border-0 p-0">
        <legend className="eyebrow mb-5">
          {t.forms.availabilitySection}
        </legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="pro-frequency" className="field-label">
              {t.forms.frequency} <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="pro-frequency"
              name="frequency"
              required
              value={form.frequencyIndex}
              onChange={(event) =>
                updateField("frequencyIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.frequencyIndex < 0 ? "text-muted" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {t.forms.frequency}
              </option>
              {t.forms.proFrequencies.map((frequency, index) => (
                <option key={frequency} value={index}>
                  {frequency}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pro-start-date" className="field-label">
              {t.forms.startDate}
            </label>
            <input
              id="pro-start-date"
              name="startDate"
              type="date"
              value={form.startDate}
              onChange={(event) => updateField("startDate", event.target.value)}
              className="field-input"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="pro-hours" className="field-label">
              {t.forms.hours}
            </label>
            <input
              id="pro-hours"
              name="hours"
              type="text"
              value={form.hours}
              onChange={(event) => updateField("hours", event.target.value)}
              className="field-input"
              placeholder={t.forms.hoursPlaceholder}
            />
          </div>

          <div className="sm:col-span-2">
            <p className="field-label">{t.forms.siteVisit}</p>
            <div
              role="radiogroup"
              aria-label={t.forms.siteVisit}
              className="grid gap-4 sm:grid-cols-2"
            >
              {[true, false].map((value) => (
                <label
                  key={String(value)}
                  className={`card-soft flex cursor-pointer items-center gap-4 p-5 ${
                    form.siteVisit === value ? "ring-2 ring-green-main" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="siteVisit"
                    checked={form.siteVisit === value}
                    onChange={() => updateField("siteVisit", value)}
                    className="h-5 w-5 accent-brand"
                  />
                  <span className="text-base font-bold text-ink">
                    {value ? t.forms.yes : t.forms.no}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-10 border-0 p-0">
        <legend className="eyebrow mb-5">{t.forms.usefulSection}</legend>

        <label htmlFor="pro-special-needs" className="field-label">
          {t.forms.specialNeeds}
        </label>
        <textarea
          id="pro-special-needs"
          name="specialNeeds"
          rows={5}
          value={form.specialNeeds}
          onChange={(event) => updateField("specialNeeds", event.target.value)}
          className="field-input resize-none"
          placeholder={t.forms.specialNeedsPlaceholder}
        />
      </fieldset>

      <div className="mt-10 rounded-lg bg-green-light p-6">
        <h3 className="text-lg font-bold">{t.forms.ackTitle}</h3>
        <label className="mt-4 flex cursor-pointer items-start gap-4">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={(event) => updateField("consent", event.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-brand"
          />
          <span className="text-base font-semibold leading-relaxed text-ink">
            {t.forms.ackText}
          </span>
        </label>

        <button
          type="button"
          onClick={handleSend}
          disabled={status === "sending"}
          className="btn btn-primary mt-6 w-full cursor-pointer justify-center text-center disabled:cursor-not-allowed disabled:bg-line disabled:text-muted sm:w-auto"
        >
          {status === "sending" ? t.forms.sending : t.forms.submitProBtn}
        </button>

        {status === "sent" ? (
          <div
            role="status"
            className="mt-5 rounded-lg border border-green-main/25 bg-white p-5"
          >
            <p
              className={`text-base font-semibold ${
                emailFailed ? "text-ink" : "text-green-main"
              }`}
            >
              {emailFailed ? t.forms.emailFailed : t.forms.confirmation}
            </p>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-4 flex w-full cursor-pointer justify-center text-center sm:w-auto"
            >
              {t.forms.whatsappButton}
            </a>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-ink">
              {t.forms.whatsappNote}
            </p>
          </div>
        ) : null}
      </div>
    </form>
  );
}
