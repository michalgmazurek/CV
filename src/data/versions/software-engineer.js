import {
  aiSolutionsEngagement,
  bonnier,
  codersLabDeveloper,
  dawanda,
  docplanner,
  fru,
  independentConsulting,
  tenTenData,
} from '../experience';
import defaultCV from './default';

export default {
  ...defaultCV,

  id: 'software-engineer',
  name: 'Senior Software Engineer',
  hobbies: [],

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Senior Software Engineer',
  },

  summaryTitle: 'Summary',
  summary:
    'Software engineer with nearly ten years of commercial experience, mostly in frontend architecture and product development. I prefer to own a problem from the first business conversation through to delivery and maintenance. I currently work as an independent consultant, building AI tools for a client together with its management.',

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
      'Standards, automation and AI tools I introduced into the team\'s daily work.',
    points: [
      'Designed reusable Claude Skills for code review, documentation and project-specific development tasks',
      'Introduced AI workflows that the whole frontend team adopted, which cut repetitive review work',
      'Wrote prompting guidelines that keep generated code in line with the project\'s conventions and patterns',
    ],
  },

  experienceTitle: 'Experience',
  experience: [
    aiSolutionsEngagement,
    {
      ...fru,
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
        'Owned one business domain in full, in an organization of around 20 backend engineers split by domain and a four-person frontend team',
        'Rewrote a roughly 12-year-old legacy frontend in Vue 3 and Nuxt SSR, which gave the business a stable codebase that is easier to extend',
        'Led frontend development of a new booking management platform with four to five backend engineers, which replaced several manual customer care processes',
        'Set the frontend team\'s engineering standards, including ESLint rules, Claude Skills, AI-assisted code review and automated documentation, so that human review could focus on architecture and business logic',
        'Worked directly with product owners, the CTO and the COO on technical and product decisions',
      ],
    },
    {
      ...independentConsulting,
      stack: [],
      achievements: ['Build and modernize software for clients, including healthcare, blockchain and SEO products, and advise early-stage teams on technical decisions'],
    },
    {
      ...tenTenData,
      location: 'Remote (US team, New York)',
      achievements: [
        'Joined a new business division of a New York company with around 120 engineers as the only frontend engineer, responsible for the whole frontend architecture',
        'Designed and built an enterprise analytics platform that let customers run complex data analysis themselves instead of going through internal analysts',
        'Implemented a WebSocket layer for analytical jobs that ran for up to an hour, so the interface stayed responsive while they ran',
      ],
    },
    {
      ...docplanner,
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
        'Reworked part of the frontend hiring process. Built a Node.js recruitment platform with a mock API based on production tasks, ran technical interviews and trained other interviewers',
      ],
    },
    bonnier,
    dawanda,
    codersLabDeveloper,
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
      subtitle: 'Independent product, sole engineer and owner',
      description:
        'A product I designed and built on my own. It analyzes software repositories and calculates metrics from Git history, code structure and architecture. The analysis is deterministic, so the same repository always gives the same result.',
      highlights: ['Built the analysis engine myself, using AI tools during development but not in the analysis itself'],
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
        'Developer Experience',
        'Docker',
        'CI/CD',
        'Git',
      ],
    },
  ],
};
