"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { gsap, Draggable } from "@/lib/gsap";
import type { Project } from "@/data/projects";

const CARD_W = 300;
const CARD_H = 340;
const GAP = 24;
const STEP = CARD_W + GAP;
const AUTO_SPEED = 0.4; // px per ticker frame

function ProjectCard({ project, locale, label }: { project: Project; locale: string; label: string }) {
  return (
    <a
      href={`/${locale}/projetos/${project.slug}`}
      className="inf-card absolute top-0 group rounded-2xl overflow-hidden border border-zinc-800/80 bg-zinc-900 hover:border-violet-500/50 transition-colors duration-300 select-none"
      style={{ width: CARD_W, height: CARD_H, willChange: "transform" }}
      draggable={false}
    >
      {/* Cover image */}
      <div className="relative w-full h-48 overflow-hidden bg-zinc-800">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          draggable={false}
          sizes="300px"
        />
        {/* Category badge */}
        <span className="absolute top-3 left-3 text-[10px] font-mono px-2 py-1 rounded-full bg-zinc-950/80 text-violet-400 border border-violet-500/30 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-violet-400 transition-colors mb-1 line-clamp-1">
          {project.title}
        </h4>
        <p className="text-zinc-500 text-xs leading-relaxed mb-3 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded font-mono">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 ring-1 ring-violet-500/30" />
    </a>
  );
}

export function InfiniteCardSlider({ projects }: { projects: Project[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations("projects");

  useEffect(() => {
    const container = containerRef.current;
    if (!container || projects.length === 0) return;

    const cards = gsap.utils.toArray<HTMLElement>(".inf-card", container);
    const num = cards.length;
    const totalWidth = num * STEP;
    const halfTotal = totalWidth / 2;

    function getCenterX() {
      return container!.offsetWidth / 2 - CARD_W / 2;
    }

    // Wrap range: centered on container
    function makeWrap() {
      const cx = getCenterX();
      return gsap.utils.wrap(cx - halfTotal, cx + halfTotal);
    }

    let wrapX = makeWrap();

    // Initial card positions (cards spread around center)
    const mid = Math.floor(num / 2);
    const xPos = cards.map((_, i) => wrapX(getCenterX() + (i - mid) * STEP));
    cards.forEach((card, i) => gsap.set(card, { x: xPos[i] }));

    // State
    let isDragging = false;
    let isHovered = false;

    // Auto-scroll ticker
    const tick = () => {
      if (isDragging || isHovered) return;
      xPos.forEach((_, i) => {
        xPos[i] = wrapX(xPos[i] - AUTO_SPEED);
        gsap.set(cards[i], { x: xPos[i] });
      });
    };
    gsap.ticker.add(tick);

    // Hover pause
    const onEnter = () => { isHovered = true; };
    const onLeave = () => { isHovered = false; };
    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);

    // Draggable proxy
    const proxy = document.createElement("div");
    let lastX = 0;

    const [drg] = Draggable.create(proxy, {
      type: "x",
      trigger: container,
      onDragStart() {
        isDragging = true;
        isHovered = true;
        lastX = this.x;
      },
      onDrag() {
        const delta = this.x - lastX;
        lastX = this.x;
        xPos.forEach((_, i) => {
          xPos[i] = wrapX(xPos[i] + delta);
          gsap.set(cards[i], { x: xPos[i] });
        });
      },
      onDragEnd() {
        isDragging = false;
        isHovered = false;

        // Snap to nearest card
        const cx = getCenterX();
        let minDist = Infinity;
        let snapDelta = 0;
        xPos.forEach((x) => {
          const dist = Math.abs(x - cx);
          if (dist < minDist) { minDist = dist; snapDelta = cx - x; }
        });

        const counter = { v: 0 };
        let prev = 0;
        gsap.to(counter, {
          v: snapDelta,
          duration: 0.5,
          ease: "power3.out",
          onUpdate() {
            const delta = counter.v - prev;
            prev = counter.v;
            xPos.forEach((_, i) => {
              xPos[i] = wrapX(xPos[i] + delta);
              gsap.set(cards[i], { x: xPos[i] });
            });
          },
        });
      },
    });

    // Arrow navigation
    const step = (dir: 1 | -1) => {
      wrapX = makeWrap();
      const cx = getCenterX();
      const counter = { v: 0 };
      let prev = 0;
      gsap.to(counter, {
        v: dir * STEP,
        duration: 0.5,
        ease: "power3.inOut",
        onUpdate() {
          const delta = counter.v - prev;
          prev = counter.v;
          xPos.forEach((_, i) => {
            xPos[i] = wrapX(xPos[i] + delta);
            gsap.set(cards[i], { x: xPos[i] });
          });
        },
      });
    };

    const btnPrev = container.parentElement?.querySelector(".slider-prev") as HTMLButtonElement | null;
    const btnNext = container.parentElement?.querySelector(".slider-next") as HTMLButtonElement | null;
    const handlePrev = () => step(1);
    const handleNext = () => step(-1);
    btnPrev?.addEventListener("click", handlePrev);
    btnNext?.addEventListener("click", handleNext);

    // Recalc on resize
    const onResize = () => { wrapX = makeWrap(); };
    window.addEventListener("resize", onResize);

    return () => {
      gsap.ticker.remove(tick);
      drg.kill();
      proxy.remove();
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
      btnPrev?.removeEventListener("click", handlePrev);
      btnNext?.removeEventListener("click", handleNext);
      window.removeEventListener("resize", onResize);
    };
  }, [projects, locale]);

  return (
    <div className="relative">
      {/* Slider viewport */}
      <div
        ref={containerRef}
        className="relative overflow-hidden cursor-grab active:cursor-grabbing touch-none"
        style={{ height: CARD_H }}
      >
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-zinc-950 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-zinc-950 to-transparent pointer-events-none" />

        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} label={t("view_live")} />
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          className="slider-prev w-10 h-10 rounded-full border border-zinc-700 text-zinc-400 hover:border-violet-500/60 hover:text-violet-400 transition-colors flex items-center justify-center"
          aria-label="Previous"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <a
          href={`/${locale}/projetos`}
          className="text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors font-mono"
        >
          {t("view_all")} →
        </a>
        <button
          className="slider-next w-10 h-10 rounded-full border border-zinc-700 text-zinc-400 hover:border-violet-500/60 hover:text-violet-400 transition-colors flex items-center justify-center"
          aria-label="Next"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
