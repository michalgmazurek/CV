import { EXPERIENCE } from '../experience';

export default {
  id: 'default',
  name: 'Full CV',

  generalInfo: {
    name: 'Michal',
    surname: 'Mazurek',
    position: 'Senior Software Engineer',
    telephone: '+48 790 613 813',
    email: 'michalgmazurek@gmail.com',
    linkedin: 'linkedin.com/in/michalgmazurek',
  },

  summary:
    'Software engineer with nearly ten years of experience building and modernizing web applications in TypeScript, Vue and Nuxt. In recent years my work has moved toward AI. At FRU.pl I brought AI tools into the team\'s daily engineering work, and now I build AI tools for a client, working directly with its management. I work closely with product and business people and write the code myself.',

  experience: EXPERIENCE,

  education: [
    {
      id: 3,
      institution: 'Coders Lab',
      degree: 'Frontend Development Bootcamp',
      startDate: '2016-09',
      endDate: '2017-04',
    },
    {
      id: 2,
      institution: 'Warsaw School of Economics (SGH)',
      degree: 'Master of Arts - International Economics',
      startDate: '2013-10',
      endDate: '2016-05',
    },
    {
      id: 1,
      institution: 'University of Warsaw',
      degree: 'Bachelor - Business Administration and Management',
      startDate: '2010-10',
      endDate: '2013-06',
    },
  ],

  skills: [
    {
      id: 1,
      text: 'Vue 3',
    },
    {
      id: 2,
      text: 'Nuxt',
    },
    {
      id: 3,
      text: 'React',
    },
    {
      id: 4,
      text: 'TypeScript',
    },
    {
      id: 5,
      text: 'JavaScript',
    },
    {
      id: 6,
      text: 'Pinia',
    },
    {
      id: 7,
      text: 'Vuex',
    },
    {
      id: 8,
      text: 'Redux',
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
      text: 'Accessibility',
    },
    {
      id: 15,
      text: 'Vite',
    },
    {
      id: 16,
      text: 'Webpack',
    },
    {
      id: 17,
      text: 'Docker',
    },
    {
      id: 18,
      text: 'CI/CD',
    },
    {
      id: 19,
      text: 'Git',
    },
  ],

  languages: [
    {
      id: 3,
      text: 'Polish (Native)',
    },
    {
      id: 2,
      text: 'English (C2)',
    },
    {
      id: 1,
      text: 'German (A2)',
    },
  ],

  hobbies: [
    {
      id: 6,
      text: 'Sailing',
    },
    {
      id: 5,
      text: 'Golf',
    },
    {
      id: 4,
      text: 'Brain teasers',
    },
    {
      id: 3,
      text: 'Motorcycles',
    },
    {
      id: 2,
      text: 'Vintage Audio',
    },
    {
      id: 1,
      text: 'Cars',
    },
  ],
};
