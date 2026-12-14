"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

export function Header() {
  const pathname = usePathname();
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("nav");

  const navItems = [
    { label: t("about"), href: `/${locale}/sobre` },
    { label: t("projects"), href: `/${locale}/projetos` },
    { label: t("contact"), href: `/${locale}/contato` },
  ];

  function switchLocale() {
    const next = locale === "pt-br" ? "en" : "pt-br";
    const withoutLocale = pathname.replace(/^\/(pt-br|en)/, "");
    router.push(`/${next}${withoutLocale || "/"}`);
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href={`/${locale}`} className="font-semibold text-zinc-100 hover:text-violet-400 transition-colors">
          {profile.name}
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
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
            className="ml-3 px-3 py-1.5 rounded-md border border-zinc-700 text-zinc-400 hover:border-violet-500/50 hover:text-violet-400 text-xs font-mono transition-colors"
            aria-label="Switch language"
          >
            {locale === "pt-br" ? "EN" : "PT"}
          </button>
        </nav>
      </div>
    </header>
  );
}
