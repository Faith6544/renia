"use client";

import { useState } from "react";

import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/site";
import {
  buildAirbnbWhatsAppMessage,
  type AirbnbWhatsAppData,
} from "@/lib/whatsappMessage";

const PHONE_REGEX = /^(?:\+33[ .-]?|0)[1-9](?:[ .-]?\d{2}){4}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type AirbnbFormState = AirbnbWhatsAppData & { consent: boolean };

const initialForm: AirbnbFormState = {
  fullName: "",
  phone: "",
  email: "",
  propertyTown: "",
  propertyCountIndex: -1,
  propertySizeIndex: -1,
  propertyFrequencyIndex: -1,
  platformIndex: -1,
  notes: "",
  consent: false,
};

export default function AirbnbForm() {
  const { t } = useLanguage();
  const page = t.reniaPro.airbnbPage;
  const [form, setForm] = useState<AirbnbFormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [emailFailed, setEmailFailed] = useState(false);

  const updateField = <K extends keyof AirbnbFormState>(
    field: K,
    value: AirbnbFormState[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSend = async () => {
    const requiredFieldsComplete =
      form.fullName.trim() &&
      form.phone.trim() &&
      form.email.trim() &&
      form.propertyTown.trim() &&
      form.propertyCountIndex >= 0 &&
      form.propertySizeIndex >= 0 &&
      form.propertyFrequencyIndex >= 0;

    if (!requiredFieldsComplete) {
      alert(t.forms.requiredError);
      return;
    }

    if (!PHONE_REGEX.test(form.phone.trim())) {
      alert(t.forms.phoneError);
      return;
    }

    if (!EMAIL_REGEX.test(form.email.trim())) {
      alert(t.forms.emailError);
      return;
    }

    if (!form.consent) {
      alert(t.forms.consentError);
      return;
    }

    setStatus("sending");
    setEmailFailed(false);

    const submittedForm = form;
    const message = buildAirbnbWhatsAppMessage(submittedForm, t.forms, page);
    let emailSent = false;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: submittedForm.fullName.trim(),
          email: submittedForm.email.trim(),
          phone: submittedForm.phone.trim(),
          subject: page.requestLabel,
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
        <legend className="eyebrow mb-5">{t.forms.contactDetails}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="airbnb-full-name" className="field-label">
              {t.forms.fullName} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="airbnb-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={form.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              className="field-input"
              placeholder={t.forms.namePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="airbnb-phone" className="field-label">
              {t.forms.phone} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="airbnb-phone"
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

          <div className="sm:col-span-2">
            <label htmlFor="airbnb-email" className="field-label">
              {t.forms.email} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="airbnb-email"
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
        <legend className="eyebrow mb-5">{page.formEyebrow}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="airbnb-town" className="field-label">
              {page.propertyTown}{" "}
              <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="airbnb-town"
              name="propertyTown"
              type="text"
              autoComplete="address-level2"
              required
              value={form.propertyTown}
              onChange={(event) =>
                updateField("propertyTown", event.target.value)
              }
              className="field-input"
              placeholder={page.propertyTownPlaceholder}
            />
          </div>

          <div>
            <label htmlFor="airbnb-count" className="field-label">
              {page.propertyCount}{" "}
              <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="airbnb-count"
              name="propertyCount"
              required
              value={form.propertyCountIndex}
              onChange={(event) =>
                updateField("propertyCountIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.propertyCountIndex < 0 ? "text-muted" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {page.propertyCount}
              </option>
              {page.propertyCounts.map((count, index) => (
                <option key={count} value={index}>
                  {count}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="airbnb-size" className="field-label">
              {page.propertySize}{" "}
              <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="airbnb-size"
              name="propertySize"
              required
              value={form.propertySizeIndex}
              onChange={(event) =>
                updateField("propertySizeIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.propertySizeIndex < 0 ? "text-muted" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {page.propertySize}
              </option>
              {page.propertySizes.map((size, index) => (
                <option key={size} value={index}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="airbnb-frequency" className="field-label">
              {page.propertyFrequency}{" "}
              <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="airbnb-frequency"
              name="propertyFrequency"
              required
              value={form.propertyFrequencyIndex}
              onChange={(event) =>
                updateField("propertyFrequencyIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.propertyFrequencyIndex < 0 ? "text-muted" : "text-ink"}`}
            >
              <option value="-1" disabled hidden>
                {page.propertyFrequency}
              </option>
              {page.propertyFrequencies.map((frequency, index) => (
                <option key={frequency} value={index}>
                  {frequency}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="airbnb-platform" className="field-label">
              {page.platform}
            </label>
            <select
              id="airbnb-platform"
              name="platform"
              value={form.platformIndex}
              onChange={(event) =>
                updateField("platformIndex", Number(event.target.value))
              }
              className={`field-input cursor-pointer ${form.platformIndex < 0 ? "text-muted" : "text-ink"}`}
            >
              <option value="-1">{page.platform}</option>
              {page.platforms.map((platform, index) => (
                <option key={platform} value={index}>
                  {platform}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="airbnb-notes" className="field-label">
              {t.forms.comments}
            </label>
            <textarea
              id="airbnb-notes"
              name="notes"
              rows={5}
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              className="field-input resize-none"
              placeholder={page.notesPlaceholder}
            />
          </div>
        </div>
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
          {status === "sending" ? t.forms.sending : page.submit}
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
