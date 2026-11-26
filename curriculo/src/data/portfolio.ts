import type { PortfolioContent, Project } from '@/types/portfolio';
import { profile } from './profile';

type SharedProject = Pick<
  Project,
  'slug' | 'title' | 'tier' | 'mark' | 'status' | 'technologies' | 'url' | 'integratesWith'
>;

// Stacks verified against the product repositories (D:\WebHorizon) in Nov 2026. Do not add
// technologies here without checking the source repository first.
const shared = {
  hestia: {
    slug: 'hestia',
    title: 'Héstia',
    tier: 'featured',
    mark: 'hestia',
    status: 'live',
    url: 'https://hestia.webhorizon.com.br',
    technologies: [
      'TypeScript',
      'React',
      'Fastify',
      'PostgreSQL',
      'Drizzle',
      'pg-boss',
      'three.js',
      'Docker',
    ],
  },
  chronos: {
    slug: 'chronos',
    title: 'Chronos',
    tier: 'featured',
    mark: 'chronos',
    status: 'live',
    url: 'https://chronos.webhorizon.com.br',
    technologies: [
      'TypeScript',
      'Fastify',
      'PostgreSQL',
      'Prisma',
      'pg-boss',
      'React',
      'Stripe',
      'Twilio',
    ],
  },
  las: {
    slug: 'las-monolith',
    title: 'League Analytics Studio',
    tier: 'featured',
    mark: 'las',
    status: 'development',
    technologies: ['Python', 'FastAPI', 'Polars', 'PostgreSQL', 'Redis', 'React', 'Docker'],
  },
  gquim: {
    slug: 'gquim',
    title: 'GQUIM',
    tier: 'client',
    mark: 'client',
    status: 'live',
    url: 'https://gquim.com',
    integratesWith: 'chronos',
    technologies: ['Next.js', 'TypeScript', 'Fastify', 'PostgreSQL'],
  },
  agah: {
    slug: 'agah-arquitetura',
    title: 'Agah Arquitetura',
    tier: 'client',
    mark: 'client',
    status: 'live',
    url: 'https://agah.arq.br',
    technologies: ['React', 'TypeScript', 'Vite'],
  },
  webHorizon: {
    slug: 'web-horizon',
    title: 'Web Horizon',
    tier: 'client',
    mark: 'client',
    status: 'live',
    url: 'https://webhorizon.com.br',
    technologies: ['React', 'TypeScript', 'Vite', 'Cloudflare'],
  },
  nexus: {
    slug: 'nexus',
    title: 'Nexus',
    tier: 'academic',
    mark: 'nexus',
    status: 'academic',
    technologies: ['TypeScript', 'Fastify', 'MongoDB', 'Python', 'Gemini', 'React'],
  },
} satisfies Record<string, SharedProject>;

const stack = ['Node.js', 'TypeScript', 'React', 'AWS'];

