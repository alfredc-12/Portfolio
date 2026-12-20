import type { Metadata } from "next";
import { profile } from "./profile";

const configuredUrl = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const absoluteTitle = `${title} | ${profile.name}`;
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: { title: absoluteTitle, description, url: siteUrl ? path : undefined, images: [{ url: "/social-preview.png", width: 1200, height: 630, alt: `${profile.name}, Ascending portfolio` }] },
  };
}
