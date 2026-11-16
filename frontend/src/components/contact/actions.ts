"use server";

import {
  isHoneypotTriggered,
  verifyTurnstileToken,
} from "@/lib/security";
import { validateContactForm } from "./schema";
import type {
  ContactActionState,
  ContactFormData,
  ProjectTypeOption,
} from "./types";

function parseProjectType(raw: FormDataEntryValue | null): ProjectTypeOption {
  const val = typeof raw === "string" ? raw : "web-platform";
  if (
    val === "web-platform" ||
    val === "custom-system" ||
    val === "retainer" ||
    val === "other"
  ) {
    return val;
  }
  return "web-platform";
}

/**
 * Server action handling project inquiry validation, honeypot trapping,
 * Turnstile verification, and optional webhook delivery.
 */
export async function submitContactInquiry(
  _prevState: ContactActionState | null,
  formData: FormData,
): Promise<ContactActionState> {
  const rawFormData: ContactFormData = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    projectType: parseProjectType(formData.get("projectType")),
    message: String(formData.get("message") ?? ""),
  };

  if (isHoneypotTriggered(formData)) {
    return {
      result: "success",
      message: "Thanks — your inquiry has been received.",
    };
  }

  const turnstileToken = String(
    formData.get("cf-turnstile-response") ||
      formData.get("turnstile_token") ||
      "",
  );
  const turnstileCheck = await verifyTurnstileToken(turnstileToken || null);
  if (!turnstileCheck.success) {
    return {
      result: "error",
      message:
        turnstileCheck.error ||
        "Security verification failed. Please try again.",
      errors: { server: turnstileCheck.error },
      submittedData: rawFormData,
    };
  }

  const validation = validateContactForm(rawFormData);
  if (!validation.success) {
    return {
      result: "error",
      message: "Please fix the highlighted fields and try again.",
      errors: validation.errors,
      submittedData: rawFormData,
    };
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      if (!response.ok) {
        return {
          result: "error",
          message: "Unable to deliver inquiry right now. Please try again.",
          errors: { server: "Delivery endpoint returned an error." },
          submittedData: rawFormData,
        };
      }
    } catch {
      return {
        result: "error",
        message: "Network error while sending inquiry. Please try again.",
        errors: { server: "Failed to reach delivery endpoint." },
        submittedData: rawFormData,
      };
    }
  }

  return {
    result: "success",
    message:
      "Thanks — your project inquiry is logged. We'll respond within 1 business day.",
  };
}
