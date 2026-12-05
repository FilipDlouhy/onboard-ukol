"use client";

import { useEffect, useState, type FormEvent } from "react";
import { GEO_CHECK_EVENT } from "@/components/GeoCheck";
import { buttonPrimary } from "@/components/site/ui";
import type { Locale } from "@/lib/i18n";
import { BUDGET_CHOICES, LIMITS, SERVICE_CHOICES } from "@/lib/types";
import type { NewConversationInput } from "@/lib/api-client";
import { getTranslations } from "@/content/translations";

type Props = {
  locale: Locale;
  onSubmit: (input: NewConversationInput) => void;
  error: string | null;
};

// 16px (text-base) at least, otherwise Safari on iPhone zooms the page when a field gets focus.
const fieldClass =
  "w-full border-2 border-line bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";

export function ContactForm({ locale, onSubmit, error }: Props) {
  const t = getTranslations(locale).contactForm;
  const labels = getTranslations(locale).formLabels;
  const [values, setValues] = useState<NewConversationInput>({
    name: "",
    email: "",
    website: "",
    service: "",
    budget: "",
    message: "",
    fax: "",
  });

  // Prefill the website from the GEO check the visitor ran at the top of the page.
  useEffect(() => {
    function prefillWebsite(event: Event) {
      const host = (event as CustomEvent<string>).detail;
      setValues((current) => ({ ...current, website: host }));
    }
    window.addEventListener(GEO_CHECK_EVENT, prefillWebsite);
    return () => window.removeEventListener(GEO_CHECK_EVENT, prefillWebsite);
  }, []);

  // Select values arrive as plain strings; the server validates them against the allowed list.
  function update(field: keyof NewConversationInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">{t.name}</span>
          <input
            required
            name="name"
            autoComplete="name"
            maxLength={LIMITS.nameMax}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={fieldClass}
            placeholder={t.namePlaceholder}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">{t.email}</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            maxLength={LIMITS.emailMax}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={fieldClass}
            placeholder={t.emailPlaceholder}
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-bold">
          {t.website}{" "}
          <span className="font-normal text-muted">{t.optional}</span>
        </span>
        <input
          name="website"
          autoComplete="url"
          inputMode="url"
          maxLength={LIMITS.websiteMax}
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
          className={fieldClass}
          placeholder={t.websitePlaceholder}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">
            {t.service}{" "}
            <span className="font-normal text-muted">{t.optional}</span>
          </span>
          <select
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            className={fieldClass}
          >
            <option value="">{t.choose}</option>
            {SERVICE_CHOICES.map((choice) => (
              <option key={choice} value={choice}>
                {labels.service[choice]}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">
            {t.budget}{" "}
            <span className="font-normal text-muted">{t.optional}</span>
          </span>
          <select
            name="budget"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            className={fieldClass}
          >
            <option value="">{t.choose}</option>
            {BUDGET_CHOICES.map((choice) => (
              <option key={choice} value={choice}>
                {labels.budget[choice]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Honeypot: hidden from people, so only a bot fills it in. Browsers rarely autofill a
          fax field (unlike "company"), so a real visitor should not trip it. */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          {t.honeypot}
          <input
            tabIndex={-1}
            name="fax"
            autoComplete="off"
            value={values.fax}
            onChange={(event) => update("fax", event.target.value)}
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-bold">{t.message}</span>
        <textarea
          required
          name="message"
          rows={4}
          maxLength={LIMITS.messageMax}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={`${fieldClass} resize-y`}
          placeholder={t.messagePlaceholder}
        />
      </label>

      {error && (
        <p
          role="alert"
          className="border-l-4 border-danger bg-danger/10 px-3.5 py-2.5 text-sm text-ink"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          {t.privacy}
        </p>
        <button type="submit" className={`shrink-0 ${buttonPrimary}`}>
          {t.submit}
        </button>
      </div>
    </form>
  );
}
