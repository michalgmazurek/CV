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
    'Software engineer with nearly ten years of commercial experience. Most of that time I built and modernized web applications in TypeScript, Vue and Nuxt, for product companies and for clients abroad.\n\nFor the last few years I have used AI tools in my daily engineering work, and AI is now my main focus. I currently work with the management of a company to find problems that AI can help with, then design and build the tools myself, from the first prototype to an MVP.\n\nI usually own the whole path from the first conversation with the business to working software. I pick the approach, write the code and show results early, so the business can decide what to keep.',

  coreCompetencies: [
    'AI Solutions',
    'AI Engineering',
    'AI Application Development',
    'AI-assisted Software Development',
    'LLM Workflows',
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
