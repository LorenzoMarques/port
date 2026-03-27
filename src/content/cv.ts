/**
 * Edite este arquivo para atualizar currículo (PT/EN), portfólio e página ATS.
 * Mantenha os campos `pt` e `en` alinhados ao alterar experiências ou resumo.
 */

export type LocaleText = { pt: string; en: string };

export type ExperienceItem = {
  role: LocaleText;
  company: LocaleText;
  location: LocaleText;
  period: LocaleText;
  highlights: { pt: string[]; en: string[] };
};

export type EducationItem = {
  degree: LocaleText;
  institution: LocaleText;
  location: LocaleText;
  period: string;
  description: LocaleText;
};

export type CourseItem = {
  title: LocaleText;
  institution: LocaleText;
  period: LocaleText;
};

/** Ícones: `react-icons/si` (Si*) ou `react-icons/di` (DiAws, etc.) */
export type SkillIconId = string;

export type SkillEntry = {
  icon: SkillIconId;
  /** Rótulo opcional; se omitido, usa o id capitalizado */
  label?: LocaleText;
};

export const personal = {
  name: "Lorenzo Marques",
  headline: {
    pt: "Desenvolvedor Full-Stack",
    en: "Full-Stack Developer",
  },
  city: {
    pt: "Campina Grande, PB",
    en: "Campina Grande, PB, Brazil",
  },
  phoneDisplay: "+55 (53) 99145-8224",
  phoneWhatsapp: "5553991458224",
  email: "lorenzo.marques246@gmail.com",
  githubUrl: "https://github.com/lorenzomarques",
  linkedinUrl: "https://www.linkedin.com/in/lorenzo-marques246",
  avatarUrl: "https://avatars.githubusercontent.com/u/91694835?v=4",
} as const;

export const summary: LocaleText = {
  pt: "Desenvolvedor Full Stack no desenvolvimento e evolução de produtos web ponta a ponta: backend com Node.js (NestJS, Express) e Python (Django), frontend com React e Next.js; modelagem e otimização de bancos relacionais (PostgreSQL, MySQL, SQL Server) e não relacionais (MongoDB, Redis). Atuação em ambientes distribuídos — microserviços, mensageria (BullMQ, SQS) e AWS — com Scrum, Kanban e times multidisciplinares orientados a produto. Foco em soluções escaláveis e sustentáveis (simplicidade, performance, manutenção) e uso estratégico de IA para acelerar desenvolvimento e elevar qualidade de código e processos.",
  en: "Full-stack developer building and evolving end-to-end web products: Node.js (NestJS, Express), Python (Django), React, and Next.js; modeling and tuning relational (PostgreSQL, MySQL, SQL Server) and non-relational (MongoDB, Redis) databases. I work in distributed environments — microservices, messaging (BullMQ, SQS), and AWS — using Scrum and Kanban with multidisciplinary, product-oriented teams. I focus on scalable, sustainable solutions (simplicity, performance, maintainability) and strategic AI to speed development and improve code quality and processes.",
};

