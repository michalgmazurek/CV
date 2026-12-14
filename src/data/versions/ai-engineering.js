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

  id: 'ai-engineering',
  name: 'AI Software Engineer',
  hobbies: [],

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Senior Software Engineer · AI-assisted Engineering',
  },

  summaryTitle: 'Professional Summary',
  summary:
    'Software engineer with nearly ten years of commercial experience. Most of my career has been spent building and modernizing web applications with TypeScript, Vue and Nuxt, working with product companies and international clients. In recent years, I\'ve also been using AI tools extensively in my engineering work. This has gradually become a bigger part of what I do. Today, I work directly with company leadership to identify problems where AI can make a real difference, then design and build solutions myself, from initial prototypes to working MVPs. I take ownership of the process from understanding the business need to delivering working software. I choose the technical approach, write the code and share early versions to get feedback and validate whether we\'re solving the right problem.',

  coreCompetencies: [
    'Frontend Architecture',
    'AI-assisted Software Engineering',
    'Developer Productivity',
    'Engineering Automation',
    'Technical Leadership',
    'TypeScript',
    'Vue & Nuxt',
    'Software Architecture',
    'Developer Experience',
    'Product Thinking',
  ],

  aiExperience: {
    intro:
      'I use AI tools every day for code review, refactoring and documentation. Design decisions stay with me.',
    points: [
      'Build Claude Code commands, agents and skills for code review, refactoring and release automation',
      'Build tools that analyze codebases and Git history',
      'Maintain a set of engineering guidelines for architecture, code review and delivery that I use with AI tools',
      'Write prompts for repository analysis, code review, refactoring and documentation',
      'Use AI to write documentation and onboarding guides faster',
      'Automate repetitive engineering tasks',
    ],
  },

  experienceTitle: 'Professional Experience',
  experience: [
    aiSolutionsEngagement,
    {
      ...fru,
      achievements: [
        'Built and delivered frontend applications with Vue 3 and Nuxt',
        'Worked on migrating legacy applications to Nuxt',
        'Established coding standards, linting and review practices across the team',
        'Introduced Claude Code for code review, refactoring and documentation',
        'Built developer tooling and automation for common team workflows',
        'Advised business and product stakeholders on technical decisions',
        'Wrote developer onboarding and environment-setup documentation',
      ],
    },
    {
      ...independentConsulting,
      stack: [],
      achievements: [
        'Built production web applications for international clients across several stacks',
        'Used AI tools and automation to reduce repetitive work on client projects',
        'Advised startups on technical direction, including a healthcare patient-monitoring product',
      ],
    },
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
      category: 'Languages',
      items: [
        'TypeScript',
        'JavaScript',
      ],
    },
    {
      id: 2,
      category: 'Frontend',
      items: [
        'Vue 3',
        'Vue 2',
        'Nuxt',
        'React',
        'Angular',
        'SCSS',
        'Accessibility',
      ],
    },
    {
      id: 3,
      category: 'Architecture',
      items: [
        'Frontend Architecture',
        'Software Architecture',
        'Design Systems',
        'Migration Strategy',
        'Code Quality',
      ],
    },
    {
      id: 4,
      category: 'State Management',
      items: [
        'Pinia',
        'Vuex',
        'Redux',
        'XState',
      ],
    },
    {
      id: 5,
      category: 'APIs & Data',
      items: [
        'REST API',
        'GraphQL',
        'WebSockets',
      ],
    },
    {
      id: 6,
      category: 'Testing',
      items: ['Jest'],
    },
    {
      id: 7,
      category: 'Build Tooling',
      items: [
        'Vite',
        'Webpack',
        'Node.js',
      ],
    },
    {
      id: 8,
      category: 'Developer Tooling',
      items: [
        'Git',
        'CI/CD',
        'Docker',
        'Developer Experience',
      ],
    },
    {
      id: 9,
      category: 'AI & Productivity',
      items: [
        'Claude Code',
        'AI-assisted Code Review',
        'Prompt Engineering',
        'Engineering Automation',
        'Repository Analysis',
      ],
    },
  ],
};
