export const PROFILE = {
  fullName: 'DUC LE VIET',
  brandFirst: 'DUC',
  brandSecond: 'LE VIET',
  title: 'Project Manager & Automation Solution Engineer',
  location: 'Hai Phong, Vietnam',
  phone: '0906125372',
  phoneHref: 'tel:0906125372',
  email: 'vietducndtn@gmail.com',
  emailHref: 'mailto:vietducndtn@gmail.com',
  linkedin: 'https://linkedin.com/in/duc-le-5460011ba',
  linkedinLabel: 'linkedin.com/in/duc-le-5460011ba',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const MEDIA = {
  heroBgVideo: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/bg1_jgni8n.mp4',
  heroCircleVideo: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/bg4_hzaahu.mp4',
  footerVideo: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/bg1_jgni8n.mp4',
};

export const LOCAL_PICTURES = {
  pmpCert: './picture/1.%20PMP%20Certificate.jpg',
  abbCert: './picture/2.%20ABB%20Robot%20Certificate.jpg',
  abbPractice: './picture/2.1%20ABB%20Robot%20Practice.jpg',
  clecoPractice: './picture/3.%20Cleco%20Practice.jpg',
  weberFds1: './picture/4.1%20Weber%20FDS.jpg',
  weberFds2: './picture/4.2%20Weber%20FDS.jpg',
};

export const CORE_EXPERTISE_CARDS = [
  {
    id: 'project-management',
    number: '01',
    title: 'Project Management & Pre-Sales',
    subtitle: 'End-to-End Delivery & ROI Architecture',
    description:
      'Leading cross-functional teams across Quality, Production, and global vendors—from technical proposals, system layouts, and ROI-driven cost estimations through installation, commissioning, and mass-production handover.',
    highlights: ['PMP® Certified', 'Technical Pre-Sales', 'ROI Costing', 'Commissioning'],
    bgClass: 'bg-slate-800',
    accentClass: 'text-brand-orange',
    video: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/bg5_yx7j4k.mp4',
  },
  {
    id: 'automation-system-design',
    number: '02',
    title: 'Production Line Automation & System Design',
    subtitle: 'WEBER FDS, Cleco Tooling & Turnkey Systems',
    description:
      'Engineering end-to-end automation upgrades, accurate BOMs, 3D CAD layouts, standalone Cleco smart assembly power tools, and WEBER Schraubautomaten GmbH FDS intelligent fastening systems with real-time MES visibility.',
    highlights: ['WEBER FDS System', 'Cleco Power Tools', 'MES & 3D CAD', 'ABB Robotics'],
    bgClass: 'bg-slate-700',
    accentClass: 'text-brand-orange',
    video: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/bg2_zvj76l.mp4',
  },
  {
    id: 'npi-yield-faca',
    number: '03',
    title: 'NPI, Yield Optimization & FACA',
    subtitle: 'High-Precision Active Align & Quality Control',
    description:
      'Driving New Product Introduction builds, UPH line optimization, statistical yield validation (Minitab & JMP), and Failure Analysis Corrective Action (FACA) using OMM, CT Scanners, and FTIR instrumentation.',
    highlights: ['Active Align NPI', 'UPH Optimization', 'FACA Root Cause', 'CT / FTIR / OMM'],
    bgClass: 'bg-brand-orange',
    accentClass: 'text-brand-darkest',
    video: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/bg3_fqnvi9.mp4',
  },
];

export const FEATURED_WORK = [
  {
    id: 'weber-fds-system',
    index: '01',
    shortTitle: 'WEBER FDS System',
    title: 'VinFast – WEBER FDS Intelligent Fastening System',
    category: 'WEBER Schraubautomaten GmbH • Mass Production',
    organization: 'Autologiq Machinery & Engineering • VinFast Factory Plant',
    period: '11/2025 – Present',
    summary:
      'Implemented the WEBER (Germany) Flow Drill Screwdriving (FDS) intelligent fastening system for the VinFast factory plant—overseeing spindle assembly, mechanical/pneumatic integration, commissioning, and transition into Mass Production (MP).',
    metrics: ['WEBER (Germany) FDS', 'VinFast Plant MP', 'Automated Joining'],
    image: LOCAL_PICTURES.weberFds2,
    imagePosition: 'object-[center_20%]',
    gallery: [
      {
        src: LOCAL_PICTURES.weberFds2,
        caption: '4.2 Weber FDS — Hands-on WEBER FDS automatic screwdriving spindle assembly & calibration',
      },
      {
        src: LOCAL_PICTURES.weberFds1,
        caption: '4.1 Weber FDS — On-site WEBER FDS tooling setup & cross-functional plant commissioning',
      },
    ],
  },
  {
    id: 'cleco-power-tools',
    index: '02',
    shortTitle: 'Cleco Power Tools',
    title: 'Cleco Industrial Assembly Power Tools Integration',
    category: 'Smart Fastening & MES Traceability',
    organization: 'Autologiq Machinery & Engineering • Hai Phong',
    period: '11/2025 – Present',
    summary:
      'Integrated Cleco cordless precision nutrunners and intelligent mPro fastening controllers to deliver closed-loop torque accuracy, operator guidance, and real-time MES tightening data visibility on modern production lines.',
    metrics: ['Cleco Cordless Tools', 'mPro Controller Setup', 'Real-Time Torque Data'],
    image: LOCAL_PICTURES.clecoPractice,
    imagePosition: 'object-[center_22%]',
    gallery: [
      {
        src: LOCAL_PICTURES.clecoPractice,
        caption: '3. Cleco Practice — Configuring Cleco cordless precision tools & mPro fastening controller',
      },
    ],
  },
  {
    id: 'iphone-camera-npi',
    index: '03',
    shortTitle: 'iPhone 15/16/17 NPI',
    title: 'LG Innotek – iPhone 15, 16 & 17 Front Camera Modules',
    category: 'NPI & Active Align Engineering',
    organization: 'LG Innotek • Hai Phong',
    period: '02/2023 – 04/2025',
    summary:
      'Researched and developed front camera modules for the iPhone 15, 16, and 17 series—establishing manufacturing protocols, configuring trial-run machinery, and optimizing Units Per Hour (UPH) and yield stability.',
    metrics: ['iPhone 15 / 16 / 17', 'Active Align Process', 'UPH & Yield Control'],
    image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/Bali_travel_oxtsng.webp',
    imagePosition: 'object-center',
    gallery: [],
  },
  {
    id: 'automation-bom-design',
    index: '04',
    shortTitle: 'System & BOM Design',
    title: 'End-to-End Automation Upgrades & BOM Architecture',
    category: 'Technical Pre-Sales & System Design',
    organization: 'Autologiq Machinery & Engineering',
    period: '11/2025 – Present',
    summary:
      'Crafted technical pre-sales proposals, 3D CAD system layouts, ROI-aligned cost estimations, and complete Bills of Materials (BOMs) coordinating cross-functional vendors and internal engineering teams.',
    metrics: ['3D CAD Layouts', 'Precise BOMs', 'ROI Pre-Sales & After-Sales'],
    image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/Northridge_Hero_lltty5.webp',
    imagePosition: 'object-center',
    gallery: [],
  },
  {
    id: 'faca-yield-validation',
    index: '05',
    shortTitle: 'FACA & Yield Validation',
    title: 'FACA Root-Cause & Yield Validation Engineering',
    category: 'Quality & Failure Analysis',
    organization: 'LG Innotek • Hai Phong',
    period: '02/2023 – 04/2025',
    summary:
      'Developed strict yield validation parameters and executed Failure Analysis Corrective Action (FACA) investigations operating advanced metrology tools including OMM, CT Scanners, and FTIR machines with Minitab & JMP.',
    metrics: ['OMM / CT / FTIR', 'FACA Methodology', 'Minitab & JMP'],
    image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/Naturally_Website_h5aq5g.webp',
    imagePosition: 'object-center',
    gallery: [],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    company: 'Autologiq Machinery & Engineering Co., Ltd',
    location: 'Hai Phong, Vietnam',
    period: '11/2025 – Present',
    role: 'Project Manager & Automation Solution Engineer',
    responsibilities: [
      {
        text: 'Led end-to-end project management, collaborating closely with cross-functional teams (Quality, Production, Engineering) and customers to ensure seamless operations, specializing in troubleshooting, error analysis, and maximizing system reliability.',
      },
      {
        text: 'Crafted technical proposals, system layouts, and cost estimations aligning with ROI goals, focusing on Technical Pre-Sales, After-Sales, and System Architecture, including installation, commissioning, and cross-functional coordination with vendors and internal teams.',
      },
      {
        label: 'Cleco Power Tools Integration',
        text: 'Integrated Cleco industrial assembly power tools and smart controllers to enhance torque fastening precision, operator ergonomics, and real-time MES data visibility.',
        photos: [
          {
            src: LOCAL_PICTURES.clecoPractice,
            title: '3. Cleco Practice',
            caption: 'Hands-on configuration and testing of Cleco cordless precision tools & mPro controller.',
          },
        ],
      },
      {
        label: 'WEBER FDS System Engineering',
        text: 'Engineered and commissioned WEBER Schraubautomaten GmbH (Germany) FDS intelligent fastening systems for automated body-in-white and industrial assembly lines.',
      },
      {
        label: 'System Design',
        text: 'Delivered end-to-end automation upgrades and generated precise BOMs.',
      },
    ],
    keyProject:
      'Implemented the Weber (Germany) FDS intelligent fastening system for the VinFast factory plant, successfully transitioning the line into the mass production (MP) phase.',
    keyProjectPhotos: [
      {
        src: LOCAL_PICTURES.weberFds1,
        title: '4.1 Weber FDS',
        caption: 'WEBER FDS tooling preparation and collaborative plant-floor setup.',
      },
      {
        src: LOCAL_PICTURES.weberFds2,
        title: '4.2 Weber FDS',
        caption: 'WEBER FDS intelligent fastening spindle head calibration and testing.',
      },
    ],
  },
  {
    company: 'LG Innotek',
    location: 'Hai Phong, Vietnam',
    period: '02/2023 – 04/2025',
    role: 'New Product Introduction (NPI) | Active Align Engineer',
    responsibilities: [
      {
        text: 'Managed new projects by identifying process changes, establishing new manufacturing protocols, and controlling development builds.',
      },
      {
        text: 'Monitored build statuses, configured machinery for trial runs, and optimized line efficiency to improve Units Per Hour (UPH).',
      },
      {
        text: 'Developed yield validation parameters, optimized machine performance, and strictly controlled failure rates to meet corporate quality requirements.',
      },
      {
        text: 'Executed root cause analysis using Failure Analysis Corrective Action (FACA) techniques and operated advanced FA tools including OMM, CT Scanners, and FTIR machines.',
      },
    ],
    keyProject:
      'Researched and developed front camera modules for the upcoming iPhone 15, 16 and 17 series.',
    keyProjectPhotos: [],
  },
];

export const EDUCATION = {
  institution: 'Ha Noi University of Industry',
  location: 'Hanoi, Vietnam',
  period: '09/2018 – 05/2022',
  degree: 'Bachelor of Electronics and Telecommunications Engineering Technology',
  standing: 'Good',
};

export const CERTIFICATES = [
  {
    id: 'pmp-certificate',
    title: 'Project Management Professional (PMP) Certificate',
    issuer: 'Project Management Institute (PMI) • ID: 4518660',
    tag: 'Leadership',
    photos: [
      {
        src: LOCAL_PICTURES.pmpCert,
        title: '1. PMP Certificate',
        caption: 'Official PMI Project Management Professional (PMP)® Certificate — Le Viet Duc',
      },
    ],
  },
  {
    id: 'abb-robot-certificate',
    title: 'ABB Robot Operation Training Certificate',
    issuer: 'ABB Robotics Vietnam • FlexPendant, RobotStudio® & OmniCore',
    tag: 'Automation',
    photos: [
      {
        src: LOCAL_PICTURES.abbCert,
        title: '2. ABB Robot Certificate',
        caption: 'Official ABB Robot Operation Training — Basic Level Certificate',
      },
      {
        src: LOCAL_PICTURES.abbPractice,
        title: '2.1 ABB Robot Practice',
        caption: 'Hands-on ABB IRB 1200 robot operation and programming via FlexPendant',
      },
    ],
  },
  {
    id: 'toeic-certificate',
    title: 'TOEIC Certificate (Reading & Listening: 795, Speaking: 120)',
    issuer: 'ETS English Proficiency',
    tag: 'Global Communication',
    photos: [],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Technical Skills',
    items: [
      'Production Line Automation',
      'MES (Manufacturing Execution Systems)',
      'Basic Robot Programming',
      'C Programming',
      'Oracle PL/SQL',
      'Minitab',
      'JMP',
      'MS Office Suite',
      '3D CAD',
    ],
  },
  {
    category: 'Core Competencies',
    items: [
      'Project Management',
      'Technical Pre-Sales',
      'Project Commissioning',
      'System Architecture',
      'WEBER FDS Intelligent Fastening',
      'Cleco Smart Assembly Tools',
      'Camera Module Manufacturing Process',
      'Yield Optimization',
      'FACA',
    ],
  },
  {
    category: 'Professional Skills',
    items: [
      'Cross-functional collaboration',
      'Technical training',
      'Time management',
      'Analytical problem-solving',
    ],
  },
  {
    category: 'Languages',
    items: [
      'English (TOEIC Reading & Listening: 795)',
      'English (TOEIC Speaking: 120)',
    ],
  },
];
