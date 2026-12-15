"use client";

import { BorderBeam } from "border-beam";
import { CertBadges } from "@/components/ui/CertBadges";

export function CertSection({ title }: { title: string }) {
  return (
    <BorderBeam size="md" colorVariant="ocean" strength={0.7} theme="dark">
      <div className="p-6 rounded-xl border border-violet-500/20 bg-violet-500/5">
        <h2 className="text-sm font-mono text-violet-400 mb-6">{title}</h2>
        <CertBadges />
      </div>
    </BorderBeam>
  );
}
