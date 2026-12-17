"use client";

import { BorderBeam } from "border-beam";
import { ProjectCardImage } from "@/components/ui/ProjectCardImage";
import { beamVariant } from "@/components/sections/HomeSections";
import type { Project } from "@/data/projects";

export function ProjectCardBeam({ project, locale, index = 0 }: { project: Project; locale: string; index?: number }) {
  return (
    <BorderBeam size="md" {...beamVariant(index)} theme="dark">
      <a
        href={`/${locale}/projetos/${project.slug}`}
        className="group block rounded-xl overflow-hidden border border-zinc-800 hover:border-violet-500/50 transition-colors"
      >
        <ProjectCardImage project={project} />
        <div className="p-5">
          <h2 className="font-semibold text-zinc-100 group-hover:text-violet-400 transition-colors mb-2">
            {project.title}
          </h2>
          <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
            {locale === "en" && project.descriptionEn ? project.descriptionEn : project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs px-2 py-1 bg-zinc-800 text-zinc-400 rounded-md font-mono">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </a>
    </BorderBeam>
  );
}
