"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";

const categoryColors: Record<Project["category"], string> = {
  design:     "from-violet-900/40 to-indigo-900/40",
  frontend:   "from-sky-900/40 to-cyan-900/40",
  fullstack:  "from-emerald-900/40 to-teal-900/40",
  salesforce: "from-blue-900/40 to-sky-900/40",
};

const categoryLabels: Record<Project["category"], string> = {
  design:     "Design",
  frontend:   "Frontend",
  fullstack:  "Full Stack",
  salesforce: "Salesforce",
};

type Props = { project: Pick<Project, "title" | "coverImage" | "category"> };

export function ProjectCardImage({ project }: Props) {
  const [imgError, setImgError] = useState(false);
  const gradient = categoryColors[project.category];
  const label    = categoryLabels[project.category];

  if (!imgError) {
    return (
      <div className="aspect-video relative overflow-hidden bg-zinc-900">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  // Placeholder quando a imagem não existe
  return (
    <div className={`aspect-video relative overflow-hidden bg-gradient-to-br ${gradient} bg-zinc-900`}>
      {/* grid sutil */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`grid-${project.category}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${project.category})`}/>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{label}</span>
        <span className="text-zinc-600 text-xs font-mono">imagem em breve</span>
      </div>
    </div>
  );
}