export const pt: PortfolioContent = {
  locale: 'pt',
  languageLabel: 'Português',
  alternateLanguageLabel: 'English',
  meta: {
    title: `${profile.fullName} · Engenheiro de Software Full Stack`,
    description:
      'Engenheiro de Software Full Stack com foco em backend (Node.js, TypeScript, React, AWS). Fundador da Web Horizon, com os SaaS Héstia e Chronos no ar.',
  },
  navigation: [
    { label: 'Projetos', href: '#projetos' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Formação', href: '#formacao' },
    { label: 'Contato', href: '#contato' },
  ],
  hero: {
    role: 'Engenheiro de Software Full Stack',
    focus: 'foco em backend',
    value: 'Projeto, construo e opero produtos SaaS multi-tenant, do ADR ao deploy.',
    stack,
    stackLabel: 'Stack principal',
    availability: 'Aberto a vagas remotas e internacionais',
    location: 'Vitória, Brasil',
    projectsCta: 'Ver projetos',
    proofTitle: 'No ar agora',
    portraitAlt: `Retrato de ${profile.fullName}`,
  },
  projects: {
    title: 'Projetos',
    description:
      'Produtos próprios da Web Horizon, trabalhos para clientes e um projeto acadêmico.',
    problemLabel: 'Problema',
    outcomeLabel: 'Resultado',
    detailsLabel: 'Funcionalidades, arquitetura e stack',
    stackLabel: 'Stack',
    visitLabel: 'Abrir',
    privateLabel: 'Código privado · em desenvolvimento',
    screenshotAlt: 'Tela do produto',
    clientsTitle: 'Trabalhos para clientes',
    academicTitle: 'Projeto acadêmico',
    integrationLabel: 'integra com',
    items: [
      {
        ...shared.hestia,
        statusLabel: 'No ar',
        kind: 'SaaS · arquitetura e construção',
        proof: 'Escritório, obra e cliente numa base só',
        summary:
          'SaaS para escritórios de arquitetura, construtoras e incorporadoras que junta escritório, obra e cliente numa base só.',
        problem:
          'Projeto, obra e cliente costumam viver em ferramentas separadas, e o histórico da obra se perde entre elas.',
        outcome:
          'No ar com gestão por fase, diário de obra imutável, portal do cliente e personalização de unidades que gera proposta.',
        details: [
          {
            label: 'Funcionalidades',
            text: 'Gestão de projetos por fase, com equipes e tarefas. Diário de obra imutável: correção vira novo registro e o histórico é preservado. Portal do cliente por link. Personalização de unidades com catálogo de preços, planta e 3D gerando proposta. Empreendimentos com torres e tipologias. Relatório de obra pronto para imprimir ou salvar em PDF. PWA.',
          },
          {
            label: 'Arquitetura',
            text: 'Multi-tenant com RLS forçado no PostgreSQL. API Fastify com validação Zod e worker pg-boss. Modelos 3D otimizados no servidor (glTF com Draco). Armazenamento compatível com S3. Decisões registradas em 19 ADRs.',
          },
          {
            label: 'Roadmap',
            text: 'Orçamento SINAPI com curva ABC, financeiro, compras e medição com curva S.',
          },
        ],
      },
      {
        ...shared.chronos,
        statusLabel: 'No ar',
        kind: 'SaaS · serviços e agendamentos',
        proof: 'Agenda, ordens de serviço e cobrança',
        summary:
          'SaaS multi-tenant para empresas de serviços: agenda de equipes, página pública de agendamento, orçamentos, ordens de serviço e faturas.',
        problem:
          'Empresas de serviços precisam agendar equipes, cobrar e lembrar clientes sem ficar presas a um único meio de pagamento.',
        outcome:
          'No ar com planos Essencial, Profissional e Empresa, cobrança mensal ou anual e preços localizados em BRL ou USD.',
        details: [
          {
            label: 'Funcionalidades',
            text: 'Agendamento por equipes, recursos e habilidades. Página pública de agendamento. Orçamentos, ordens de serviço e faturas. SMS de confirmação e lembrete pela conta Twilio de cada empresa.',
          },
          {
            label: 'Arquitetura',
            text: 'Monólito modular multi-tenant. API Fastify com Prisma e PostgreSQL, filas com pg-boss. Pagamentos no modelo "traga seu próprio gateway": cada tenant conecta a própria conta, começando pelo Stripe. Console administrativo separado.',
          },
        ],
      },
      {
        ...shared.las,
        statusLabel: 'Em desenvolvimento',
        kind: 'Analytics para esports',
        summary:
          'Plataforma de análise competitiva e preparação pré-jogo para equipes de League of Legends, conectando dados, scouting e suporte à decisão.',
        problem:
          'Transformar grandes volumes de dados competitivos em informação explicável para analistas, treinadores e equipes.',
        outcome:
          'Base analítica reproduzível, com recomendações ligadas às evidências. Candidato a projeto final do MBA em Data Science e Analytics (USP/ESALQ).',
        details: [
          {
            label: 'Funcionalidades',
            text: 'Ingestão de dados públicos, métricas transparentes, scouting, gestão de roster e apoio ao draft em tempo real.',
          },
          {
            label: 'Arquitetura',
            text: 'Monorepo com frontend React, API FastAPI, PostgreSQL, pipelines analíticos com Polars e processamento assíncrono com Redis e ARQ.',
          },
        ],
      },
      {
        ...shared.gquim,
        statusLabel: 'No ar',
        kind: 'Landing page · cliente nos EUA',
        proof: 'Cliente nos EUA, entregue em dois dias',
        summary:
          'Landing page feita e publicada em dois dias para um cliente nos EUA, com hospedagem, DNS e e-mail gerenciados pela Web Horizon. O formulário de agendamento usa a API do Chronos.',
      },
      {
        ...shared.agah,
        statusLabel: 'No ar',
        kind: 'Website institucional',
        summary:
          'Landing page responsiva para um escritório de arquitetura, criada para transformar o portfólio visual em uma jornada comercial clara.',
      },
      {
        ...shared.webHorizon,
        statusLabel: 'No ar',
        kind: 'Site da empresa',
        summary:
          'Site da Web Horizon: consultoria em cloud, dados e segurança da informação, e vitrine da linha de produtos.',
      },
      {
        ...shared.nexus,
        statusLabel: 'TCC',
        kind: 'Trabalho de Conclusão de Curso · planejamento com IA',
        summary:
          'Plataforma de planejamento com IA criada como TCC, combinando agentes especializados, memória persistente e execução estruturada de planos.',
      },
    ],
  },
  experience: {
    title: 'Experiência',
    items: [
      {
        company: 'Web Horizon',
        role: 'Fundador & Engenheiro de Software',
        period: '2025 — agora',
        description:
          'Fundei a Web Horizon para desenvolver produtos SaaS próprios (Héstia, Chronos e outros em desenvolvimento) e soluções sob medida para clientes no Brasil e nos EUA. Atuo do ADR/PRD ao deploy, com CI/CD e desenvolvimento assistido por IA.',
        highlights: [
          'Héstia e Chronos no ar: SaaS multi-tenant com Fastify, PostgreSQL e React.',
          'Decisões de arquitetura registradas em ADRs e PRDs antes do código.',
          'Landing page para cliente nos EUA publicada em dois dias, com hospedagem, DNS e e-mail.',
        ],
        technologies: ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'React', 'Docker'],
      },
      {
        company: 'Ilumimais Gestão Inteligente',
        role: 'Desenvolvimento de software',
        period: 'Desde abril de 2023',
        description:
          'Mantenho e evoluo um sistema de gestão em produção baseado em uma arquitetura MVC legada em PHP, implementando regras de negócio e funcionalidades integradas ao banco de dados.',
        highlights: [
          'Desenvolvimento de funcionalidades backend e lógica de acesso a dados com PHP e SQL Server para módulos empresariais.',
          'Contribuição para a modernização do legado e a evolução da arquitetura de persistência.',
          'Refatorações incrementais e validações técnicas, preservando os fluxos e o comportamento do sistema.',
        ],
        technologies: ['PHP', 'SQL Server', 'JavaScript', 'HTML', 'CSS'],
      },
    ],
  },
  education: {
    title: 'Formação',
    items: [
      {
        title: 'MBA em Data Science e Analytics',
        institution: 'ESALQ · Universidade de São Paulo',
        period: 'Em andamento',
        description:
          'Pós-graduação voltada à aplicação de dados, analytics e tomada de decisão em contextos de negócio.',
        category: 'degree',
      },
      {
        title: 'Bacharelado em Sistemas de Informação',
        institution: 'Universidade Vila Velha — UVV',
        period: '2021 — 2025',
        description: 'Formação em engenharia de software, sistemas, dados e gestão de tecnologia.',
        category: 'degree',
      },
      {
        title: 'Data Science',
        institution: 'Pearson · Londres',
        period: 'Janeiro de 2023',
        description:
          'Programa intensivo com Python, análise de dados, Power BI, Pandas e fundamentos de machine learning.',
        category: 'course',
      },
      {
        title: 'Inglês B2',
        institution: 'UFES · Núcleo de Línguas',
        period: 'Concluído',
        description: 'Proficiência para comunicação e colaboração em ambientes internacionais.',
        category: 'language',
      },
    ],
  },
  contact: {
    title: 'Vamos conversar sobre a vaga.',
    description:
      'Aberto a vagas remotas e internacionais em engenharia full stack e backend. Converso em português ou inglês.',
    emailAction: 'Enviar e-mail',
    copyAction: 'Copiar e-mail',
    copied: 'E-mail copiado',
    copyFailed: 'Não foi possível copiar. Selecione o endereço abaixo.',
  },
  ui: {
    menu: 'Menu',
    theme: 'Alternar tema claro/escuro',
    command: 'Buscar e navegar',
    commandShort: 'Buscar',
    commandPlaceholder: 'Ir para seção, projeto ou ação…',
    noResults: 'Nada encontrado.',
    navigate: 'Seção',
    appearance: 'Aparência',
    language: 'Idioma',
    externalProfile: 'Perfil externo',
    skipToContent: 'Ir para o conteúdo',
    primaryNavigation: 'Navegação principal',
    socialLinks: 'Links de contato',
    home: 'Início',
    footer: 'Vitória, Brasil',
  },
};

