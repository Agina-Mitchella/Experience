import {
  CaseStudy,
  Testimonial,
  ScopeOption,
  PaletteOption,
  TimelineItem,
  ExpertiseStage,
  CapabilityGroup,
  ProjectCategory,
} from '../types';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Web & E-commerce',
  'Email & Lifecycle',
  'Advertising & Creative',
  'Digital Products',
];

export const MITCHELLA_INFO = {
  name: 'Mitchella Agina',
  fullName: 'Laura Mitchella Agina',
  title: 'Growth & Digital Experience Designer',
  headline: 'Designing experiences that move people and grow businesses.',
  tagline:
    'I combine design, marketing strategy and technology to create digital experiences that attract, convert and retain customers. From the first ad impression to the website experience and ongoing customer relationship, I design with the entire journey in mind.',
  availability: 'Open to full-time, freelance & contract roles',
  location: 'Nairobi, Kenya · Remote Worldwide',
  timezone: 'EAT (UTC+3)',
  email: 'uxagina@gmail.com',
  phone: '+254 742 643 602',
  whatsapp: '+254 702 364 758',
  whatsappUrl: 'https://wa.me/254702364758',
  portfolioUrl: 'https://mitchella-agina-portfolio.vercel.app/',
  hobbies: [
    {
      id: 'reading',
      label: 'Reading',
      note: 'Literature, history, fiction, and thoughtful essays on how people think and live.',
    },
    {
      id: 'crochet',
      label: 'Crochet & Yarn Art',
      note: 'Tactile patterns, patience, and building something warm stitch by stitch.',
    },
    {
      id: 'writing',
      label: 'Creative Writing',
      note: 'Poetry, essays, and clear copy — I write before I design so structure leads form.',
    },
    {
      id: 'painting',
      label: 'Painting & Crafting',
      note: 'Visual play and hands-on making that keep my eye sharp outside screen work.',
    },
  ],
  socials: {
    linkedin: 'https://www.linkedin.com/in/mitchella-agina/',
    github: 'https://github.com/Agina-Mitchella',
    whatsapp: 'https://wa.me/254702364758',
  },
};

export const EXPERTISE_STAGES: ExpertiseStage[] = [
  {
    id: 'attract',
    step: '01',
    title: 'Attract',
    summary:
      'Creating compelling first impressions and communicating brand value clearly to the right audience.',
    illustration: '/images/journey-attract.jpg',
    illustrationAlt:
      'Hand-drawn botanical illustration of a songbird, wildflowers, and a paper airplane.',
    capabilities: [
      'Advertising creative',
      'Marketing copywriting',
      'Campaign design',
      'Visual communication',
      'Creative strategy',
    ],
    accentColor: '#C8523B',
  },
  {
    id: 'convert',
    step: '02',
    title: 'Convert',
    summary:
      'Turning interest into intuitive, trustworthy digital experiences that help visitors take action.',
    illustration: '/images/journey-convert.jpg',
    illustrationAlt:
      'Hand-drawn illustration of an arched garden doorway with colorful stepping stones leading to flowers.',
    capabilities: [
      'Website design',
      'Landing pages',
      'E-commerce design',
      'UX/UI design',
      'Product design',
      'Responsive development',
      'Conversion-focused design',
    ],
    accentColor: '#1E615B',
  },
  {
    id: 'retain',
    step: '03',
    title: 'Retain',
    summary:
      'Building ongoing customer relationships through thoughtful, relevant communication and experiences.',
    illustration: '/images/journey-retain.jpg',
    illustrationAlt:
      'Hand-drawn illustration of an open envelope tied with a ribbon surrounded by flowers and two birds.',
    capabilities: [
      'Email marketing',
      'Klaviyo campaigns',
      'Email design & copywriting',
      'Marketing automation',
      'Audience segmentation',
      'Lifecycle marketing',
      'Customer engagement',
    ],
    accentColor: '#A8335B',
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'design-creative',
    title: 'Design and Creative',
    description: 'Visual storytelling, layout craft, and consistent interfaces across web, product, and campaigns.',
    items: [
      'Figma',
      'Canva',
      'Adobe Photoshop',
      'Adobe Illustrator',
      'UI/UX design',
      'Visual design',
      'Design systems',
      'FigJam & Miro',
      'Framer',
    ],
  },
  {
    id: 'marketing-lifecycle',
    title: 'Marketing and Lifecycle',
    description: 'Cohesive customer communication across email touchpoints, launches, and ongoing retention.',
    items: [
      'Klaviyo',
      'Email marketing',
      'Email automation flows',
      'Audience segmentation',
      'Campaign design',
      'Marketing copywriting',
      'Campaign calendars',
      'Landing page messaging',
    ],
  },
  {
    id: 'web-tech',
    title: 'Web and Technology',
    description: 'Hands-on implementation that keeps design intent intact from Figma all the way to the browser.',
    items: [
      'HTML & CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Responsive development',
      'Git & GitHub',
      'Firebase & Node.js fundamentals',
    ],
  },
  {
    id: 'strategy-research',
    title: 'Strategy and Research',
    description: 'Connecting user needs with business goals through practical structure and continuous testing.',
    items: [
      'User research',
      'Customer journeys',
      'Information architecture',
      'Usability testing',
      'Wireframing & prototyping',
      'Conversion-focused thinking',
      'Google Analytics',
      'Hotjar & Mixpanel',
    ],
  },
];

