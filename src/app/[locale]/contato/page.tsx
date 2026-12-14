import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { profile } from "@/data/profile";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <main className="min-h-screen py-24 px-6 max-w-3xl mx-auto">
      <p className="text-violet-400 font-mono text-sm mb-2">{t("subtitle")}</p>
      <h1 className="text-4xl font-bold text-zinc-100 mb-12">{t("title")}</h1>

      <div className="space-y-4">
        <a href={`mailto:${profile.email}`}
          className="flex items-center gap-4 p-5 rounded-xl border border-zinc-800 hover:border-violet-500/50 transition-colors group">
          <span className="text-zinc-500 font-mono text-sm">email</span>
          <span className="text-zinc-100 group-hover:text-violet-400 transition-colors">{profile.email}</span>
        </a>

        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-4 p-5 rounded-xl border border-zinc-800 hover:border-violet-500/50 transition-colors group">
          <span className="text-zinc-500 font-mono text-sm">linkedin</span>
          <span className="text-zinc-100 group-hover:text-violet-400 transition-colors">in/jairoroberto</span>
        </a>

        <a href={profile.dribbble} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-4 p-5 rounded-xl border border-zinc-800 hover:border-violet-500/50 transition-colors group">
          <span className="text-zinc-500 font-mono text-sm">dribbble</span>
          <span className="text-zinc-100 group-hover:text-violet-400 transition-colors">dribbble.com/jairorob</span>
        </a>
      </div>
    </main>
  );
}
