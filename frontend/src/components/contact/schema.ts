import type {
  BudgetOption,
  ContactFieldErrors,
  ContactFormData,
  ProjectTypeOption,
  TimelineOption,
} from "./types";

const VALID_PROJECT_TYPES: readonly ProjectTypeOption[] = [
  "web-platform",
  "custom-system",
  "retainer",
  "other",
];

const VALID_BUDGETS: readonly BudgetOption[] = [
  "tier1",
  "tier2",
  "tier3",
  "unsure",
];

const VALID_TIMELINES: readonly TimelineOption[] = [
  "urgent",
  "standard",
  "flexible",
  "ongoing",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactValidationResult =
  | { success: true; data: ContactFormData }
  | { success: false; errors: ContactFieldErrors };

/**
 * Pure TypeScript validation matching agency brief fields without external dependencies.
 */
export function validateContactForm(input: {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}): ContactValidationResult {
  const errors: ContactFieldErrors = {};

  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  const projectType = (VALID_PROJECT_TYPES as readonly string[]).includes(
    input.projectType,
  )
    ? (input.projectType as ProjectTypeOption)
    : "web-platform";

  const budget = (VALID_BUDGETS as readonly string[]).includes(input.budget)
    ? (input.budget as BudgetOption)
    : "unsure";

  const timeline = (VALID_TIMELINES as readonly string[]).includes(
    input.timeline,
  )
    ? (input.timeline as TimelineOption)
    : "standard";

  if (name.length < 1) {
    errors.name = ["Name is required."];
  }

  if (email.length < 1 || !EMAIL_REGEX.test(email)) {
    errors.email = ["Please enter a valid email address."];
  }

  if (message.length < 10) {
    errors.message = ["Project scope must be at least 10 characters."];
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      name,
      email,
      projectType,
      budget,
      timeline,
      message,
    },
  };
}
