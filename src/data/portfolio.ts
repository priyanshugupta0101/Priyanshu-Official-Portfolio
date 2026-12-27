export const ASSETS = {
  portrait: '/assets/aistudio/file_0000000036c89208a3763b708ea940e7_c623de2a.png',
  resumePdf: '/assets/aistudio/Priyanshu_Ishwarchand_Gupta_Resume_100c43bc.pdf',
} as const;

export const PROFILE = {
  fullName: 'Priyanshu Ishwarchand Gupta',
  shortName: 'Priyanshu Gupta',
  role: 'Information Technology Engineering Student & Agency Founder',
  location: 'Bhayandar East, Mumbai',
  phone: '+91 73041 80637',
  email: 'guptapriyanshu0101@gmail.com',
  githubUrl: 'https://github.com/priyanshugupta0101',
  summary:
    'First-year Information Technology Engineering student at Thakur College of Engineering and Technology, Mumbai, and founder of a media and digital-services agency building websites, e-commerce stores, and AR/QR menu solutions for local businesses. Cleared the online round of the Atomic Hackathon and placed 7th (Top 10) at the IIT Bombay Grand Finale.',
  builderApproach:
    'Combines programming, web technologies, AI-assisted coding, and prompt engineering to turn ideas into working prototypes: breaking product ideas into features, communicating requirements clearly, reviewing generated code, testing, debugging, and refining results. Enjoys building Arduino and ESP32 projects and turning startup ideas into viable products.',
} as const;

export const KEY_METRICS = [
  {
    value: '7th / Top 10',
    label: 'IIT Bombay Atomic Hackathon Finale',
  },
  {
    value: '10 Clients',
    label: 'Active Digital Services Agency',
  },
  {
    value: '25+ Students',
    label: 'Books Sold via Exam Book Store',
  },
  {
    value: '6 Builds',
    label: 'Web, Commerce & Hardware Projects',
  },
] as const;

