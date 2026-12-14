import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { allProjects as projects } from "@/data/projects";
import { ProjectCardImage } from "@/components/ui/ProjectCardImage";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: "projects" });

  return (
    <main className="min-h-screen py-24 px-6 max-w-3xl mx-auto">
      <a href={`/${locale}/projetos`} className="text-zinc-500 hover:text-violet-400 text-sm font-mono mb-8 inline-block transition-colors">
        ← {locale === "en" ? "All projects" : "Todos os projetos"}
      </a>

      <div className="rounded-xl mb-10 overflow-hidden">
        <ProjectCardImage project={project} />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-1 bg-zinc-800 text-zinc-400 rounded-md font-mono">
            {tag}
          </span>
        ))}
      </div>

      <h1 className="text-3xl font-bold text-zinc-100 mb-4">{project.title}</h1>
      <p className="text-zinc-400 leading-relaxed mb-8">
        {project.longDescription ?? project.description}
      </p>

      <div className="flex gap-4">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            className="px-5 py-2.5 bg-violet-500 hover:bg-violet-600 text-white rounded-lg font-medium text-sm transition-colors">
            {t("view_live")}
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            className="px-5 py-2.5 border border-zinc-700 hover:border-zinc-500 text-zinc-300 rounded-lg font-medium text-sm transition-colors">
            GitHub
          </a>
        )}
      </div>
    </main>
  );
}
