# Portfolio — Jairo Roberto

## Projeto

Site pessoal de portfólio para **Jairo Roberto** (jairorob@gmail.com).  
LinkedIn: https://www.linkedin.com/in/jairoroberto/

Foco em exibir trabalhos de **design** e **frontend** (CSS/JS/React).

## Stack

- **Framework**: Next.js 15 (App Router)
- **Estilo**: Tailwind CSS v4 + PostCSS (`@tailwindcss/postcss`)
- **Animações**: GSAP + `@gsap/react` (useGSAP hook) + ScrollTrigger
- **Linguagem**: TypeScript
- **Deploy**: Vercel (padrão)

## Estrutura de pastas

```
src/
  app/           → rotas (App Router)
  components/
    layout/      → Header, Footer, Nav
    sections/    → Hero, About, Projects, Skills, Contact
    ui/          → Button, Badge, Card, Tag (componentes atômicos)
  data/          → profile.ts, projects.ts, skills.ts (fonte única de verdade)
  types/         → interfaces TypeScript
  lib/           → utilitários (cn, formatters)
public/
  images/        → foto, og-image
  projects/      → screenshots de projetos
```

## Convenções

- Componentes em PascalCase, arquivos de rota em kebab-case
- Dados de conteúdo ficam em `src/data/` — nunca hardcoded nos componentes
- CSS customizado só via `globals.css` ou classes Tailwind; nada de módulos CSS
- Imagens de projeto sempre com alt descritivo
- Sem comentários óbvios no código; comentar só quando o "porquê" não for evidente

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Hero + resumo de projetos em destaque |
| `/sobre` | Bio, experiências, formação |
| `/projetos` | Grade de projetos com filtro por categoria |
| `/projetos/[slug]` | Detalhe de projeto individual |
| `/contato` | Formulário + links sociais |

## Dados para preencher (LinkedIn)

Preencha `src/data/profile.ts` com as informações reais após extrair do LinkedIn:

- Nome completo, título profissional, bio/resumo
- Experiências profissionais (empresa, cargo, período, descrição)
- Formação acadêmica
- Habilidades técnicas

## Projetos para adicionar

`src/data/projects.ts` tem duas listas separadas:

- `projects[]` — trabalhos de Design & Frontend (já pré-preenchido com 10 projetos do Dribbble)
- `salesforceProjects[]` — trabalhos Salesforce (Experience Cloud, LWC, Flows, etc.) — **preencher**

Campos por projeto: `title`, `slug`, `description`, `tags[]`, `coverImage`, `liveUrl?`, `githubUrl?`, `featured: boolean`, `category`

Categorias disponíveis: `"design"` | `"frontend"` | `"fullstack"` | `"salesforce"`

## Comandos

```bash
npm run dev       # dev server http://localhost:3000
npm run build     # build de produção
npm run lint      # ESLint
```

## Estilo visual (decisões tomadas)

- Paleta: fundo escuro (`zinc-950`) + acento em cor a definir (sugestão: `violet-500` ou `sky-500`)
- Tipografia: Inter (sans) + JetBrains Mono (código/labels técnicas)
- Animações: GSAP com `useGSAP` (scope no container) + ScrollTrigger para reveal por scroll
- Layout responsivo mobile-first

## TODO inicial

- [ ] Preencher `src/data/profile.ts` com dados do LinkedIn
- [ ] Adicionar projetos em `src/data/projects.ts`
- [ ] Escolher cor de acento
- [ ] Adicionar foto `public/images/avatar.jpg`
- [ ] Criar og-image `public/images/og.jpg` (1200×630)
- [ ] Configurar domínio no Vercel
