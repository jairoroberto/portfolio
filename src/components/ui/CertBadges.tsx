"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const certs = [
  {
    slug: "sharing-visibility",
    name: "Platform Sharing and Visibility Architect",
    year: "2026",
    image: "/images/certs/cert-sharing-visibility.png",
  },
  {
    slug: "ux-designer",
    name: "Platform User Experience Designer",
    year: "2023",
    image: "/images/certs/cert-ux-designer.png",
  },
  {
    slug: "platform-foundations",
    name: "Platform Foundations",
    year: "2023",
    image: "/images/certs/cert-platform-foundations.png",
  },
  {
    slug: "platform-developer",
    name: "Platform Developer I",
    year: "2022",
    image: "/images/certs/cert-platform-developer.png",
  },
  {
    slug: "app-builder",
    name: "Platform App Builder",
    year: "2021",
    image: "/images/certs/cert-app-builder.png",
  },
];

export function CertBadges() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".cert-card", container.current);

      gsap.set(cards, { opacity: 0, y: 40, scale: 0.92 });

      ScrollTrigger.create({
        trigger: container.current,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.1,
          });
        },
      });
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className="grid grid-cols-3 sm:grid-cols-5 gap-4"
    >
      {certs.map((cert) => (
        <div
          key={cert.slug}
          className="cert-card flex flex-col items-center gap-3 group"
        >
          <div className="relative w-full aspect-square max-w-[120px] mx-auto
                          rounded-2xl overflow-hidden
                          transition-transform duration-300 group-hover:scale-105
                          drop-shadow-[0_4px_24px_rgba(139,92,246,0.15)]">
            <Image
              src={cert.image}
              alt={cert.name}
              fill
              sizes="120px"
              className="object-contain"
            />
          </div>
          <div className="text-center">
            <p className="text-zinc-300 text-[11px] leading-tight font-medium line-clamp-2"
               style={{ fontFamily: "'Gotham Rounded', ui-sans-serif, sans-serif" }}>
              {cert.name}
            </p>
            <p className="text-violet-400 font-mono text-[10px] mt-1">{cert.year}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
