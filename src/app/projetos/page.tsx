import type { Metadata } from "next";
import { projects, salesforceProjects } from "@/data/projects";
import type { Project } from "@/data/projects";
import { ProjectCardImage } from "@/components/ui/ProjectCardImage";

export const metadata: Metadata = { title: "Projetos" };

const categories = ["todos", "frontend", "design", "salesforce", "fullstack"] as const;

function ProjectCard({ project }: { project: Project }) {
  return (
    <a href={`/projetos/${project.slug}`} className="group block rounded-xl overflow-hidden border border-zinc-800 hover:border-violet-500/50 transition-colors">
      <ProjectCardImage project={project} />
      <div className="p-5">
        <h2 className="font-semibold text-zinc-100 group-hover:text-violet-400 transition-colors mb-2">{project.title}</h2>
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 bg-zinc-800 text-zinc-400 rounded-md font-mono">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen py-24 px-6 max-w-6xl mx-auto">
      <p className="text-violet-400 font-mono text-sm mb-2">Meu trabalho</p>
      <h1 className="text-4xl font-bold text-zinc-100 mb-4">Projetos</h1>
      <p className="text-zinc-400 mb-12 max-w-xl">Design de interfaces, landing pages, apps mobile, frontend e Salesforce.</p>

      {/* Category filter — transformar em client component com useState quando implementar interatividade */}
      <div className="flex gap-3 mb-16 flex-wrap">
        {categories.map((cat) => (
          <span key={cat} className="px-4 py-2 rounded-full border border-zinc-700 text-zinc-400 text-sm font-mono capitalize cursor-pointer hover:border-violet-500 hover:text-violet-400 transition-colors">
            {cat}
          </span>
        ))}
      </div>

      {/* Design & Frontend */}
      <section className="mb-20">
        <h2 className="text-xl font-semibold text-zinc-100 mb-8">Design & Frontend</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Salesforce */}
      <section>
        <h2 className="text-xl font-semibold text-zinc-100 mb-2">Salesforce</h2>
        <p className="text-zinc-500 text-sm mb-8 font-mono">Experience Cloud · LWC · Flows</p>
        {salesforceProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {salesforceProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-zinc-700 rounded-xl p-10 text-center">
            <p className="text-zinc-500 text-sm font-mono">Projetos Salesforce em breve</p>
          </div>
        )}
      </section>
    </main>
  );
}
