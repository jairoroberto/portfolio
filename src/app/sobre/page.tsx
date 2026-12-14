import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

export const metadata: Metadata = { title: "Sobre" };

export default function AboutPage() {
  return (
    <main className="min-h-screen py-24 px-6 max-w-3xl mx-auto">
      <p className="text-violet-400 font-mono text-sm mb-2">Quem sou eu</p>
      <h1 className="text-4xl font-bold text-zinc-100 mb-8">Sobre mim</h1>

      <div className="flex gap-4 mb-10 flex-wrap">
        {profile.specialties.map((s) => (
          <span key={s} className="text-sm px-3 py-1.5 bg-violet-500/10 border border-violet-500/30 text-violet-300 rounded-full font-mono">
            {s}
          </span>
        ))}
        {profile.availableForWork && (
          <span className="text-sm px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full font-mono">
            Disponível para projetos
          </span>
        )}
      </div>

      <p className="text-zinc-300 leading-relaxed text-lg mb-16">
        {profile.bio !== `TODO: Cole aqui seu resumo do LinkedIn (seção "Sobre").`
          ? profile.bio
          : `Designer e desenvolvedor frontend baseado em ${profile.location}. Especializado em UI/UX, design mobile e desenvolvimento frontend com HTML, CSS e JavaScript.`}
      </p>

      {/* Skills */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-zinc-100 mb-6">Habilidades</h2>
        <div className="space-y-6">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-mono text-zinc-500 mb-3">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="text-sm px-3 py-1.5 bg-zinc-800 text-zinc-300 rounded-md">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      {profile.experience.length > 0 && (
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-zinc-100 mb-6">Experiência</h2>
          <div className="space-y-8 border-l border-zinc-800 pl-6">
            {profile.experience.map((exp, i) => (
              <div key={i}>
                <p className="text-zinc-500 font-mono text-xs mb-1">{exp.period}</p>
                <h3 className="font-semibold text-zinc-100">{exp.role}</h3>
                <p className="text-violet-400 text-sm mb-2">{exp.company}</p>
                <p className="text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {profile.education.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-zinc-100 mb-6">Formação</h2>
          <div className="space-y-6">
            {profile.education.map((edu, i) => (
              <div key={i}>
                <p className="text-zinc-500 font-mono text-xs mb-1">{edu.period}</p>
                <h3 className="font-semibold text-zinc-100">{edu.degree}</h3>
                <p className="text-violet-400 text-sm">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
