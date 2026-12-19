import type { About, Blog, Home, Newsletter, Person, Social, Work } from "@/types";

const person: Person = {
  firstName: "Fabio",
  lastName: "Borges",
  name: "Fabio Borges",
  role: "Senior Full-Stack & AI Engineer",
  avatar: "/images/avatar.webp",
  email: "fritzelborges@gmail.com",
  resume: "/resume.pdf",
  location: "America/Sao_Paulo",
  city: "Joinville, Brazil",
  languages: ["English (C2)", "Portuguese (native)"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Stay in the loop</>,
  description: (
    <>
      Newsletter coming soon — stay tuned for updates on engineering, AI agents, and building
      production systems.
    </>
  ),
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/fworks-tech",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/fabiorborges/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: "mailto:fritzelborges@gmail.com",
    essential: false,
  },
];

const home: Home = {
  path: "/",
  image: "/api/og/generate",
  label: "Home",
  title: "Fabio Borges' Portfolio",
  description: `${person.role}. 10+ years across frontend, backend, testing, devops & AI engineering.`,
  headline: "Hey there, I'm Fabio Borges",
  featured: {
    display: false,
    title: <></>,
    href: "/projects",
  },
  subline:
    "Senior Full-Stack & AI Engineer with 10+ years of experience across frontend, backend, testing, cloud, and agentic AI systems. I've shipped products for companies in the US, Europe, and Brazil, always balancing solid architecture with real‑world delivery.",
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `${person.role} from Joinville, Brazil.`,
  tableOfContent: {
    display: false,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        On the backend, I design and build production GraphQL APIs and federated architectures with
        TypeScript and Node.js — including AI-powered checkout systems for major US telecom partners
        (Apollo Federation/WunderGraph, 1,000+ transactions/day, CI-enforced contracts, New Relic).
        A reusable AI-agent skills repository I contributed to also cut new project onboarding by 40%.
        <br />
        <br />
        On the frontend, I build React/Next.js applications for e-commerce, enterprise dashboards, and
        complex form workflows — leading Core Web Vitals/SEO improvements, WCAG 2.1 AA accessibility,
        and reusable component systems (TypeScript, Storybook, Jest, Playwright).
        <br />
        <br />
        Lately I build agentic AI systems: Agenthood is my open-source multi-agent framework with
        specialized agents enforcing standards, reviewing code and commits, multi-tier memory, and an
        autonomous TypeScript CLI plus a browser Studio (SSE streaming, 6 providers). My best work sits
        where scalable GraphQL backends, quality React frontends, and AI agents meet.
      </>
    ),
  },
  work: {
    display: false,
  title: "Work Experience — Fabio Borges",
    experiences: [],
  },
  studies: {
    display: false,
    title: "Education",
    institutions: [],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Languages & Frameworks",
        description: <></>,
        tags: [
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript" },
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
          { name: "Node.js" },
          { name: "Python" },
          { name: "GraphQL", icon: "graphql" },
          { name: "Fastify" },
          { name: "Hapi.js" },
          { name: "FastAPI" },
          { name: "C#" },
          { name: ".NET" },
          { name: "Java" },
        ],
        images: [],
      },
      {
        title: "AI & Agentic Systems",
        description: <></>,
        tags: [
          { name: "LLMs" },
          { name: "AI Agents" },
          { name: "Multi-Agent Orchestration" },
          { name: "RAG" },
          { name: "LanceDB" },
          { name: "Chroma" },
          { name: "MCP" },
          { name: "LangChain" },
          { name: "Vercel AI SDK" },
          { name: "Model Evaluation" },
        ],
        images: [],
      },
      {
        title: "Cloud, Data & DevOps",
        description: <></>,
        tags: [
          { name: "AWS" },
          { name: "Docker" },
          { name: "GitHub Actions" },
          { name: "GitLab CI" },
          { name: "CI/CD" },
          { name: "PostgreSQL" },
          { name: "MongoDB" },
          { name: "DynamoDB" },
          { name: "SQLite" },
          { name: "Redis" },
          { name: "New Relic" },
          { name: "OpenTelemetry" },
          { name: "Okta" },
          { name: "Turborepo" },
        ],
        images: [],
      },
      {
        title: "Testing & Standards",
        description: <></>,
        tags: [
          { name: "Jest" },
          { name: "Vitest" },
          { name: "Playwright" },
          { name: "React Testing Library" },
          { name: "SonarQube" },
          { name: "WCAG 2.1 AA" },
          { name: "SEO" },
          { name: "Clean Architecture" },
          { name: "Performance Optimization" },
        ],
        images: [],
      },
    ],
  },
};

