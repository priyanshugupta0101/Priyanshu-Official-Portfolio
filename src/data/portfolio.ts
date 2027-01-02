import previewDaymit from '../assets/images/preview_daymit_1798886024030.jpg';
import previewCuteQrStamp from '../assets/images/preview_cute_qr_stamp_1798886023147.jpg';
import previewCampusRelay from '../assets/images/preview_campus_relay_1798886024424.jpg';
import previewEventQrCheckin from '../assets/images/preview_event_qr_checkin_1798886024468.jpg';
import previewObjectDetector from '../assets/images/preview_object_detector_1798886026151.jpg';
import previewStationeryCopy from '../assets/images/preview_stationery_copy_1798886026014.jpg';
import previewItAdda from '../assets/images/preview_it_adda_1798886040066.jpg';
import previewBookstore from '../assets/images/preview_bookstore_1798886040850.jpg';
import previewMediaAgency from '../assets/images/preview_media_agency_1798886041052.jpg';
import previewDeskbot from '../assets/images/preview_deskbot_1798886040970.jpg';
import previewPowerGrid from '../assets/images/preview_power_grid_1798886040664.jpg';
import previewWebDev from '../assets/images/preview_web_dev_1798886039768.jpg';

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
  whatsappUrl: 'https://wa.me/917304180637',
  githubUrl: 'https://github.com/priyanshugupta0101',
  linkedinUrl: 'https://www.linkedin.com/in/priyanshugupta0101',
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
    label: 'Books Sold via Priyanshu Bookstore',
  },
  {
    value: '12 Items',
    label: 'Platforms, Projects & Client Services',
  },
] as const;

