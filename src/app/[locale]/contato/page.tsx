import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactForm, EmailIcon, LinkedInIcon } from "@/components/ui/ContactForm";
import { DeployGlobe, TRIANGLE_NODES } from "@/components/ui/deploy-globe";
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
    <main className="min-h-screen py-24 px-6 max-w-6xl mx-auto">
      <p className="text-violet-400 font-mono text-sm mb-2">{t("subtitle")}</p>
      <h1 className="text-4xl font-bold text-zinc-100 mb-12">{t("title")}</h1>

      {/* 1 row × 2 columns — form left, globe right, top-aligned */}
      <div className="grid lg:grid-cols-2 gap-16 items-start">

        {/* Col 1 — form */}
        <ContactForm locale={locale} />

        {/* Col 2 — globe + contact buttons (desktop only) */}
        <div className="hidden lg:flex flex-col items-center pt-8">
          <div className="relative w-full max-w-sm overflow-hidden">
            <DeployGlobe
              accentColor="#8b5cf6"
              duration={4.5}
              nodes={TRIANGLE_NODES}
            />

            {/* Bottom fade — fades dome into page background */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0"
              style={{
                height: "30%",
                background: "linear-gradient(to bottom, transparent, #09090b)",
              }}
            />
          </div>

          {/* Contact buttons */}
          <div className="w-full max-w-sm flex flex-col gap-3 -mt-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 px-4 py-3 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:border-sky-500/40 hover:bg-zinc-900 transition-colors group"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-sky-500/10 text-sky-400 group-hover:bg-sky-500/20 transition-colors shrink-0">
                <EmailIcon />
              </span>
              <span className="text-sm text-zinc-300 group-hover:text-zinc-100 transition-colors">
                {profile.email}
              </span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:border-blue-500/40 hover:bg-zinc-900 transition-colors group"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors shrink-0">
                <LinkedInIcon />
              </span>
              <span className="text-sm text-zinc-300 group-hover:text-zinc-100 transition-colors">
                in/jairoroberto
              </span>
            </a>
          </div>
        </div>

      </div>
    </main>
  );
}
