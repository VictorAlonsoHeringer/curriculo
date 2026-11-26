import type { Experience, PortfolioContent, SkillGroup } from '../types/portfolio';
import type { ResumeData, ResumeLabels, ResumeProject } from '../types/resume';
import { profile } from './profile';

const featuredProjectSlugs = ['hestia', 'chronos', 'las-monolith'];

const labelsByLocale: Record<PortfolioContent['locale'], ResumeLabels> = {
  pt: {
    summary: 'Resumo profissional',
    skills: 'Competências técnicas',
    experience: 'Experiência profissional',
    projects: 'Projetos de engenharia selecionados',
    education: 'Formação acadêmica',
    courses: 'Cursos relevantes',
    languages: 'Idiomas',
    problem: 'Foco de engenharia',
    solution: 'Arquitetura',
    technologies: 'Tecnologias',
    present: 'Atualmente',
    backToPortfolio: 'Voltar ao portfólio',
    printDocument: 'Salvar como PDF',
    preparing: 'Preparando currículo…',
    printError: 'Não foi possível abrir a impressão. Tente novamente.',
    documentHint: 'Use “Salvar como PDF” na janela de impressão.',
  },
  en: {
    summary: 'Professional summary',
    skills: 'Technical skills',
    experience: 'Professional experience',
    projects: 'Selected engineering projects',
    education: 'Education',
    courses: 'Relevant coursework',
    languages: 'Languages',
    problem: 'Engineering focus',
    solution: 'Architecture',
    technologies: 'Technologies',
    present: 'Present',
    backToPortfolio: 'Back to portfolio',
    printDocument: 'Print or save PDF',
    preparing: 'Preparing résumé…',
    printError: 'The print dialog could not be opened. Please try again.',
    documentHint: 'Choose “Save as PDF” in the print dialog.',
  },
};

const summaryByLocale: Record<PortfolioContent['locale'], string> = {
  pt: 'Engenheiro de Software Full Stack com foco em backend. Fundador da Web Horizon, onde desenvolve produtos SaaS multi-tenant próprios que estão no ar (Héstia e Chronos) e soluções sob medida para clientes no Brasil e nos EUA, do ADR/PRD ao deploy. Desde 2023 evolui um sistema de gestão em produção com PHP e SQL Server. Trabalha com Node.js, TypeScript, Fastify, PostgreSQL e React, com Python para dados e analytics, CI/CD e desenvolvimento assistido por IA.',
  en: 'Full Stack Software Engineer with a backend focus. Founder of Web Horizon, building its own live multi-tenant SaaS products (Héstia and Chronos) and custom solutions for clients in Brazil and the US, from ADR/PRD to deploy. Since 2023 has evolved a production management system with PHP and SQL Server. Works with Node.js, TypeScript, Fastify, PostgreSQL and React, plus Python for data and analytics, CI/CD and AI-assisted development.',
};

const roleByLocale: Record<PortfolioContent['locale'], string> = {
  pt: 'Engenheiro de Software Full Stack | Foco em Backend',
  en: 'Full Stack Software Engineer | Backend Focus',
};

const skillsByLocale: Record<PortfolioContent['locale'], SkillGroup[]> = {
  pt: [
    {
      title: 'Backend Engineering',
      description: 'Serviços, APIs e regras de negócio.',
      skills: ['Node.js', 'TypeScript', 'Fastify', 'PHP', 'Python', 'REST APIs', 'Integrações'],
    },
    {
      title: 'Databases & Data',
      description: 'Modelagem, persistência e consultas.',
      skills: ['SQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Prisma', 'Drizzle', 'Data Modeling'],
    },
    {
      title: 'Data Engineering & Analytics',
      description: 'Ingestão, processamento e análise.',
      skills: ['Python', 'Polars', 'Pandas', 'Data Ingestion', 'Data Processing', 'Analytics'],
    },
    {
      title: 'Cloud & Infrastructure',
      description: 'Entrega e operação.',
      skills: ['AWS', 'Docker', 'CI/CD', 'Cloudflare'],
    },
    {
      title: 'Architecture & Engineering',
      description: 'Limites e evolução sustentável.',
      skills: ['API Design', 'Multi-tenancy', 'Arquitetura modular', 'ADRs', 'SOLID', 'pg-boss'],
    },
    {
      title: 'AI & Automation',
      description: 'Modelos, agentes e automação.',
      skills: ['OpenAI', 'Gemini', 'AI Integration', 'Automação', 'Data Workflows'],
    },
    {
      title: 'Frontend',
      description: 'Interfaces conectadas aos serviços.',
      skills: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'PWA', 'HTML', 'CSS'],
    },
  ],
  en: [
    {
      title: 'Backend Engineering',
      description: 'Services, APIs, and business rules.',
      skills: ['Node.js', 'TypeScript', 'Fastify', 'PHP', 'Python', 'REST APIs', 'Integrations'],
    },
    {
      title: 'Databases & Data',
      description: 'Modeling, persistence, and queries.',
      skills: ['SQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Prisma', 'Drizzle', 'Data Modeling'],
    },
    {
      title: 'Data Engineering & Analytics',
      description: 'Ingestion, processing, and analysis.',
      skills: ['Python', 'Polars', 'Pandas', 'Data Ingestion', 'Data Processing', 'Analytics'],
    },
    {
      title: 'Cloud & Infrastructure',
      description: 'Delivery and operations.',
      skills: ['AWS', 'Docker', 'CI/CD', 'Cloudflare'],
    },
    {
      title: 'Architecture & Engineering',
      description: 'Boundaries and sustainable evolution.',
      skills: ['API Design', 'Multi-tenancy', 'Modular Architecture', 'ADRs', 'SOLID', 'pg-boss'],
    },
    {
      title: 'AI & Automation',
      description: 'Models, agents, and automation.',
      skills: ['OpenAI', 'Gemini', 'AI Integration', 'Automation', 'Data Workflows'],
    },
    {
      title: 'Frontend',
      description: 'Interfaces connected to services.',
      skills: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'PWA', 'HTML', 'CSS'],
    },
  ],
};