export type ProjectCategory = 'all' | 'web' | 'hardware';
export type ProjectKind = 'platform' | 'project' | 'service' | 'client-service';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  kind: ProjectKind;
  kindLabel: 'Platform' | 'Project' | 'Service' | 'Client Service';
  categoryLabel: string;
  stackLabel: string;
  summary: string;
  highlights: string[];
  workflow: string[];
  previewImage: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  availabilityNote?: string;
  featured?: boolean;
  statusNote?: string;
  schematic: 'itadda' | 'print' | 'books' | 'deskbot' | 'ecommerce' | 'grid';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'daymit',
    index: '01',
    title: 'Daymit',
    subtitle: 'Daily Productivity & Routine Platform',
    category: 'web',
    kind: 'platform',
    kindLabel: 'Platform',
    categoryLabel: 'Launched Platform',
    stackLabel: 'Web App · Modern UI · Daily Workflows',
    summary:
      'A personal daily planning and routine platform designed for clean day-to-day focus, timeline tracking, and streak consistency — actively developed and recently launched.',
    highlights: [
      'Clean dark-first timeline layout for organizing daily goals and tasks',
      'Visual progress tracking and consistency streaks to maintain momentum',
      'Designed for fast desktop and mobile check-ins throughout the day',
      'Actively maintained with ongoing feature updates on GitHub',
    ],
    workflow: [
      'Map out daily blocks, goals, and key priorities',
      'Track completion streaks across the day without clutter',
      'Iterate continuously based on real user feedback',
    ],
    previewImage: previewDaymit,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Live link & source listed on GitHub',
    featured: true,
    schematic: 'itadda',
  },
  {
    id: 'cute-qr-stamp',
    index: '02',
    title: 'Cute QR Stamp',
    subtitle: 'Custom Styled QR Stamp Maker for Everyone',
    category: 'web',
    kind: 'platform',
    kindLabel: 'Platform',
    categoryLabel: 'Open Platform',
    stackLabel: 'Web App · QR Styling · Exportable Graphics',
    summary:
      'An open, playful QR stamp platform that lets anyone turn plain QR links into stylish, customized stamp badges ready for shops, creators, packaging, and sharing.',
    highlights: [
      'Open-access generator built for everyday creators, students, and small brands',
      'Customize QR colors, rounded corners, icons, and decorative stamp frames',
      'Instant preview and ready-to-share digital stamp outputs',
      'Designed to make QR codes feel memorable instead of generic black squares',
    ],
    workflow: [
      'Enter any URL, payment link, or contact destination',
      'Pick stamp shape, palette, icon badge, and styling',
      'Export crisp scannable stamp artwork for print or digital use',
    ],
    previewImage: previewCuteQrStamp,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Live link & source listed on GitHub',
    featured: true,
    schematic: 'print',
  },
  {
    id: 'it-adda',
    index: '03',
    title: 'IT-ADDA (NexusIT)',
    subtitle: 'Student Community & Academic Resource Hub',
    category: 'web',
    kind: 'platform',
    kindLabel: 'Platform',
    categoryLabel: 'Student Platform',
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
    previewImage: previewItAdda,
    liveUrl: 'https://itadda.vercel.app',
    liveLabel: 'Visit itadda.vercel.app',
    githubUrl: PROFILE.githubUrl,
    featured: true,
    schematic: 'itadda',
  },
  {
    id: 'stationery-copy',
    index: '04',
    title: 'Stationery Copy',
    subtitle: 'QR-Based Smart Print Queue for Client Shops',
    category: 'web',
    kind: 'client-service',
    kindLabel: 'Client Service',
    categoryLabel: 'Client Print Workflow',
    stackLabel: 'QR Workflow · Web App · OTP Print Queue',
    summary:
      'A smart print-kiosk platform and service provided to stationery and copy-shop clients to replace manual pen-drive and chat transfers with a connected customer and owner queue.',
    highlights: [
      'Customers scan the store QR code and upload documents directly from their phone',
      'Configurable print settings generate a unique 4-digit OTP for each order',
      'Shop owner enters the OTP on the terminal to release printing immediately',
      'Digital receipt displays store payment QR for faster counter checkout',
    ],
    workflow: [
      'Scan Shop QR',
      'Upload File & Choose Print Settings',
      'Issue 4-Digit OTP',
      'Owner Prints & Sends Digital Receipt',
    ],
    previewImage: previewStationeryCopy,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Provided as a client shop service · details on GitHub',
    featured: true,
    schematic: 'print',
  },
  {
    id: 'event-qr-checkin',
    index: '05',
    title: 'Event QR Check-in System',
    subtitle: 'Fast Digital Pass Scanning & Entry Service',
    category: 'web',
    kind: 'service',
    kindLabel: 'Service',
    categoryLabel: 'Event Service',
    stackLabel: 'QR Scanning · Live Attendance · Entry Desk Web App',
    summary:
      'An end-to-end event check-in service using unique QR passes to speed up attendee verification, eliminate paper lists, and keep organizers updated on live entry counts.',
    highlights: [
      'Mobile-ready QR scanner flow for fast volunteer desk verification',
      'Prevents duplicate check-ins with clear instant validation feedback',
      'Live attendance tracking so event teams monitor turnout in real time',
      'Offered as a turnkey service for college fests, workshops, and meetups',
    ],
    workflow: [
      'Generate unique QR passes for registered attendees',
      'Scan tickets smoothly at event entry desks',
      'Track live check-in totals and prevent duplicate entry',
    ],
    previewImage: previewEventQrCheckin,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Available as an event service · link on GitHub',
    featured: true,
    schematic: 'print',
  },
  {
    id: 'deskbot-arch',
    index: '06',
    title: 'Deskbot / Arch',
    subtitle: 'ESP32 Desktop Companion Robot',
    category: 'hardware',
    kind: 'project',
    kindLabel: 'Project',
    categoryLabel: 'Embedded Hardware',
    stackLabel: 'ESP32 · Arduino IDE · OLED Display · Touch & Buzzer',
    summary:
      'A compact desktop companion robot built around the ESP32 microcontroller, combining an expressive OLED display, capacitive touch interaction, and piezo buzzer feedback with planned web control.',
    highlights: [
      'Compact desktop enclosure powered by ESP32 microcontroller architecture',
      'Expressive OLED screen module for animated states and glance feedback',
      'Integrated touch interaction and audio buzzer alerts',
      'Designed with a future web-based control path',
    ],
    workflow: [
      'Wire ESP32 controller, OLED screen, touch sensor, and buzzer',
      'Program interaction states and display feedback in Arduino IDE',
      'Design modular desktop form factor with future web control',
    ],
    previewImage: previewDeskbot,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Hardware prototype · documentation on GitHub',
    featured: true,
    schematic: 'deskbot',
  },
  {
    id: 'campus-relay',
    index: '07',
    title: 'Campus Relay',
    subtitle: 'Fast Campus Announcements & Update Relay',
    category: 'web',
    kind: 'project',
    kindLabel: 'Project',
    categoryLabel: 'Web Project',
    stackLabel: 'Web App · Real-Time Feeds · Campus Coordination',
    summary:
      'A streamlined campus relay system built to broadcast important college updates, schedules, and notices cleanly without getting buried inside noisy chat threads.',
    highlights: [
      'Structured announcement cards for urgent notices, events, and deadlines',
      'Fast mobile-first layout built for quick student scanning',
      'Helps teams and student groups relay updates consistently',
      'Source repository maintained on GitHub',
    ],
    workflow: [
      'Post structured campus update with priority level',
      'Surface active notices in a clean chronological relay feed',
      'Keep students synced without repetitive message forwards',
    ],
    previewImage: previewCampusRelay,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Live link & source listed on GitHub',
    schematic: 'itadda',
  },
  {
    id: 'object-detector',
    index: '08',
    title: 'Object Detector',
    subtitle: 'Real-Time Computer Vision Detection Build',
    category: 'hardware',
    kind: 'project',
    kindLabel: 'Project',
    categoryLabel: 'AI / Vision Project',
    stackLabel: 'Computer Vision · Python / Web · Live Bounding Boxes',
    summary:
      'A real-time object detection build that identifies and outlines everyday objects through live camera feeds with clear bounding boxes and confidence labels.',
    highlights: [
      'Detects multiple everyday items simultaneously with labeled boxes',
      'Built for low-latency visual feedback on live video streams',
      'Explores practical AI/CV integration beyond static scripts',
      'Repository and demo notes available on GitHub',
    ],
    workflow: [
      'Capture live camera frames and preprocess inputs',
      'Run object detection model for class & box predictions',
      'Overlay clean bounding boxes and confidence readouts live',
    ],
    previewImage: previewObjectDetector,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Source code & notes listed on GitHub',
    schematic: 'grid',
  },
  {
    id: 'priyanshu-bookstore',
    index: '09',
    title: 'Priyanshu Bookstore',
    subtitle: 'Online Store for MHT-CET, JEE & Board Books',
    category: 'web',
    kind: 'platform',
    kindLabel: 'Platform',
    categoryLabel: 'E-Commerce Platform',
    stackLabel: 'E-Commerce Web App · Vercel · Local Distribution',
    summary:
      'Turned a personal collection of competitive exam study material into a full online bookstore covering Physics, Chemistry, Mathematics, modules, and PYQs for MHT-CET, JEE, and Class 11–12 Boards.',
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
    previewImage: previewBookstore,
    liveUrl: 'https://exambookstore.vercel.app',
    liveLabel: 'Visit exambookstore.vercel.app',
    githubUrl: PROFILE.githubUrl,
    schematic: 'books',
  },
  {
    id: 'media-agency',
    index: '10',
    title: 'Media Agency',
    subtitle: 'Brand Creatives, Reels & Social Growth Service',
    category: 'web',
    kind: 'service',
    kindLabel: 'Service',
    categoryLabel: 'Creative Service',
    stackLabel: 'Canva · Social Media Creatives · Client Delivery',
    summary:
      'A creative media service helping local businesses and startups stand out with sharp Instagram posters, promotional campaigns, storefront creatives, and brand visuals.',
    highlights: [
      'Currently serving 10 active clients across media and digital workflows',
      'Designs promotional posters, reel graphics, and e-commerce visuals',
      'Direct client communication and quick turnaround delivery',
      'Paired smoothly with business websites and menu solutions',
    ],
    workflow: [
      'Understand brand tone, audience, and campaign goal',
      'Design cohesive social and promotional creative sets',
      'Deliver final ready-to-post assets with fast iteration',
    ],
    previewImage: previewMediaAgency,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Active agency service serving 10 clients',
    schematic: 'ecommerce',
  },
  {
    id: 'power-grid-sim',
    index: '11',
    title: '220 kV Power Grid Protection',
    subtitle: 'MATLAB Simulink & Repeat Vision — IIT Bombay',
    category: 'hardware',
    kind: 'project',
    kindLabel: 'Project',
    categoryLabel: 'Simulation Project',
    stackLabel: 'MATLAB Simulink · Repeat Vision · 220 kV Protection',
    summary:
      'A one-dimensional power-grid protection simulation built with MATLAB Simulink and IIT Bombay’s Repeat Vision platform, finishing 7th (Top 10) at the Atomic Hackathon Grand Finale.',
    highlights: [
      'Models a simplified 1D power-system setup in MATLAB Simulink',
      'Visualizes component behavior and operating conditions via Repeat Vision',
      'Detects faults on a 220 kV line without tripping neighboring lines',
      'Secured 7th Place (Top 10) at the IIT Bombay Grand Finale',
    ],
    workflow: [
      'Configure transmission line and busbar parameters in Simulink',
      'Run operating-condition scenarios across Repeat Vision',
      'Verify directional fault isolation response cleanly',
    ],
    previewImage: previewPowerGrid,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Built on Repeat Vision platform provided by IIT Bombay',
    schematic: 'grid',
  },
  {
    id: 'web-development-services',
    index: '12',
    title: 'Web Development Services',
    subtitle: 'Custom Websites, E-Commerce & AR/QR Menus',
    category: 'web',
    kind: 'service',
    kindLabel: 'Service',
    categoryLabel: 'Web Service',
    stackLabel: 'Web Development · E-Commerce · AR & QR Menus',
    summary:
      'End-to-end web development services delivered for local businesses, cafes, and restaurants — spanning custom storefronts, responsive websites, table-booking flows, and AR/QR digital menus.',
    highlights: [
      'Product-focused online storefronts built for real small businesses',
      'AR-based virtual menus and QR-code menu systems for hospitality',
      'Table-booking and self-service ordering experiences',
      'End-to-end delivery from layout planning through live launch',
    ],
    workflow: [
      'Gather business catalog, brand visuals, and ordering needs',
      'Design responsive storefront or QR/AR menu experience',
      'Launch, polish with client feedback, and support updates',
    ],
    previewImage: previewWebDev,
    githubUrl: PROFILE.githubUrl,
    statusNote: 'Private client sites available on request',
    schematic: 'ecommerce',
  },
];

// Featured 6 entries released from the Black Hole spiral vault (3 left, 3 right)
export const VAULT_PROJECTS: ProjectItem[] = PROJECTS.filter((p) => p.featured).slice(0, 6);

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
      scope: 'Stationery Copy',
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
