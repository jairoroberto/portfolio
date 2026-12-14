export type SkillGroup = {
  key: string;
  category: string;
  items: string[];
  highlight?: boolean;
};

export const skills: SkillGroup[] = [
  {
    key: "ai",
    category: "IA & Workflow",
    items: ["Claude AI", "Cursor", "v0 / Vercel AI", "Prompt Engineering para UX", "AI-assisted Development"],
    highlight: true,
  },
  {
    key: "ux",
    category: "UX / Design",
    items: ["Figma", "Design Systems", "Wireframe & Prototype", "User Journey", "Arquitetura da Informação", "SLDS"],
  },
  {
    key: "frontend",
    category: "Frontend",
    items: ["HTML5 / CSS3", "JavaScript", "TypeScript", "React", "Next.js", "TailwindCSS", "LWC / Aura"],
  },
  {
    key: "salesforce",
    category: "Salesforce",
    items: ["Experience Cloud", "Sales Cloud", "LWC", "Flows & Automation", "AMPScript", "SLDS"],
  },
  {
    key: "tools",
    category: "Ferramentas",
    items: ["Figma", "Adobe Photoshop", "Illustrator", "VS Code", "Git", "Vercel", "MJML"],
  },
  {
    key: "process",
    category: "Processo",
    items: ["Agile / Scrum", "Discovery", "Design Sprint", "Comunicação com devs backend"],
  },
];
