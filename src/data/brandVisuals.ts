import heroAiArchitecture from '../assets/images/hero_ai_architecture_1798611889103.jpg';
import studioEngineeringTeam from '../assets/images/studio_engineering_team_1798611891108.jpg';
import connectedWorkflowSculpture from '../assets/images/connected_workflow_sculpture_1798611892188.jpg';
import digitalInfrastructureArt from '../assets/images/digital_infrastructure_art_1798611894094.jpg';
import showcaseWebPreview from '../assets/images/showcase_web_preview_1798613221118.jpg';
import showcaseMobilePreview from '../assets/images/showcase_mobile_preview_1798613220028.jpg';

export const BRAND_VISUALS = {
  heroArchitecture: {
    src: heroAiArchitecture,
    alt: 'Minimalist architectural sculpture of travertine stone, obsidian blocks, and warm vermilion pathways symbolizing human and artificial intelligence working together',
  },
  studioTeam: {
    src: studioEngineeringTeam,
    alt: 'Anvid AI Agency engineers collaborating over system architecture diagrams in a sunlit minimalist technology consultancy studio',
  },
  workflowSculpture: {
    src: connectedWorkflowSculpture,
    alt: 'Precision-engineered dark obsidian blocks, warm ceramic modules, and vermilion copper tracks illustrating connected business workflows',
  },
  digitalInfrastructure: {
    src: digitalInfrastructureArt,
    alt: 'Layered frosted architectural glass and brushed obsidian aluminum accented with warm vermilion light symbolizing custom web applications and AI systems',
  },
  webAppPreview: {
    src: showcaseWebPreview,
    alt: 'Sample desktop website and business dashboard interface designed in warm off-white, deep obsidian, and vermilion accent tones',
  },
  mobileAppPreview: {
    src: showcaseMobilePreview,
    alt: 'Sample iOS and Android customer mobile application screens showing clean appointment booking, live order tracking, and instant support chat',
  },
} as const;
