"use client"

import { useId, useRef, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "next-intl"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { BorderBeam } from "border-beam"
import { beamVariant } from "@/components/sections/HomeSections"
import type { Project } from "@/data/projects"

// ── Tag color classification ──────────────────────────────────────
const tagColors: Record<string, string> = {
  // Salesforce platform — sky blue
  "Experience Cloud":      "bg-sky-500/15 border-sky-500/30 text-sky-300",
  "Marketing Cloud":       "bg-sky-500/15 border-sky-500/30 text-sky-300",
  "AMP Script":            "bg-sky-500/15 border-sky-500/30 text-sky-300",
  "Territórios Salesforce":"bg-sky-500/15 border-sky-500/30 text-sky-300",
  "WebToLead":             "bg-sky-500/15 border-sky-500/30 text-sky-300",
  "B2B":                   "bg-sky-500/15 border-sky-500/30 text-sky-300",
  // Salesforce dev — emerald
  "LWC":                   "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  "SLDS":                  "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  "Apex":                  "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  "Frontend CSS":          "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  // Design tools — violet
  "Figma":                 "bg-violet-500/15 border-violet-500/30 text-violet-300",
  "Adobe XD":              "bg-violet-500/15 border-violet-500/30 text-violet-300",
  "Sketch App":            "bg-violet-500/15 border-violet-500/30 text-violet-300",
  // Mobile — pink
  "App Mobile":            "bg-pink-500/15 border-pink-500/30 text-pink-300",
  // Web / landing — amber
  "Landing Page":          "bg-amber-500/15 border-amber-500/30 text-amber-300",
  // Backend — orange
  "PHP":                   "bg-orange-500/15 border-orange-500/30 text-orange-300",
  "MySQL":                 "bg-orange-500/15 border-orange-500/30 text-orange-300",
};

function tagClass(tag: string) {
  return tagColors[tag] ?? "bg-zinc-800 border-zinc-700/80 text-zinc-400";
}

// ── Adapted CircuitBoard SVG (cult-ui) ──────────────────────────
function CircuitBoard() {
  const id = useId()

  return (
    <div className="flex flex-col items-center justify-center">
      <style>{`
        @keyframes pulse-glow {
          0%, 65%, 100% { opacity: 0; }
          12%, 28% { opacity: 1; }
        }
      `}</style>
      <div className="relative w-full max-w-[891px]">
        <svg
          aria-label="Circuit lines connecting to a Salesforce chip"
          className="h-auto w-full overflow-visible"
          fill="none"
          height="264"
          role="img"
          viewBox="0 0 891 264"
          width="891"
        >
          <defs>
            {/* Orange Pulse Gradients */}
            <linearGradient id={`${id}-orange-pulse-1`} x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 161, 224, 0)" />
              <stop offset="50%" stopColor="rgba(0, 161, 224, 1)" />
              <stop offset="100%" stopColor="rgba(0, 161, 224, 0)" />
              <animateTransform attributeName="gradientTransform" dur="2s" from="-1 0" repeatCount="indefinite" to="1 0" type="translate" />
            </linearGradient>
            <linearGradient id={`${id}-orange-pulse-2`} x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 161, 224, 0)" />
              <stop offset="50%" stopColor="rgba(0, 161, 224, 1)" />
              <stop offset="100%" stopColor="rgba(0, 161, 224, 0)" />
              <animateTransform attributeName="gradientTransform" dur="2.5s" from="-1 0" repeatCount="indefinite" to="1 0" type="translate" />
            </linearGradient>

            {/* Purple Pulse Gradients */}
            <linearGradient id={`${id}-blue-pulse-1`} x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0)" />
              <stop offset="50%" stopColor="rgba(139, 92, 246, 1)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
              <animateTransform attributeName="gradientTransform" dur="2s" from="-1 0" repeatCount="indefinite" to="1 0" type="translate" />
            </linearGradient>
            <linearGradient id={`${id}-blue-pulse-2`} x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0)" />
              <stop offset="50%" stopColor="rgba(139, 92, 246, 1)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
              <animateTransform attributeName="gradientTransform" dur="1.8s" from="-1 0" repeatCount="indefinite" to="1 0" type="translate" />
            </linearGradient>

            {/* Teal Pulse (vertical) */}
            <linearGradient id={`${id}-pink-pulse`} x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(52, 211, 153, 0)" />
              <stop offset="50%" stopColor="rgba(52, 211, 153, 1)" />
              <stop offset="100%" stopColor="rgba(52, 211, 153, 0)" />
              <animateTransform attributeName="gradientTransform" dur="2s" from="0 -1" repeatCount="indefinite" to="0 1" type="translate" />
            </linearGradient>

            {/* Connector gradients */}
            <linearGradient id={`${id}-blue-conn`} x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0)" />
              <stop offset="50%" stopColor="rgba(139, 92, 246, 0.8)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
              <animateTransform attributeName="gradientTransform" dur="2s" from="0 -1" repeatCount="indefinite" to="0 1" type="translate" />
            </linearGradient>
            <linearGradient id={`${id}-orange-conn`} x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(0, 161, 224, 0)" />
              <stop offset="50%" stopColor="rgba(0, 161, 224, 0.8)" />
              <stop offset="100%" stopColor="rgba(0, 161, 224, 0)" />
              <animateTransform attributeName="gradientTransform" dur="2s" from="0 -1" repeatCount="indefinite" to="0 1" type="translate" />
            </linearGradient>
            <linearGradient id={`${id}-mixed-conn`} x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(52, 211, 153, 0)" />
              <stop offset="50%" stopColor="rgba(52, 211, 153, 0.6)" />
              <stop offset="100%" stopColor="rgba(52, 211, 153, 0)" />
              <animateTransform attributeName="gradientTransform" dur="2.2s" from="0 -1" repeatCount="indefinite" to="0 1" type="translate" />
            </linearGradient>

            {/* Chip halo */}
            <radialGradient id={`${id}-halo`}>
              <stop offset="0%" stopColor="rgba(0, 161, 224, 0.08)" />
              <stop offset="40%" stopColor="rgba(139, 92, 246, 0.04)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          {/* Static background lines */}
          <g className="stroke-white/[0.08]" strokeLinecap="round">
            <path d="M388 96L388 68C388 65.7909 386.209 64 384 64L310 64" />
            <path d="M349 150L73 150C70.7909 150 69 151.791 69 154L69 174" />
            <path d="M574 96L574 4C574 1.79086 575.791 0 578 0L751 0" />
            <path d="M506 96L506 62C506 59.7909 507.791 58 510 58L579 58" />
            <path d="M388 96L388 44C388 41.7909 389.791 40 392 40L509 40C511.209 40 513 38.2091 513 36L513 0" />
            <path d="M547 110L822 110C824.209 110 826 108.209 826 106L826 0" />
            <path d="M349 110L67 110C64.7909 110 63 108.209 63 106L63 0" />
            <path d="M547 150L697 150C699.209 150 701 148.209 701 146L701 0" />
            <path d="M349 150L199 150C196.791 150 195 148.209 195 146L195 0" />
          </g>

          {/* Endpoint dots */}
          <g className="fill-white/[0.12]">
            <circle cx="310" cy="64" r="2.5" />
            <circle cx="69" cy="174" r="2.5" />
            <circle cx="579" cy="58" r="2.5" />
          </g>

          {/* Animated line — right (Salesforce blue) */}
          <g>
            <path className="stroke-white/[0.08]" d="M547 130L822 130C824.209 130 826 131.791 826 134L826 264" strokeLinecap="round" />
            <path d="M547 130L822 130C824.209 130 826 131.791 826 134L826 264" opacity="0.3" stroke={`url(#${id}-orange-pulse-1)`} strokeWidth="6" />
            <path d="M547 130L822 130C824.209 130 826 131.791 826 134L826 264" stroke={`url(#${id}-orange-pulse-1)`} strokeWidth="2" />
            <circle fill="#00A1E0" r="2.5">
              <animateMotion dur="3s" path="M547 130L822 130C824.209 130 826 131.791 826 134L826 264" repeatCount="indefinite" />
              <animate attributeName="opacity" dur="3s" keyTimes="0;0.1;0.9;1" repeatCount="indefinite" values="0;0.9;0.9;0" />
            </circle>
          </g>

          {/* Animated line — left (violet) */}
          <g>
            <path className="stroke-white/[0.08]" d="M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264" strokeLinecap="round" />
            <path d="M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264" opacity="0.3" stroke={`url(#${id}-blue-pulse-1)`} strokeLinecap="round" strokeWidth="6" />
            <path d="M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264" stroke={`url(#${id}-blue-pulse-1)`} strokeLinecap="round" strokeWidth="2" />
            <circle fill="#8b5cf6" r="2.5">
              <animateMotion dur="3.5s" path="M349 130L5.00002 130C2.79088 130 1.00001 131.791 1.00001 134L1.00001 264" repeatCount="indefinite" />
              <animate attributeName="opacity" dur="3.5s" keyTimes="0;0.1;0.9;1" repeatCount="indefinite" values="0;0.9;0.9;0" />
            </circle>
          </g>

          {/* Animated line — center-right */}
          <g>
            <path className="stroke-white/[0.08]" d="M547 150L633 150C635.209 150 637 151.791 637 154L637 236C637 238.209 635.209 240 633 240L488 240C485.791 240 484 241.791 484 244L484 264" strokeLinecap="round" />
            <path d="M547 150L633 150C635.209 150 637 151.791 637 154L637 236C637 238.209 635.209 240 633 240L488 240C485.791 240 484 241.791 484 244L484 264" opacity="0.3" stroke={`url(#${id}-orange-pulse-2)`} strokeWidth="6" />
            <path d="M547 150L633 150C635.209 150 637 151.791 637 154L637 236C637 238.209 635.209 240 633 240L488 240C485.791 240 484 241.791 484 244L484 264" stroke={`url(#${id}-orange-pulse-2)`} strokeWidth="2" />
          </g>

          {/* Animated line — center-left */}
          <g>
            <path className="stroke-white/[0.08]" d="M349 150L261 150C258.791 150 257 151.791 257 154L257 236C257 238.209 258.791 240 261 240L406 240C408.209 240 410 241.791 410 244L410 264" strokeLinecap="round" />
            <path d="M349 150L261 150C258.791 150 257 151.791 257 154L257 236C257 238.209 258.791 240 261 240L406 240C408.209 240 410 241.791 410 244L410 264" opacity="0.3" stroke={`url(#${id}-blue-pulse-2)`} strokeLinecap="round" strokeWidth="6" />
            <path d="M349 150L261 150C258.791 150 257 151.791 257 154L257 236C257 238.209 258.791 240 261 240L406 240C408.209 240 410 241.791 410 244L410 264" stroke={`url(#${id}-blue-pulse-2)`} strokeLinecap="round" strokeWidth="2" />
          </g>

          {/* Animated line — top (teal) */}
          <g>
            <path className="stroke-white/[0.08]" d="M506 96L506 0" strokeLinecap="round" />
            <path d="M506 96L506 0" opacity="0.3" stroke={`url(#${id}-pink-pulse)`} strokeLinecap="round" strokeWidth="6" />
            <path d="M506 96L506 0" stroke={`url(#${id}-pink-pulse)`} strokeLinecap="round" strokeWidth="2" />
            <circle fill="#34d399" r="2">
              <animateMotion dur="2.5s" path="M506 96L506 0" repeatCount="indefinite" />
              <animate attributeName="opacity" dur="2.5s" keyTimes="0;0.1;0.9;1" repeatCount="indefinite" values="0;0.9;0.9;0" />
            </circle>
          </g>

          {/* Chip ambient halo */}
          <ellipse cx="448" cy="136" fill={`url(#${id}-halo)`} rx="180" ry="90" />

          {/* Junction nodes */}
          <g>
            <circle className="fill-sky-400/60" cx="547" cy="130" r="2.5"><animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="0.4;1;0.4" /></circle>
            <circle className="fill-violet-400/60" cx="349" cy="130" r="2.5"><animate attributeName="opacity" dur="2.2s" repeatCount="indefinite" values="0.4;1;0.4" /></circle>
            <circle className="fill-sky-400/40" cx="547" cy="150" r="2"><animate attributeName="opacity" dur="2.5s" repeatCount="indefinite" values="0.3;0.8;0.3" /></circle>
            <circle className="fill-violet-400/40" cx="349" cy="150" r="2"><animate attributeName="opacity" dur="2.3s" repeatCount="indefinite" values="0.3;0.8;0.3" /></circle>
            <circle className="fill-emerald-400/60" cx="506" cy="96" r="2.5"><animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="0.4;1;0.4" /></circle>
          </g>

          {/* Connector paths → card columns */}
          <g>
            <path className="stroke-white/[0.08]" d="M1 264 C1 290 60 320 148 320" strokeLinecap="round" />
            <path d="M1 264 C1 290 60 320 148 320" opacity="0.2" stroke={`url(#${id}-blue-conn)`} strokeLinecap="round" strokeWidth="5" />
            <path d="M1 264 C1 290 60 320 148 320" stroke={`url(#${id}-blue-conn)`} strokeLinecap="round" strokeWidth="1.5" />
            <circle className="fill-white/[0.12]" cx="148" cy="320" r="2.5" />
          </g>
          <g>
            <path className="stroke-white/[0.08]" d="M410 264 C410 290 430 320 445 320" strokeLinecap="round" />
            <path d="M410 264 C410 290 430 320 445 320" opacity="0.2" stroke={`url(#${id}-mixed-conn)`} strokeLinecap="round" strokeWidth="5" />
            <path d="M410 264 C410 290 430 320 445 320" stroke={`url(#${id}-mixed-conn)`} strokeLinecap="round" strokeWidth="1.5" />
          </g>
          <g>
            <path className="stroke-white/[0.08]" d="M484 264 C484 290 462 320 445 320" strokeLinecap="round" />
            <path d="M484 264 C484 290 462 320 445 320" opacity="0.2" stroke={`url(#${id}-mixed-conn)`} strokeLinecap="round" strokeWidth="5" />
            <path d="M484 264 C484 290 462 320 445 320" stroke={`url(#${id}-mixed-conn)`} strokeLinecap="round" strokeWidth="1.5" />
            <circle className="fill-white/[0.12]" cx="445" cy="320" r="2.5" />
          </g>
          <g>
            <path className="stroke-white/[0.08]" d="M826 264 C826 290 800 320 748 320" strokeLinecap="round" />
            <path d="M826 264 C826 290 800 320 748 320" opacity="0.2" stroke={`url(#${id}-orange-conn)`} strokeLinecap="round" strokeWidth="5" />
            <path d="M826 264 C826 290 800 320 748 320" stroke={`url(#${id}-orange-conn)`} strokeLinecap="round" strokeWidth="1.5" />
            <circle className="fill-white/[0.12]" cx="748" cy="320" r="2.5" />
          </g>
        </svg>

        {/* HTML CPU Chip — "Salesforce" */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex select-none items-center justify-center"
          style={{ left: "50.3%", top: "51.3%", transform: "translate(-50%, -50%)" }}
        >
          <div className="flex flex-col items-center">
            {/* Top connectors */}
            <div className="flex gap-[5px]">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={`t-${i}`} className="block h-[6px] w-[7px] rounded-[1px] bg-white/10 shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.1)]" />
              ))}
            </div>
            <div className="flex items-center">
              {/* Left connectors */}
              <div className="flex flex-col gap-[5px]">
                {Array.from({ length: 2 }).map((_, i) => (
                  <span key={`l-${i}`} className="block h-[7px] w-[6px] rounded-[1px] bg-white/10 shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.1)]" />
                ))}
              </div>

              {/* Chip body — Salesforce blue */}
              <div
                className="relative rounded-lg px-5 py-4 sm:px-6 sm:py-5"
                style={{
                  background: "linear-gradient(180deg, #0EA5E9 0%, #0284C7 100%)",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3), 0 6px 4px -2px rgba(0,0,0,0.2), inset 0 -3px 1px -1px rgba(0,0,0,0.3), 0 0 32px rgba(0,161,224,0.3)",
                }}
              >
                <div className="pointer-events-none absolute inset-0 rounded-lg" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 40%, transparent 60%)" }} />
                <span className="relative whitespace-nowrap font-semibold text-base text-white leading-none tracking-tighter sm:text-xl md:text-2xl" style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}>
                  Salesforce
                </span>
              </div>

              {/* Right connectors */}
              <div className="flex flex-col gap-[5px]">
                {Array.from({ length: 2 }).map((_, i) => (
                  <span key={`r-${i}`} className="block h-[7px] w-[6px] rounded-[1px] bg-white/10 shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.1)]" />
                ))}
              </div>
            </div>
            {/* Bottom connectors */}
            <div className="flex gap-[5px]">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={`b-${i}`} className="block h-[6px] w-[7px] rounded-[1px] bg-white/10 shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.1)]" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── SF Project Card ───────────────────────────────────────────────
