"use client";

import { useState } from "react";

import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/site";
import {
  buildHomeWhatsAppMessage,
  type HomeWhatsAppData,
} from "@/lib/whatsappMessage";

const PHONE_REGEX = /^(?:\+33[ .-]?|0)[1-9](?:[ .-]?\d{2}){4}$/;
const POSTAL_CODE_REGEX = /^\d{5}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type HomeFormState = HomeWhatsAppData & { consent: boolean };

const initialForm: HomeFormState = {
  fullName: "",
  phone: "",
  email: "",
  postalCode: "",
  city: "",
  propertyType: "",
  surfaceArea: "",
  bathrooms: "",
  serviceIndex: -1,
  frequencyIndex: -1,
  comments: "",
  ironing: false,
  consent: false,
};

export default function HomeForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<HomeFormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [emailFailed, setEmailFailed] = useState(false);

  const updateField = <K extends keyof HomeFormState>(
    field: K,
    value: HomeFormState[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSend = async () => {
    const requiredFieldsComplete =
      form.fullName.trim() &&
      form.phone.trim() &&
      form.email.trim() &&
      form.postalCode.trim() &&
      form.city.trim() &&
      form.propertyType &&
      form.surfaceArea.trim() &&
      form.bathrooms.trim() &&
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

    if (Number(form.bathrooms) <= 0) {
      alert(t.forms.bathroomsError);
      return;
    }

    if (!form.consent) {
      alert(t.forms.consentError);
      return;
    }

    setStatus("sending");
    setEmailFailed(false);

    const submittedForm = form;
    const message = buildHomeWhatsAppMessage(submittedForm, t.forms);
    let emailSent = false;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: submittedForm.fullName.trim(),
          email: submittedForm.email.trim(),
          phone: submittedForm.phone.trim(),
          subject: `${t.forms.formTitle} - RENIA HOME`,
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

    window.setTimeout(() => {
      window.location.href = url;
    }, 80);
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
            <label htmlFor="home-full-name" className="field-label">
              {t.forms.fullName} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="home-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={form.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              className={`field-input`}
              placeholder={t.forms.namePlaceholder}
            />
          </div>

          <div>
            <label htmlFor="home-phone" className="field-label">
              {t.forms.phone} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="home-phone"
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
            <label htmlFor="home-email" className="field-label">
              {t.forms.email} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="home-email"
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

          <div>
            <label htmlFor="home-postal-code" className="field-label">
              {t.forms.postalCode} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="home-postal-code"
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
            <label htmlFor="home-city" className="field-label">
              {t.forms.city} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="home-city"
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
        <legend className="eyebrow mb-5">{t.forms.propertyDetails}</legend>

        <div className={`grid gap-4 sm:grid-cols-2`}>
          {(["apartment", "house"] as const).map((value) => (
            <label
              key={value}
              className={`card-soft card-lift flex cursor-pointer items-center gap-4 p-5 ${
                form.propertyType === value ? "ring-2 ring-green-main" : ""
              }`}
            >
              <input
                type="radio"
                name="propertyType"
                value={value}
                checked={form.propertyType === value}
                onChange={() => updateField("propertyType", value)}
                className={`h-5 w-5 accent-brand`}
              />
              <span className="text-base font-bold text-ink">
                {value === "apartment" ? t.forms.apartment : t.forms.house}
              </span>
            </label>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="home-surface" className="field-label">
              {t.forms.surfaceArea} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="home-surface"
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
            <label htmlFor="home-bathrooms" className="field-label">
              {t.forms.bathrooms} <span className="font-semibold text-ink">*</span>
            </label>
            <input
              id="home-bathrooms"
              name="bathrooms"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              required
              value={form.bathrooms}
              onChange={(event) => updateField("bathrooms", event.target.value)}
              className={`field-input`}
              placeholder={t.forms.bathroomsPlaceholder}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className={`mt-10 border-0 p-0`}>
        <legend className="eyebrow mb-5">{t.forms.yourNeeds}</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="home-service" className="field-label">
              {t.forms.serviceType} <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="home-service"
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
              {t.forms.services.map((service, index) => (
                <option key={service} value={index}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="home-frequency" className="field-label">
              {t.forms.frequency} <span className="font-semibold text-ink">*</span>
            </label>
            <select
              id="home-frequency"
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
              {t.forms.frequencies.map((frequency, index) => (
                <option key={frequency} value={index}>
                  {frequency}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-4">
              <input
                type="checkbox"
                name="ironing"
                checked={form.ironing}
                onChange={(event) =>
                  updateField("ironing", event.target.checked)
                }
                className="mt-1 h-5 w-5 shrink-0 accent-brand"
              />
              <span className="text-base font-semibold leading-relaxed text-ink">
                {t.forms.ironingLabel}
              </span>
            </label>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="home-comments" className="field-label">
              {t.forms.comments}
            </label>
            <textarea
              id="home-comments"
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
          className={`btn btn-primary mt-6 w-full cursor-pointer justify-center text-center disabled:bg-line disabled:text-muted disabled:cursor-not-allowed sm:w-auto`}
        >
          {status === "sending" ? t.forms.sending : t.forms.submitBtn}
        </button>

        {status === "sent" ? (
          <div
            role="status"
            className="mt-5 rounded-lg border border-green-main/25 bg-white p-5"
          >
            <p className="text-base font-semibold text-green-main">
              {t.forms.confirmation}
            </p>
            {emailFailed ? (
              <p className="mt-2 text-sm font-semibold text-red-700">
                {t.forms.whatsapp.emailFailed}
              </p>
            ) : null}
            <a
              href={whatsAppUrl}
              className="btn btn-primary mt-4 flex w-full cursor-pointer justify-center text-center sm:w-auto"
            >
              {t.forms.whatsapp.button}
            </a>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-ink">
              {t.forms.whatsapp.step}
            </p>
          </div>
        ) : null}
      </div>
    </form>
  );
}