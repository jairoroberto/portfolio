"use client";

import { useTranslations } from "next-intl";
import { profile } from "@/data/profile";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-zinc-800 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <p>
          © {new Date().getFullYear()} {profile.name} · <span className="font-mono text-xs">{t("made_with")}</span>
        </p>
        <div className="flex gap-6">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition-colors">
            LinkedIn
          </a>
          <a href={profile.dribbble} target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition-colors">
            Dribbble
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-violet-400 transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
