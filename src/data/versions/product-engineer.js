import defaultCV from './default';

export default {
  ...defaultCV,

  id: 'product-engineer',
  name: 'Product Frontend Engineer',
  consentPrintMarginTop: 0,

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Product Frontend Engineer',
  },

  summary:
    'Frontend Engineer with nine years of experience building customer-facing products for international teams. I focus on the product side of engineering: delivering features that serve real user needs, and staying close to product and business stakeholders.',

  skills: [
    {
      id: 1,
      text: 'Product Engineering',
    },
    {
      id: 2,
      text: 'Vue 3',
    },
    {
      id: 3,
      text: 'Nuxt',
    },
    {
      id: 4,
      text: 'TypeScript',
    },
    {
      id: 5,
      text: 'GraphQL',
    },
    {
      id: 6,
      text: 'REST API',
    },
    {
      id: 7,
      text: 'WebSockets',
    },
    {
      id: 8,
      text: 'User Experience',
    },
    {
      id: 9,
      text: 'Product Discovery',
    },
    {
      id: 10,
      text: 'Analytics',
    },
    {
      id: 11,
      text: 'Experimentation',
    },
    {
      id: 12,
      text: 'A/B Testing',
    },
    {
      id: 13,
      text: 'Performance Optimization',
    },
    {
      id: 14,
      text: 'Scalable Applications',
    },
    {
      id: 15,
      text: 'Cross-functional Collaboration',
    },
  ],
};
