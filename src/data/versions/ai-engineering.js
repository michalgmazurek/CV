import defaultCV from './default';

export default {
  ...defaultCV,

  id: 'ai-engineering',
  name: 'AI Software Engineer',
  consentPrintMarginTop: 0,

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Senior Software Engineer · AI-assisted Engineering',
  },

  summaryTitle: 'Professional Summary',
  summary:
    'Senior Frontend Engineer with nine years of experience building and modernizing web applications with Vue, Nuxt and TypeScript. Most of my focus is software architecture, developer experience, and AI-assisted engineering: I use Claude Code to speed up repository analysis, code review, documentation and everyday work. Comfortable making architecture decisions, setting engineering standards, and building the tooling and workflows that help teams ship faster without dropping quality.',

  coreCompetencies: [
    'Frontend Architecture',
    'AI-assisted Software Engineering',
    'Developer Productivity',
    'Engineering Automation',
    'Technical Leadership',
    'Modern TypeScript',
    'Vue Ecosystem',
    'Software Architecture',
    'Developer Experience',
    'Product Thinking',
  ],

  aiExperience: {
    intro:
      'AI-assisted engineering is already a core part of how I work. I use it to speed up real engineering work like code review, refactoring and documentation, not to replace the thinking behind it.',
    points: [
      'Build AI-assisted workflows around Claude Code: custom commands, agents and skills for code review, refactoring and release automation',
      'Build repository analysis tooling that derives engineering signals from codebases and git history',
      'Maintain a portable set of engineering principles (architecture, review, execution) that keeps AI-assisted output consistent',
      'Apply prompt engineering to software tasks: repository analysis, code review, refactoring and documentation',
      'Use AI to speed up documentation, onboarding guides and technical writing',
      'Automate repetitive engineering work, keeping architecture and quality decisions with people',
    ],
  },

  experienceTitle: 'Professional Experience',
  experience: [
    {
      ...defaultCV.experience[0],
      achievements: [
        'Built and delivered frontend applications with Vue 3 and Nuxt',
        'Worked on migrating legacy applications to a maintainable Nuxt architecture',
        'Established coding standards, linting and review practices across the team',
        'Introduced AI-assisted workflows (Claude Code) for code review, refactoring and documentation, which sped up delivery without hurting quality',
        'Built developer tooling and automation to standardize workflows and improve developer experience',
        'Advised business and product stakeholders on technical decisions',
        'Wrote developer onboarding and environment-setup documentation',
      ],
    },
    {
      ...defaultCV.experience[1],
      achievements: [
        'Delivered frontend applications for multiple international clients',
        'Built production web applications across several stacks',
        'Used AI-assisted engineering and automation to cut repetitive work across client projects',
        'Advised startups on technical direction, including a healthcare patient-monitoring product',
      ],
    },
    defaultCV.experience[2],
    defaultCV.experience[3],
    defaultCV.experience[4],
    defaultCV.experience[5],
    defaultCV.experience[6],
    defaultCV.experience[7],
    defaultCV.experience[8],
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