export const en: PortfolioContent = {
  locale: 'en',
  languageLabel: 'English',
  alternateLanguageLabel: 'Português',
  meta: {
    title: `${profile.fullName} · Full Stack Software Engineer`,
    description:
      'Full Stack Software Engineer with a backend focus (Node.js, TypeScript, React, AWS). Founder of Web Horizon, running the Héstia and Chronos SaaS products.',
  },
  navigation: [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    role: 'Full Stack Software Engineer',
    focus: 'backend focus',
    value: 'I design, build and run multi-tenant SaaS products, from ADR to deploy.',
    stack,
    stackLabel: 'Core stack',
    availability: 'Open to remote and international roles',
    location: 'Vitória, Brazil',
    projectsCta: 'See projects',
    proofTitle: 'Live now',
    portraitAlt: `Portrait of ${profile.fullName}`,
  },
  projects: {
    title: 'Projects',
    description: 'Web Horizon’s own products, client work and one academic project.',
    problemLabel: 'Problem',
    outcomeLabel: 'Outcome',
    detailsLabel: 'Features, architecture and stack',
    stackLabel: 'Stack',
    visitLabel: 'Open',
    privateLabel: 'Private codebase · in development',
    screenshotAlt: 'Product screen',
    clientsTitle: 'Client work',
    academicTitle: 'Academic project',
    integrationLabel: 'integrates with',
    items: [
      {
        ...shared.hestia,
        statusLabel: 'Live',
        kind: 'SaaS · architecture and construction',
        proof: 'Office, job site and client in one place',
        summary:
          'SaaS for architecture firms, builders and developers that brings office, job site and client into a single workspace.',
        problem:
          'Design, construction and the client usually live in separate tools, and the job-site history gets lost between them.',
        outcome:
          'Live with phase-based project management, an immutable site diary, a client portal and unit customization that generates proposals.',
        details: [
          {
            label: 'Features',
            text: 'Phase-based project management with teams and tasks. Immutable site diary: a correction becomes a new entry and history is preserved. Client portal shared by link. Unit customization with a price catalog, floor plan and 3D that generates a proposal. Developments with towers and unit types. Site report ready to print or save as PDF. PWA.',
          },
          {
            label: 'Architecture',
            text: 'Multi-tenant with forced row-level security in PostgreSQL. Fastify API with Zod validation and a pg-boss worker. Server-side 3D model optimization (glTF with Draco). S3-compatible storage. Decisions recorded in 19 ADRs.',
          },
          {
            label: 'Roadmap',
            text: 'SINAPI-based cost estimates with ABC curve, finance, purchasing and progress measurement with S-curve.',
          },
        ],
      },
      {
        ...shared.chronos,
        statusLabel: 'Live',
        kind: 'SaaS · services and scheduling',
        proof: 'Scheduling, work orders and billing',
        summary:
          'Multi-tenant SaaS for service businesses: team scheduling, a public booking page, quotes, work orders and invoices.',
        problem:
          'Service businesses need to schedule crews, get paid and remind customers without being locked into a single payment provider.',
        outcome:
          'Live with Essencial, Profissional and Empresa plans, monthly or annual billing and localized pricing in BRL or USD.',
        details: [
          {
            label: 'Features',
            text: 'Scheduling by team, resource and skill. Public booking page. Quotes, work orders and invoices. SMS confirmations and reminders through each business’s own Twilio account.',
          },
          {
            label: 'Architecture',
            text: 'Multi-tenant modular monolith. Fastify API with Prisma and PostgreSQL, queues on pg-boss. Bring-your-own payment gateway: each tenant connects its own account, starting with Stripe. Separate admin console.',
          },
        ],
      },
      {
        ...shared.las,
        statusLabel: 'In development',
        kind: 'Esports analytics',
        summary:
          'Competitive analysis and pre-game preparation platform for League of Legends teams, connecting data, scouting and decision support.',
        problem:
          'Turn large competitive datasets into explainable information for analysts, coaches and teams.',
        outcome:
          'A reproducible analytics foundation with recommendations tied to their evidence. Candidate capstone for the MBA in Data Science and Analytics (USP/ESALQ).',
        details: [
          {
            label: 'Features',
            text: 'Public-data ingestion, transparent metrics, scouting, roster management and real-time draft support.',
          },
          {
            label: 'Architecture',
            text: 'Monorepo with a React frontend, FastAPI API, PostgreSQL, Polars analytics pipelines and asynchronous processing with Redis and ARQ.',
          },
        ],
      },
      {
        ...shared.gquim,
        statusLabel: 'Live',
        kind: 'Landing page · US client',
        proof: 'US client, shipped in two days',
        summary:
          'Landing page built and published in two days for a US client, with hosting, DNS and email managed by Web Horizon. Its booking form runs on the Chronos API.',
      },
      {
        ...shared.agah,
        statusLabel: 'Live',
        kind: 'Company website',
        summary:
          'Responsive landing page for an architecture studio, built to turn a visual portfolio into a clear commercial journey.',
      },
      {
        ...shared.webHorizon,
        statusLabel: 'Live',
        kind: 'Company website',
        summary:
          'Web Horizon’s website: cloud, data and information-security consulting, plus the product line.',
      },
      {
        ...shared.nexus,
        statusLabel: 'Capstone',
        kind: 'Undergraduate capstone · AI planning',
        summary:
          'AI planning platform built as an undergraduate capstone, combining specialized agents, persistent memory and structured plan execution.',
      },
    ],
  },
  experience: {
    title: 'Experience',
    items: [
      {
        company: 'Web Horizon',
        role: 'Founder & Software Engineer',
        period: '2025 — present',
        description:
          'I founded Web Horizon to build its own SaaS products (Héstia, Chronos and others in development) and custom solutions for clients in Brazil and the US. I work from ADR/PRD to deploy, with CI/CD and AI-assisted development.',
        highlights: [
          'Héstia and Chronos are live: multi-tenant SaaS on Fastify, PostgreSQL and React.',
          'Architecture decisions recorded in ADRs and PRDs before the code.',
          'Landing page for a US client published in two days, including hosting, DNS and email.',
        ],
        technologies: ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'React', 'Docker'],
      },
      {
        company: 'Ilumimais Gestão Inteligente',
        role: 'Software development',
        period: 'Since April 2023',
        description:
          'Maintaining and evolving a production management system built on a legacy PHP MVC architecture, implementing business rules and database-integrated features.',
        highlights: [
          'Developing backend features and data-access logic with PHP and SQL Server for business modules.',
          'Contributing to legacy-system modernization and persistence-layer improvements.',
          'Refactoring incrementally and validating changes while preserving existing system workflows and behavior.',
        ],
        technologies: ['PHP', 'SQL Server', 'JavaScript', 'HTML', 'CSS'],
      },
    ],
  },
  education: {
    title: 'Education',
    items: [
      {
        title: 'MBA in Data Science and Analytics',
        institution: 'ESALQ · University of São Paulo',
        period: 'In progress',
        description:
          'Graduate program focused on applying data, analytics, and decision-making in business contexts.',
        category: 'degree',
      },
      {
        title: 'BSc in Information Systems',
        institution: 'Universidade Vila Velha — UVV',
        period: '2021 — 2025',
        description:
          'Education across software engineering, systems, data, and technology management.',
        category: 'degree',
      },
      {
        title: 'Data Science',
        institution: 'Pearson · London',
        period: 'January 2023',
        description:
          'Intensive program covering Python, data analysis, Power BI, Pandas, and machine-learning fundamentals.',
        category: 'course',
      },
      {
        title: 'English B2',
        institution: 'UFES · Language Center',
        period: 'Completed',
        description:
          'Working proficiency for communication and collaboration in global environments.',
        category: 'language',
      },
    ],
  },
  contact: {
    title: 'Let’s talk about the role.',
    description:
      'Open to remote and international roles in full stack and backend engineering. Happy to talk in English or Portuguese.',
    emailAction: 'Send email',
    copyAction: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Could not copy. Select the address below.',
  },
  ui: {
    menu: 'Menu',
    theme: 'Toggle light/dark theme',
    command: 'Search and navigate',
    commandShort: 'Search',
    commandPlaceholder: 'Go to a section, project or action…',
    noResults: 'Nothing found.',
    navigate: 'Section',
    appearance: 'Appearance',
    language: 'Language',
    externalProfile: 'External profile',
    skipToContent: 'Skip to content',
    primaryNavigation: 'Primary navigation',
    socialLinks: 'Contact links',
    home: 'Home',
    footer: 'Vitória, Brazil',
  },
};

export const portfolioByLocale = { pt, en } as const;
