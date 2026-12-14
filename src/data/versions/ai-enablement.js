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

  id: 'ai-enablement',
  name: 'AI Enablement Lead',

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Senior Software Engineer · AI Enablement',
  },

  summaryTitle: 'Professional Summary',
  summary:
    'Senior software engineer with nearly ten years of experience building and modernizing web applications with Vue, Nuxt and TypeScript. My work focuses on architecture, developer productivity and AI-assisted engineering. I set technical standards, improve team workflows and bring AI tools into the places where they save time. I also make architecture decisions, work with product and business stakeholders and write the documentation and tooling that new team members rely on.',

  coreCompetencies: [
    'AI Enablement',
    'Engineering Productivity',
    'Software Architecture',
    'Developer Experience',
    'Frontend Architecture',
    'Technical Leadership',
    'Product Engineering',
    'Business Collaboration',
    'Engineering Automation',
    'Repository Analysis',
  ],

  aiExperienceTitle: 'AI Enablement Experience',
  aiExperience: {
    intro:
      'I use AI tools in my own work and help teams adopt them. Architecture and quality decisions stay with engineers.',
    points: [
      'Build Claude Code commands, agents and skills for code review, refactoring and release automation',
      'Write engineering standards and playbooks for AI-assisted work',
      'Use prompting for repository analysis, code review, refactoring and documentation',
      'Write documentation and automation that shorten onboarding and reduce repetitive work',
      'Advise teams on which tasks to automate with AI and which to keep manual',
    ],
  },

  experienceTitle: 'Professional Experience',
  experience: [
    aiSolutionsEngagement,
    {
      ...fru,
      achievements: [
        'Built and delivered frontend applications for a travel platform using Vue 3 and Nuxt',
        'Worked on migrating legacy applications to Nuxt and set coding standards, linting and review practices for the team',
        'Introduced Claude Code and internal tooling for code review, refactoring and documentation',
        'Worked with product and business stakeholders on technical decisions and wrote onboarding documentation for new engineers',
      ],
    },
    {
      ...independentConsulting,
      achievements: [
        'Built frontend applications for international clients across several stacks',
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

  projectsTitle: 'Featured Project',
  projects: [
    {
      id: 1,
      name: 'Merian: Engineering Intelligence Platform',
      subtitle: 'Independent project, sole engineer',
      description:
        'A platform that analyzes software repositories. It reads Git history, code structure and architecture and calculates metrics from them. The analysis is deterministic, so the same repository always gives the same result.',
      highlights: [
        'Analyzes code structure, Git history, architecture and test coverage across many repositories',
        'Shows which parts of a codebase are complex or hard to maintain, in a form both engineers and managers can read',
        'I use AI tools to build it, but the analysis itself does not use AI',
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
        'Pinia',
        'Vuex',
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
        'Maintainability',
      ],
    },
    {
      id: 4,
      category: 'Developer Tooling',
      items: [
        'Git',
        'CI/CD',
        'Docker',
        'Vite',
        'Webpack',
        'Node.js',
        'REST API',
        'GraphQL',
      ],
    },
    {
      id: 5,
      category: 'AI & LLMs',
      items: [
        'Claude Code',
        'AI Coding Assistants',
        'Prompt Engineering',
        'AI-assisted Code Review',
        'LLM Workflows',
      ],
    },
    {
      id: 6,
      category: 'Engineering Productivity',
      items: [
        'Developer Experience',
        'Engineering Standards',
        'Onboarding',
      ],
    },
    {
      id: 7,
      category: 'Automation',
      items: [
        'Engineering Automation',
        'Repository Analysis',
        'Workflow Automation',
      ],
    },
    {
      id: 8,
      category: 'Documentation',
      items: [
        'Technical Documentation',
        'Engineering Playbooks',
      ],
    },
    {
      id: 9,
      category: 'Testing',
      items: ['Jest'],
    },
  ],
};
