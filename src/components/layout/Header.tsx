"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

function FlagBR() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="4" width="30" height="24" rx="4" ry="4" fill="#459a45" />
      <path d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z" opacity=".15" />
      <path d="M3.472,16l12.528,8,12.528-8-12.528-8L3.472,16Z" fill="#fedf00" />
      <circle cx="16" cy="16" r="5" fill="#0a2172" />
      <path d="M14,14.5c-.997,0-1.958,.149-2.873,.409-.078,.35-.126,.71-.127,1.083,.944-.315,1.951-.493,2.999-.493,2.524,0,4.816,.996,6.519,2.608,.152-.326,.276-.666,.356-1.026-1.844-1.604-4.245-2.583-6.875-2.583Z" fill="#fff" />
      <path d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z" fill="#fff" opacity=".2" />
    </svg>
  );
}

function FlagEN() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="4" width="30" height="24" rx="4" ry="4" fill="#071b65" />
      <path d="M5.101,4h-.101c-1.981,0-3.615,1.444-3.933,3.334L26.899,28h.101c1.981,0,3.615-1.444,3.933-3.334L5.101,4Z" fill="#fff" />
      <path d="M22.25,19h-2.5l9.934,7.947c.387-.353,.704-.777,.929-1.257l-8.363-6.691Z" fill="#b92932" />
      <path d="M1.387,6.309l8.363,6.691h2.5L2.316,5.053c-.387,.353-.704,.777-.929,1.257Z" fill="#b92932" />
      <path d="M5,28h.101L30.933,7.334c-.318-1.891-1.952-3.334-3.933-3.334h-.101L1.067,24.666c.318,1.891,1.952,3.334,3.933,3.334Z" fill="#fff" />
      <rect x="13" y="4" width="6" height="24" fill="#fff" />
      <rect x="1" y="13" width="30" height="6" fill="#fff" />
      <rect x="14" y="4" width="4" height="24" fill="#b92932" />
      <rect x="14" y="1" width="4" height="30" transform="translate(32) rotate(90)" fill="#b92932" />
      <path d="M28.222,4.21l-9.222,7.376v1.414h.75l9.943-7.94c-.419-.384-.918-.671-1.471-.85Z" fill="#b92932" />
      <path d="M2.328,26.957c.414,.374,.904,.656,1.447,.832l9.225-7.38v-1.408h-.75L2.328,26.957Z" fill="#b92932" />
      <path d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z" opacity=".15" />
      <path d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z" fill="#fff" opacity=".2" />
    </svg>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"
      style={{ overflow: "visible" }}>
      <rect
        x="1" y="5" width="20" height="2" rx="1" fill="#f4f4f5"
        style={{
          transition: "transform 0.3s ease",
          transformOrigin: "11px 6px",
          transform: open ? "translateY(5px) rotate(45deg)" : "none",
        }}
      />
      <rect
        x="1" y="10" width="20" height="2" rx="1" fill="#f4f4f5"
        style={{
          transition: "opacity 0.2s ease, transform 0.3s ease",
          transformOrigin: "11px 11px",
          opacity: open ? 0 : 1,
          transform: open ? "scaleX(0)" : "scaleX(1)",
        }}
      />
      <rect
        x="1" y="15" width="20" height="2" rx="1" fill="#f4f4f5"
        style={{
          transition: "transform 0.3s ease",
          transformOrigin: "11px 16px",
          transform: open ? "translateY(-5px) rotate(-45deg)" : "none",
        }}
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("nav");

  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: t("about"), href: `/${locale}/sobre` },
    { label: t("projects"), href: `/${locale}/projetos` },
    { label: t("contact"), href: `/${locale}/contato` },
  ];

  function switchLocale() {
    const next = locale === "pt-br" ? "en" : "pt-br";
    const withoutLocale = pathname.replace(/^\/(pt-br|en)/, "");
    router.push(`/${next}${withoutLocale || "/"}`);
    setOpen(false);
  }

  // Close on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // GSAP animation
  useEffect(() => {
    const drawer = drawerRef.current;
    const overlay = overlayRef.current;
    const items = itemsRef.current?.querySelectorAll(".mobile-nav-item");

    if (!drawer || !overlay) return;

    if (open) {
      gsap.set(drawer, { x: "100%" });
      gsap.set(overlay, { opacity: 0, display: "block" });
      gsap.to(overlay, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.to(drawer, { x: "0%", duration: 0.4, ease: "power3.out" });
      if (items?.length) {
        gsap.fromTo(
          items,
          { x: 30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.35, stagger: 0.07, ease: "power2.out", delay: 0.2 }
        );
      }
    } else {
      gsap.to(drawer, { x: "100%", duration: 0.35, ease: "power3.in" });
      gsap.to(overlay, {
        opacity: 0, duration: 0.3, ease: "power2.in",
        onComplete: () => gsap.set(overlay, { display: "none" }),
      });
    }
  }, [open]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="font-semibold text-zinc-100 hover:text-violet-400 transition-colors tracking-wide"
            style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}
          >
            UX Engineer
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "text-violet-400 bg-violet-500/10"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                )}
              >
                {item.label}
              </Link>
            ))}

            <button
              onClick={switchLocale}
              className="ml-3 px-3 py-1.5 rounded-md border border-zinc-700 text-zinc-400 hover:border-violet-500/50 hover:text-violet-400 text-xs font-mono transition-colors flex items-center gap-1.5"
              aria-label="Switch language"
            >
              {locale === "pt-br" ? <FlagEN /> : <FlagBR />}
              {locale === "pt-br" ? "EN" : "PT"}
            </button>
          </nav>

          {/* Mobile: lang toggle + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={switchLocale}
              className="px-2.5 py-1.5 rounded-md border border-zinc-700 text-zinc-400 text-xs font-mono flex items-center gap-1.5"
              aria-label="Switch language"
            >
              {locale === "pt-br" ? <FlagEN /> : <FlagBR />}
              {locale === "pt-br" ? "EN" : "PT"}
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              className="relative w-10 h-10 flex items-center justify-center rounded-lg text-zinc-100 hover:bg-zinc-800/60 transition-colors"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
            >
              <HamburgerIcon open={open} />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={() => setOpen(false)}
        className="fixed inset-0 z-40 bg-zinc-950/70 backdrop-blur-sm hidden"
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 z-50 h-full w-72 bg-zinc-900 border-l border-zinc-800 flex flex-col pt-20 pb-8 px-6 translate-x-full"
        aria-hidden={!open}
      >
        <div ref={itemsRef} className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}
              className={cn(
                "mobile-nav-item px-4 py-3 rounded-xl text-base font-medium transition-colors",
                pathname === item.href
                  ? "text-violet-400 bg-violet-500/10"
                  : "text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mobile-nav-item border-t border-zinc-800 pt-6 mt-6">
          <button
            onClick={switchLocale}
            className="w-full px-4 py-3 rounded-xl border border-zinc-700 text-zinc-400 hover:border-violet-500/50 hover:text-violet-400 text-sm font-mono transition-colors flex items-center justify-center gap-2"
          >
            {locale === "pt-br" ? <FlagEN /> : <FlagBR />}
            {locale === "pt-br" ? "Switch to English" : "Mudar para Português"}
          </button>
        </div>
      </div>
    </>
  );
}
