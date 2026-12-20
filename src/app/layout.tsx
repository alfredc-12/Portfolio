import type { Metadata } from "next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import { brandIntroEntry } from "@/components/brand-intro-entry";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/sections";
import { profile } from "@/data/profile";
import { siteUrl } from "@/data/site";
import "./globals.css";

const description = "Portfolio of David Alfred Gludo, an Information Technology student majoring in Business Analytics and exploring software development, analytics, and data visualization.";

export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  title: { default: `${profile.name} — IT & Business Analytics`, template: `%s | ${profile.name}` },
  description,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  icons: { icon: "/brand-icon.svg" },
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — IT & Business Analytics`,
    description,
    url: siteUrl,
    images: [{ url: "/social-preview.png", width: 1200, height: 630, alt: `${profile.name}, Ascending portfolio` }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" id="top" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: brandIntroEntry }} /></head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navigation />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
