"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./brand";
import { Arrow } from "./ui";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Stack", href: "/#stack" },
  { label: "Certifications", href: "/certifications" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
];

const homeLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const visibleLinks = isHome ? homeLinks : links;
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncLocation = () => setHash(window.location.hash);
    syncLocation();
    window.addEventListener("hashchange", syncLocation);
    return () => window.removeEventListener("hashchange", syncLocation);
  }, [pathname]);

  useEffect(() => {
    const floatingHeader = header.current;
    if (!floatingHeader) return;

    const controls = floatingHeader.querySelectorAll(".site-brand, .desktop-nav a, .site-header__inner > .menu-button");
    const main = document.querySelector("main");
    const hasLightSections = Boolean(main?.querySelector(".light"));
    let frame = 0;

    const syncCompact = () => { floatingHeader.toggleAttribute("data-compact", window.scrollY > 32); };
    const syncScroll = () => {
      frame = 0;
      syncCompact();

      for (const control of controls) {
        const { left, top, width, height } = control.getBoundingClientRect();
        if (!width) continue;
        const underneath = document.elementsFromPoint(left + width / 2, top + height / 2)
          .find((element) => main?.contains(element));
        control.toggleAttribute("data-over-light", Boolean(underneath?.closest(".light")));
      }
    };
    const queueSync = () => { if (!frame) frame = requestAnimationFrame(syncScroll); };
    const onScroll = hasLightSections ? queueSync : syncCompact;

    const desktop = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close(); };
    const headerSize = hasLightSections ? new ResizeObserver(queueSync) : undefined;
    if (hasLightSections) {
      syncScroll();
      headerSize?.observe(floatingHeader);
      window.addEventListener("resize", queueSync);
    } else {
      syncCompact();
      controls.forEach((control) => control.removeAttribute("data-over-light"));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      cancelAnimationFrame(frame);
      headerSize?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", queueSync);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [pathname]);

  const current = (href: string) => {
    if (href.includes("#")) return `${pathname}${hash}` === href ? "location" : undefined;
    if (href === "/") return pathname === "/" && !hash ? "page" : undefined;
    return pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;
  };

  return (
    <header className="site-header" data-home={isHome || undefined} ref={header}>
      <div className="site-header__inner frame">
        <Link className="site-brand" href="/" aria-label="David Alfred Gludo, home"><Brand /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {visibleLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={current(href)} onClick={() => setHash(href.includes("#") ? href.slice(1) : "")}>
              {label}{!isHome && href === "/contact" && <Arrow />}
            </Link>
          ))}
        </nav>
        <button className="menu-button" ref={toggle} type="button" aria-haspopup="dialog" aria-controls="site-menu" onClick={() => dialog.current?.showModal()}>
          Menu<span aria-hidden="true" className="menu-lines" />
        </button>
      </div>
      <noscript>
        <nav className="fallback-nav frame" aria-label="Main navigation">
          {visibleLinks.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </noscript>
      <dialog id="site-menu" ref={dialog} className="site-menu" aria-labelledby="menu-title" onClose={() => toggle.current?.focus()}>
        <div className="site-menu__top frame">
          <h2 id="menu-title" className="sr-only">Explore the portfolio</h2>
          <Brand />
          <button className="menu-button" type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        </div>
        <nav className="mobile-nav frame" aria-label="Mobile navigation">
          {visibleLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={current(href)} onClick={() => {
              setHash(href.includes("#") ? href.slice(1) : "");
              dialog.current?.close();
            }}>{label}<Arrow /></Link>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
