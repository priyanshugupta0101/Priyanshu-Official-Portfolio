import previewDaymit from '../assets/images/live_daymit.png';
import previewCuteQrStamp from '../assets/images/live_cute_qr_stamp.png';
import previewCampusRelay from '../assets/images/live_campus_relay.png';
import previewEventQrCheckin from '../assets/images/live_event_qr_checkin.png';
import previewObjectDetector from '../assets/images/live_object_detector.png';
import previewStationeryCopy from '../assets/images/live_stationery_copy.png';
import previewItAdda from '../assets/images/live_it_adda.png';
import previewBookstore from '../assets/images/live_bookstore.png';
import previewMediaAgency from '../assets/images/preview_media_agency_1798886041052.jpg';
import previewDeskbot from '../assets/images/preview_deskbot_1798886040970.jpg';
import previewPowerGrid from '../assets/images/preview_power_grid_1798886040664.jpg';
import previewWebDev from '../assets/images/live_medical_clinic.png';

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

export interface TechStackGroup {
  layer: string;
  items: string[];
}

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
  targetUsers: string[];
  techStack: TechStackGroup[];
  highlights: string[];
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
    stackLabel: 'React · TypeScript · Express · Firebase',
    summary:
      'A dark, minimal daily task tracker for 2027 where completing tasks fills a GitHub-style yearly consistency grid and builds visible streaks.',
    targetUsers: [
      'Students, developers, and makers tracking daily habits and consistency',
      'Designed for private browser-first check-ins with zero setup friction',
      'Supports multiple visual themes and instant monthly progress summaries',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
      { layer: 'Backend', items: ['Node.js', 'Express'] },
      { layer: 'Database', items: ['Firebase', 'Browser LocalStorage'] },
      { layer: 'Hosting', items: ['Vercel', 'Vercel Analytics'] },
    ],
    highlights: [
      '2027 yearly consistency grid darkened as daily tasks complete',
      'Live streak tracking, full-day counters, and monthly averages',
      'Theme switcher with fast private browser storage',
    ],
    previewImage: previewDaymit,
    liveUrl: 'https://daymit.vercel.app',
    liveLabel: 'Visit daymit.vercel.app',
    githubUrl: 'https://github.com/priyanshugupta0101/DayMit',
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
    stackLabel: 'React · TypeScript · Express · QRCode',
    summary:
      'Turn any link, social handle, or Wi-Fi note into a custom scannable postage-stamp QR code with your own image, chunky dots, and caption.',
    targetUsers: [
      'Small businesses, creators, students, and anyone sharing QR links',
      'Open-access tool requiring no login or design software',
      'Produces print-ready and social-ready stamps in seconds',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
      { layer: 'Backend', items: ['Node.js', 'Express'] },
      { layer: 'Graphics', items: ['qrcode', 'HTML5 Canvas Export'] },
      { layer: 'Hosting', items: ['Vercel', 'Vercel Analytics'] },
    ],
    highlights: [
      'Drop or paste any photo inside a decorative stamp QR frame',
      'Customizable dot size, captions, price tags, and Wi-Fi links',
      'Photo-safe error correction with instant image download',
    ],
    previewImage: previewCuteQrStamp,
    liveUrl: 'https://thecuteqrstamp.vercel.app',
    liveLabel: 'Visit thecuteqrstamp.vercel.app',
    githubUrl: 'https://github.com/priyanshugupta0101/The-Cute-Qr-Stamp-',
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
    stackLabel: 'React · Three.js · Express · Firebase',
    summary:
      'A class collaboration hub for IT Engineering students combining student profiles, batch directory, shared notes, campus polls, and a leaderboard.',
    targetUsers: [
      'First-year IT Engineering classmates coordinating notes and updates',
      'Replaces scattered WhatsApp links with one structured academic hub',
      'Encourages peer participation through campus polls and aura rankings',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Motion'] },
      { layer: 'Backend', items: ['Node.js', 'Express', 'Multer'] },
      { layer: 'Database', items: ['Firebase Firestore', 'Firebase Auth'] },
      { layer: 'Hosting', items: ['Vercel', 'Vercel Analytics'] },
    ],
    highlights: [
      'Batch directory with interactive student ID cards',
      'Shared academic notes, PYQs, and campus noticeboard',
      'Live study-mood polls and likes-based student leaderboard',
    ],
    previewImage: previewItAdda,
    liveUrl: 'https://itadda.vercel.app',
    liveLabel: 'Visit itadda.vercel.app',
    githubUrl: 'https://github.com/priyanshugupta0101/IT-ADDA',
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
    stackLabel: 'React · Express · PostgreSQL · Drizzle ORM',
    summary:
      'A QR-based print kiosk system for stationery shops that replaces pen drives and chat transfers with instant phone uploads and a 4-digit OTP queue.',
    targetUsers: [
      'Local stationery and photocopy shop owners handling daily student queues',
      'Students printing PDFs, Word files, and notes directly from mobile',
      'Cuts counter wait time and protects customer file privacy',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'] },
      { layer: 'Backend', items: ['Node.js', 'Express', 'Multer', 'PDF.js / pdf-lib', 'qrcode'] },
      { layer: 'Database', items: ['PostgreSQL', 'Drizzle ORM', 'Firebase'] },
      { layer: 'Hosting', items: ['Vercel'] },
    ],
    highlights: [
      'Customers scan store QR and upload files up to 50 MB',
      'Generates a unique 4-digit OTP to release print jobs securely',
      'Connected customer upload view and shop counter desk',
    ],
    previewImage: previewStationeryCopy,
    liveUrl: 'https://stationaryprint.vercel.app',
    liveLabel: 'Visit stationaryprint.vercel.app',
    githubUrl: 'https://github.com/priyanshugupta0101/Stationary-Print-Kiosk',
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
    stackLabel: 'React · Express · Firebase · Nodemailer',
    summary:
      'A two-panel QR check-in and attendance platform built for E-Summit 2027 with PIN-protected desks, branded pass emails, and live spreadsheet sync.',
    targetUsers: [
      'College fest committees, hackathon organizers, and event volunteers',
      'Separates Team Member desk scanning from Super Admin oversight',
      'Eliminates paper lists and prevents duplicate pass check-ins',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'jsQR'] },
      { layer: 'Backend', items: ['Node.js', 'Express', 'Nodemailer', 'qrcode'] },
      { layer: 'Database', items: ['Firebase Firestore', 'Google Sheets / Excel (xlsx)'] },
      { layer: 'Hosting', items: ['Vercel'] },
    ],
    highlights: [
      '4-digit PIN access for registration desk and admin panels',
      'Automated branded QR pass emails with live camera scanning',
      'Real-time Google Sheets and Excel attendance synchronization',
    ],
    previewImage: previewEventQrCheckin,
    liveUrl: 'https://eventcampusgate.vercel.app',
    liveLabel: 'Visit eventcampusgate.vercel.app',
    githubUrl: 'https://github.com/priyanshugupta0101/Event-Campus-Gate',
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
    stackLabel: 'ESP32 · Arduino IDE · C/C++ · OLED',
    summary:
      'A compact desktop companion robot powered by ESP32 with an expressive OLED face, capacitive touch input, and piezo buzzer feedback.',
    targetUsers: [
      'Makers, students, and desk-setup enthusiasts interested in robotics',
      'Built as a hands-on microcontroller and embedded-systems prototype',
      'Architected for future wireless web-based control',
    ],
    techStack: [
      { layer: 'Hardware', items: ['ESP32 Microcontroller', 'Capacitive Touch Sensor', 'Piezo Buzzer'] },
      { layer: 'Display', items: ['OLED Screen Module'] },
      { layer: 'Firmware', items: ['C / C++', 'Arduino IDE'] },
      { layer: 'Planned', items: ['Web Control Dashboard'] },
    ],
    highlights: [
      'Expressive animated OLED states for glanceable desk feedback',
      'Touch interaction paired with responsive audio buzzer alerts',
      'Compact modular hardware build with upgrade path to web control',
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
    subtitle: 'Campus Peer-to-Peer Student Exchange',
    category: 'web',
    kind: 'platform',
    kindLabel: 'Platform',
    categoryLabel: 'Student Platform',
    stackLabel: 'React · TypeScript · Express · Firebase',
    summary:
      'A campus marketplace connecting students to buy, sell, and pass along textbooks, electronics, cycles, and everyday essentials directly inside college.',
    targetUsers: [
      'College students buying affordable textbooks, gear, and dorm items',
      'Graduating seniors passing on essentials safely within campus',
      'Built around trusted peer-to-peer handoffs and direct chat',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
      { layer: 'Backend', items: ['Node.js', 'Express'] },
      { layer: 'Database', items: ['Firebase Firestore', 'Firebase Auth'] },
      { layer: 'Hosting', items: ['Vercel'] },
    ],
    highlights: [
      'Category browsing across books, electronics, apparel, and cycles',
      'Saved items, sold-status toggle, and clean search filters',
      'Integrated student accounts and built-in chat',
    ],
    previewImage: previewCampusRelay,
    liveUrl: 'https://campussrelay.vercel.app/',
    liveLabel: 'Visit campussrelay.vercel.app',
    githubUrl: 'https://github.com/priyanshugupta0101/campusrelay',
    schematic: 'itadda',
  },
  {
    id: 'object-detector',
    index: '08',
    title: 'BoxSight Object Detector',
    subtitle: 'Live Camera Object & Face Detector',
    category: 'hardware',
    kind: 'project',
    kindLabel: 'Project',
    categoryLabel: 'AI / Vision Project',
    stackLabel: 'React · MediaPipe · TypeScript · Python',
    summary:
      'A browser-based camera object and face detector (BoxSight) that identifies and highlights objects in real time straight from your device webcam.',
    targetUsers: [
      'Students and developers exploring real-time computer vision in the browser',
      'Requires zero installation — works directly from any webcam browser',
      'Lightweight demo hosted openly on GitHub Pages',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
      { layer: 'AI / Vision', items: ['MediaPipe Tasks Vision', 'Webcam MediaStream API'] },
      { layer: 'Backend / Scripts', items: ['Python', 'Node.js', 'Express'] },
      { layer: 'Hosting', items: ['GitHub Pages'] },
    ],
    highlights: [
      'One-tap live camera start with real-time bounding boxes',
      'Detects both everyday objects and faces directly on screen',
      'Fast client-side inference with clean minimal interface',
    ],
    previewImage: previewObjectDetector,
    liveUrl: 'https://priyanshugupta0101.github.io/Object-Detector/',
    liveLabel: 'Visit BoxSight Live',
    githubUrl: 'https://github.com/priyanshugupta0101/Object-Detector',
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
    stackLabel: 'E-Commerce Web App · Vercel · WhatsApp Orders',
    summary:
      'An online storefront offering affordable used and new books, modules, and PYQs for MHT-CET, JEE, and Class 11–12 Boards — sold directly to 25+ students.',
    targetUsers: [
      'MHT-CET, JEE, and HSC Board students looking for affordable study material',
      'Streamlines book discovery across Mumbai student WhatsApp groups',
      'Direct order tracking and instant WhatsApp inquiry flow',
    ],
    techStack: [
      { layer: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Responsive Storefront UI'] },
      { layer: 'Features', items: ['Catalog Search', 'Wishlist', 'Cart & Order Tracking'] },
      { layer: 'Checkout', items: ['WhatsApp Direct Ordering'] },
      { layer: 'Hosting', items: ['Vercel'] },
    ],
    highlights: [
      'Structured listings across Physics, Chemistry, Math, and PYQs',
      'Fast exam-tag search (HC Verma, NCERT, RD Sharma, Modules)',
      'Fulfilled orders directly to 25+ local students',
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
    stackLabel: 'Canva · Brand Design · Social Creatives',
    summary:
      'A digital media service crafting Instagram posters, promotional campaigns, and storefront visuals for local businesses — currently serving 10 active clients.',
    targetUsers: [
      'Local retail shops, cafes, and growing startups building an online presence',
      'Delivers consistent social posts without hiring an in-house designer',
      'Pairs smoothly with custom websites and digital menu builds',
    ],
    techStack: [
      { layer: 'Design', items: ['Canva', 'Brand Kits', 'Typography Systems'] },
      { layer: 'Formats', items: ['Instagram Posters', 'Reel Graphics', 'E-Commerce Banners'] },
      { layer: 'Delivery', items: ['Client Review & Fast Turnaround'] },
    ],
    highlights: [
      'Serving 10 active clients across media and storefront campaigns',
      'Promotional posters, reel graphics, and product visuals',
      'Direct founder-led communication and rapid revisions',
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
    stackLabel: 'MATLAB Simulink · Repeat Vision',
    summary:
      'A 1D power-grid protection simulation built for the IIT Bombay Atomic Hackathon that isolates faults on a 220 kV line without tripping neighboring lines.',
    targetUsers: [
      'Nuclear energy and smart-grid engineering evaluators at IIT Bombay',
      'Demonstrates selective fault isolation on high-voltage transmission lines',
      'Finished 7th Place (Top 10) at the Grand Finale',
    ],
    techStack: [
      { layer: 'Simulation', items: ['MATLAB Simulink', '1D Transmission Line Modeling'] },
      { layer: 'Visualization', items: ['Repeat Vision (IIT Bombay)'] },
      { layer: 'Domain', items: ['220 kV Directional Fault Protection'] },
    ],
    highlights: [
      'Detects faults on the target 220 kV line reliably',
      'Prevents unnecessary tripping across adjacent grid lines',
      'Secured 7th Place (Top 10) at the IIT Bombay Grand Finale',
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
    stackLabel: 'React · TypeScript · Express · Cloudflare',
    summary:
      'End-to-end web development for local businesses, clinics, cafes, and restaurants — covering custom sites, e-commerce stores, and AR/QR menus.',
    targetUsers: [
      'Medical clinics, cafes, restaurants, and local service businesses',
      'Includes multilingual sites (English, Hindi, Marathi) like Aayush Clinic',
      'Designed for fast mobile bookings, menus, and customer trust',
    ],
    techStack: [
      { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
      { layer: 'Backend', items: ['Node.js', 'Express'] },
      { layer: 'Solutions', items: ['E-Commerce Stores', 'AR / QR Menus', 'Booking Flows'] },
      { layer: 'Hosting', items: ['Cloudflare Workers', 'Vercel'] },
    ],
    highlights: [
      'Live client showcase: Aayush Clinic (English, Hindi & Marathi)',
      'Custom e-commerce storefronts and AR/QR restaurant menus',
      'Full delivery from planning through responsive live launch',
    ],
    previewImage: previewWebDev,
    liveUrl: 'https://medical-clinic.guptapriyanshu0101.workers.dev/',
    liveLabel: 'View Aayush Clinic Showcase',
    githubUrl: 'https://github.com/priyanshugupta0101/Medical-Clinic',
    statusNote: 'Showcasing live client build (Aayush Clinic)',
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
