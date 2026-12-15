"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { useTranslations, useLocale } from "next-intl";
import { gsap } from "@/lib/gsap";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { InfiniteCardSlider } from "@/components/ui/InfiniteCardSlider";

function SplitChars({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span key={i} className="char inline-block" style={{ willChange: "transform, opacity" }}>
          {char === " " ? " " : char}
        </span>
      ))}
    </>
  );
}

export function HeroAnimated() {
  const container = useRef<HTMLElement>(null);
  const t = useTranslations("hero");
  const locale = useLocale();

  useGSAP(
    () => {
      // Main entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.1 });

      // Eyebrow fade up
      tl.from(".hero-eyebrow", { y: 24, opacity: 0, duration: 0.5 })

        // Name: letters stagger in from below with skew
        .from(".hero-name .char", {
          y: 80,
          opacity: 0,
          skewX: -8,
          duration: 0.55,
          stagger: 0.028,
          ease: "back.out(1.3)",
        }, "-=0.2")

        // Title: clip-path sweep left → right
        .fromTo(
          ".hero-title",
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.75, ease: "power3.inOut" },
          "-=0.25"
        )

        // Bio + available + CTAs
        .from(".hero-bio",       { y: 20, opacity: 0, duration: 0.5 }, "-=0.2")
        .from(".hero-available", { y: 12, opacity: 0, duration: 0.4 }, "-=0.2")
        .from(".hero-cta",       { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.2")

        // Image slides in from right
        .from(".hero-image", { x: 50, opacity: 0, duration: 0.9, ease: "power2.out" }, "-=0.9");
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="relative flex items-center min-h-screen overflow-hidden"
    >
      {/* ── Main content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex items-center gap-12 py-32">
        <div className="flex-1 flex flex-col justify-center">

          <p className="hero-eyebrow text-violet-400 font-mono text-sm mb-6 tracking-widest uppercase">
            {t("greeting")}
          </p>

          <h1 className="hero-name text-6xl sm:text-7xl md:text-8xl font-bold text-zinc-100 mb-4 leading-[1.05] tracking-tight overflow-hidden">
            <SplitChars text={profile.name} />
          </h1>

          <h2 className="hero-title text-2xl sm:text-3xl md:text-4xl text-violet-400 font-mono mb-8">
            {t("title")}
          </h2>

          <p className="hero-bio text-zinc-400 max-w-lg mb-8 leading-relaxed text-base md:text-lg">
            {t("bio")}
          </p>

          {profile.availableForWork && (
            <p className="hero-available text-emerald-400 text-xs font-mono mb-8 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t("available")}
            </p>
          )}

          <div className="flex gap-4 flex-wrap">
            <a
              href={`/${locale}/projetos`}
              className="hero-cta px-7 py-3.5 bg-violet-500 hover:bg-violet-600 text-white rounded-lg font-medium transition-colors"
            >
              {t("cta_projects")}
            </a>
            <a
              href={`/${locale}/contato`}
              className="hero-cta px-7 py-3.5 border border-zinc-700 hover:border-zinc-500 text-zinc-300 rounded-lg font-medium transition-colors"
            >
              {t("cta_contact")}
            </a>
          </div>
        </div>

        {/* Avatar */}
        <div className="hero-image hidden md:flex shrink-0 w-80 lg:w-96 justify-center">
          <div className="relative w-full aspect-square">
            <div className="absolute inset-0 bg-violet-500/20 rounded-full blur-3xl scale-90" />
            <Image
              src="/images/main-hero.png"
              alt={profile.name}
              fill
              sizes="(max-width: 1024px) 320px, 384px"
              className="object-contain relative z-10 drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjectsAnimated() {
  const container = useRef<HTMLElement>(null);
  const t = useTranslations("projects");

  useGSAP(
    () => {
      gsap.from(".slider-section-header", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
        },
      });
    },
    { scope: container },
  );

  if (featuredProjects.length === 0) return null;

  return (
    <section ref={container} className="py-24">
      <div className="max-w-6xl mx-auto px-6 mb-10">
        <h3 className="slider-section-header text-sm font-mono text-violet-400 mb-2">{t("subtitle")}</h3>
        <h2 className="slider-section-header text-3xl font-bold text-zinc-100">{t("title")}</h2>
      </div>
      <InfiniteCardSlider projects={featuredProjects} />
    </section>
  );
}