export const experiences: ExperienceItem[] = [
  {
    role: { pt: "Desenvolvedor Full Stack", en: "Full-Stack Developer" },
    company: { pt: "Nano Crédito", en: "Nano Crédito" },
    location: { pt: "Rio de Janeiro, RJ — Remoto", en: "Rio de Janeiro, RJ — Remote" },
    period: { pt: "mar. 2025 — atual", en: "Mar 2025 — Present" },
    highlights: {
      pt: [
        "Atuei desde o início no desenvolvimento full stack da aplicação de microcrédito, com foco principal no backend, desenvolvendo autenticação, KYC e processos de empréstimo.",
        "Implementei integração com banco parceiro, garantindo segurança e eficiência nas transações financeiras.",
        "Utilizei NestJS, Node.js, TypeScript, Prisma, AWS, JWT, Lambda, JavaScript, React, Next.js, PostgreSQL, MongoDB, Redis e Docker; microserviços e mensageria entre serviços.",
      ],
      en: [
        "Worked from the ground up on the full-stack microcredit application, focusing on backend: authentication, KYC, and loan workflows.",
        "Integrated with a partner bank, ensuring secure and efficient financial transactions.",
        "Stack: NestJS, Node.js, TypeScript, Prisma, AWS, JWT, Lambda, JavaScript, React, Next.js, PostgreSQL, MongoDB, Redis, Docker; microservices and inter-service messaging.",
      ],
    },
  },
  {
    role: { pt: "Desenvolvedor Full Stack", en: "Full-Stack Developer" },
    company: { pt: "SRM Asset", en: "SRM Asset" },
    location: { pt: "São Paulo, SP", en: "São Paulo, SP" },
    period: { pt: "fev. 2023 — fev. 2025", en: "Feb 2023 — Feb 2025" },
    highlights: {
      pt: [
        "Colaborei em todas as etapas do desenvolvimento, de APIs REST a interfaces para plataforma de venda de ativos, com código limpo e escalável. Padrões de repositório, microserviços e Mobile First.",
        "NestJS, TypeScript, Prisma, JWT, SQL Server, PostgreSQL, React, Next.js, React Query, React Hook Form, HTML, CSS, JavaScript, Docker.",
        "Participação em dailies, plannings e reviews (Scrum).",
      ],
      en: [
        "Contributed across the stack, from REST APIs to UIs for an asset sales platform, with clean, scalable code. Repository pattern, microservices, and mobile-first approach.",
        "NestJS, TypeScript, Prisma, JWT, SQL Server, PostgreSQL, React, Next.js, React Query, React Hook Form, HTML, CSS, JavaScript, Docker.",
        "Daily standups, plannings, and reviews (Scrum).",
      ],
    },
  },
  {
    role: { pt: "Desenvolvedor Back End", en: "Back-End Developer" },
    company: { pt: "Hug.u", en: "Hug.u" },
    location: { pt: "Remoto", en: "Remote" },
    period: { pt: "out. 2022 — fev. 2023", en: "Oct 2022 — Feb 2023" },
    highlights: {
      pt: [
        "Equipe voluntária: backend de plataforma que apoia pessoas com transtornos mentais.",
        "TypeScript, Node, Express, PostgreSQL, SQL e TypeORM; APIs REST.",
      ],
      en: [
        "Volunteer team: backend for a platform supporting people with mental health conditions.",
        "TypeScript, Node, Express, PostgreSQL, SQL, TypeORM; REST APIs.",
      ],
    },
  },
  {
    role: { pt: "Desenvolvedor Full Stack", en: "Full-Stack Developer" },
    company: { pt: "Freelancer", en: "Freelancer" },
    location: { pt: "Remoto", en: "Remote" },
    period: { pt: "mar. 2022 — fev. 2023", en: "Mar 2022 — Feb 2023" },
    highlights: {
      pt: [
        "Projetos completos de interface a APIs. Front: Next.js, React, TypeScript, JavaScript, Redux, Context API, React Query, Hooks, HTML, CSS, Tailwind, Bootstrap.",
        "Back: Node.js, TypeScript, JavaScript, Express, NestJS, Python/Django, TypeORM, Prisma. Bancos: PostgreSQL, MySQL, SQL Server, MongoDB, Redis.",
      ],
      en: [
        "End-to-end projects from UI to APIs. Front: Next.js, React, TypeScript, JavaScript, Redux, Context API, React Query, Hooks, HTML, CSS, Tailwind, Bootstrap.",
        "Back: Node.js, TypeScript, JavaScript, Express, NestJS, Python/Django, TypeORM, Prisma. Databases: PostgreSQL, MySQL, SQL Server, MongoDB, Redis.",
      ],
    },
  },
];

export const education: EducationItem[] = [
  {
    degree: {
      pt: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      en: "Associate Degree in Systems Analysis and Development",
    },
    institution: { pt: "Anhanguera", en: "Anhanguera" },
    location: { pt: "Rio Grande, RS", en: "Rio Grande, RS" },
    period: "2023 — 2025",
    description: {
      pt: "Formação prática em desenvolvimento de sistemas: lógica, engenharia de software, web, bancos de dados, segurança e nuvem. Linguagens e tecnologias incluem Python, PHP, JavaScript, TypeScript, Express, React, C#, C, HTML e CSS.",
      en: "Hands-on systems development: logic, software engineering, web, databases, security, and cloud. Languages and technologies include Python, PHP, JavaScript, TypeScript, Express, React, C#, C, HTML, and CSS.",
    },
  },
  {
    degree: {
      pt: "Curso de Desenvolvimento Web Full-Stack",
      en: "Full-Stack Web Development Program",
    },
    institution: { pt: "Kenzie Academy Brasil", en: "Kenzie Academy Brazil" },
    location: { pt: "Curitiba, PR", en: "Curitiba, PR" },
    period: "2022 — 2023",
    description: {
      pt: "Curso intensivo de 2.000 horas em desenvolvimento full stack: front-end, back-end e soft skills. HTML5, CSS3, JavaScript (ES6+), TypeScript, Express, Node.js, React, Redux, Python com Django e SQL.",
      en: "2,000-hour intensive full-stack program: front-end, back-end, and soft skills. HTML5, CSS3, JavaScript (ES6+), TypeScript, Express, Node.js, React, Redux, Python with Django, and SQL.",
    },
  },
];

