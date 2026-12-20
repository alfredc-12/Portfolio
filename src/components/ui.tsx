import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow({ direction = "up" }: { direction?: "up" | "down" | "right" | "left" }) {
  const path = {
    up: "M5 15 15 5M5 5h10v10",
    down: "M10 3v14m-5-5 5 5 5-5",
    right: "M3 10h14m-5-5 5 5-5 5",
    left: "M17 10H3m5-5-5 5 5 5",
  }[direction];
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={path} /></svg>;
}

export function SiteLink({ href, children, filled, direction }: { href: string; children: ReactNode; filled?: boolean; direction?: "up" | "right" | "left" }) {
  const className = `action-link${filled ? " action-link--filled" : ""}`;
  const content = <>{children}<Arrow direction={direction} /></>;

  if (href.startsWith("/") && !href.startsWith("//")) return <Link className={className} href={href}>{content}</Link>;
  return <a className={className} href={href}>{content}</a>;
}

export function PageHeading({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className="page-heading frame">
      <h1>{title}</h1>
      <div className="page-heading__note"><p>{description}</p>{children}</div>
    </header>
  );
}
