import defaultCV from './default';

export default {
  ...defaultCV,

  id: 'software-engineer',
  name: 'Senior Software Engineer',
  consentPrintMarginTop: 0,

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Senior Software Engineer',
  },

  summaryTitle: 'Summary',
  summary:
    'Software engineer with over 9 years of commercial experience and deep expertise in frontend architecture, focused on solving product and engineering problems. I gravitate toward end-to-end ownership, from understanding business needs to delivering and evolving solutions in production. My role has grown beyond implementation: I led the rewrite of a 12-year-old legacy application, delivered a booking platform that replaced manual operational workflows, introduced engineering standards and AI-driven workflows adopted by my team, and worked with Product Owners and engineering leadership on technical direction. I am most effective where engineering, product and business meet, while still writing production code every day.',

  coreCompetencies: [
    'Software Engineering',
    'Software Architecture',
    'Engineering Productivity',
    'AI Engineering',
    'Product Development',
    'Technical Consulting',
    'Technical Leadership',
    'Cross-functional Collaboration',
  ],

  aiExperienceTitle: 'Engineering Productivity',
  aiExperience: {
    intro:
      'Improving how software gets built by combining engineering standards, automation and AI in practical workflows.',
    points: [
      'Designed reusable Claude Skills that automate code reviews, documentation and project-specific development tasks.',
      'Introduced AI workflows adopted across the frontend team, reducing repetitive review work and improving code consistency.',
      'Defined architecture-aware prompting techniques that align generated code with existing project conventions and design patterns.',
      'Built an Engineering Intelligence platform that analyzes repositories to support technical decision-making through evidence rather than intuition.',
    ],
  },

  experienceTitle: 'Experience',
  experience: [
    {
      id: 9,
      companyName: 'FRU.pl',
      position: 'Senior Frontend Engineer',
      employmentType: 'Full-time',
      location: 'Remote',
      startDate: '2024-02',
      endDate: '2026-08',
      stack: [
        'Vue 3',
        'Nuxt',
        'SSR',
        'TypeScript',
        'Pinia',
        'ESLint',
        'Claude Code',
      ],
      achievements: [
        'Own one complete business domain end to end, within a backend organization of around 20 engineers split by domain, alongside a four-person frontend team',
        'Rewrote a roughly 12-year-old legacy frontend as a modern Vue 3 and Nuxt SSR application; the point was not the migration but the result, a more stable, maintainable codebase the business can extend without fighting legacy limits',
        'Led frontend development of a new Booking Management platform with a team of four to five backend engineers, replacing several manual Customer Care processes with product functionality and cutting operational work',
        'Established the frontend engineering standards the team works within (ESLint, reusable Claude Skills, AI-assisted code review, automated documentation, coding-style analysis, architecture-aware prompting), shifting human review toward architecture and business logic',
        'Work directly with Product Owners, the CTO and the COO, and regularly influence technical and product decisions',
      ],
    },
    {
      id: 8,
      companyName: 'Independent Software Consultant',
      position: 'Frontend Development & Technical Consulting',
      employmentType: 'Contract',
      location: 'Remote',
      startDate: '2023-08',
      endDate: '2024-01',
      achievements: ['A short engagement between permanent roles: delivered software and frontend architecture for healthcare, blockchain and SEO products, and advised early-stage teams on technical decisions'],
    },
    {
      id: 7,
      companyName: '1010Data',
      position: 'Senior Frontend Engineer',
      employmentType: 'Contract',
      location: 'Remote (US team, New York)',
      startDate: '2021-07',
      endDate: '2023-07',
      stack: [
        'Vue',
        'XState',
        'TypeScript',
        'WebSockets',
        'REST API',
      ],
      achievements: [
        'Joined a newly created business division at a company of around 120 engineers (New York) as the only frontend engineer, owning the complete frontend architecture',
        'Designed and built an enterprise analytics platform that let customers run complex data analysis themselves instead of going through internal analysts',
        'Implemented a resilient WebSocket layer for analytical jobs running up to an hour, keeping the interface responsive and reliable throughout',
      ],
    },
    {
      id: 6,
      companyName: 'Docplanner (ZnanyLekarz.pl)',
      position: 'Frontend Engineer',
      employmentType: 'Full-time',
      location: 'Warsaw',
      startDate: '2019-03',
      endDate: '2021-07',
      stack: [
        'Vue',
        'Vuex',
        'GraphQL',
        'Node.js',
        'Jest',
        'Sentry',
      ],
      achievements: [
        'Built and maintained internal financial systems used by around 500 staff across more than ten European and Latin American markets',
        'Redesigned part of the frontend hiring process: built a Node.js recruitment platform with a simulated API mirroring production tasks, ran technical interviews, and trained interviewers as hiring scaled',
      ],
    },
    {
      id: 5,
      companyName: 'Bonnier Business Polska (Puls Biznesu)',
      position: 'Frontend Engineer',
      employmentType: 'Full-time',
      location: 'Warsaw',
      startDate: '2018-08',
      endDate: '2019-02',
      stack: [
        'Angular 6',
        'React',
        'TypeScript',
        'SCSS',
      ],
      achievements: [
        'Built an internal CMS from scratch in Angular 6 and TypeScript',
        'Delivered frontend features across several publishing platforms',
      ],
    },
    {
      id: 4,
      companyName: 'DaWanda',
      position: 'Frontend Engineer',
      employmentType: 'Full-time',
      location: 'Warsaw',
      startDate: '2018-02',
      endDate: '2018-08',
      stack: [
        'React',
        'Redux',
        'Redux-Saga',
        'CSS',
      ],
      achievements: [
        'Migrated legacy frontend to React components against a Ruby backend',
        'Shipped user-facing features for a large e-commerce marketplace',
      ],
    },
    {
      id: 3,
      companyName: 'Coders Lab',
      position: 'Junior Frontend Developer',
      employmentType: 'Full-time',
      location: 'Warsaw',
      startDate: '2017-05',
      endDate: '2018-02',
      stack: [
        'React',
        'Redux',
        'Jest',
        'HTML',
        'CSS',
      ],
      achievements: [
        'Developed frontend for internal web applications',
        'Wrote technical documentation',
      ],
    },
    {
      id: 2,
      companyName: 'Coders Lab · Kienbaum Executive Consultants',
      position: 'Recruiter · Research Analyst',
      employmentType: 'Full-time',
      location: 'Warsaw',
      startDate: '2010-11',
      endDate: '2017-05',
      achievements: [],
    },
  ],

  projectsTitle: 'Featured Project',
  projects: [
    {
      id: 1,
      name: 'Engineering Intelligence Platform',
      subtitle: 'Independent product — sole engineer and owner',
      description:
        'A product I designed and built end to end that analyzes software repositories to show how a codebase is really built and maintained, deriving metrics from Git history, code structure and architecture. The analysis is deterministic: the same repository always produces the same result.',
      highlights: [
        'Own the product end to end: architecture, the analysis engine, the backend and the interface',
        'Built the repository-analysis engine and the AI workflows behind it, while keeping the assessment itself deterministic and reproducible',
      ],
      stack: [
        'Nuxt 4',
        'Vue 3',
        'TypeScript',
        'Node.js',
        'Prisma',
        'PostgreSQL',
      ],
    },
  ],

  skillGroups: [
    {
      id: 1,
      category: 'Software Engineering',
      items: [
        'TypeScript',
        'JavaScript',
        'Node.js',
        'System Design',
        'Jest',
      ],
    },
    {
      id: 2,
      category: 'Frontend Architecture',
      items: [
        'Vue 3',
        'Vue 2',
        'Nuxt',
        'SSR',
        'React',
        'Angular',
        'XState',
        'SCSS',
      ],
    },
    {
      id: 3,
      category: 'Backend & APIs',
      items: [
        'Nitro',
        'REST API',
        'GraphQL',
        'WebSockets',
        'Prisma',
        'PostgreSQL',
      ],
    },
    {
      id: 4,
      category: 'AI Engineering',
      items: [
        'Claude Code',
        'Claude Skills',
        'Prompt Engineering',
        'AI-assisted Code Review',
        'Repository Analysis',
      ],
    },
    {
      id: 5,
      category: 'Developer Productivity & DevOps',
      items: [
        'Engineering Standards',
        'ESLint',
        'Documentation Automation',
        'Developer Experience',
        'Docker',
        'CI/CD',
        'Git',
      ],
    },
    {
      id: 6,
      category: 'Product Development',
      items: [
        'Product Thinking',
        'Stakeholder Collaboration',
        'Technical Consulting',
      ],
    },
  ],
};
