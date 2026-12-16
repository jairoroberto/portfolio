"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { gsap } from "@/lib/gsap";
import { BorderBeam } from "border-beam";
import type { Project } from "@/data/projects";

// ── Animated SVG beams ────────────────────────────────────────────
function SalesforceBeams() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll<SVGPathElement>("[data-beam]");

    paths.forEach((path, i) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

      // Entrance: draw path in
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.0,
        ease: "power2.inOut",
        delay: 0.3 + i * 0.15,
      });
    });

    // Traveling dot on each path
    const dots = svg.querySelectorAll<SVGCircleElement>("[data-dot]");
    dots.forEach((dot, i) => {
      const pathEl = paths[i];
      if (!pathEl) return;
      const len = pathEl.getTotalLength();
      const progress = { t: 0 };

      gsap.to(progress, {
        t: 1,
        duration: 2.4,
        ease: "none",
        repeat: -1,
        delay: 1.0 + i * 0.3,
        onUpdate() {
          const pt = pathEl.getPointAtLength(progress.t * len);
          dot.setAttribute("cx", String(pt.x));
          dot.setAttribute("cy", String(pt.y));
        },
      });
    });

    return () => { gsap.killTweensOf([...paths, ...dots]); };
  }, []);

  // Layout: 800×200 viewBox, center at 400
  // 3 columns at x=133, 400, 667  (card centers for a 3-col grid)
  const beamColors = ["#60a5fa", "#a78bfa", "#34d399", "#f472b6", "#fb923c", "#818cf8"];

  // Paths: from center top (400,0) down to horizontal bar (400,80),
  // then branch left/right to column midpoints, then drop to cards
  const colX = [133, 400, 667];
  const paths = [
    // Col 0 — left branch
    `M400,10 L400,80 L133,80 L133,160`,
    // Col 1 — straight down
    `M400,10 L400,160`,
    // Col 2 — right branch
    `M400,10 L400,80 L667,80 L667,160`,
    // Row 2: same x positions, branch from col horizontal
    `M133,80 L133,250`,
    `M400,80 L400,250`,
    `M667,80 L667,250`,
  ];

  return (
    <div className="relative w-full" style={{ height: 160 }}>
      {/* Salesforce label */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 z-10">
        <span
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full
                     bg-zinc-900 border border-zinc-700 text-zinc-100 text-sm font-semibold
                     shadow-[0_0_24px_rgba(139,92,246,0.25)]"
          style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#00A1E0"/>
            <path d="M12 6a4 4 0 100 8 4 4 0 000-8z" fill="white"/>
          </svg>
          Salesforce
        </span>
      </div>

      {/* SVG beams */}
      <svg
        ref={svgRef}
        viewBox="0 0 800 160"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{ overflow: "visible" }}
      >
        {paths.slice(0, 3).map((d, i) => (
          <g key={i}>
            {/* Track */}
            <path d={d} stroke="#27272a" strokeWidth="1.5" fill="none" />
            {/* Animated beam */}
            <path
              data-beam
              d={d}
              stroke={beamColors[i]}
              strokeWidth="1.5"
              fill="none"
              opacity="0.7"
            />
            {/* Traveling dot */}
            <circle
              data-dot
              r="3"
              fill={beamColors[i]}
              cx="400"
              cy="10"
              style={{ filter: `drop-shadow(0 0 4px ${beamColors[i]})` }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

// ── Individual card ───────────────────────────────────────────────
function SFCard({ project, locale }: { project: Project; locale: string }) {
  return (
    <BorderBeam size="md" colorVariant="ocean" strength={0.4} theme="dark" className="h-full">
      <Link
        href={`/${locale}/projetos/${project.slug}`}
        className="h-full flex flex-col p-5 rounded-xl border border-zinc-800 bg-zinc-900/60
                   hover:border-violet-500/40 hover:bg-zinc-900 transition-colors group"
      >
        {/* Logo placeholder */}
        <div className="mb-4 w-10 h-10 rounded-lg overflow-hidden shrink-0 relative bg-zinc-800">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>

        {/* Title */}
        <div className="flex items-center gap-1.5 mb-2">
          <h3
            className="font-semibold text-zinc-100 group-hover:text-violet-400 transition-colors text-sm"
            style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}
          >
            {project.title}
          </h3>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-zinc-500 group-hover:text-violet-400 transition-colors shrink-0">
            <path d="M2 2h6v6M8 2 2 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-xs leading-relaxed mb-4 flex-1 line-clamp-3">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </BorderBeam>
  );
}

// ── Main export ───────────────────────────────────────────────────
export function SalesforceShowcase({ projects }: { projects: Project[] }) {
  const locale = useLocale();
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = container.current?.querySelectorAll(".sf-card-wrap");
    if (!cards?.length) return;

    gsap.set(cards, { opacity: 0, y: 32 });
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: "power3.out",
      stagger: 0.1,
      delay: 0.9,
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        once: true,
      },
    });
  }, []);

  return (
    <div ref={container}>
      <SalesforceBeams />

      {/* Cards grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
        {projects.map((p) => (
          <div key={p.slug} className="sf-card-wrap h-full">
            <SFCard project={p} locale={locale} />
          </div>
        ))}
      </div>
    </div>
  );
}
