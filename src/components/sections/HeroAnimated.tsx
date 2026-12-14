"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { useTranslations, useLocale } from "next-intl";
import { gsap } from "@/lib/gsap";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { ProjectCardImage } from "@/components/ui/ProjectCardImage";

export function HeroAnimated() {
  const container = useRef<HTMLElement>(null);
  const t = useTranslations("hero");
  const locale = useLocale();

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.6 })
        .from(".hero-name", { y: 40, opacity: 0, duration: 0.7 }, "-=0.3")
        .from(".hero-title", { y: 30, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(".hero-bio", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
        .from(".hero-cta", { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
        .from(".hero-image", { x: 40, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.8");
    },
    { scope: container },
  );

  return (
    <section ref={container} className="flex items-center min-h-screen px-6 max-w-6xl mx-auto gap-12">
      <div className="flex-1 flex flex-col justify-center py-24">
        <p className="hero-eyebrow text-violet-400 font-mono text-sm mb-4">{t("greeting")}</p>
        <h1 className="hero-name text-5xl md:text-6xl font-bold text-zinc-100 mb-2">{profile.name}</h1>
        <h2 className="hero-title text-xl md:text-2xl text-violet-400 font-mono mb-8">{t("title")}</h2>
        <p className="hero-bio text-zinc-400 max-w-md mb-10 leading-relaxed">{t("bio")}</p>
        {profile.availableForWork && (
          <p className="hero-cta text-emerald-400 text-xs font-mono mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {t("available")}
          </p>
        )}
        <div className="flex gap-4 flex-wrap">
          <a href={`/${locale}/projetos`} className="hero-cta px-6 py-3 bg-violet-500 hover:bg-violet-600 text-white rounded-lg font-medium transition-colors">
            {t("cta_projects")}
          </a>
          <a href={`/${locale}/contato`} className="hero-cta px-6 py-3 border border-zinc-700 hover:border-zinc-500 text-zinc-300 rounded-lg font-medium transition-colors">
            {t("cta_contact")}
          </a>
        </div>
      </div>

      <div className="hero-image hidden md:flex flex-shrink-0 w-80 lg:w-96 justify-center">
        <div className="relative w-full aspect-square">
          <div className="absolute inset-0 bg-violet-500/20 rounded-full blur-3xl scale-90" />
          <Image src="/images/main-hero.png" alt={profile.name} fill sizes="(max-width: 1024px) 320px, 384px" className="object-contain relative z-10 drop-shadow-2xl" priority />
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjectsAnimated() {
  const container = useRef<HTMLElement>(null);
  const t = useTranslations("projects");
  const locale = useLocale();

  useGSAP(
    () => {
      gsap.from(".project-card", {
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        },
      });
    },
    { scope: container },
  );

  if (featuredProjects.length === 0) return null;

  return (
    <section ref={container} className="py-24 px-6 max-w-6xl mx-auto">
      <h3 className="text-sm font-mono text-violet-400 mb-2">{t("subtitle")}</h3>
      <h2 className="text-3xl font-bold text-zinc-100 mb-12">{t("title")}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProjects.map((project) => (
          <a key={project.slug} href={`/${locale}/projetos/${project.slug}`} className="project-card group block rounded-xl overflow-hidden border border-zinc-800 hover:border-violet-500/50 transition-colors">
            <ProjectCardImage project={project} />
            <div className="p-5">
              <h4 className="font-semibold text-zinc-100 group-hover:text-violet-400 transition-colors mb-2">{project.title}</h4>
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
        ))}
      </div>
      <div className="mt-10 text-center">
        <a href={`/${locale}/projetos`} className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
          {t("view_all")} →
        </a>
      </div>
    </section>
  );
}
