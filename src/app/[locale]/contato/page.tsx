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

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left — form */}
        <ContactForm locale={locale} />

        {/* Right — globe */}
        <div className="hidden lg:flex flex-col items-center justify-start">
          {/* Globe is 130% wide so it fills vertically; sides clip via overflow-hidden */}
          <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1 / 0.9" }}>
            <div className="absolute inset-0 flex items-start justify-center">
              <div style={{ width: "140%", marginLeft: "-20%" }}>
                <DeployGlobe
                  accentColor="#8b5cf6"
                  duration={4.5}
                  nodes={TRIANGLE_NODES}
                />
              </div>
            </div>

            {/* Bottom gradient — fades globe into background */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0"
              style={{
                height: "45%",
                background: "linear-gradient(to bottom, transparent, #09090b 85%)",
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