const experienceByLocale: Record<PortfolioContent['locale'], Experience[]> = {
  pt: [
    {
      company: 'Web Horizon',
      role: 'Fundador & Engenheiro de Software',
      period: '2025 — agora',
      description:
        'Fundei a Web Horizon para desenvolver produtos SaaS próprios e soluções sob medida para clientes no Brasil e nos EUA, atuando do ADR/PRD ao deploy.',
      highlights: [
        'Desenvolvo e opero o Héstia (gestão de obras e projetos) e o Chronos (agenda e ordens de serviço), SaaS multi-tenant com Fastify, PostgreSQL e React.',
        'Registro decisões de arquitetura em ADRs e PRDs; entrego com CI/CD e desenvolvimento assistido por IA.',
        'Publiquei em dois dias uma landing page para cliente nos EUA, com hospedagem, DNS e e-mail gerenciados.',
      ],
      technologies: ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'React', 'Docker'],
    },
    {
      company: 'Ilumimais Gestão Inteligente',
      role: 'Desenvolvedor de Software Full Stack',
      period: 'Desde abril de 2023',
      description:
        'Desenvolvimento e manutenção de um sistema de gestão em produção, com foco em regras de negócio, backend e persistência de dados.',
      highlights: [
        'Desenvolvo e mantenho módulos do sistema integrando regras de negócio, backend PHP e SQL Server.',
        'Evoluo funcionalidades em uma base existente com entregas incrementais e controle de versão.',
        'Integro persistência de dados e interfaces web para sustentar os fluxos operacionais do sistema.',
      ],
      technologies: ['PHP', 'SQL', 'SQL Server', 'JavaScript', 'HTML', 'CSS'],
    },
  ],
  en: [
    {
      company: 'Web Horizon',
      role: 'Founder & Software Engineer',
      period: '2025 — Present',
      description:
        'Founded Web Horizon to build its own SaaS products and custom solutions for clients in Brazil and the US, working from ADR/PRD to deploy.',
      highlights: [
        'Build and run Héstia (construction and project management) and Chronos (scheduling and work orders), multi-tenant SaaS on Fastify, PostgreSQL and React.',
        'Record architecture decisions in ADRs and PRDs; ship with CI/CD and AI-assisted development.',
        'Published a landing page for a US client in two days, including hosting, DNS and email.',
      ],
      technologies: ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'React', 'Docker'],
    },
    {
      company: 'Ilumimais Gestão Inteligente',
      role: 'Full Stack Software Developer',
      period: 'Apr 2023 — Present',
      description:
        'Maintaining and evolving a production management system built on a legacy PHP MVC architecture, implementing business rules and database-integrated features.',
      highlights: [
        'Developing backend features and data-access logic with PHP and SQL Server for business modules.',
        'Contributing to legacy-system modernization and persistence-layer improvements.',
        'Refactoring incrementally and validating changes while preserving existing workflows and behavior.',
      ],
      technologies: ['PHP', 'SQL', 'SQL Server', 'JavaScript', 'HTML', 'CSS'],
    },
  ],
};

type ResumeProjectCopy = Pick<ResumeProject, 'description' | 'problem' | 'solution'>;

