import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/ui/ContactForm";
import { DeployGlobe } from "@/components/ui/deploy-globe";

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

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left — form */}
        <ContactForm locale={locale} />

        {/* Right — globe */}
        <div className="hidden lg:flex flex-col items-center justify-center pt-4">
          <DeployGlobe accentColor="#8b5cf6" duration={4.5} />
        </div>
      </div>
    </main>
  );
}
