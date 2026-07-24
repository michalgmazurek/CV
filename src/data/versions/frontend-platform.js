import defaultCV from './default';

export default {
  ...defaultCV,

  id: 'frontend-platform',
  name: 'Frontend Platform Engineer',
  consentPrintMarginTop: 0,

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Senior Frontend Engineer, Frontend Platform',
  },

  summary:
    'Senior Frontend Engineer focused on frontend platforms: the standards, tooling and workflows that product teams build on. I work on legacy modernization, developer experience, and shared foundations that keep frontend work consistent across teams.',

  skills: [
    {
      id: 1,
      text: 'Frontend Architecture',
    },
    {
      id: 2,
      text: 'Developer Experience (DX)',
    },
    {
      id: 3,
      text: 'Frontend Standards',
    },
    {
      id: 4,
      text: 'Technical Leadership',
    },
    {
      id: 5,
      text: 'TypeScript',
    },
    {
      id: 6,
      text: 'Vue 3',
    },
    {
      id: 7,
      text: 'Nuxt',
    },
    {
      id: 8,
      text: 'Node.js',
    },
    {
      id: 9,
      text: 'Accessibility',
    },
    {
      id: 10,
      text: 'CI/CD',
    },
    {
      id: 11,
      text: 'Vite',
    },
    {
      id: 12,
      text: 'Developer Tooling',
    },
    {
      id: 13,
      text: 'Migration Strategy',
    },
    {
      id: 14,
      text: 'Code Quality',
    },
    {
      id: 15,
      text: 'Architecture Governance',
    },
    {
      id: 16,
      text: 'Cross-Team Collaboration',
    },
  ],
};
