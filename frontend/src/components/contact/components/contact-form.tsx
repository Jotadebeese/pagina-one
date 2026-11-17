"use client";

import React, { useActionState, useState } from "react";
import CTAButton from "@/components/common/cta-button";
import type { ContactDictionary } from "@/lib/i18n/types";
import { HONEYPOT_FIELD_NAME } from "@/lib/security";
import { submitContactInquiry } from "../actions";
import type {
  BudgetOption,
  ContactActionState,
  ProjectTypeOption,
  TimelineOption,
} from "../types";
import Turnstile from "./turnstile";

interface ContactFormProps {
  dict: ContactDictionary;
}

const TURNSTILE_ENABLED = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

/**
 * Interactive project brief form using semantic fieldset/legend radio-pill groups,
 * React 19 useActionState, hidden honeypot trap, and lazy Turnstile mounting.
 */
export default function ContactForm({ dict }: ContactFormProps) {
  const initialState: ContactActionState | null = null;
  const [state, formAction, pending] = useActionState(
    submitContactInquiry,
    initialState,
  );
  const [hasInteracted, setHasInteracted] = useState(false);

  const projectTypeOptions: { value: ProjectTypeOption; label: string }[] = [
    { value: "web-platform", label: dict.form.projectTypes.webPlatform },
    { value: "custom-system", label: dict.form.projectTypes.customSystem },
    { value: "retainer", label: dict.form.projectTypes.retainer },
    { value: "other", label: dict.form.projectTypes.other },
  ];

  const budgetOptions: { value: BudgetOption; label: string }[] = [
    { value: "tier1", label: dict.form.budgets.tier1 },
    { value: "tier2", label: dict.form.budgets.tier2 },
    { value: "tier3", label: dict.form.budgets.tier3 },
    { value: "unsure", label: dict.form.budgets.unsure },
  ];

  const timelineOptions: { value: TimelineOption; label: string }[] = [
    { value: "urgent", label: dict.form.timelines.urgent },
    { value: "standard", label: dict.form.timelines.standard },
    { value: "flexible", label: dict.form.timelines.flexible },
    { value: "ongoing", label: dict.form.timelines.ongoing },
  ];

  if (state?.result === "success") {
    return (
      <div
        role="status"
        className="border-border-color space-y-3 rounded-lg border bg-white p-6 sm:p-8"
      >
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
      className="border-border-color relative space-y-7 rounded-lg border bg-white p-6 sm:p-8"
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

      {/* Project Type Radio Pills */}
      <fieldset className="space-y-2.5">
        <legend className="text-foreground font-mono text-xs uppercase">
          {dict.form.projectTypeLabel}
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {projectTypeOptions.map((opt) => {
            const id = `projectType-${opt.value}`;
            const defaultChecked =
              (state?.submittedData?.projectType ?? "web-platform") ===
              opt.value;
            return (
              <div key={opt.value}>
                <input
                  id={id}
                  type="radio"
                  name="projectType"
                  value={opt.value}
                  defaultChecked={defaultChecked}
                  className="peer visually-hidden"
                />
                <label
                  htmlFor={id}
                  className="border-border-color peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-foreground flex min-h-11 cursor-pointer items-center rounded border bg-[#fafafa] px-3.5 py-2.5 text-xs font-medium text-[#5c544d] transition-colors hover:border-[#181411] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
                >
                  {opt.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      {/* Budget Band Radio Pills */}
      <fieldset className="space-y-2.5">
        <legend className="text-foreground font-mono text-xs uppercase">
          {dict.form.budgetLabel}
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {budgetOptions.map((opt) => {
            const id = `budget-${opt.value}`;
            const defaultChecked =
              (state?.submittedData?.budget ?? "tier1") === opt.value;
            return (
              <div key={opt.value}>
                <input
                  id={id}
                  type="radio"
                  name="budget"
                  value={opt.value}
                  defaultChecked={defaultChecked}
                  className="peer visually-hidden"
                />
                <label
                  htmlFor={id}
                  className="border-border-color peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-foreground flex min-h-11 cursor-pointer items-center rounded border bg-[#fafafa] px-3.5 py-2.5 text-xs font-medium text-[#5c544d] transition-colors hover:border-[#181411] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
                >
                  {opt.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      {/* Timeline Radio Pills */}
      <fieldset className="space-y-2.5">
        <legend className="text-foreground font-mono text-xs uppercase">
          {dict.form.timelineLabel}
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {timelineOptions.map((opt) => {
            const id = `timeline-${opt.value}`;
            const defaultChecked =
              (state?.submittedData?.timeline ?? "standard") === opt.value;
            return (
              <div key={opt.value}>
                <input
                  id={id}
                  type="radio"
                  name="timeline"
                  value={opt.value}
                  defaultChecked={defaultChecked}
                  className="peer visually-hidden"
                />
                <label
                  htmlFor={id}
                  className="border-border-color peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-foreground flex min-h-11 cursor-pointer items-center rounded border bg-[#fafafa] px-3.5 py-2.5 text-xs font-medium text-[#5c544d] transition-colors hover:border-[#181411] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
                >
                  {opt.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      <div className="border-border-color grid grid-cols-1 gap-5 border-t border-dashed pt-6 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="text-foreground block font-mono text-xs uppercase"
          >
            {dict.form.nameLabel} <span aria-hidden="true">*</span>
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
            className="border-border-color bg-background/50 focus:border-foreground min-h-12 w-full rounded border px-3.5 py-2.5 text-base outline-none"
          />
          {state?.errors?.name && (
            <p id="name-error" className="text-code-rust text-xs">
              {state.errors.name.join(", ")}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-foreground block font-mono text-xs uppercase"
          >
            {dict.form.emailLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            defaultValue={state?.submittedData?.email ?? ""}
            aria-invalid={!!state?.errors?.email}
            aria-describedby={state?.errors?.email ? "email-error" : undefined}
            placeholder={dict.form.emailPlaceholder}
            className="border-border-color bg-background/50 focus:border-foreground min-h-12 w-full rounded border px-3.5 py-2.5 text-base outline-none"
          />
          {state?.errors?.email && (
            <p id="email-error" className="text-code-rust text-xs">
              {state.errors.email.join(", ")}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="text-foreground block font-mono text-xs uppercase"
        >
          {dict.form.messageLabel} <span aria-hidden="true">*</span>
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
          className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-base outline-none"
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