export const complementaryCourses: CourseItem[] = [
  {
    title: { pt: "Projeto de Sistemas Web", en: "Web Systems Project" },
    institution: { pt: "IFRS", en: "IFRS" },
    period: { pt: "jan. 2025", en: "Jan 2025" },
  },
  {
    title: { pt: "Estrutura de Dados", en: "Data Structures" },
    institution: { pt: "IFRS", en: "IFRS" },
    period: { pt: "abr. 2024", en: "Apr 2024" },
  },
  {
    title: { pt: "Banco de dados 1: Fundamentos", en: "Databases 1: Fundamentals" },
    institution: { pt: "IFRS", en: "IFRS" },
    period: { pt: "nov. 2023", en: "Nov 2023" },
  },
];

/** Ferramentas exibidas no grid (ícone + nome). Ajuste a lista conforme necessário. */
export const skillEntries: SkillEntry[] = [
  { icon: "SiHtml5", label: { pt: "HTML5", en: "HTML5" } },
  { icon: "SiCss3", label: { pt: "CSS3", en: "CSS3" } },
  { icon: "SiJavascript", label: { pt: "JavaScript", en: "JavaScript" } },
  { icon: "SiTypescript", label: { pt: "TypeScript", en: "TypeScript" } },
  { icon: "SiReact", label: { pt: "React", en: "React" } },
  { icon: "SiNextdotjs", label: { pt: "Next.js", en: "Next.js" } },
  { icon: "SiNodedotjs", label: { pt: "Node.js", en: "Node.js" } },
  { icon: "SiNestjs", label: { pt: "NestJS", en: "NestJS" } },
  { icon: "SiPython", label: { pt: "Python", en: "Python" } },
  { icon: "SiDjango", label: { pt: "Django", en: "Django" } },
  { icon: "SiDotnet", label: { pt: ".NET / C#", en: ".NET / C#" } },
  { icon: "SiPostgresql", label: { pt: "PostgreSQL", en: "PostgreSQL" } },
  { icon: "SiMysql", label: { pt: "MySQL", en: "MySQL" } },
  { icon: "SiSqlite", label: { pt: "SQL Server", en: "SQL Server" } },
  { icon: "SiMongodb", label: { pt: "MongoDB", en: "MongoDB" } },
  { icon: "SiPrisma", label: { pt: "Prisma", en: "Prisma" } },
  { icon: "SiDocker", label: { pt: "Docker", en: "Docker" } },
  { icon: "SiRedis", label: { pt: "Redis", en: "Redis" } },
  /** Ícone oficial estilo Devicon (logo AWS). */
  { icon: "DiAws", label: { pt: "AWS", en: "AWS" } },
  { icon: "SiTailwindcss", label: { pt: "Tailwind", en: "Tailwind" } },
  { icon: "SiRedux", label: { pt: "Redux", en: "Redux" } },
  { icon: "SiGit", label: { pt: "Git", en: "Git" } },
  { icon: "SiGithub", label: { pt: "GitHub", en: "GitHub" } },
  { icon: "SiGitlab", label: { pt: "GitLab", en: "GitLab" } },
  { icon: "SiFigma", label: { pt: "Figma", en: "Figma" } },
];

export const skillLists: {
  id: "languages" | "technologies" | "methodologies" | "other";
  items: LocaleText;
}[] = [
  {
    id: "languages",
    items: {
      pt: "TypeScript, JavaScript, Python, C#, HTML, CSS.",
      en: "TypeScript, JavaScript, Python, C#, HTML, CSS.",
    },
  },
  {
    id: "technologies",
    items: {
      pt: "NestJS, .NET, Django, PostgreSQL, MySQL, SQL Server, MongoDB, Prisma, TypeORM, React, Next.js, Redux, React Hooks, React Query, Context API, Tailwind, Docker, CI/CD, Git, GitHub, GitLab, AWS, Serverless, Redis, mensageria/filas (BullMQ, SQS).",
      en: "NestJS, .NET, Django, PostgreSQL, MySQL, SQL Server, MongoDB, Prisma, TypeORM, React, Next.js, Redux, React Hooks, React Query, Context API, Tailwind, Docker, CI/CD, Git, GitHub, GitLab, AWS, Serverless, Redis, messaging/queues (BullMQ, SQS).",
    },
  },
  {
    id: "methodologies",
    items: {
      pt: "Scrum, Kanban, desenvolvimento ágil.",
      en: "Scrum, Kanban, agile development.",
    },
  },
  {
    id: "other",
    items: {
      pt: "Figma, Linux, Windows, estruturas de dados, uso de IA para produtividade.",
      en: "Figma, Linux, Windows, data structures, AI tooling for productivity.",
    },
  },
];
