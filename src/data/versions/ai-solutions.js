import aiEnablement from './ai-enablement';
import defaultCV from './default';

export default {
  ...defaultCV,

  id: 'ai-solutions',
  name: 'AI Solutions Lead',
  consentPrintMarginTop: 0,
  hobbies: [],

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'AI Solutions Lead',
  },

  summaryTitle: 'Professional Summary',
  summary:
    'AI Solutions Lead with nine years of experience building web applications with Vue, Nuxt and TypeScript. Most of my focus now is finding business problems where AI helps and building the solutions myself: AI-powered tools, workflows, prototypes and MVPs. Comfortable working directly with leadership and engineering, turning business requirements into working software, and using regular demos to decide what to develop further.',

  coreCompetencies: [
    'AI Solutions',
    'Business Problem Discovery',
    'Prototyping & MVPs',
    'AI-powered Applications',
    'LLM Workflows',
    'Software Architecture',
    'Stakeholder Collaboration',
    'Product Thinking',
    'Technical Leadership',
    'Engineering Automation',
  ],

  experienceTitle: 'Professional Experience',
  experience: [
    {
      id: 10,
      companyName: 'Independent Consulting',
      position: 'AI Solutions Lead (client engagement)',
      employmentType: 'Contract',
      location: 'Remote',
      startDate: '2026-10',
      endDate: null,
      achievements: [
        'Work directly with leadership and engineering management of a client in the events industry to identify business challenges where AI can help',
        'Design and build AI-powered applications, internal tools and workflows',
        'Turn business requirements into working prototypes and MVPs, presented in regular demos to decide what to develop further',
        'Own the technical approach end to end, implementing solutions myself with AI tools and software engineering',
        'Help shape the direction of the client\'s AI initiatives together with leadership and engineering',
      ],
    },
    {
      ...defaultCV.experience[0],
      achievements: [
        'Built and delivered frontend applications for a travel platform using Vue 3 and Nuxt',
        'Worked on migrating legacy applications to Nuxt, and established coding standards, linting, and review practices across the team',
        'Introduced AI-assisted workflows (Claude Code) and internal tooling for code review, refactoring, and documentation',
        'Worked with product and business stakeholders on technical decisions',
      ],
    },
    {
      ...defaultCV.experience[1],
      achievements: [
        'Built frontend applications for international clients across several stacks',
        'Used AI-assisted engineering and automation to cut repetitive work on client projects',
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

  projectsTitle: 'Featured Project',
  projects: aiEnablement.projects,

  skillGroups: [
    {
      id: 1,
      category: 'AI & LLMs',
      items: [
        'AI Solution Design',
        'LLM Workflows',
        'Prompt Engineering',
        'Claude Code',
        'AI Coding Assistants',
        'AI-assisted Code Review',
      ],
    },
    {
      id: 2,
      category: 'Product & Business',
      items: [
        'Business Problem Discovery',
        'Prototyping & MVPs',
        'Stakeholder Collaboration',
        'Requirements Analysis',
      ],
    },
    {
      id: 3,
      category: 'Languages',
      items: [
        'TypeScript',
        'JavaScript',
      ],
    },
    {
      id: 4,
      category: 'Frontend',
      items: [
        'Vue 3',
        'Nuxt',
        'React',
        'Pinia',
        'SCSS',
      ],
    },
    {
      id: 5,
      category: 'Architecture',
      items: [
        'Software Architecture',
        'Frontend Architecture',
        'Migration Strategy',
        'Long-term Maintainability',
      ],
    },
    {
      id: 6,
      category: 'Tooling',
      items: [
        'Node.js',
        'Git',
        'CI/CD',
        'Docker',
        'Vite',
        'REST API',
        'GraphQL',
      ],
    },
    {
      id: 7,
      category: 'Automation',
      items: [
        'Workflow Automation',
        'Engineering Automation',
        'Repository Analysis',
      ],
    },
  ],
};
