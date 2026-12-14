export type Project = {
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  tags: string[];
  coverImage: string;
  images?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: "design" | "frontend" | "fullstack" | "salesforce";
};

export const projects: Project[] = [
  // Projetos extraídos do Dribbble (https://dribbble.com/jairorob)
  // Preencha coverImage, liveUrl, githubUrl e longDescription para cada um
  {
    title: "RD Station — Custom Landing Page",
    slug: "rd-station-custom-lp",
    description: "UI/UX design e desenvolvimento de landing page customizada para RD Station.",
    tags: ["UI/UX", "Landing Page", "HTML", "CSS"],
    coverImage: "/projects/rd-station.webp",
    featured: true,
    category: "frontend",
  },
  {
    title: "UnimedPlay — Custom LP",
    slug: "unimedplay-custom-lp",
    description: "Design e desenvolvimento de landing page personalizada para UnimedPlay.",
    tags: ["UI/UX", "Landing Page"],
    coverImage: "/projects/unimedplay.webp",
    featured: true,
    category: "design",
  },
  {
    title: "Delivery Commerce",
    slug: "delivery-commerce",
    description: "Interface de e-commerce para plataforma de delivery.",
    tags: ["UI/UX", "E-commerce", "Product Design"],
    coverImage: "/projects/delivery-commerce.webp",
    featured: true,
    category: "design",
  },
  {
    title: "Design System — Bootstrap",
    slug: "design-system-bootstrap",
    description: "Design System parcial baseado em Bootstrap com componentes customizados.",
    tags: ["Design System", "Bootstrap", "UI"],
    coverImage: "/projects/design-system.webp",
    featured: false,
    category: "design",
  },
  {
    title: "App Mobile",
    slug: "app-mobile",
    description: "Design de aplicativo mobile com foco em usabilidade.",
    tags: ["Mobile", "UI/UX", "Product Design"],
    coverImage: "/projects/app-mobile.webp",
    featured: false,
    category: "design",
  },
  {
    title: "Branding, LP e App Mobile",
    slug: "branding-lp-app-mobile",
    description: "Projeto completo de branding, landing page e app mobile.",
    tags: ["Branding", "Landing Page", "Mobile", "UI/UX"],
    coverImage: "/projects/branding-lp-app.webp",
    featured: false,
    category: "design",
  },
  {
    title: "UI Commerce — Sketch App",
    slug: "ui-commerce-sketch",
    description: "Interface de e-commerce desenvolvida com Sketch App.",
    tags: ["UI", "E-commerce", "Sketch"],
    coverImage: "/projects/ui-commerce-sketch.webp",
    featured: false,
    category: "design",
  },
  {
    title: "Isometric UI",
    slug: "isometric-ui",
    description: "Exploração visual com ilustrações isométricas e UI.",
    tags: ["UI", "Illustration", "Isometric"],
    coverImage: "/projects/isometric-ui.webp",
    featured: false,
    category: "design",
  },
  {
    title: "Product Page — HTML/CSS/JS",
    slug: "product-page-html-css-js",
    description: "Página de produto desenvolvida com Photoshop, HTML, CSS e JavaScript.",
    tags: ["Frontend", "HTML", "CSS", "JavaScript", "UI"],
    coverImage: "/projects/product-page.webp",
    featured: false,
    category: "frontend",
  },
  {
    title: "Landing Page — Innobench",
    slug: "landing-page-innobench",
    description: "Design e desenvolvimento de landing page para Innobench.",
    tags: ["Landing Page", "UI/UX", "Frontend"],
    coverImage: "/projects/innobench.webp",
    featured: false,
    category: "frontend",
  },
];

// --- Salesforce ---
// Adicione aqui seus projetos Salesforce (Experience Cloud, LWC, Flows, etc.)
export const salesforceProjects: Project[] = [
  // {
  //   title: "Experience Cloud — Portal do Cliente",
  //   slug: "experience-cloud-portal-cliente",
  //   description: "Portal self-service construído no Salesforce Experience Cloud.",
  //   tags: ["Salesforce", "Experience Cloud", "LWC", "CSS"],
  //   coverImage: "/projects/sf-portal-cliente.jpg",
  //   featured: true,
  //   category: "salesforce",
  // },
  // {
  //   title: "Lightning Web Component — Dashboard",
  //   slug: "lwc-dashboard",
  //   description: "Componente de dashboard customizado com LWC e integração via Apex.",
  //   tags: ["Salesforce", "LWC", "Apex", "JavaScript"],
  //   coverImage: "/projects/sf-lwc-dashboard.jpg",
  //   featured: false,
  //   category: "salesforce",
  // },
];

export const allProjects = [...projects, ...salesforceProjects];
export const featuredProjects = allProjects.filter((p) => p.featured);
