import defaultCV from './default';

export default {
  ...defaultCV,
  id: 'vue-focused',
  name: 'Vue Specialist',

  generalInfo: {
    ...defaultCV.generalInfo,
    position: 'Senior Vue.js Engineer',
  },

  summary:
    'Senior Vue.js Engineer with nine years of experience across Vue 2, Vue 3, Nuxt and the wider Vue ecosystem. A lot of my work involves frontend architecture and legacy-to-modern migrations, written in TypeScript. I care about code other engineers can pick up and change safely.',

  skills: [
    {
      id: 1,
      text: 'Vue 3',
    },
    {
      id: 2,
      text: 'Vue 2',
    },
    {
      id: 3,
      text: 'Nuxt',
    },
    {
      id: 4,
      text: 'Pinia',
    },
    {
      id: 5,
      text: 'Vuex',
    },
    {
      id: 6,
      text: 'Vuetify',
    },
    {
      id: 7,
      text: 'TypeScript',
    },
    {
      id: 8,
      text: 'JavaScript',
    },
    {
      id: 9,
      text: 'XState',
    },
    {
      id: 10,
      text: 'REST API',
    },
    {
      id: 11,
      text: 'GraphQL',
    },
    {
      id: 12,
      text: 'WebSockets',
    },
    {
      id: 13,
      text: 'Jest',
    },
    {
      id: 14,
      text: 'Vite',
    },
    {
      id: 15,
      text: 'Webpack',
    },
    {
      id: 16,
      text: 'Docker',
    },
    {
      id: 17,
      text: 'CI/CD',
    },
    {
      id: 18,
      text: 'Git',
    },
    {
      id: 19,
      text: 'Accessibility',
    },
  ],
};