const workExperience = {
  experiences: [
    {
      company: "Micro1",
      timeframe: "Jun 2026 – Aug 2026",
      role: "AI Trainer & Model Evaluator",
      location: "United States (remote)",
      type: "Part-time",
      achievements: [
        "Evaluated LLM outputs, reviewed complex technical reasoning, and provided domain-specific software engineering feedback to improve frontier model performance and AI training pipelines.",
      ],
      tags: ["LLMs", "RAG", "MCP", "Model Evaluation", "Technical Reasoning", "Python"],
      images: [],
    },
    {
      company: "BairesDev",
      timeframe: "Jan 2026 – Jun 2026",
      role: "Full Stack Engineer",
      location: "United States (remote)",
      type: "Full-time",
      achievements: [
        "Implemented GraphQL federation subgraphs and automated AI checkout workflows for major telecom partners, owning the lifecycle from API design to AWS/CI setup and New Relic flow-tracking while processing 1,000+ daily transactions.",
        "Contributed to the client's reusable AI agent skills repository that standardized automation patterns across client integrations, cutting new project onboarding time by 40%.",
        "Engineered end-to-end API integration pipelines connecting external third-party services with internal orchestration layers to support multi-step autonomous agent execution.",
      ],
      tags: ["TypeScript", "React", "Node.js", "GraphQL Federation", "AI Agents", "RAG", "MCP", "AWS", "New Relic", "Okta", "CI/CD"],
      images: [],
    },
    {
      company: "BairesDev",
      timeframe: "Jan 2025 – Sep 2025",
      role: "Full Stack Engineer",
      location: "United States (remote)",
      type: "Full-time",
      achievements: [
        "Implemented modern, reusable React interactive forms covering US regulations for Veterans, enabling efficient completion and signing of legal documentation and reducing paperwork turnaround time.",
        "Improved Core Web Vitals and React rendering performance through targeted bundle and state optimization techniques.",
        "Ensured WCAG 2.1 AA and a11y compliance with mobile-first design patterns and screen reader-friendly navigation, while establishing Jest and Playwright test suites that cut regression bugs by 35%.",
      ],
      tags: ["TypeScript", "React", "Node.js", "GraphQL", "Turborepo", "Jest", "Playwright", "WCAG 2.1 AA", "a11y", "CI/CD"],
      images: [],
    },
    {
      company: "Present Technologies",
      timeframe: "Jan 2023 – Apr 2024",
      role: "Full Stack Engineer",
      location: "Portugal (remote)",
      type: "Full-time",
      achievements: [
        "Architected scalable front-end interfaces for Farfetch's global e-commerce platform, improving SEO and page load performance by 25%.",
        "Led the complete application rebuild of Liminal Link as a full-stack engineer, collaborating with UX and data science teams to ship LinkGPT, an AI-powered assistant.",
        "Implemented automated testing and performance monitoring tools, significantly improving user experience and eliminating memory leaks.",
      ],
      tags: ["TypeScript", "React", "Node.js", "Python", "Flask", "LangChain", "RAG", "GraphQL", "MongoDB", "AWS"],
      images: [],
    },
    {
      company: "DBC Company",
      timeframe: "Aug 2021 – Sep 2022",
      role: "Frontend Engineer",
      location: "Brazil (remote)",
      type: "Full-time",
      achievements: [
        "Designed front-end application architecture from scratch, influencing product decisions, supporting C#/.NET backend tasks, and building reusable React component libraries.",
        "Built interactive Chart.js reporting dashboards with data export capabilities, reducing internal data analysis time by 40%.",
      ],
      tags: ["React", "TypeScript", "C#", ".NET", "Azure", "Material-UI", "Chart.js", "CI/CD"],
      images: [],
    },
    {
      company: "Gofind",
      timeframe: "Jul 2020 – Aug 2021",
      role: "Frontend Engineer",
      location: "Brazil (remote)",
      type: "Full-time",
      achievements: [
        "Architected two core applications — a product/store management platform and a geolocation-based product discovery app — using Clean Architecture patterns, Context API, and Zod validation.",
        "Integrated automated testing and code reviews into GitLab CI/CD pipelines, reducing deployment downtime by 50%.",
      ],
      tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "AWS", "GitLab CI/CD", "Zod"],
      images: [],
    },
    {
      company: "SoftExpert",
      timeframe: "Jun 2019 – Jul 2020",
      role: "Frontend Engineer",
      location: "Brazil (on-site)",
      type: "Full-time",
      achievements: [
        "Engineered scalable enterprise ERP modules using React.js, Redux, Material-UI, and Formik.",
        "Collaborated with backend teams to optimize RESTful API response times by 20%.",
      ],
      tags: ["React", "TypeScript", "Node.js", "Redux", "Material-UI", "SQL", "RESTful APIs", "GitLab CI/CD"],
      images: [],
    },
    {
      company: "TOTVS",
      timeframe: "Jun 2016 – Jun 2019",
      role: "R&D Engineer I / QA Technician / Intern",
      location: "Joinville, Brazil (on-site)",
      type: "Full-time",
      achievements: [
        "Maintained and evolved core enterprise product functionalities, user CRUD systems, and permission management across front-end, backend, and DevOps.",
        "Integrated Protractor e2e automation into Jenkins CI/CD pipelines, monitored static code quality via SonarQube, and led internal testing training.",
        "Developed internal web frameworks and standardized UI components across multiple teams, accelerating delivery and reducing technical debt.",
      ],
      tags: ["React", "TypeScript", "Angular.js", "Java", "Node.js", "SQL", "Jenkins", "SonarQube", "Docker", "Protractor"],
      images: [],
    },
  ],
  education: [
    {
      institution: "Pontifícia Universidade Católica do Paraná",
      degree: "Postgraduate — Software Architecture, Data Science & Cybersecurity",
      timeframe: "On hold",
    },
    {
      institution: "UNINTER Centro Universitário Internacional",
      degree: "Associate's — Systems Analysis and Development",
      timeframe: "Jan 2018 – Dec 2021",
    },
  ],
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: `Blog — ${person.name}`,
  description: `Engineering blog by ${person.name} — web development, AI agents, and production systems from real-world engineering.`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: "Work Experience",
  description:
    "Architecture, frontend, backend, AI, and DevOps — real-world notes from a Senior Full-Stack & AI Engineer",
};

const projects: Work = {
  path: "/projects",
  label: "Projects",
  title: `Projects — ${person.name}`,
  description: `Open-source tools, AI experiments, and personal builds by ${person.name}`,
};

export { person, social, newsletter, home, about, blog, work, projects, workExperience };
