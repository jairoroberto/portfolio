import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/ui/ContactForm";
import { DeployGlobe, TRIANGLE_NODES } from "@/components/ui/deploy-globe";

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

        {/* Col 2 — globe (desktop only) */}
        <div className="hidden lg:flex items-start justify-center pt-8">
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
        </div>

      </div>
    </main>
  );
}