function SFCard({ project, locale, index }: { project: Project; locale: string; index: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <BorderBeam size="md" {...beamVariant(index)} theme="dark" className="h-full" active={hovered}>
      <Link
        href={`/${locale}/projetos/${project.slug}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="h-full flex flex-col p-5 rounded-xl border border-zinc-800 bg-zinc-900/80
                   hover:border-sky-500/40 hover:bg-zinc-900 transition-colors group overflow-hidden relative"
      >
        {/* Glow overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ boxShadow: `0 0 24px 4px rgba(0,161,224,0.12), inset 0 0 16px 1px rgba(0,161,224,0.08)` }}
        />
        {/* Top accent line */}
        <div
          className="pointer-events-none absolute inset-x-4 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "linear-gradient(90deg, transparent, rgba(0,161,224,0.4), transparent)" }}
        />

        {/* Logo */}
        <div className="mb-4 w-10 h-10 rounded-lg overflow-hidden shrink-0 relative bg-zinc-800 border border-zinc-700">
          <Image src={project.coverImage} alt={project.title} fill sizes="40px" className="object-cover" />
        </div>

        {/* Title */}
        <div className="flex items-center gap-1.5 mb-2">
          <h3 className="font-semibold text-zinc-100 group-hover:text-sky-400 transition-colors text-sm"
              style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}>
            {project.title}
          </h3>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-zinc-500 group-hover:text-sky-400 transition-colors shrink-0">
            <path d="M2 2h6v6M8 2 2 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-xs leading-relaxed mb-4 flex-1 line-clamp-3">
          {locale === "en" && project.descriptionEn ? project.descriptionEn : project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full border font-mono ${tagClass(tag)}`}>
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </BorderBeam>
  )
}

// ── Main export ───────────────────────────────────────────────────
export function SalesforceShowcase({ projects }: { projects: Project[] }) {
  const locale = useLocale()
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = container.current?.querySelectorAll(".sf-card-wrap")
    if (!cards?.length) return

    gsap.set(cards, { opacity: 0, y: 28 })
    ScrollTrigger.create({
      trigger: container.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.09,
          delay: 0.2,
        })
      },
    })
  }, [])

  return (
    <div ref={container}>
      <CircuitBoard />
      <div className="-mt-4 relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <div key={p.slug} className="sf-card-wrap h-full">
            <SFCard project={p} locale={locale} index={i} />
          </div>
        ))}
      </div>
    </div>
  )
}
