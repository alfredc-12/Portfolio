import type { Media } from "./profile";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  cover: Media;
  date?: { label: string; iso: string };
  featured?: boolean;
  featuredOrder?: number;
  archiveOrder?: number;
  previewVideo?: string;
  objective?: string;
  role?: string;
  process?: string;
  challenges?: string;
  results?: string;
  lessons?: string;
  gallery?: Media[];
  repository?: string;
  demo?: string;
};

export const projects: Project[] = [];
