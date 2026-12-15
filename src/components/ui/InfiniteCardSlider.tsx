"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { gsap, Draggable } from "@/lib/gsap";
import type { Project } from "@/data/projects";

// ── Visual constants ──────────────────────────────────────────
const CARD_W   = 260;
const CARD_H   = 360;
const STEP_PX  = 220;   // px between card centers (creates overlap)
const ROT_Y    = 42;    // degrees of Y rotation per step
const Z_DEPTH  = 180;   // px of Z recession per step
const SCALE_F  = 0.13;  // scale reduction per step
const OPACITY_F= 0.18;  // opacity reduction per step
const AUTO_SPD = 0.003; // normalized offset per ticker frame

function applyTransform(card: HTMLElement, norm: number) {
  const abs = Math.abs(norm);
  const isCentered = abs < 0.4;
  gsap.set(card, {
    x: norm * STEP_PX,
    rotationY: -norm * ROT_Y,
    z: -abs * Z_DEPTH,
    scale: Math.max(0.6, 1 - abs * SCALE_F),
    opacity: Math.max(0.2, 1 - abs * OPACITY_F),
    zIndex: Math.round(100 - abs * 10),
    // border glow on center card
    "--glow": isCentered ? "1" : "0",
  });
  // border highlight via dataset flag (CSS handles it)
  card.dataset.center = isCentered ? "true" : "false";
}

export function InfiniteCardSlider({ projects }: { projects: Project[] }) {
  const wrapRef  = useRef<HTMLDivElement>(null);
  const locale   = useLocale();
  const t        = useTranslations("projects");

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || projects.length === 0) return;

    const cards = gsap.utils.toArray<HTMLElement>(".inf-card", wrap);
    const num   = cards.length;
    const half  = num / 2;
    const wrapNorm = gsap.utils.wrap(-half, half);

    // Perspective on the viewport div (parent of cards)
    gsap.set(wrap, { perspective: 1100 });

    let offset     = 0;
    let isDragging = false;
    let isHovered  = false;
    let snapTween: gsap.core.Tween | null = null;

    function update() {
      cards.forEach((card, i) => {
        applyTransform(card, wrapNorm(i - offset));
      });
    }
    update();

    // Auto-scroll
    const tick = () => {
      if (isDragging || isHovered) return;
      offset += AUTO_SPD;
      update();
    };
    gsap.ticker.add(tick);

    // Pause on hover
    wrap.addEventListener("mouseenter", () => { isHovered = true; });
    wrap.addEventListener("mouseleave", () => { isHovered = false; });

    // Drag
    const proxy = document.createElement("div");
    let lastX = 0;

    const [drg] = Draggable.create(proxy, {
      type: "x",
      trigger: wrap,
      onDragStart() {
        snapTween?.kill();
        isDragging = true;
        lastX = this.x;
      },
      onDrag() {
        const delta = this.x - lastX;
        lastX = this.x;
        offset -= delta / STEP_PX;
        update();
      },
      onDragEnd() {
        isDragging = false;
        const target = { v: offset };
        snapTween = gsap.to(target, {
          v: Math.round(offset),
          duration: 0.55,
          ease: "power3.out",
          onUpdate() { offset = target.v; update(); },
        });
      },
    });

    // Arrow nav
    function navigate(dir: 1 | -1) {
      snapTween?.kill();
      const target = { v: offset };
      snapTween = gsap.to(target, {
        v: Math.round(offset) + dir,
        duration: 0.5,
        ease: "power3.inOut",
        onUpdate() { offset = target.v; update(); },
      });
    }

    const btnPrev = wrap.closest(".slider-root")?.querySelector(".slider-prev") as HTMLElement | null;
    const btnNext = wrap.closest(".slider-root")?.querySelector(".slider-next") as HTMLElement | null;
    const onPrev = () => navigate(-1);
    const onNext = () => navigate(1);
    btnPrev?.addEventListener("click", onPrev);
    btnNext?.addEventListener("click", onNext);

    return () => {
      gsap.ticker.remove(tick);
      drg.kill();
      proxy.remove();
      snapTween?.kill();
      btnPrev?.removeEventListener("click", onPrev);
      btnNext?.removeEventListener("click", onNext);
    };
  }, [projects]);

  return (
    <div className="slider-root relative select-none">
      {/* 3D viewport */}
      <div
        ref={wrapRef}
        className="relative cursor-grab active:cursor-grabbing touch-none overflow-hidden"
        style={{ height: CARD_H + 48 }}
      >
        {projects.map((project) => (
          <a
            key={project.slug}
            href={`/${locale}/projetos/${project.slug}`}
            draggable={false}
            data-center="false"
            className="inf-card absolute top-6 left-1/2 rounded-2xl overflow-hidden bg-zinc-900
                       border border-zinc-800 transition-[border-color,box-shadow] duration-300
                       data-[center=true]:border-violet-500/60 data-[center=true]:shadow-[0_0_40px_rgba(139,92,246,0.25)]"
            style={{ width: CARD_W, height: CARD_H, marginLeft: -CARD_W / 2, willChange: "transform" }}
          >
            {/* Cover image */}
            <div className="relative w-full h-48 overflow-hidden bg-zinc-800">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                className="object-cover"
                draggable={false}
                sizes="260px"
              />
              <span className="absolute top-3 left-3 text-[10px] font-mono px-2 py-1 rounded-full
                               bg-zinc-950/80 text-violet-400 border border-violet-500/30 backdrop-blur-sm">
                {project.category}
              </span>
            </div>

            {/* Text */}
            <div className="p-4">
              <h4 className="text-sm font-semibold text-zinc-100 mb-1 line-clamp-1">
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
          </a>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <button
          className="slider-prev w-10 h-10 rounded-full border border-zinc-700 text-zinc-400
                     hover:border-violet-500/60 hover:text-violet-400 transition-colors flex items-center justify-center"
          aria-label="Anterior"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <a
          href={`/${locale}/projetos`}
          className="text-sm text-violet-400 hover:text-violet-300 font-medium font-mono transition-colors"
        >
          {t("view_all")} →
        </a>

        <button
          className="slider-next w-10 h-10 rounded-full border border-zinc-700 text-zinc-400
                     hover:border-violet-500/60 hover:text-violet-400 transition-colors flex items-center justify-center"
          aria-label="Próximo"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
