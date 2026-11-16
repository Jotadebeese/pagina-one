export type ProjectTypeOption =
  | "web-platform"
  | "custom-system"
  | "retainer"
  | "other";

export interface ContactFormData {
  name: string;
  email: string;
  projectType: ProjectTypeOption;
  message: string;
}

export interface ContactFieldErrors {
  name?: string[];
  email?: string[];
  projectType?: string[];
  message?: string[];
  server?: string;
}

export interface ContactActionState {
  result: "success" | "error";
  message?: string;
  errors?: ContactFieldErrors;
  submittedData?: ContactFormData;
}