export const COLOR_PALETTES: PaletteOption[] = [
  {
    id: 'editorial-forest',
    name: 'Editorial Forest & Cream',
    badge: 'Primary Identity',
    primaryHex: '#D45880',
    accentHex: '#1A2E22',
    bgHex: '#F7F3EC',
    cardBgHex: '#EFEAE0',
    description: 'Warm cream paper canvas paired with deep forest green ink and restrained rose accents.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sol-ecommerce',
    slug: 'sol-ecommerce',
    title: 'SOL E-commerce',
    subtitle: 'End-to-end artisan marketplace connecting independent African makers with buyers.',
    summaryObjective:
      'Build an accessible, culturally grounded multi-vendor marketplace from brand voice and UX through live storefront and seller tools.',
    client: 'SOL Handmades',
    relationship: 'Founder-led product',
    role: 'Founder, Designer & Developer',
    year: '2026 – Present',
    status: 'Live prototype / Active build',
    category: 'Web & E-commerce',
    journeyStages: ['Attract', 'Convert', 'Retain'],
    disciplines: ['E-commerce UX', 'Brand Storytelling', 'Marketplace Design', 'Full-Stack Build'],
    featured: true,
    heroImage: '/images/project-sol-ecommerce.jpg',
    heroCaption: 'SOL storefront hero showcasing the warm cream, terracotta, and forest-green brand identity.',
    imageFit: 'cover',
    imagePosition: 'top',
    liveUrl: 'https://sol-alpha-gules.vercel.app/',
    prototypeUrl: 'https://sol-alpha-gules.vercel.app/',
    overview:
      'SOL is an independent, founder-led artisan e-commerce marketplace created to give makers in Kenya and across Africa a dedicated storefront designed around their real selling workflows, local payments, and storytelling.',
    businessObjective:
      'Replace generic, one-size-fits-all store templates with a cohesive marketplace experience that attracts buyers through warm brand storytelling, simplifies discovery and checkout, and supports repeat purchasing through loyalty credits.',
    audienceProblem:
      'Independent makers often rely on fragmented social DMs or foreign marketplaces that feel impersonal, lack local mobile payment options like M-Pesa, and do not reflect the warmth and craftsmanship behind handmade goods.',
    roleDetails: [
      'Defined product positioning, marketplace structure, and buyer/maker workflows end to end.',
      'Designed the visual identity, storefront UI, product discovery, gifting, and CMS-driven admin interface.',
      'Rewrote interface copy from early fantasy terminology into clear, warm language (Maker, Buyer, Market, Shop).',
      'Implemented the responsive front-end and integrated backend commerce, payout, and SMS notification services.',
    ],
    insightsAndStrategy: [
      'Early copy testing against my own target audience showed decorative, lore-heavy labels could obscure navigation; a plain-language pass improved clarity without losing brand personality.',
      'Combining buyer discovery, seasonal drops, custom orders, and gifting in one structured navigation gives shoppers multiple clear reasons to return.',
      'Supporting both local buyers (M-Pesa) and international payments lowers checkout friction across markets.',
    ],
    creativeExecution: [
      'Paired a warm cream, terracotta, and deep forest-green palette with expressive serif headings and clean sans-serif product copy.',
      'Designed clear browsing entry points for New Arrivals, Seasonal Drops, Custom Orders, and Gifting.',
      'Extended the design system into an internal CMS dashboard so catalog and editorial sections can be updated without touching code.',
      'Structured a Sol Credits loyalty concept with tiered discounting (capped at 20%) to encourage repeat orders.',
    ],
    deliverables: [
      'Brand direction, palette, and tone-of-voice guide',
      'Multi-vendor storefront UI and responsive layouts',
      'Buyer bag, custom order, gifting, and profile flows',
      'CMS-driven admin interface',
      'Deployed React storefront and Node/Express API prototype',
    ],
    outcomesAndLearnings: [
      'This is an active founder-led build, so no live revenue or conversion benchmarks are claimed here.',
      'Key learning: brand voice should enhance usability, never compete with it. Simplifying copy around familiar commerce words made the marketplace immediately easier to scan.',
      'Next step: gather structured usability feedback from independent makers and run real checkout flow testing with M-Pesa and card buyers.',
    ],
    impactMetrics: [],
    technicalArchitecture:
      'React frontend deployed on Vercel; Node.js, TypeScript, Express, and PostgreSQL backend (via Prisma and Redis) on Google Cloud Run; Stripe Connect and M-Pesa integration design for payouts and local checkout; Africa’s Talking for SMS touchpoints; GitHub Actions CI/CD.',
    designHighlights: [
      'Plain-language copy pass aligning brand warmth with intuitive e-commerce navigation.',
      'Multi-entry storefront structure covering seasonal drops, gifting, and custom orders.',
      'Warm cream, terracotta, and deep green identity tailored for handmade craft.',
    ],
    engineeringHighlights: [
      'Responsive React storefront deployed on Vercel.',
      'CMS-driven content controls reducing manual code edits.',
      'M-Pesa and Stripe Connect payment flow integration architecture.',
    ],
    tags: {
      design: ['E-commerce UX', 'Brand Identity', 'Copywriting', 'Marketplace Design'],
      engineering: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    },
    problem:
      'Independent artisans and makers lack an accessible marketplace built around multi-vendor workflows, local payment rails, and culturally resonant brand language.',
    userResearch:
      'Self-directed product iteration including a plain-language copy pass replacing decorative lore labels with familiar terms (Maker, Buyer, Market, Shop).',
    designSolution:
      'Designed a cohesive multi-vendor marketplace with warm visual storytelling, clear product categories, gifting, custom orders, and a CMS-driven admin interface.',
    engineeringArchitecture:
      'React frontend on Vercel; Node/TypeScript/Express/PostgreSQL backend on Google Cloud Run; M-Pesa and Stripe Connect payment planning; Africa’s Talking SMS.',
  },
  {
    id: 'chickmagnet',
    slug: 'chickmagnet',
    title: 'ChickMagnet',
    subtitle: 'Digital commerce marketplace and operational platform for a Kenyan poultry agritech business.',
    summaryObjective:
      'Unify customer ordering (for homesteaders and wholesale buyers) with day-to-day farm operations in one practical web platform.',
    client: 'ChickMagnet',
    relationship: 'Client project',
    role: 'UX/UI Designer & Full-Stack Developer',
    year: '2026',
    status: 'Deployed client build',
    category: 'Web & E-commerce',
    journeyStages: ['Convert', 'Retain'],
    disciplines: ['E-commerce Design', 'Workflow UX', 'Admin Dashboard', 'Web Implementation'],
    featured: true,
    heroImage: '/images/project-chickmagnet.jpg',
    heroCaption: 'ChickMagnet marketplace hero tailored for clear breed discovery and bio-secure trust.',
    imageFit: 'cover',
    imagePosition: 'top',
    liveUrl: 'https://chick-magnet-eta.vercel.app/',
    prototypeUrl: 'https://chick-magnet-eta.vercel.app/',
    overview:
      'ChickMagnet is a Kenyan poultry agritech client project that needed both a trustworthy digital marketplace for customers and a structured operations hub for farm staff — replacing disconnected spreadsheets and manual order coordination.',
    businessObjective:
      'Make it simple for two distinct buyer segments (individual homesteaders and commercial wholesale buyers) to discover and order stock online, while organizing internal farm procedures in one digital workspace.',
    audienceProblem:
      'Customers needed clarity on breeds, availability, and bio-security before ordering live birds, eggs, or supplies. Internally, the farm team relied on static business plans for feed schedules, vaccination calendars, pricing, and staff checklists with no centralized tool tying orders and inventory together.',
    roleDetails: [
      'Translated the client’s farm business plan and operating documents into structured digital user flows.',
      'Scoped product features iteratively with the client to keep the launch focused and maintainable.',
      'Designed the customer marketplace, breed filtering, checkout flows, and internal admin dashboard.',
      'Built the responsive web app, database structure, file storage, and PDF export for offline farm checklists.',
    ],
    insightsAndStrategy: [
      'Two buyer audiences have different purchasing needs: homesteaders want approachable browsing and clear guidance, while commercial buyers need straightforward bulk ordering and Net-30 context.',
      'Iterative scoping with the client helped remove redundant legacy authentication and favor practical email/SMS notifications over complex web push setups.',
      'Exporting operational schedules to PDF respected on-site realities where staff often work offline or prefer printed checklists.',
    ],
    creativeExecution: [
      'Used a grounded deep-green and warm gold palette conveying agricultural reliability and clarity.',
      'Organized the storefront around four clear entry categories: Live Birds, Fresh & Whole Poultry, Eggs, and Farm Supplies, paired with an upfront breed selector.',
      'Designed a clean internal dashboard covering order tracking, batch inventory, pricing, feed schedules, and vaccination calendars.',
    ],
    deliverables: [
      'Information architecture and buyer/staff user flows',
      'Customer-facing marketplace UI and checkout experience',
      'Order tracking and batch inventory admin dashboard',
      'Farm Operations module with offline-ready PDF export',
      'Deployed Firebase + Cloud Run web application',
    ],
    outcomesAndLearnings: [
      'Delivered a working end-to-end platform replacing previously unlinked documents with a single digital catalog and operations reference.',
      'No verified A/B conversion or checkout duration figures have been collected yet, so no quantitative lift is claimed here.',
      'Key learning: designing for real emerging-market constraints (offline farm checklists, mobile-first browsing, lean notification channels) creates far more practical value than extra technical features.',
    ],
    impactMetrics: [],
    technicalArchitecture:
      'Frontend hosted on Firebase Hosting / Vercel; Node.js and Express backend containerized with Docker on Google Cloud Run; Firebase Authentication (including Google sign-in) and Firestore; Cloudflare R2 for product media and exported PDF farm plans; M-Pesa / Daraja API integration planning.',
    designHighlights: [
      'Clear category navigation separating Live Birds, Fresh Poultry, Eggs, and Farm Supplies.',
      'Dual-audience marketplace framing for homesteaders and commercial buyers.',
      'Practical Farm Operations module built directly from client SOPs with PDF export.',
    ],
    engineeringHighlights: [
      'Firebase Auth, Firestore, and Cloudflare R2 media/PDF storage.',
      'Containerized Node.js / Express backend on Google Cloud Run.',
      'Lean email/SMS notification approach replacing unnecessary push complexity.',
    ],
    tags: {
      design: ['Marketplace UX', 'Information Architecture', 'Dashboard Design', 'Emerging Markets'],
      engineering: ['Firebase', 'Node.js', 'Express', 'Cloud Run', 'Docker'],
    },
    problem:
      'The client needed one digital system uniting a poultry marketplace for homesteaders and wholesale buyers with internal farm operations previously scattered across static documents.',
    userResearch:
      'Gathered requirements directly from the client’s farm business plan and SOPs, paired with competitive benchmarking and iterative scope reviews.',
    designSolution:
      'Designed a buyer-type-aware marketplace alongside an admin order/inventory dashboard and a Farm Operations module supporting PDF export for offline use.',
    engineeringArchitecture:
      'Firebase Hosting/Auth/Firestore, containerized Node/Express on Google Cloud Run, Cloudflare R2 storage, and M-Pesa / Daraja payment integration planning.',
  },
  {
    id: 'monsiel',
    slug: 'monsiel',
    title: 'Monsiel',
    subtitle: 'Founder-led women’s wellness product combining cycle tracking, private reflections, food ideas, Nyota AI, and The Circle.',
    summaryObjective:
      'Create a warm, supportive digital wellness experience that connects physical cycle stages with everyday reflections, nourishment, AI guidance, and community.',
    client: 'Monsiel',
    relationship: 'Founder-led product',
    role: 'Founder, Product Designer & Builder',
    year: '2026 – Present',
    status: 'In active development',
    category: 'Digital Products',
    journeyStages: ['Attract', 'Convert', 'Retain'],
    disciplines: ['Product Strategy', 'Brand Storytelling', 'UX/UI Design', 'Website & Dev'],
    featured: true,
    heroImage: '/images/project-monsiel.jpg',
    heroCaption: 'Early Monsiel hero preview (asset still displays previous spelling “MENSIEL” — updated brand screen to follow).',
    imageFit: 'cover',
    imagePosition: 'center',
    assetNotice:
      'Updated brand note: The product has been renamed from “Mensiel” to “Monsiel” (formerly Aethel). The preview screenshot above reflects an earlier visual draft; refreshed Monsiel screens and live domain preview are ready to be swapped in once uploaded.',
    liveUrl: 'https://monsiel.com',
    projectUrl: 'https://monsiel.com',
    overview:
      'Monsiel (monsiel.com) is my founder-led women’s wellness product designed to treat menstrual cycle tracking as a whole-person experience rather than a clinical calendar. It brings together cycle tracking, private reflections, cycle-aligned food ideas, Nyota AI, and a sisterhood community called The Circle.',
    businessObjective:
      'Build a memorable, emotionally resonant brand and digital product from scratch — connecting website storytelling, onboarding clarity, and daily habit-forming features into one cohesive wellness ecosystem.',
    audienceProblem:
      'Many cycle-tracking apps feel purely clinical or cluttered, focusing only on period dates and basic symptoms. Women looking to notice recurring emotional patterns, eat more thoughtfully across phases, reflect privately, or feel supported by peers often end up juggling separate apps.',
    roleDetails: [
      'Shaped the product vision, naming evolution (Aethel → Monsiel), and core feature pillars.',
      'Designed the brand direction, editorial typography, website concept, and key product experience flows.',
      'Structured the five core experiences: cycle tracking, private reflections, food ideas, Nyota AI, and The Circle community.',
      'Coordinating marketing storytelling, landing page positioning, and ongoing independent web development.',
    ],
    insightsAndStrategy: [
      'Framing wellness around clarity and pattern recognition — rather than medical jargon — creates a calmer, more welcoming entry point.',
      'Connecting private personal tools (tracking and reflections) with supportive guidance (food ideas and Nyota AI) and gentle belonging (The Circle) creates natural reasons to return throughout the month.',
      'Because Monsiel is founder-led, every touchpoint — from landing page headline to daily reflection prompt — is designed under one unified voice.',
    ],
    creativeExecution: [
      'Developed an editorial, warm visual direction balancing serene dark botanical tones, golden highlights, and expressive serif lettering.',
      'Designed clear feature framing for phase-aware food ideas, private journal prompts, conversational support with Nyota AI, and community spaces inside The Circle.',
      'Structured website messaging to introduce the product’s purpose quickly before inviting visitors to explore deeper.',
    ],
    deliverables: [
      'Product strategy and feature architecture',
      'Brand storytelling, naming, and visual identity direction',
      'Marketing website design and copy direction (monsiel.com)',
      'Core UX/UI flows for cycle tracking, private reflections, food ideas, Nyota AI, and The Circle',
      'Ongoing independent web build',
    ],
    outcomesAndLearnings: [
      'Monsiel is currently in active independent development, so no user growth, engagement, or sales metrics are claimed here.',
      'Key learning: owning a product from naming and brand story through interface copy and development sharpened how I connect acquisition messaging with the actual product experience.',
      'Note on domain verification: please confirm that monsiel.com is live and pointed to the latest build before broad outreach.',
    ],
    impactMetrics: [],
    technicalArchitecture:
      'Independent web product build in progress; modular front-end design system supporting responsive mobile-first layouts and conversational AI integration planning for Nyota AI.',
    designHighlights: [
      'Holistic wellness product combining tracking, private reflections, food ideas, Nyota AI, and The Circle.',
      'Warm editorial identity contrasting deliberately with clinical health app templates.',
      'Cohesive storytelling connecting marketing website messaging with in-product tone.',
    ],
    engineeringHighlights: [
      'Active independent build focused on mobile-first accessibility and clean component structure.',
    ],
    tags: {
      design: ['Product Strategy', 'Brand Storytelling', 'UX/UI Design', 'Website Design', 'Marketing'],
      engineering: ['Independent Web Build', 'Responsive UI', 'AI Feature Concept'],
    },
    problem:
      'Most cycle-tracking apps focus narrowly on dates and clinical logging, leaving women to piece together emotional reflection, food inspiration, guidance, and peer support separately.',
    userResearch:
      'Self-directed product exploration shaping the reflection framework, phase-based nourishment ideas, Nyota AI concept, and community structure for The Circle.',
    designSolution:
      'Designing a unified, warm digital sanctuary combining cycle tracking, private reflections, food ideas, Nyota AI, and The Circle under one editorial brand voice.',
    engineeringArchitecture:
      'In progress — building independently with mobile-first web architecture.',
  },
  {
    id: 'westminster-consulting',
    slug: 'westminster-consulting',
    title: 'Westminster Tenants & Fintech Ecosystem',
    subtitle: 'Role-aware UX design across a four-product fintech and property ecosystem.',
    summaryObjective:
      'Unify four distinct financial and property products under one coherent visual system where each user role grasps value quickly.',
    client: 'Westminster Consultancy',
    relationship: 'Employment',
    role: 'UX/UI Designer (Contract)',
    year: 'Jan 2025 – Nov 2025',
    status: 'Completed contract · Figma prototype available',
    category: 'Digital Products',
    journeyStages: ['Convert'],
    disciplines: ['Fintech UX', 'Multi-Role Flows', 'Information Architecture', 'Design Systems'],
    featured: true,
    heroImage: '/images/project-westminister.jpg',
    heroCaption: 'Westminster Tenants platform homepage concept — note: product UI uses “Westminster” spelling.',
    imageFit: 'cover',
    imagePosition: 'top',
    prototypeUrl:
      'https://www.figma.com/proto/mOCklG8kCNBi1my3TimulU/Tenant-Edit-copy--Copy-?node-id=156-1322&t=WtEStLLd6ruwT4Dh-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=156%3A1322&show-proto-sidebar=1',
    assetNotice:
      'Spelling check note: Existing resume/portfolio text alternated between “Westminister” and “Westminster”, while the product UI screenshot displays “Westminster Tenants”. This portfolio uses “Westminster” consistently — please confirm if the registered company name is “Westminister”.',
    overview:
      'Contract UX/UI design role across a multi-product fintech and property ecosystem: Ayuuto (savings-circle OS), Ayuuto Wallet & Agents (multi-rail payments), PlotPay (shared bills), and the Westminster Tenants property management platform.',
    businessObjective:
      'Make complex financial and property workflows feel unified and understandable across four separate products, each serving distinct audiences with different goals and levels of technical familiarity.',
    audienceProblem:
      'Members, treasurers, admins, agents, landlords, and sponsors all interact with different slices of the ecosystem. Without consistent navigation, role-aware onboarding, and shared visual patterns, each product risked feeling disconnected and hard to learn.',
    roleDetails: [
      'Owned end-to-end UX across research framing, information architecture, user flows, prototyping, and visual UI.',
      'Designed role-aware journeys across consumer, admin, treasurer, agent, and sponsor surfaces.',
      'Participated in recurring problem-framing sessions, rapid prototyping sprints, and usability reviews.',
      'Collaborated closely with engineering and product stakeholders to align UI decisions with delivery constraints.',
    ],
    insightsAndStrategy: [
      'Mapping each role’s primary job-to-be-done early revealed where screens could be simplified rather than exposing every admin control to every user.',
      'Shared navigation patterns and consistent component hierarchy helped users move across savings, payments, bills, and tenant workflows without relearning basic interactions.',
      'Clear property search categories (Buy, Rent, Parking, Estate Agents, Vendor & Property Management) upfront shorten time-to-value for first-time visitors.',
    ],
    creativeExecution: [
      'Built a cohesive, component-based Figma design system spanning consumer, agent, and admin views.',
      'Structured landing and onboarding screens to explain the value of each platform plainly before asking users to register or book a demo.',
      'Created interactive Figma prototypes used directly in stakeholder alignment and developer handoff.',
    ],
    deliverables: [
      'Information architecture across four interconnected products',
      'Role-based user flows (member, treasurer, admin, agent, sponsor)',
      'Interactive Figma prototypes for key onboarding and management flows',
      'Shared visual design system and reusable UI components',
    ],
    outcomesAndLearnings: [
      'Delivered a unified UX direction and interactive prototype suite spanning the four products; no independent post-launch quantitative metrics are cited here because final analytics remain internal to the client.',
      'Key learning: designing multi-role fintech tools is mostly an exercise in progressive disclosure — showing the right action to the right person at the right moment.',
    ],
    impactMetrics: [],
    technicalArchitecture:
      'Figma design system, interactive prototyping, and cross-functional handoff with engineering teams implementing web and mobile platforms.',
    designHighlights: [
      'Unified UX across Ayuuto, Ayuuto Wallet & Agents, PlotPay, and Westminster Tenants.',
      'Role-aware onboarding flows tailored to members, treasurers, admins, agents, and sponsors.',
      'Shared component system improving consistency across four distinct surfaces.',
    ],
    engineeringHighlights: [
      'Structured Figma handoff supporting multi-rail payments and web/mobile product builds.',
    ],
    tags: {
      design: ['Fintech UX', 'Role-Based Design', 'Information Architecture', 'Design Systems', 'Prototyping'],
      engineering: ['Multi-Product Systems', 'Engineering Handoff'],
    },
    problem:
      'A fintech consultancy needed to design four interconnected products (savings, payments, shared bills, and tenant management) as one coherent ecosystem serving multiple user roles.',
    userResearch:
      'Problem-framing sessions, rapid prototyping cycles, and iterative usability reviews focused on clarity, trust, and onboarding ease.',
    designSolution:
      'Created role-aware journeys and a shared Figma visual design system so consumer, admin, treasurer, and agent surfaces felt cohesive and straightforward.',
    engineeringArchitecture:
      'Figma prototyping and tokenized component handoff in collaboration with product and engineering teams.',
  },
  {
    id: 'worklin-sauti-ai',
    slug: 'worklin-sauti-ai',
    title: 'Worklin (formerly Sauti AI)',
    subtitle: 'AI agent product design, usability iteration, and growth assets for retail & e-commerce.',
    summaryObjective:
      'Make autonomous retail and e-commerce AI agents easier to understand, trust, and act on — while supporting acquisition through landing pages and sales enablement.',
    client: 'Worklin (Sauti AI)',
    relationship: 'Employment',
    role: 'Product Designer',
    year: 'Sep 2023 – Jan 2025',
    status: 'Remote employment · Live product site',
    category: 'Digital Products',
    journeyStages: ['Attract', 'Convert'],
    disciplines: ['AI Product Design', 'Usability Testing', 'Landing Pages', 'Design Systems'],
    featured: true,
    heroImage: '/images/project-worklin.jpg',
    heroCaption: 'Worklin AI homepage highlighting Shopify orders, live checkout, and Klaviyo retention agents.',
    imageFit: 'cover',
    imagePosition: 'top',
    liveUrl: 'https://worklin-ai.vercel.app/',
    prototypeUrl: 'https://worklin-ai.vercel.app/',
    overview:
      'Over 16 months working remotely with Sauti AI (now Worklin), I designed interfaces for AI agents built for retail and e-commerce teams — bridging product usability, design-system consistency, and growth touchpoints like landing pages, lead magnets, and pitch decks.',
    businessObjective:
      'Address two connected challenges: make complex AI-agent workflows feel predictable and trustworthy inside the product, and communicate the product’s value clearly to prospective e-commerce customers and investors.',
    audienceProblem:
      'Retail and e-commerce operators were hesitant to rely on autonomous agents when actions felt opaque or required extra effort to review. Meanwhile, early marketing pages and sales materials needed clearer positioning to convert inbound visitors into sign-ups.',
    roleDetails: [
      'Led design sprints, wireframing, and interactive prototyping across core AI-agent interaction flows.',
      'Built and maintained the shared design system in collaboration with frontend, ML, and backend engineers.',
      'Designed marketing landing pages, eBooks, lead magnets, and pitch decks for customer and investor conversations.',
      'Ran usability testing and pre-launch customer validation to catch friction before shipping.',
    ],
    insightsAndStrategy: [
      'Showing clear agent context — which channel it checks (Shopify orders, live checkout, Klaviyo retention) and what approval step follows — builds trust far better than black-box automation.',
      'Aligning product UI patterns directly with landing page messaging meant prospects saw the same clear mental model from first visit through onboarding.',
      'Lightweight validation cycles with early users uncovered blockers before engineering invested time building full workflows.',
    ],
    creativeExecution: [
      'Iterated on agent interaction flows, confirmation states, and accessible UI components across multiple sprints.',
      'Created bold, scannable landing page narratives and supporting eBooks/lead magnets explaining e-commerce scenarios plainly.',
      'Partnered directly with engineering to ensure spacing, states, and accessibility standards held up in production.',
    ],
    deliverables: [
      'Wireframes and interactive prototypes for AI-agent workflows',
      'Shared cross-functional design system',
      'Acquisition landing pages, eBooks, and lead magnets',
      'Investor and sales enablement pitch decks',
      'Usability and pre-launch validation findings',
    ],
    outcomesAndLearnings: [
      'Resume-reported outcomes across the Sep 2023 – Jan 2025 engagement are listed below. (Double-check exact baselines and attribution dates before external interviews.)',
      'Key learning: early-stage product design rarely stops at app screens — writing clear landing pages, microcopy, and lead magnets strengthens how you design the product itself.',
    ],
    impactMetrics: [
      {
        label: 'AI-agent task completion',
        value: '+45%',
        description: 'Reported on résumé from iterative usability testing cycles.',
        verified: true,
      },
      {
        label: 'Agent-interaction friction',
        value: '-28%',
        description: 'Reported on résumé after simplifying key interaction steps.',
        verified: true,
      },
      {
        label: 'Weekly sign-ups',
        value: '120 → 290',
        description: 'Reported on résumé alongside +37% organic traffic and +22% customer acquisition.',
        verified: true,
      },
      {
        label: 'Inbound traffic from lead magnets',
        value: '+29%',
        description: 'Reported on résumé from eBooks and downloadable growth assets.',
        verified: true,
      },
      {
        label: 'Adoption lift (validation testing)',
        value: '+31%',
        description: 'Reported on résumé from pre-launch customer validation.',
        verified: true,
      },
    ],
    technicalArchitecture:
      'Figma design system and prototyping coordinated closely with frontend, ML, and backend engineers; AI-assisted prototyping exploration and analytics-informed iteration.',
    designHighlights: [
      'Iterative usability sprints improving clarity and trust in AI-agent workflows.',
      'Cross-functional design system maintained alongside frontend, ML, and backend teams.',
      'Growth deliverables spanning landing pages, eBooks, lead magnets, and pitch decks.',
    ],
    engineeringHighlights: [
      'Close handoff with frontend, ML, and backend engineering teams.',
      'Accessibility and consistency improvements across shipped UI.',
    ],
    tags: {
      design: ['AI Product Design', 'Usability Testing', 'Landing Pages', 'Lead Magnets', 'Design Systems'],
      engineering: ['Cross-Functional Handoff', 'AI Agents', 'SEO & Conversion Thinking'],
    },
    problem:
      'An early-stage retail AI-agent product needed clearer, more trustworthy agent interactions alongside stronger landing pages and sales assets to grow sign-ups.',
    userResearch:
      'Ongoing usability testing, product performance reviews, and pre-launch customer validation testing to surface adoption blockers before release.',
    designSolution:
      'Iterated on agent flows and prototypes while maintaining a shared design system and creating acquisition landing pages, eBooks, and pitch decks.',
    engineeringArchitecture:
      'Figma design system and prototyping coordinated directly with frontend, ML, and backend teams.',
  },
  // =========================================================================
  // REUSABLE UNPUBLISHED MARKETING CASE STUDY TEMPLATES
  // (Clearly marked as templates — NO fabricated client names or results)
  // =========================================================================
  {
    id: 'template-email-lifecycle',
    slug: 'template-email-lifecycle',
    title: 'Email & Lifecycle Marketing Case Study Template',
    subtitle: 'Reusable unpublished showcase structure for Klaviyo flows, promotional campaigns, and email design & copywriting.',
    summaryObjective:
      'Ready-to-publish template for documenting real email campaigns, automation flows, segmentation logic, and verified performance screenshots.',
    client: 'Unpublished Template (Swap in Endurance Wellness / Client)',
    relationship: 'Unpublished template',
    role: 'Email & CRM Marketing Designer',
    year: 'Template · Draft',
    status: 'Unpublished draft — awaiting real assets',
    category: 'Email & Lifecycle',
    journeyStages: ['Retain', 'Convert'],
    disciplines: ['Klaviyo', 'Email Design', 'Copywriting', 'Automation Flows', 'Segmentation'],
    featured: false,
    isTemplate: true,
    templateType: 'email-lifecycle',
    heroImage: '/images/journey-retain.jpg',
    heroCaption: 'Placeholder artwork until full-length email designs and anonymized Klaviyo flow screenshots are supplied.',
    assetNotice:
      'This is an unpublished reusable template — not a fabricated client project. Replace the placeholder copy and upload your authentic email screenshots, Klaviyo flow diagrams, and anonymized metrics before publishing.',
    assetChecklist: [
      'Full-length desktop PNG/JPG exports of 2–4 real emails (e.g., Welcome #1, Promotional launch, Newsletter, Post-purchase)',
      'Mobile viewport screenshots (375px wide) of at least 1–2 emails to show responsive layout craft',
      'Anonymized Klaviyo flow canvas screenshots (Welcome, Abandoned Cart, Post-Purchase, or Win-Back) with sensitive emails/revenue redacted if needed',
      'Actual copy excerpts: subject lines, preview text, hero headlines, and CTA buttons',
      'Audience segmentation criteria used (e.g., engaged 90-day subscribers vs. first-time buyers vs. lapsed)',
      'Anonymized campaign performance screenshots (open rate, CTR, placed-order rate, unsubscribe rate — only if approved to share)',
      'Written permission or NDA confirmation for which brand names can be displayed publicly',
    ],
    emailCampaignTypes: [
      'Welcome Flow',
      'Abandoned Cart Flow',
      'Post-Purchase Journey',
      'Customer Win-Back Flow',
      'Seasonal & Launch Campaigns',
      'Editorial Newsletters',
    ],
    lifecycleFlows: [
      {
        id: 'welcome-flow',
        name: 'Welcome Flow',
        objective: 'Introduce the brand warmly, set expectations, and guide new subscribers toward a confident first purchase or action.',
        audience: 'New newsletter or popup sign-ups (suppressed once a purchase is placed).',
        steps: [
          {
            id: 'w1',
            stepLabel: 'Email 1',
            trigger: 'Immediate on signup',
            delay: '0 min',
            subjectLinePlaceholder: '[Add real subject line — brand welcome + offer/value]',
            goal: 'Warm welcome, brand story, clear first step',
            assetSlot: 'Upload desktop + mobile export',
          },
          {
            id: 'w2',
            stepLabel: 'Email 2',
            trigger: 'No purchase yet',
            delay: '+2 days',
            subjectLinePlaceholder: '[Add real subject line — bestseller or education]',
            goal: 'Build trust with product highlights or social proof',
            assetSlot: 'Upload desktop + mobile export',
          },
          {
            id: 'w3',
            stepLabel: 'Email 3',
            trigger: 'No purchase yet',
            delay: '+4 days',
            subjectLinePlaceholder: '[Add real subject line — reminder / objection handling]',
            goal: 'Address hesitation and invite first conversion',
            assetSlot: 'Upload desktop + mobile export',
          },
        ],
      },
      {
        id: 'abandoned-cart',
        name: 'Abandoned Cart Flow',
        objective: 'Recover high-intent shoppers with helpful, well-timed reminders that preserve brand tone.',
        audience: 'Started checkout / added to cart without completing purchase.',
        steps: [
          {
            id: 'ac1',
            stepLabel: 'Email 1',
            trigger: 'Started checkout',
            delay: '+1–4 hours',
            subjectLinePlaceholder: '[Gentle reminder — dynamic cart block]',
            goal: 'Remind shopper of saved items without pressure',
            assetSlot: 'Upload cart reminder mockup',
          },
          {
            id: 'ac2',
            stepLabel: 'Email 2',
            trigger: 'Still not purchased',
            delay: '+24 hours',
            subjectLinePlaceholder: '[Trust signal, FAQ, or benefit highlight]',
            goal: 'Remove common purchase friction',
            assetSlot: 'Upload follow-up mockup',
          },
          {
            id: 'ac3',
            stepLabel: 'Email 3',
            trigger: 'Conditional split',
            delay: '+48 hours',
            subjectLinePlaceholder: '[Final nudge — incentive only if margin allows]',
            goal: 'Prompt decision cleanly before suppressing',
            assetSlot: 'Upload final nudge mockup',
          },
        ],
      },
      {
        id: 'post-purchase',
        name: 'Post-Purchase Journey',
        objective: 'Turn one-time buyers into informed, satisfied repeat customers.',
        audience: 'Confirmed purchasers split by first-time vs. repeat buyer.',
        steps: [
          {
            id: 'pp1',
            stepLabel: 'Email 1',
            trigger: 'Order placed',
            delay: 'Immediate / +1 day',
            subjectLinePlaceholder: '[Thank you + how to get the most out of your order]',
            goal: 'Reinforce confidence and reduce buyer’s remorse',
            assetSlot: 'Upload onboarding email',
          },
          {
            id: 'pp2',
            stepLabel: 'Email 2',
            trigger: 'Post-delivery',
            delay: '+7–14 days',
            subjectLinePlaceholder: '[Check-in, review request, or companion guide]',
            goal: 'Gather feedback and deepen brand relationship',
            assetSlot: 'Upload check-in email',
          },
        ],
      },
      {
        id: 'win-back',
        name: 'Customer Win-Back Flow',
        objective: 'Thoughtfully re-engage lapsed customers and keep email list health clean.',
        audience: 'Previous buyers with no order in 60–120+ days (brand-dependent).',
        steps: [
          {
            id: 'wb1',
            stepLabel: 'Email 1',
            trigger: 'Inactivity threshold',
            delay: 'Day 0',
            subjectLinePlaceholder: '[Warm re-introduction + what’s new]',
            goal: 'Reconnect with fresh value before discounting',
            assetSlot: 'Upload win-back email 1',
          },
          {
            id: 'wb2',
            stepLabel: 'Email 2',
            trigger: 'No engagement',
            delay: '+10 days',
            subjectLinePlaceholder: '[Preference check or sunset confirmation]',
            goal: 'Protect deliverability and respect subscriber inbox',
            assetSlot: 'Upload sunset email',
          },
        ],
      },
    ],
    overview:
      'Use this template to document an end-to-end email & lifecycle project — from campaign calendar planning and copywriting through visual email design, Klaviyo setup, segmentation, and honest results.',
    businessObjective:
      '[Insert the real business objective: e.g., improve consistency of promotional sends, build an automated onboarding sequence for new subscribers, or support a seasonal product launch.]',
    audienceProblem:
      '[Insert the subscriber/customer context: e.g., inconsistent brand voice across emails, missing lifecycle automation, or subscribers dropping off after signup without clear product education.]',
    roleDetails: [
      'Campaign calendar planning aligned to launches and seasonal promotions',
      'Email copywriting (subject lines, preview text, body hierarchy, CTAs)',
      'Visual email design translating product/web design-system rules into modular email blocks',
      'Klaviyo campaign scheduling, flow logic, and audience segmentation',
    ],
    insightsAndStrategy: [
      '[Document segmentation choices: why specific cohorts received different messaging or cadences.]',
      '[Explain how conversion-design thinking carried over from product/web UX into email scannability and CTA clarity.]',
      '[Note any A/B tests actually run — e.g., subject line angle, plain-text vs. designed layout, or send time.]',
    ],
    creativeExecution: [
      '[Insert desktop and mobile email previews side-by-side in the frame viewer above.]',
      '[Explain typography, image-to-text ratio, dark-mode considerations, and mobile thumb-friendly CTAs.]',
    ],
    deliverables: [
      'Modular email design system / reusable campaign templates',
      'Complete copywriting docs (subject lines, preview text, body copy)',
      'Configured Klaviyo campaigns and/or automation flow logic',
      'Post-campaign review notes (if available)',
    ],
    outcomesAndLearnings: [
      'No campaign performance metrics are shown in this draft template. Add real, anonymized metrics (open rate, CTR, placed-order rate, unsubscribe rate) only once verified and approved for public sharing.',
    ],
    impactMetrics: [],
    designHighlights: [
      'Desktop and mobile full-length email preview layout.',
      'Interactive lifecycle flow explorer covering Welcome, Abandoned Cart, Post-Purchase, and Win-Back journeys.',
      'Explicit placeholder slots keeping unpublished drafts completely honest.',
    ],
    engineeringHighlights: [
      'HTML/responsive email accessibility and dark-mode safety checklist ready to document.',
    ],
    tags: {
      design: ['Email Design', 'Copywriting', 'Visual Hierarchy', 'Mobile Optimization'],
      engineering: ['Klaviyo Flows', 'Audience Segmentation', 'Responsive Email'],
    },
    problem: '[Replace with the authentic email or retention problem this campaign/program addressed.]',
    userResearch: '[Replace with audience segmentation logic, past send insights, or subscriber feedback.]',
    designSolution: '[Replace with final email layouts, copywriting approach, and flow structure.]',
    engineeringArchitecture: 'Klaviyo campaign/flow configuration, conditional splits, UTM tracking, and deliverability hygiene.',
  },
  {
    id: 'template-ad-creative',
    slug: 'template-ad-creative',
    title: 'Advertising & Creative Campaign Template',
    subtitle: 'Reusable unpublished showcase structure for static paid ads, creative variations, ad copy, and audience messaging.',
    summaryObjective:
      'Ready-to-publish template illustrating how paid creative concepts communicate the offer, speak to distinct audiences, and connect to landing pages.',
    client: 'Unpublished Template (Swap in Real Campaign)',
    relationship: 'Unpublished template',
    role: 'Marketing & Digital Experience Designer',
    year: 'Template · Draft',
    status: 'Unpublished draft — awaiting real assets',
    category: 'Advertising & Creative',
    journeyStages: ['Attract', 'Convert'],
    disciplines: ['Paid Social Ads', 'Ad Copywriting', 'Creative Strategy', 'Static Variations'],
    featured: false,
    isTemplate: true,
    templateType: 'ad-creative',
    heroImage: '/images/journey-attract.jpg',
    heroCaption: 'Placeholder artwork until genuine static ad exports and approved campaign metrics are added.',
    assetNotice:
      'This is an unpublished reusable template — not a fabricated client project. Replace every placeholder card below with your real exported ad creatives, actual copy variations, and approved performance notes before publishing.',
    assetChecklist: [
      'High-resolution exports of real static advertisements (1:1 feed, 4:5 Instagram/Meta portrait, 9:16 Stories/Reels, and landscape banners if applicable)',
      '2–3 creative variations tested side-by-side (e.g., benefit-led vs. problem-led vs. social-proof-led)',
      'Exact ad copy used: primary text, headline, description, and CTA button',
      'Target audience segment or awareness stage for each concept (cold awareness vs. warm retargeting)',
      'Screenshot of the matching landing page or product page so reviewers can see full-funnel message match',
      'Optional approved performance screenshots (CTR, CPC, thumbstop rate, or conversion notes — omit if unavailable or confidential)',
    ],
    adConcepts: [
      {
        id: 'ad-var-1',
        format: '4:5 Static Feed Ad (1080 × 1350)',
        angle: 'Concept A — Clear Problem & Solution Hook',
        audience: 'Cold awareness audience discovering the brand for the first time.',
        offerPlaceholder: '[Insert real offer or core value proposition]',
        headlinePlaceholder: '[Add concise 4–7 word headline]',
        primaryTextPlaceholder: '[Add actual opening line + supporting benefit + clear next step.]',
        ctaLabel: 'Learn More / Shop Now',
        visualDirection: 'Drop real ad creative export here showing high-contrast hook and immediate product clarity.',
        performanceSlot: 'Add verified CTR / notes if approved (leave blank if unavailable)',
      },
      {
        id: 'ad-var-2',
        format: '1:1 Square Static Ad (1080 × 1080)',
        angle: 'Concept B — Product Benefit / Visual Proof',
        audience: 'Mid-funnel shoppers comparing alternatives.',
        offerPlaceholder: '[Insert real comparison, feature highlight, or bundle offer]',
        headlinePlaceholder: '[Add benefit-driven headline]',
        primaryTextPlaceholder: '[Explain one specific reason the product solves their pain point better.]',
        ctaLabel: 'Explore Collection',
        visualDirection: 'Drop real visual comparison, feature callout, or clean editorial product ad here.',
        performanceSlot: 'Add verified CTR / notes if approved (leave blank if unavailable)',
      },
      {
        id: 'ad-var-3',
        format: '9:16 Story / Vertical Ad (1080 × 1920)',
        angle: 'Concept C — Retargeting / Gentle Reminder',
        audience: 'Warm visitors who viewed a product or abandoned cart.',
        offerPlaceholder: '[Insert real reassurance, review angle, or seasonal promotion]',
        headlinePlaceholder: '[Add conversational reminder headline]',
        primaryTextPlaceholder: '[Speak directly to warm intent with low friction and clear message match to checkout.]',
        ctaLabel: 'Finish Your Order',
        visualDirection: 'Drop real vertical ad export keeping key text inside safe UI zones.',
        performanceSlot: 'Add verified CTR / notes if approved (leave blank if unavailable)',
      },
    ],
    overview:
      'Use this template to showcase paid social, display, or promotional advertising campaigns — focusing on creative intent, copy angle, audience match, and how each ad connects smoothly to its landing page.',
    businessObjective:
      '[Insert the real campaign objective: e.g., drive qualified traffic to a launch landing page, promote a seasonal offer, or test which creative message resonates best with a new audience.]',
    audienceProblem:
      '[Describe who saw these ads, what problem or desire motivated them, and what made them pause while scrolling.]',
    roleDetails: [
      'Creative concept ideation and messaging angle breakdown',
      'Static ad layout and multi-format resizing (1:1, 4:5, 9:16)',
      'Ad headline, primary copy, and CTA alignment',
      'Coordinating visual and copy consistency with the destination landing page',
    ],
    insightsAndStrategy: [
      '[Explain why you tested multiple angles rather than a single polished ad.]',
      '[Note how headline, offer, and imagery worked together to make the promise clear in under two seconds.]',
      '[Highlight how landing page message match prevented drop-off after the click.]',
    ],
    creativeExecution: [
      '[Swap each placeholder ad card above with real exported creatives and final copy.]',
      '[Keep text readable on small phone screens with strong contrast and clear safe margins.]',
    ],
    deliverables: [
      'Multi-format static ad suite (1:1, 4:5, 9:16)',
      'Messaging matrix covering headlines, hooks, and CTAs',
      'Matching landing page message-match summary',
    ],
    outcomesAndLearnings: [
      'No campaign performance metrics are shown in this draft template. Add real, anonymized results (CTR, CPC, landing-page conversion, or qualitative learnings) only once verified.',
    ],
    impactMetrics: [],
    designHighlights: [
      'Side-by-side creative variation structure showing Format, Angle, Audience, Offer, Copy, and CTA.',
      'Built to highlight full-funnel consistency from ad impression to landing page.',
    ],
    engineeringHighlights: [],
    tags: {
      design: ['Ad Creative', 'Copywriting', 'Campaign Concepts', 'Visual Communication'],
      engineering: ['Landing Page Match', 'Creative Sizing'],
    },
    problem: '[Replace with the authentic acquisition or promotional goal this campaign addressed.]',
    userResearch: '[Replace with audience insights, creative hooks tested, or competitive inspiration.]',
    designSolution: '[Replace with exported ad variations and landing page alignment details.]',
    engineeringArchitecture: 'Optional: UTM tagging, ad-to-landing-page speed check, and tracking setup.',
  },
];

