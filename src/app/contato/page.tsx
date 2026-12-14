import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "Contato" };

export default function ContactPage() {
  return (
    <main className="min-h-screen py-24 px-6 max-w-3xl mx-auto">
      <p className="text-violet-400 font-mono text-sm mb-2">Vamos conversar</p>
      <h1 className="text-4xl font-bold text-zinc-100 mb-4">Contato</h1>
      <p className="text-zinc-400 mb-12 max-w-md leading-relaxed">
        Estou disponível para novos projetos de design e frontend. Entre em contato por e-mail ou pelas redes sociais.
      </p>

      <div className="space-y-4 mb-16">
        <a href={`mailto:${profile.email}`}
          className="flex items-center gap-4 p-5 rounded-xl border border-zinc-800 hover:border-violet-500/50 transition-colors group">
          <span className="text-zinc-500 font-mono text-sm">email</span>
          <span className="text-zinc-100 group-hover:text-violet-400 transition-colors">{profile.email}</span>
        </a>

        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-4 p-5 rounded-xl border border-zinc-800 hover:border-violet-500/50 transition-colors group">
          <span className="text-zinc-500 font-mono text-sm">linkedin</span>
          <span className="text-zinc-100 group-hover:text-violet-400 transition-colors">in/jairoroberto</span>
        </a>

        <a href={profile.dribbble} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-4 p-5 rounded-xl border border-zinc-800 hover:border-violet-500/50 transition-colors group">
          <span className="text-zinc-500 font-mono text-sm">dribbble</span>
          <span className="text-zinc-100 group-hover:text-violet-400 transition-colors">dribbble.com/jairorob</span>
        </a>
      </div>
    </main>
  );
}
