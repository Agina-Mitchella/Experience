export type LensMode = 'fused' | 'design' | 'engineering';

export type ProjectCategory =
  | 'All Work'
  | 'Web & E-commerce'
  | 'Email & Lifecycle'
  | 'Advertising & Creative'
  | 'Digital Products';

export type ProjectRelationship =
  | 'Founder-led product'
  | 'Client project'
  | 'Employment'
  | 'Unpublished template';

export type JourneyStage = 'Attract' | 'Convert' | 'Retain';

export interface ImpactMetric {
  label: string;
  value: string;
  trend?: string;
  description: string;
  verified?: boolean;
}

export interface CodeSnippet {
  language: string;
  title: string;
  code: string;
}

export interface LifecycleFlowStep {
  id: string;
  stepLabel: string;
  trigger: string;
  delay: string;
  subjectLinePlaceholder: string;
  goal: string;
  assetSlot: string;
}

export interface LifecycleFlow {
  id: string;
  name: string;
  objective: string;
  audience: string;
  steps: LifecycleFlowStep[];
}

export interface AdConcept {
  id: string;
  format: string;
  angle: string;
  audience: string;
  offerPlaceholder: string;
  headlinePlaceholder: string;
  primaryTextPlaceholder: string;
  ctaLabel: string;
  visualDirection: string;
  performanceSlot: string;
}

export interface CaseStudy {
  id: string;
  slug?: string;
  title: string;
  subtitle: string;
  client: string;
  relationship?: ProjectRelationship;
  role: string;
  year: string;
  status?: string;
  category: Exclude<ProjectCategory, 'All Work'> | string;
  journeyStages?: JourneyStage[];
  summaryObjective?: string;
  disciplines?: string[];
  featured: boolean;
  isTemplate?: boolean;
  templateType?: 'email-lifecycle' | 'ad-creative';
  isRequestOnly?: boolean;

  heroImage: string;
  heroCaption?: string;
  imageFit?: 'cover' | 'contain' | 'auto';
  imagePosition?: 'top' | 'center' | 'bottom';
  assetNotice?: string;
  assetChecklist?: string[];

  // Redesigned storytelling structure
  overview?: string;
  businessObjective?: string;
  audienceProblem?: string;
  roleDetails?: string[];
  insightsAndStrategy?: string[];
  creativeExecution?: string[];
  deliverables?: string[];
  outcomesAndLearnings?: string[];
  impactMetrics?: ImpactMetric[];

  // Marketing template structures
  lifecycleFlows?: LifecycleFlow[];
  adConcepts?: AdConcept[];
  emailCampaignTypes?: string[];

  // Optional engineering subsection
  technicalArchitecture?: string;
  codeSnippet?: CodeSnippet;

  // Links
  liveUrl?: string;
  projectUrl?: string;
  prototypeUrl?: string;
  figmaUrl?: string;
  githubUrl?: string;
  requestUrl?: string;

  // Legacy fields retained for backward compatibility with AdminDashboard
  designHighlights: string[];
  engineeringHighlights: string[];
  tags: {
    design: string[];
    engineering: string[];
  };
  problem: string;
  userResearch: string;
  designSolution: string;
  engineeringArchitecture: string;
  beforeAfterImage?: {
    beforeLabel: string;
    beforeUrl: string;
    afterLabel: string;
    afterUrl: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  impactMetric: string;
  type: 'design-lead' | 'engineering-vp' | 'founder';
}

export interface ScopeOption {
  id: string;
  title: string;
  description: string;
  defaultWeeks: number;
  baseCost: number;
  deliverables: string[];
  techStack: string[];
}

export interface PaletteOption {
  id: string;
  name: string;
  badge: string;
  primaryHex: string;
  accentHex: string;
  bgHex: string;
  cardBgHex: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  role: string;
  organization: string;
  engagementType?: string;
  description: string;
  lensType: 'design' | 'engineering' | 'fused';
  highlights: string[];
}

export interface ExpertiseStage {
  id: 'attract' | 'convert' | 'retain';
  step: string;
  title: JourneyStage;
  summary: string;
  illustration: string;
  illustrationAlt: string;
  capabilities: string[];
  accentColor: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