export const TESTIMONIALS: Testimonial[] = [];

export const SCOPE_OPTIONS: ScopeOption[] = [];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'exp-endurance',
    year: '2026 – Present',
    title: 'Email & CRM Marketing Designer',
    role: 'Email & CRM Marketing Designer',
    organization: 'Endurance Wellness',
    engagementType: 'Employed · Wellness / Consumer Health',
    description:
      'Owning email marketing end to end — copywriting, visual design, and scheduling — for lifecycle, promotional, and newsletter campaigns.',
    lensType: 'fused',
    highlights: [
      'Planned campaign calendars aligned to product launches and promotions.',
      'Applied conversion-design thinking from product onboarding flows to email hierarchy and CTAs.',
      'Extended design-system visual consistency and brand voice into customer email touchpoints.',
    ],
  },
  {
    id: 'exp-westminster',
    year: 'Jan 2025 – Nov 2025',
    title: 'UX/UI Designer',
    role: 'UX/UI Designer',
    organization: 'Westminster Consultancy',
    engagementType: 'Contract · FinTech, Mobile & Web Apps',
    description:
      'Owned end-to-end UX across a four-product fintech and property ecosystem — Ayuuto (savings-circle OS), Ayuuto Wallet & Agents (multi-rail payments), PlotPay (shared bills), and Westminster Tenants.',
    lensType: 'design',
    highlights: [
      'Designed role-aware journeys for member, treasurer, admin, agent, and sponsor surfaces.',
      'Facilitated problem framing, rapid prototyping, and iterative usability reviews.',
      'Unified four separate products under a shared visual design system in Figma.',
    ],
  },
  {
    id: 'exp-worklin',
    year: 'Sep 2023 – Jan 2025',
    title: 'Product Designer',
    role: 'Product Designer',
    organization: 'Sauti AI (now Worklin)',
    engagementType: 'Remote · AI Agents for Retail & E-commerce',
    description:
      'Worked across product design, growth, and engineering for an AI-agent platform serving retail and e-commerce teams.',
    lensType: 'fused',
    highlights: [
      'Ran design sprints, prototyping, and usability testing across AI-agent workflows.',
      'Maintained the shared design system alongside frontend, ML, and backend teams.',
      'Designed landing pages, eBooks, lead magnets, and investor/sales pitch decks.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'edu-gomycode',
    year: '2026',
    institution: 'GOMYCODE',
    degree: 'Software Development',
    description:
      'Core programming fundamentals, responsive web development, debugging, data handling, Git and version control, and framework-based application building.',
  },
  {
    id: 'edu-google-ga',
    year: '2025',
    institution: 'Google',
    degree: 'Google Analytics Certification',
    description:
      'Measuring website traffic, user journeys, campaign attribution, and conversion behavior to ground design decisions in real data.',
  },
  {
    id: 'edu-google-ux',
    year: '2023',
    institution: 'Google',
    degree: 'Google UX Design Certificate',
    description:
      'User research, wireframing, prototyping, visual design, usability testing, accessible color contrast, and consistent design systems.',
  },
  {
    id: 'edu-figma',
    year: '2023',
    institution: 'Certification',
    degree: 'Prototyping with Figma',
    description: 'Interactive component variants, responsive auto-layout, and testable prototype flows.',
  },
  {
    id: 'edu-prompt',
    year: '2023',
    institution: 'Certification',
    degree: 'Prompt Engineering for Generative AI — Advanced',
    description: 'Structured prompting workflows supporting ideation, research synthesis, and product design.',
  },
];

export const LANGUAGES = [
  { id: 'lang-1', name: 'English', level: 'Fluent / Native' },
  { id: 'lang-2', name: 'Kiswahili', level: 'Fluent / Native' },
  { id: 'lang-3', name: 'French', level: 'Conversational' },
];

export const SUGGESTED_AI_PROMPTS = [
  'How does Mitchella approach the Attract → Convert → Retain journey?',
  'Tell me about Mitchella’s role on Worklin (Sauti AI).',
  'What kind of projects are SOL, ChickMagnet, and Monsiel?',
  'What tools does Mitchella use for email marketing and web design?',
];
