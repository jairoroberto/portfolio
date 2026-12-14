export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  // Preencher com suas habilidades reais
  { category: "Frontend",    items: ["React", "Next.js", "TypeScript", "CSS", "JavaScript"] },
  { category: "Design",      items: ["Figma", "UI/UX", "Design Systems", "Sketch"] },
  { category: "Salesforce",  items: ["Experience Cloud", "LWC", "Apex", "Flows"] }, // ajustar com suas certificações
  { category: "Ferramentas", items: ["Git", "Vercel", "Tailwind CSS", "Photoshop", "Adobe XD"] },
];
