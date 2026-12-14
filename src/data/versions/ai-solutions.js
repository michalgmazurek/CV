import {
  aiSolutionsEngagement,
  bonnier,
  codersLabDeveloper,
  codersLabRecruiter,
  dawanda,
  docplanner,
  fru,
  independentConsulting,
  kienbaum,
  tenTenData,
} from '../experience';
import defaultCV from './default';

export default {
  ...defaultCV,

  id: 'ai-solutions',
  name: 'AI Solutions Lead',
  hobbies: [],

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'AI Solutions Lead',
  },

  summaryTitle: 'Professional Summary',
  summary:
    'Software engineer with nearly ten years of commercial experience. Most of my career has been spent building and modernizing web applications with TypeScript, Vue and Nuxt, working with product companies and international clients. In recent years, I\'ve also been using AI tools extensively in my engineering work. This has gradually become a bigger part of what I do. Today, I work directly with company leadership to identify problems where AI can make a real difference, then design and build solutions myself, from initial prototypes to working MVPs. I take ownership of the process from understanding the business need to delivering working software. I choose the technical approach, write the code and share early versions to get feedback and validate whether we\'re solving the right problem.',

  coreCompetencies: [
    'AI Solutions',
    'AI Engineering',
    'AI Application Development',
    'AI-assisted Software Development',
    'AI Agents',
    'Business Analysis',
    'Prototyping & MVPs',
    'Software Architecture',
    'Product Development',
    'Stakeholder Collaboration',
  ],

  experienceTitle: 'Professional Experience',
  experience: [
    {
      ...aiSolutionsEngagement,
      achievements: [
        'Work directly with the management, IT manager and head of engineering of a company in the events and ticketing industry',
        'Analyze how the business operates and identify problems that AI can help with',
        'Choose the technical approach, design the solution and implement it myself with AI tools and agents',
        'Build AI-based applications, internal tools and workflows as prototypes and MVPs',
        'Present progress in regular demos, collect feedback and help decide which ideas to develop further',
      ],
    },
    {
      ...fru,
      achievements: [
        'Rewrote a roughly 12-year-old legacy frontend in Vue 3 and Nuxt SSR, using AI agents for code analysis and parts of the migration',
        'Led frontend development of a new booking management platform that replaced several manual customer care processes',
        'Introduced Claude Code to the team and built reusable tooling for code review, refactoring and documentation',
        'Used AI agents every day for repository analysis and implementation work',
        'Worked with product owners, the CTO and the COO on technical and product decisions',
      ],
    },
    independentConsulting,
    tenTenData,
    docplanner,
    bonnier,
    dawanda,
    codersLabDeveloper,
    codersLabRecruiter,
    kienbaum,
  ],

  skillGroups: [
    {
      id: 1,
      category: 'AI Tooling',
      items: [
        'Claude Code',
        'AI Coding Agents',
      ],
    },
    {
      id: 2,
      category: 'Languages',
      items: [
        'TypeScript',
        'JavaScript',
      ],
    },
    {
      id: 3,
      category: 'Frontend',
      items: [
        'Vue 3',
        'Nuxt',
        'React',
        'Angular',
        'Pinia',
      ],
    },
    {
      id: 4,
      category: 'Backend & APIs',
      items: [
        'Node.js',
        'REST API',
        'GraphQL',
        'WebSockets',
      ],
    },
    {
      id: 5,
      category: 'Tooling',
      items: [
        'Git',
        'Docker',
        'CI/CD',
        'Vite',
      ],
    },
  ],
};
