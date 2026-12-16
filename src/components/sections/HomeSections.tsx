"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useLocale } from "next-intl";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { BorderBeam } from "border-beam";
import { ScrollReveal, ScrollRevealGroup } from "@/components/ui/ScrollReveal";

// Beam variants cycled across sequential cards
const beamVariants = [
  { colorVariant: "ocean",    strength: 0.45 },
  { colorVariant: "sunset",   strength: 0.50 },
  { colorVariant: "colorful", strength: 0.38 },
  { colorVariant: "ocean",    strength: 0.42 },
  { colorVariant: "sunset",   strength: 0.44 },
  { colorVariant: "colorful", strength: 0.40 },
] as const;

export function beamVariant(i: number) {
  return beamVariants[i % beamVariants.length];
}

// ── 1. What I Do — 3 service cards ──────────────────────────────
const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    key: "design",
    title: { "pt-br": "Design & UX", en: "Design & UX" },
    desc: {
      "pt-br": "Interfaces centradas no usuário com Figma e Design Systems. Da pesquisa ao protótipo interativo.",
      en: "User-centred interfaces with Figma and Design Systems. From research to interactive prototype.",
    },
    tags: ["Figma", "Design System", "UX Research", "Prototyping"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    key: "frontend",
    title: { "pt-br": "Frontend", en: "Frontend" },
    desc: {
      "pt-br": "CSS de alta precisão, React/Next.js e animações GSAP. Código limpo que respeita o design.",
      en: "High-precision CSS, React/Next.js and GSAP animations. Clean code that respects the design.",
    },
    tags: ["React", "Next.js", "CSS", "GSAP", "TypeScript"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    key: "ai",
    title: { "pt-br": "AI & Ferramentas", en: "AI & Tools" },
    desc: {
      "pt-br": "Uso ativo de Claude AI, Cursor e v0 para acelerar design e desenvolvimento com qualidade.",
      en: "Active use of Claude AI, Cursor and v0 to accelerate design and development with quality.",
    },
    tags: ["Claude AI", "Cursor", "v0 / Vercel AI", "GitHub Copilot"],
  },
];

export function HomeServices() {
  const locale = useLocale() as "pt-br" | "en";
  const heading = locale === "en" ? "What I do" : "O que eu faço";
  const sub = locale === "en" ? "Services" : "Serviços";

  return (
    <section className="relative z-10 bg-zinc-950 py-24">
      <div className="max-w-6xl mx-auto px-6">
      <ScrollReveal className="mb-12">
        <p className="text-violet-400 font-mono text-sm mb-2 uppercase tracking-widest">{sub}</p>
        <h2 className="text-3xl font-bold text-zinc-100">{heading}</h2>
      </ScrollReveal>

      <ScrollRevealGroup stagger={0.12} className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <BorderBeam key={s.key} size="md" {...beamVariant(i)} theme="dark" className="h-full">
            <div
              className="h-full p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50
                         hover:border-violet-500/40 hover:bg-zinc-900 transition-colors group"
            >
              <div className="text-violet-400 mb-5 group-hover:text-violet-300 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-lg font-semibold text-zinc-100 mb-3">{s.title[locale]}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-5">{s.desc[locale]}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <span key={tag} className="text-[11px] px-2 py-0.5 bg-zinc-800 text-zinc-500 rounded font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </BorderBeam>
        ))}
      </ScrollRevealGroup>
      </div>
    </section>
  );
}

// ── 2. Stats — numbers that count up ────────────────────────────
const stats = [
  { value: 20,  suffix: "+", label: { "pt-br": "anos de experiência", en: "years of experience" } },
  { value: 100, suffix: "+", label: { "pt-br": "projetos entregues", en: "projects delivered" } },
  { value: 5,   suffix: "",  label: { "pt-br": "certificações Salesforce", en: "Salesforce certifications" } },
  { value: 6,   suffix: "+", label: { "pt-br": "anos em projetos Salesforce", en: "years in Salesforce projects" } },
];

export function HomeStats() {
  const locale = useLocale() as "pt-br" | "en";
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const nums = container.current?.querySelectorAll(".stat-num");
      if (!nums?.length) return;

      nums.forEach((el) => {
        const target = Number(el.getAttribute("data-val"));
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          snap: { v: 1 },
          onUpdate() {
            el.textContent = String(Math.round(obj.v));
          },
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.from(".stat-item", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="relative z-10 py-20 border-y border-zinc-800/60 bg-zinc-950"
    >
      <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s) => (
          <div key={s.label["pt-br"]} className="stat-item">
            <p className="text-5xl md:text-6xl font-bold text-zinc-100 mb-2 font-mono tracking-tight">
              <span className="stat-num" data-val={s.value}>0</span>
              <span className="text-violet-400">{s.suffix}</span>
            </p>
            <p className="text-zinc-500 text-sm">{s.label[locale]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── 3. Contact CTA ───────────────────────────────────────────────
export function HomeCTA() {
  const locale = useLocale() as "pt-br" | "en";
  const heading = locale === "en" ? "Ready to work together?" : "Pronto para trabalhar juntos?";
  const btn = locale === "en" ? "Get in touch" : "Entrar em contato";

  return (
    <section className="relative z-10 bg-zinc-950 py-32 w-full">
      <ScrollReveal className="max-w-2xl mx-auto px-6 text-center">
        <div>
          <p className="text-violet-400 font-mono text-sm mb-4 uppercase tracking-widest">
            {locale === "en" ? "Contact" : "Contato"}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-10">{heading}</h2>
          <Link
            href={`/${locale}/contato`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-violet-500 hover:bg-violet-600
                       text-white rounded-xl font-medium transition-colors text-sm"
          >
            {btn}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
