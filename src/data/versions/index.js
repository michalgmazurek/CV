import aiEnablement from './ai-enablement';
import aiEngineering from './ai-engineering';
import aiSolutions from './ai-solutions';
import defaultCV from './default';
import frontendArchitect from './frontend-architect';
import frontendPlatform from './frontend-platform';
import productEngineer from './product-engineer';
import softwareEngineer from './software-engineer';
import vueFocused from './vue-focused';

export const CV_VERSIONS = process.env.NODE_ENV === 'production' ?
  [aiSolutions] :
  [
    aiSolutions,
    softwareEngineer,
    defaultCV,
    aiEnablement,
    aiEngineering,
    vueFocused,
    frontendPlatform,
    productEngineer,
    frontendArchitect,
  ];

export const DEFAULT_VERSION_ID = 'ai-solutions';
