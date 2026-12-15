import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { projects, salesforceProjects } from "@/data/projects";
import { ProjectCardBeam } from "@/components/ui/ProjectCardBeam";
import { ScrollReveal, ScrollRevealGroup } from "@/components/ui/ScrollReveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return { title: t("title") };
}


export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });

  return (
    <main className="min-h-screen py-24 px-6 max-w-6xl mx-auto">
      {/* Page header */}
      <ScrollReveal>
        <div className="mb-12">
          <p className="text-violet-400 font-mono text-sm mb-2">
            {locale === "en" ? "My work" : "Meu trabalho"}
          </p>
          <h1 className="text-4xl font-bold text-zinc-100 mb-4">{t("title")}</h1>
          <p className="text-zinc-400 max-w-xl">{t("subtitle")}</p>
        </div>
      </ScrollReveal>

      {/* Design & Frontend */}
      <section className="mb-20">
        <ScrollReveal>
          <h2 className="text-xl font-semibold text-zinc-100 mb-8">Design & Frontend</h2>
        </ScrollReveal>
        <ScrollRevealGroup stagger={0.07} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCardBeam key={project.slug} project={project} locale={locale} />
          ))}
        </ScrollRevealGroup>
      </section>

      {/* Salesforce */}
      <ScrollReveal>
        <section>
          <h2 className="text-xl font-semibold text-zinc-100 mb-2">Salesforce</h2>
          <p className="text-zinc-500 text-sm mb-8 font-mono">Experience Cloud · LWC · Flows</p>
          {salesforceProjects.length > 0 ? (
            <ScrollRevealGroup stagger={0.07} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {salesforceProjects.map((project) => (
                <ProjectCardBeam key={project.slug} project={project} locale={locale} />
              ))}
            </ScrollRevealGroup>
          ) : (
            <div className="border border-dashed border-zinc-700 rounded-xl p-10 text-center">
              <p className="text-zinc-500 text-sm font-mono">
                {locale === "en" ? "Salesforce projects coming soon" : "Projetos Salesforce em breve"}
              </p>
            </div>
          )}
        </section>
      </ScrollReveal>
    </main>
  );
}