export type ProjectCategory = 'all' | 'web' | 'hardware';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  stackLabel: string;
  summary: string;
  highlights: string[];
  workflow: string[];
  liveUrl?: string;
  liveLabel?: string;
  availabilityNote?: string;
  featured?: boolean;
  schematic: 'itadda' | 'print' | 'books' | 'deskbot' | 'ecommerce' | 'grid';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'it-adda',
    index: '01',
    title: 'IT-ADDA (NexusIT)',
    subtitle: 'Student Community & Academic Resource Hub',
    category: 'web',
    categoryLabel: 'Web Platform',
    stackLabel: 'Web Technologies · Vercel · Community Systems',
    summary:
      'A class-focused collaboration hub built for first-year IT Engineering students, bringing together student profiles, interactive ID cards, a batch directory, note exchange, campus notices, polls, and a likes-based leaderboard.',
    highlights: [
      'Batch directory and interactive student ID cards for quick peer discovery',
      'Shared academic resource archive and structured note requests',
      'Campus polls and likes-based leaderboard encouraging class participation',
      'Deployed live on Vercel as a unified hub for day-to-day college coordination',
    ],
    workflow: [
      'Identify fragmented class links and notes across chat groups',
      'Structure profiles, resource feeds, polls, and leaderboard flows',
      'Build responsive web interface and deploy continuously on Vercel',
    ],
    liveUrl: 'https://itadda.vercel.app',
    liveLabel: 'Visit itadda.vercel.app',
    featured: true,
    schematic: 'itadda',
  },
  {
    id: 'stationery-print',
    index: '02',
    title: 'Stationery Print Kiosk',
    subtitle: 'QR-Based Smart Print Platform for Stores',
    category: 'web',
    categoryLabel: 'Product Workflow',
    stackLabel: 'QR Workflow · Web App · OTP Print Queue',
    summary:
      'A smart print-kiosk workflow designed for stationery and printing stores to replace manual pen-drive and chat transfers with a connected customer and owner queue.',
    highlights: [
      'Customers scan the store QR code and upload documents from their phone',
      'Configurable print-setting selection generates a unique 4-digit OTP',
      'Store owner enters the OTP on the terminal to release printing immediately',
      'Customer receives a digital receipt displaying the store payment QR',
    ],
    workflow: [
      'Scan Store QR',
      'Upload File & Choose Settings',
      'Issue 4-Digit OTP',
      'Owner Terminal Prints & Sends Receipt',
    ],
    availabilityNote: 'Listed on resume as stationeryprint.vercel.app (deployment offline)',
    schematic: 'print',
  },
  {
    id: 'exam-book-store',
    index: '03',
    title: 'Exam Book Store',
    subtitle: 'Used Books Online Store for MHT-CET, JEE & Boards',
    category: 'web',
    categoryLabel: 'E-Commerce',
    stackLabel: 'E-Commerce Web App · Vercel · Local Distribution',
    summary:
      'After completing competitive exams, turned a personal stack of study material into a full online bookstore covering Physics, Chemistry, Mathematics, modules, and PYQs for MHT-CET, JEE, and Class 11–12 Boards.',
    highlights: [
      'Structured listings for Physics, Chemistry, Math modules, and past-year papers',
      'Shared directly across student class groups for frictionless discovery',
      'Sold books directly to 25+ students across Mumbai',
      'Live storefront running on Vercel',
    ],
    workflow: [
      'Catalog competitive exam books and condition details',
      'Launch clean browse-and-order storefront on Vercel',
      'Distribute through student groups and fulfill 25+ orders',
    ],
    liveUrl: 'https://exambookstore.vercel.app',
    liveLabel: 'Visit exambookstore.vercel.app',
    schematic: 'books',
  },
  {
    id: 'deskbot-arch',
    index: '04',
    title: 'Deskbot / Arch',
    subtitle: 'ESP32 Desktop Robot Concept',
    category: 'hardware',
    categoryLabel: 'Embedded Hardware',
    stackLabel: 'ESP32 · Arduino IDE · OLED Display · Touch & Buzzer',
    summary:
      'A compact desktop companion robot concept built around the ESP32 microcontroller, combining an expressive OLED display, capacitive touch interaction, and piezo buzzer feedback with planned web control.',
    highlights: [
      'Compact desktop enclosure powered by ESP32 microcontroller architecture',
      'Expressive OLED screen module for animated states and quick glance feedback',
      'Integrated touch interaction and audio buzzer alerts',
      'Planned web-based control interface for future connected iterations',
    ],
    workflow: [
      'Wire ESP32 controller, OLED screen, touch sensor, and buzzer',
      'Program interaction states and display feedback in Arduino IDE',
      'Design modular desktop form factor with future web control path',
    ],
    availabilityNote: 'Hardware prototype concept documented in project drive folder',
    schematic: 'deskbot',
  },
  {
    id: 'ecommerce-stores',
    index: '05',
    title: 'Local Business Storefronts',
    subtitle: 'Client Websites & AR / QR Digital Menus',
    category: 'web',
    categoryLabel: 'Client Work',
    stackLabel: 'Web Development · E-Commerce · AR & QR Menus',
    summary:
      'Custom e-commerce storefronts and hospitality digital solutions delivered through the digital-services agency, helping local businesses establish online catalogs and restaurants adopt QR/AR self-service.',
    highlights: [
      'Product-focused online storefronts tailored for small and local businesses',
      'AR-based virtual menus and QR-code menu systems for cafes and restaurants',
      'Table-booking and table-wise self-service kiosk solutions',
      'Paired with Instagram posters and promotional graphics created in Canva',
    ],
    workflow: [
      'Gather business catalog, brand visuals, and ordering requirements',
      'Design storefront or QR/AR menu experience with mobile-first clarity',
      'Deliver, refine with client feedback, and support ongoing creatives',
    ],
    availabilityNote: 'Private client links omitted as storefronts are built for business use',
    schematic: 'ecommerce',
  },
  {
    id: 'power-grid-sim',
    index: '06',
    title: '1D Power Grid Simulation',
    subtitle: 'MATLAB Simulink & Repeat Vision — IIT Bombay',
    category: 'hardware',
    categoryLabel: 'Simulation',
    stackLabel: 'MATLAB Simulink · Repeat Vision · 220 kV Protection',
    summary:
      'A one-dimensional power-grid simulation built with MATLAB Simulink and the Repeat Vision platform provided by IIT Bombay, exploring system behavior and operating interactions across grid components.',
    highlights: [
      'Models a simplified 1D power-system setup in MATLAB Simulink',
      'Visualizes component behavior and operating conditions via Repeat Vision',
      'Connected directly to the Atomic Hackathon nuclear energy and smart-grid theme',
      'Informed fault-isolation logic for a 220 kV transmission-line protection concept',
    ],
    workflow: [
      'Configure transmission line and busbar parameters in Simulink',
      'Run operating-condition scenarios across Repeat Vision visualization',
      'Verify directional fault response without tripping neighboring lines',
    ],
    availabilityNote: 'Built on Repeat Vision platform provided by IIT Bombay',
    schematic: 'grid',
  },
];