const projectCopyByLocale: Record<PortfolioContent['locale'], Record<string, ResumeProjectCopy>> = {
  pt: {
    hestia: {
      description:
        'SaaS no ar para escritórios de arquitetura, construtoras e incorporadoras: projetos por fase, diário de obra imutável, portal do cliente e personalização de unidades com planta e 3D gerando proposta.',
      problem:
        'Isolamento multi-tenant, histórico imutável (correção vira novo registro) e processamento de modelos 3D no servidor.',
      solution:
        'API Fastify com Zod, PostgreSQL com RLS forçado e Drizzle, worker pg-boss, otimização glTF/Draco, armazenamento S3-compatível e 19 ADRs.',
    },
    chronos: {
      description:
        'SaaS multi-tenant no ar para empresas de serviços: agenda de equipes, página pública de agendamento, orçamentos, ordens de serviço e faturas, com planos mensais ou anuais em BRL ou USD.',
      problem:
        'Pagamentos no modelo "traga seu próprio gateway" (cada tenant conecta a própria conta, começando pelo Stripe) e SMS de confirmação e lembrete via Twilio.',
      solution:
        'Monólito modular com API Fastify, Prisma, PostgreSQL e filas pg-boss; frontend React e console administrativo separado.',
    },
    'las-monolith': {
      description:
        'Plataforma analítica que ingere dados competitivos públicos e os transforma em métricas explicáveis para scouting, preparação de partidas e suporte à decisão. Candidato a projeto final do MBA.',
      problem:
        'Ingestão, modelagem e processamento de grandes volumes de dados externos em workflows analíticos reproduzíveis.',
      solution:
        'API FastAPI, PostgreSQL, pipelines com Polars e processamento assíncrono com Redis e ARQ.',
    },
  },
  en: {
    hestia: {
      description:
        'Live SaaS for architecture firms, builders and developers: phase-based projects, an immutable site diary, a client portal and unit customization with floor plan and 3D that generates proposals.',
      problem:
        'Multi-tenant isolation, immutable history (corrections become new entries) and server-side 3D model processing.',
      solution:
        'Fastify API with Zod, PostgreSQL with forced RLS and Drizzle, a pg-boss worker, glTF/Draco optimization, S3-compatible storage and 19 ADRs.',
    },
    chronos: {
      description:
        'Live multi-tenant SaaS for service businesses: team scheduling, a public booking page, quotes, work orders and invoices, with monthly or annual plans in BRL or USD.',
      problem:
        'Bring-your-own payment gateway (each tenant connects its own account, starting with Stripe) and SMS confirmations and reminders via Twilio.',
      solution:
        'Modular monolith with a Fastify API, Prisma, PostgreSQL and pg-boss queues; React frontend and a separate admin console.',
    },
    'las-monolith': {
      description:
        'Analytics platform that ingests public competitive data and turns it into explainable metrics for scouting, match preparation, and decision support. Candidate MBA capstone.',
      problem:
        'Ingesting, modeling, and processing large external datasets through reproducible analytics workflows.',
      solution:
        'FastAPI API, PostgreSQL, Polars pipelines, and asynchronous processing with Redis and ARQ.',
    },
  },
};

export function getResumeFileName(locale: PortfolioContent['locale']) {
  return locale === 'pt'
    ? 'Victor-Alonso-Heringer-Curriculo-PT.pdf'
    : 'Victor-Alonso-Heringer-Resume-EN.pdf';
}

export function formatResumePeriod(period: string) {
  return period.trim().replace(/\s+/g, ' ');
}

export function selectFeaturedProjects(content: PortfolioContent): ResumeProject[] {
  return featuredProjectSlugs.flatMap((slug) => {
    const project = content.projects.items.find((item) => item.slug === slug);
    const copy = projectCopyByLocale[content.locale][slug];
    if (!project || !copy) return [];
    const { title, kind, url, technologies } = project;
    return [{ slug, title, kind, url, technologies, ...copy }];
  });
}

export function buildResumeData(content: PortfolioContent): ResumeData {
  const isPt = content.locale === 'pt';

  return {
    locale: content.locale,
    fileName: getResumeFileName(content.locale),
    personal: {
      fullName: profile.fullName,
      role: roleByLocale[content.locale],
      location: `${profile.location.city}, ${profile.location.region}, ${isPt ? 'Brasil' : 'Brazil'}`,
      email: profile.email,
      linkedin: profile.links.linkedin,
      portfolio: profile.links.portfolio,
    },
    summary: summaryByLocale[content.locale],
    skills: skillsByLocale[content.locale],
    experience: experienceByLocale[content.locale].map((item) => ({
      ...item,
      period: formatResumePeriod(item.period),
    })),
    projects: selectFeaturedProjects(content),
    education: content.education.items.filter((item) => item.category === 'degree'),
    courses: content.education.items.filter((item) => item.category === 'course'),
    languages: content.education.items.filter((item) => item.category === 'language'),
    labels: labelsByLocale[content.locale],
    export: {
      label: isPt ? 'Baixar currículo' : 'Download résumé',
      preparing: isPt ? 'Preparando currículo…' : 'Preparing résumé…',
      error: isPt
        ? 'Não foi possível gerar o currículo. Tente novamente.'
        : 'The résumé could not be generated. Please try again.',
    },
  };
}
