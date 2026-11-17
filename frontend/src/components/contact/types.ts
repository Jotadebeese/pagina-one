export type ProjectTypeOption =
  | "web-platform"
  | "custom-system"
  | "retainer"
  | "other";

export type BudgetOption = "tier1" | "tier2" | "tier3" | "unsure";

export type TimelineOption = "urgent" | "standard" | "flexible" | "ongoing";

export interface ContactFormData {
  name: string;
  email: string;
  projectType: ProjectTypeOption;
  budget: BudgetOption;
  timeline: TimelineOption;
  message: string;
}

export interface ContactFieldErrors {
  name?: string[];
  email?: string[];
  projectType?: string[];
  budget?: string[];
  timeline?: string[];
  message?: string[];
  server?: string;
}

export interface ContactActionState {
  result: "success" | "error";
  message?: string;
  errors?: ContactFieldErrors;
  submittedData?: ContactFormData;
}
