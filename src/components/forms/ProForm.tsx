"use client";

import { useState } from "react";

import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, CONTACT_EMAIL } from "@/lib/site";

const PHONE_REGEX = /^(?:\+33|0)[1-9](?:[ .-]?\d{2}){4}$/;
const POSTAL_CODE_REGEX = /^\d{5}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ProFormState = {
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
  comments: string;
  consent: boolean;
};

const initialForm: ProFormState = {
  organisationName: "",
  sectorIndex: -1,
  contactName: "",
  role: "",
  phone: "",
  email: "",
  address: "",
  postalCode: "",
  city: "",
  surfaceArea: "",
  serviceIndex: -1,
  frequencyIndex: -1,
  comments: "",
  consent: false,
};

export default function ProForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ProFormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const updateField = <K extends keyof ProFormState>(
    field: K,
    value: ProFormState[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const buildMessage = () => {
    return [
      `${t.forms.formTitle} — RENIA PRO`,
      `${t.forms.youAre}: ${t.forms.professional}`,
      "",
      t.forms.contactDetails,
      `${t.forms.organisationName}: ${form.organisationName.trim()}`,
      `${t.forms.sector}: ${form.sectorIndex >= 0 ? t.forms.sectors[form.sectorIndex] : "-"}`,
      `${t.forms.fullName}: ${form.contactName.trim()}`,
      `${t.forms.role}: ${form.role.trim()}`,
      `${t.forms.phone}: ${form.phone.trim()}`,
      `${t.forms.email}: ${form.email.trim()}`,
      `${t.forms.address}: ${form.address.trim()}`,
      `${t.forms.postalCode}: ${form.postalCode.trim()}`,
      `${t.forms.city}: ${form.city.trim()}`,
      "",
      t.forms.yourNeeds,
      `${t.forms.surfaceArea}: ${form.surfaceArea.trim()} m²`,
      `${t.forms.serviceType}: ${form.serviceIndex >= 0 ? t.forms.services[form.serviceIndex] : "-"}`,
      `${t.forms.frequency}: ${form.frequencyIndex >= 0 ? t.forms.frequencies[form.frequencyIndex] : "-"}`,
      `${t.forms.comments}: ${form.comments.trim() || "-"}`,
    ].join("\n");
  };

  const handleSend = async () => {
    const requiredFieldsComplete =
      form.organisationName.trim() &&
      form.contactName.trim() &&
      form.role.trim() &&
      form.phone.trim() &&
      form.email.trim() &&
      form.address.trim() &&
      form.postalCode.trim() &&
      form.city.trim() &&
      form.surfaceArea.trim() &&
      form.sectorIndex >= 0 &&
      form.serviceIndex >= 0 &&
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

    const message = buildMessage();
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      t.forms.formTitle,
    )}&body=${encodeURIComponent(message)}`;

    window.location.href = mailtoUrl;
    window.setTimeout(() => {
      window.location.href = buildWhatsAppUrl(message);
    }, 120);

    setStatus("sent");
  };

  return (
    <form
      noValidate
      onSubmit={(event) => event.preventDefault()}
      className={`min-w-0`}
    >
      <fieldset className={`border-0 p-0`}>
        <legend className="eyebrow mb-5">{t.forms.contactDetails}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="pro-organisation" className="field-label">
              {t.forms.organisationName} <span className="font-semibold text-ink">*</span>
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
              className={`field-input`}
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
              className={`field-input cursor-pointer ${form.sectorIndex < 0 ? "text-gray-400" : "text-ink"}`}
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
              className={`field-input`}
              placeholder={t.forms.namePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-role" className="field-label">
              {t.forms.role} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="pro-role"
              name="role"
              type="text"
              required
              value={form.role}
              onChange={(event) => updateField("role", event.target.value)}
              className={`field-input`}
              placeholder={t.forms.rolePlaceholder}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className={`mt-10 border-0 p-0`}>
        <legend className="eyebrow mb-5">{t.forms.contactDetails}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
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
              className={`field-input`}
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
              className={`field-input`}
              placeholder={t.forms.emailPlaceholder}
            />
          </div>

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
              className={`field-input`}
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
              className={`field-input`}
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
              className={`field-input`}
              placeholder={t.forms.cityPlaceholder}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className={`mt-10 border-0 p-0`}>
        <legend className="eyebrow mb-5">{t.forms.yourNeeds}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="pro-surface" className="field-label">
              {t.forms.surfaceArea} <span className="font-semibold text-ink">*</span>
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
              className={`field-input`}
              placeholder={t.forms.surfacePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="pro-service" className="field-label">
              {t.forms.serviceType} <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="pro-service"
              name="serviceType"
              required
              value={form.serviceIndex}
              onChange={(event) =>
                updateField("serviceIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.serviceIndex < 0 ? "text-gray-400" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {t.forms.serviceType}
              </option>
              {t.forms.services.map((service, index) => (
                <option key={service} value={index}>
                  {service}
                </option>
              ))}
            </select>
          </div>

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
              className={`field-input cursor-pointer ${form.frequencyIndex < 0 ? "text-gray-400" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {t.forms.frequency}
              </option>
              {t.forms.frequencies.map((frequency, index) => (
                <option key={frequency} value={index}>
                  {frequency}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="pro-comments" className="field-label">
              {t.forms.comments}
            </label>
            <textarea
              id="pro-comments"
              name="comments"
              rows={5}
              value={form.comments}
              onChange={(event) => updateField("comments", event.target.value)}
              className={`field-input resize-none`}
              placeholder={t.forms.commentsPlaceholder}
            />
          </div>
        </div>
      </fieldset>

      <div className={`mt-10 rounded-lg bg-green-light p-6`}>
        <h3 className="text-lg font-extrabold">{t.forms.ackTitle}</h3>
        <label className={`mt-4 flex cursor-pointer items-start gap-4`}>
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={(event) => updateField("consent", event.target.checked)}
            className={`mt-1 h-5 w-5 shrink-0 accent-brand`}
          />
          <span className="text-base font-semibold leading-relaxed text-ink">
            {t.forms.ackText}
          </span>
        </label>

        <button
          type="button"
          onClick={handleSend}
          disabled={status === "sending"}
          className={`btn btn-primary mt-6 w-full cursor-pointer justify-center text-center disabled:opacity-50 sm:w-auto`}
        >
          {status === "sending" ? t.forms.sending : t.forms.submitBtn}
        </button>

        {status === "sent" ? (
          <p role="status" className={`mt-5 text-base font-semibold text-green-main`}>
            {t.forms.confirmation}
          </p>
        ) : null}
      </div>
    </form>
  );
}