export interface ExperienceRole {
  title: string;
  scope: string;
  description: string;
}

export const EXPERIENCE = {
  role: 'Founder / Operator',
  organization: 'Digital Services Agency',
  period: '2024 – Present',
  overview:
    'Founded and operate a media and digital-services agency managing client acquisition, communication, and end-to-end delivery. Currently serving 10 clients across web development, graphic design for e-commerce stores, and digital solutions for cafes and restaurants.',
  tracks: [
    {
      title: 'Web Developer',
      scope: 'Business Solutions',
      description: 'Develop websites and e-commerce storefronts for local businesses.',
    },
    {
      title: 'AR & QR Menu Solutions',
      scope: 'Hospitality',
      description:
        'Provide cafes and restaurants with AR-based virtual menus, QR-code menu systems, table-booking functionality, and table-wise self-service kiosk solutions.',
    },
    {
      title: 'Product Development',
      scope: 'Stationery Print',
      description:
        'Built a QR-based print kiosk workflow simplifying customer document submission, print-setting selection, and print-job handling across a connected customer and owner interface.',
    },
    {
      title: 'Graphic Designer',
      scope: 'Social Media & Business Creatives',
      description:
        'Design Instagram posters, promotional graphics, and store creatives in Canva for social media promotion and digital storefronts.',
    },
  ] as ExperienceRole[],
} as const;

export const EDUCATION = [
  {
    institution: 'Thakur College of Engineering and Technology, Mumbai',
    program: 'B.E., Information Technology',
    status: 'Pursuing · 1st Year',
    location: 'Mumbai',
  },
  {
    institution: 'SVP Junior College of Science and Commerce',
    program: 'H.S.C. (Maharashtra State Board)',
    status: '66.66% · Passed',
    location: 'Maharashtra',
  },
  {
    institution: 'The Saraswati Vidyalaya',
    program: 'S.S.C.',
    status: '83% · Passed',
    location: 'Maharashtra',
  },
] as const;

export const ACHIEVEMENT = {
  event: 'Atomic Hackathon · IIT Bombay',
  rank: '7th Place (Top 10)',
  detail:
    'Cleared the online round and secured 7th place among the Top 10 teams at the Grand Finale. The hackathon focused on nuclear energy and smart grids, where the team worked on a protection system for a 220 kV transmission line that detects faults on that line without tripping for faults elsewhere.',
} as const;

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['C', 'C++', 'Java', 'JavaScript', 'Python', 'HTML', 'CSS'],
  },
  {
    id: 'web',
    label: 'Web & Backend',
    items: [
      'Web development fundamentals',
      'Supabase',
      'AI-assisted database workflows',
      'Data organization',
      'Application backends',
      'Product prototyping',
      'UI refinement',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    items: [
      'VS Code',
      'Replit',
      'Lovable',
      'OnSpace AI',
      'Google AI Studio',
      'GitHub',
      'Vercel',
      'Canva',
      'Arduino IDE',
      'ESP32',
      'Excel',
      'MATLAB Simulink',
      'Repeat Vision',
    ],
  },
  {
    id: 'ai',
    label: 'AI & Research',
    items: [
      'Prompt engineering',
      'ChatGPT',
      'Claude',
      'Perplexity',
      'AI-assisted coding and debugging',
      'Iterative testing',
    ],
  },
  {
    id: 'hardware',
    label: 'Hardware',
    items: ['ESP32', 'Arduino IDE', 'Microcontrollers', 'OLED displays & sensors'],
  },
  {
    id: 'soft',
    label: 'Soft Skills',
    items: [
      'Communication and client handling',
      'Quick learning and adaptability',
      'Team building and leadership',
      'Hard work and smart work',
      'Problem solving and debugging mindset',
      'Creativity and design thinking',
      'Entrepreneurial initiative',
      'Time management and ownership',
    ],
  },
];
