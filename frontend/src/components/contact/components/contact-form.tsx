"use client";

import React, { useActionState, useState } from "react";
import CTAButton from "@/components/common/cta-button";
import type { ContactDictionary } from "@/lib/i18n/types";
import { HONEYPOT_FIELD_NAME } from "@/lib/security";
import { submitContactInquiry } from "../actions";
import type { ContactActionState } from "../types";
import Turnstile from "./turnstile";

interface ContactFormProps {
  dict: ContactDictionary;
}

const TURNSTILE_ENABLED = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

/**
 * Interactive inquiry form using React 19 useActionState, hidden honeypot trap,
 * and lazy interaction tracking so third-party Turnstile scripts only mount after focus.
 */
export default function ContactForm({ dict }: ContactFormProps) {
  const initialState: ContactActionState | null = null;
  const [state, formAction, pending] = useActionState(
    submitContactInquiry,
    initialState,
  );
  const [hasInteracted, setHasInteracted] = useState(false);

  if (state?.result === "success") {
    return (
      <div className="border-border-color space-y-3 rounded-lg border bg-white p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#716860] uppercase">
          <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
          {dict.successBadge}
        </div>
        <h2 className="text-foreground text-2xl font-semibold">
          {dict.successTitle}
        </h2>
        <p className="text-sm leading-relaxed text-[#5c544d]">
          {dict.successMessage}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      onFocus={() => {
        if (!hasInteracted) setHasInteracted(true);
      }}
      data-turnstile-ready={hasInteracted ? "true" : "false"}
      noValidate
      className="border-border-color relative space-y-6 rounded-lg border bg-white p-6 sm:p-8"
    >
      {/* Hidden honeypot field to catch automated spam */}
      <div
        className="pointer-events-none absolute -top-[9999px] -left-[9999px] opacity-0 select-none"
        aria-hidden="true"
      >
        <label htmlFor={HONEYPOT_FIELD_NAME}>Company</label>
        <input
          id={HONEYPOT_FIELD_NAME}
          name={HONEYPOT_FIELD_NAME}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state?.result === "error" && state.message && (
        <div
          role="alert"
          className="border-code-rust/30 bg-code-rust/5 text-code-rust rounded border px-4 py-3 text-xs"
        >
          <p className="font-semibold">{state.message}</p>
          {state.errors?.server && (
            <p className="mt-1 opacity-80">({state.errors.server})</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="text-foreground block font-mono text-xs uppercase"
          >
            {dict.form.nameLabel}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            defaultValue={state?.submittedData?.name ?? ""}
            aria-invalid={!!state?.errors?.name}
            aria-describedby={state?.errors?.name ? "name-error" : undefined}
            placeholder={dict.form.namePlaceholder}
            className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-sm outline-none"
          />
          {state?.errors?.name && (
            <p id="name-error" className="text-code-rust text-xs">
              {state.errors.name.join(", ")}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-foreground block font-mono text-xs uppercase"
          >
            {dict.form.emailLabel}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state?.submittedData?.email ?? ""}
            aria-invalid={!!state?.errors?.email}
            aria-describedby={state?.errors?.email ? "email-error" : undefined}
            placeholder={dict.form.emailPlaceholder}
            className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-sm outline-none"
          />
          {state?.errors?.email && (
            <p id="email-error" className="text-code-rust text-xs">
              {state.errors.email.join(", ")}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="projectType"
          className="text-foreground block font-mono text-xs uppercase"
        >
          {dict.form.projectTypeLabel}
        </label>
        <select
          id="projectType"
          name="projectType"
          defaultValue={state?.submittedData?.projectType ?? "web-platform"}
          className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-sm outline-none"
        >
          <option value="web-platform">
            {dict.form.projectTypes.webPlatform}
          </option>
          <option value="custom-system">
            {dict.form.projectTypes.customSystem}
          </option>
          <option value="retainer">{dict.form.projectTypes.retainer}</option>
          <option value="other">{dict.form.projectTypes.other}</option>
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="message"
          className="text-foreground block font-mono text-xs uppercase"
        >
          {dict.form.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={state?.submittedData?.message ?? ""}
          aria-invalid={!!state?.errors?.message}
          aria-describedby={
            state?.errors?.message ? "message-error" : undefined
          }
          placeholder={dict.form.messagePlaceholder}
          className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-sm outline-none"
        />
        {state?.errors?.message && (
          <p id="message-error" className="text-code-rust text-xs">
            {state.errors.message.join(", ")}
          </p>
        )}
      </div>

      {hasInteracted && TURNSTILE_ENABLED && <Turnstile />}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <CTAButton type="submit" variant="primary" disabled={pending}>
          {pending ? dict.form.submitPending : dict.form.submitIdle}
        </CTAButton>
        <span className="font-mono text-[11px] text-[#716860]">
          {hasInteracted ? dict.form.spamReady : dict.form.spamProtected}
        </span>
      </div>
    </form>
  );
}
