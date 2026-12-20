import type { Media } from "./profile";

export type Certification = {
  name: string;
  issuer: string;
  date?: { label: string; iso: string };
  id?: string;
  description?: string;
  preview?: Media;
  certificate?: string;
  verification?: string;
};

export const certifications: Certification[] = [];
