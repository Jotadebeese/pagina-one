export type ProjectCategory = "hospitality" | "saas" | "commerce" | "tools";

export interface ProjectItem {
  slug: string;
  category: ProjectCategory;
  tag: string;
  title: string;
  clientLocation: string;
  year: string;
  metricBadge: string;
  url?: string;
  summary: string;
  challenge: string;
  architecture: string;
  decisions: string[];
  outcomes: string[];
  stack: string[];
}
