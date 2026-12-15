import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ScrollReveal, ScrollRevealGroup } from "@/components/ui/ScrollReveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const tExp = await getTranslations({ locale, namespace: "experience" });
  const tSkills = await getTranslations({ locale, namespace: "skills" });

  const experience = JSON.parse(
    JSON.stringify(
      Array.from({ length: 6 }, (_, i) => ({
        company: tExp(`${i}.company`),
        role: tExp(`${i}.role`),
        period: tExp(`${i}.period`),
        description: tExp(`${i}.description`),
      }))
    )
  );

  const skillGroups = ["ai", "ux", "frontend", "salesforce", "tools", "process"] as const;
  const certifications = t.raw("certifications") as string[];

  return (
    <main className="min-h-screen py-24 px-6 max-w-3xl mx-auto">
      {/* Header */}
      <ScrollReveal>
        <div>
          <p className="text-violet-400 font-mono text-sm mb-2">
            {locale === "en" ? "Who I am" : "Quem sou eu"}
          </p>
          <h1 className="text-4xl font-bold text-zinc-100 mb-4">{t("title")}</h1>
          <p className="text-zinc-400 text-lg italic mb-10" style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}>{t("headline")}</p>
          <div className="space-y-5 mb-16" style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}>
            <p className="text-zinc-300 leading-relaxed">{t("bio_p1")}</p>
            <p className="text-zinc-300 leading-relaxed">{t("bio_p2")}</p>
            <p className="text-zinc-300 leading-relaxed">{t("bio_p3")}</p>
          </div>
        </div>
      </ScrollReveal>

      {/* Salesforce certs */}
      <ScrollReveal delay={0.05}>
        <section className="mb-16 p-6 rounded-xl border border-violet-500/20 bg-violet-500/5">
          <h2 className="text-sm font-mono text-violet-400 mb-4">{t("certifications_title")}</h2>
          <ul className="space-y-2">
            {certifications.map((cert: string) => (
              <li key={cert} className="text-zinc-300 text-sm flex items-center gap-2" style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                {cert}
              </li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      {/* Skills */}
      <ScrollReveal delay={0.05}>
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-zinc-100 mb-8">{t("skills_title")}</h2>
          <ScrollRevealGroup stagger={0.08} className="space-y-6">
            {skillGroups.map((key) => {
              const category = tSkills(`${key}.category`);
              const items = tSkills.raw(`${key}.items`) as string[];
              return (
                <div key={key}>
                  <h3 className="text-xs font-mono text-zinc-500 mb-3 uppercase tracking-wider">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item: string) => (
                      <span key={item} className={`text-sm px-3 py-1.5 rounded-md ${key === "ai" ? "bg-violet-500/10 border border-violet-500/20 text-violet-300" : "bg-zinc-800 text-zinc-300"}`}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </ScrollRevealGroup>
        </section>
      </ScrollReveal>

      {/* Experience */}
      <ScrollReveal delay={0.05}>
        <section>
          <h2 className="text-xl font-semibold text-zinc-100 mb-8">{t("experience_title")}</h2>
          <ScrollRevealGroup stagger={0.1} className="border-l border-zinc-800 pl-6 space-y-8">
            {experience.map((exp: { company: string; role: string; period: string; description: string }, i: number) => (
              <div key={i}>
                <p className="text-zinc-500 font-mono text-xs mb-1">{exp.period}</p>
                <h3 className="font-semibold text-zinc-100">{exp.role}</h3>
                <p className="text-violet-400 text-sm mb-2">{exp.company}</p>
                <p className="text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </ScrollRevealGroup>
        </section>
      </ScrollReveal>
    </main>
  );
}
