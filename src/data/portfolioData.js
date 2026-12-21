export const THEMES = [
  {
    id: 'quantum',
    name: 'Obsidian Aurora',
    code: 'OA-01',
    primary: '#8b5cf6',
    secondary: '#22d3ee',
    desc: 'Deep space slate with luminous violet & cyan editorial contrast',
  },
  {
    id: 'daylight',
    name: 'Daylight Atelier',
    code: 'DA-02',
    primary: '#6366f1',
    secondary: '#0891b2',
    desc: 'Crisp studio paper white with deep indigo & teal typography',
  },
  {
    id: 'emerald',
    name: 'Cyber Emerald',
    code: 'CE-03',
    primary: '#10b981',
    secondary: '#22d3ee',
    desc: 'Bio-cyber emerald matrix with high-visibility mint accents',
  },
  {
    id: 'solar',
    name: 'Solar Ember',
    code: 'SE-04',
    primary: '#f59e0b',
    secondary: '#fb7185',
    desc: 'Warm obsidian core with molten amber & rose highlights',
  },
];

export const CHAPTERS = [
  { to: '/', label: 'Home', short: '01', subtitle: 'Nexus Command & Telemetry' },
  { to: '/about', label: 'About', short: '02', subtitle: 'EEE-to-Cloud Identity Matrix' },
  { to: '/skills', label: 'Skills', short: '03', subtitle: 'Neural Radar & 600+ DSA' },
  { to: '/projects', label: 'Projects', short: '04', subtitle: 'Architecture X-Ray Vault' },
  { to: '/education', label: 'Career & Edu', short: '05', subtitle: 'TCS Engineering & Academics' },
  { to: '/achievements', label: 'Awards', short: '06', subtitle: 'Holographic Trophy Hall' },
  { to: '/leadership', label: 'Leadership', short: '07', subtitle: 'Clubs & Maatram Impact' },
  { to: '/hobbies', label: 'Arena', short: '08', subtitle: 'Playable Chess & Shuttle Reflex' },
  { to: '/social', label: 'Connect', short: '09', subtitle: 'Global Comms & vCard' },
  { to: '/speak', label: 'AI Twin', short: '10', subtitle: 'Voice-Enabled Gemini 2.5 Core' },
];

export const PROFILE = {
  name: 'Sasikumar K',
  handle: 'sasikumar.nexus',
  role: 'System Engineer @ TCS',
  tagline: 'Full-Stack Architect · Cloud & DevOps · 600+ DSA · IoT Innovator',
  location: 'Chennai, Tamil Nadu, India',
  coords: '13.0827° N, 80.2707° E',
  email: 'sasikumar05112004@gmail.com',
  phone: '+91 81221 04263',
  phoneRaw: '+918122104263',
  github: 'https://github.com/SASIKUMAR-K',
  linkedin: 'https://www.linkedin.com/in/mr-sasikumar-k/',
  leetcode: 'https://leetcode.com/u/SASIKUMAR-K/',
  instagram: 'https://www.instagram.com/mr.sasikumar.k/',
  chess: 'https://www.chess.com/member/mr-sasikumar-k',
  portfolioUrl: 'https://sasikumar-k.web.app',
};

export const DEV_PROJECTS = [
  {
    title: 'Portfolio AI Twin & Multi-Cloud CI/CD',
    desc: 'Interactive personal OS powered by a Gemini 2.5 Flash FastAPI AI Twin, automated GitHub Actions dev/prod pipelines, Terraform infrastructure-as-code, Firebase Hosting, and Vercel serverless APIs.',
    tags: ['React 19', 'FastAPI', 'Gemini 2.5', 'Terraform', 'GitHub Actions', 'Firebase'],
    team: 1,
    role: 'Architect & Solo Developer',
    live: 'https://sasikumar-k.web.app',
    code: 'https://github.com/SASIKUMAR-K/my-new-portfolio',
    badge: 'Flagship AI + IaC',
    badgeColor: '#8b5cf6',
    color: '#8b5cf6',
    impact: 'Zero-touch PR preview + semantic versioned releases across Firebase & Vercel',
    architecture: ['React 19 Nexus UI', 'FastAPI Serverless Gateway', 'Gemini 2.5 Knowledge Engine', 'Terraform + GitHub Actions CI/CD'],
  },
  {
    title: 'Science Club Website',
    desc: 'Official digital platform for SIST Science Club — event showcases, automated student registration pipelines, and custom admin management panel. First club website ever built in the college.',
    tags: ['React', 'Google Sheet API', 'Firebase'],
    team: 1,
    role: 'Solo Developer & VP',
    live: 'https://sistscienceclub.web.app',
    code: 'https://github.com/SASIKUMAR-K/Science-Club-Website',
    badge: 'First in College',
    badgeColor: '#7c3aed',
    color: '#7c3aed',
    impact: 'Pioneered digital event registrations for campus club activities at SIST',
    architecture: ['React SPA Client', 'Firebase Hosting & Auth', 'Google Sheets API Sync', 'Live Admin Control Panel'],
  },
  {
    title: 'Horizon 2024 — Symposium Website',
    desc: 'High-traffic official portal for ACM Sathyabama’s annual technical symposium — interactive event discovery, participant registration workflows, and chapter team showcase.',
    tags: ['React', 'Firebase', 'Responsive UI'],
    team: 3,
    role: 'Frontend Lead (ACM Technical Co-Lead)',
    live: 'https://horizon2024.web.app',
    code: 'https://github.com/SASIKUMAR-K/horizon-24-frontend',
    badge: 'ACM SIST',
    badgeColor: '#06b6d4',
    color: '#06b6d4',
    impact: 'Powered campus-wide symposium registrations for ACM Student Chapter',
    architecture: ['React Event Portal', 'Registration Router', 'Firebase Cloud Edge', 'Real-Time Schedule Matrix'],
  },
  {
    title: 'Short Link Ecosystem (2 Apps)',
    desc: 'Dual-application URL shortening suite. App 1 is an open-source custom-slug URL shortener; App 2 is a dedicated smart document & resume short-link hub.',
    tags: ['React', 'Firebase', 'Realtime Routing'],
    team: 1,
    role: 'Solo Developer',
    live: 'https://linkshort.web.app',
    live2: 'https://showlink.web.app',
    code: 'https://github.com/SASIKUMAR-K/Link-Short-App',
    code2: 'https://github.com/SASIKUMAR-K/Resume-Show-Link',
    badge: '2 Live Apps',
    badgeColor: '#10b981',
    color: '#10b981',
    impact: 'Instant custom-alias redirection used across certificates & project demos',
    architecture: ['Slug Generator UI', 'Firebase Key-Value Store', 'Edge Redirect Resolver', 'Resume Analytics Bridge'],
  },
  {
    title: 'CGPA Calculator Suite (2 Apps)',
    desc: 'Dual-platform academic GPA/CGPA engine — one precision-tuned for EEE SIST curriculum credits and a universal calculator built for students across any university.',
    tags: ['JavaScript', 'Python', 'Django', 'MySQL', 'HTML/CSS'],
    team: 1,
    role: 'Solo Developer',
    live: 'https://computecgpa.web.app',
    live2: 'https://findcgpa.web.app',
    code: 'https://github.com/SASIKUMAR-K/CGPA-Calci-EEE-SIST',
    code2: 'https://github.com/SASIKUMAR-K/CGPA-Calci-For-All',
    badge: '2 Live Apps',
    badgeColor: '#a78bfa',
    color: '#a78bfa',
    impact: 'Used by students to compute semester GPAs in seconds without manual spreadsheets',
    architecture: ['Credit Weight Engine', 'Django / JS Compute Core', 'MySQL Grade Schema', 'Instant Transcript Summary'],
  },
  {
    title: 'QR Code Studio',
    desc: 'Client-side custom QR studio generating high-resolution downloadable QR codes with bespoke foreground/background color palettes and zero server latency.',
    tags: ['React', 'Canvas/SVG', 'CSS'],
    team: 1,
    role: 'Solo Developer',
    live: 'https://buildqr.web.app',
    code: 'https://github.com/SASIKUMAR-K/QR-Code-Generator',
    badge: 'Instant Client-Side',
    badgeColor: '#f59e0b',
    color: '#f59e0b',
    impact: '100% browser-native rendering with customizable color matrices & DPI',
    architecture: ['React Color Matrix', 'Encoder Engine', 'High-DPI Rasterizer', '1-Click PNG Export'],
  },
  {
    title: 'Full-Stack Shopping Web App',
    desc: 'End-to-end e-commerce platform featuring user authentication, wishlist favorites, dynamic cart state, order workflows, and a full relational admin dashboard.',
    tags: ['Python', 'Django', 'MySQL', 'Auth'],
    team: 1,
    role: 'Solo Developer',
    live: null,
    code: 'https://github.com/SASIKUMAR-K/Shopping-Web-App',
    badge: 'E-Commerce',
    badgeColor: '#e11d48',
    color: '#e11d48',
    impact: 'Complete relational CRUD architecture with role-based admin inventory control',
    architecture: ['Django MVT Frontend', 'Session & Auth Middleware', 'MySQL Relational Store', 'Admin Inventory Console'],
  },
  {
    title: 'Net Banking System',
    desc: 'Core digital banking simulation supporting account statements, atomic balance transfers, deposits/withdrawals, and structured loan application workflows.',
    tags: ['Python', 'Flask', 'MySQL', 'SCSS'],
    team: 1,
    role: 'Solo Developer',
    live: null,
    code: 'https://github.com/SASIKUMAR-K/Banking-system',
    badge: 'FinTech Sim',
    badgeColor: '#0ea5e9',
    color: '#0ea5e9',
    impact: 'ACID-compliant transaction ledger and statement audit trail',
    architecture: ['Flask Web Controller', 'Transaction Validator', 'MySQL Ledger Tables', 'Loan & Statement Engine'],
  },
];

export const CORE_PROJECTS = [
  {
    title: 'Real-Time Traffic Sign Prediction',
    desc: 'Deep Learning Convolutional Neural Network (CNN) classifying road traffic signs in real time to assist autonomous vehicle decision-making and reduce driver error.',
    tags: ['Python', 'Deep Learning', 'CNN', 'Computer Vision'],
    team: 1,
    role: 'Solo ML Engineer',
    live: null,
    code: 'https://github.com/SASIKUMAR-K/traffic-sign-pred',
    badge: 'Deep Learning / CNN',
    badgeColor: '#8b5cf6',
    color: '#8b5cf6',
    impact: 'Multi-class spatial feature extraction for autonomous vehicle response',
    architecture: ['Camera Frame Input', 'Image Preprocessing', 'Multi-Layer CNN Classifier', 'Vehicle Control Signal'],
  },
  {
    title: 'Voice Controlled Smart Car',
    desc: 'Speech-driven robotic vehicle where an SVM machine-learning pipeline classifies spoken directional commands and transmits serial actuation pulses to an Arduino chassis.',
    tags: ['Python', 'SVM', 'Speech ML', 'Arduino'],
    team: 1,
    role: 'Solo Hardware + ML Developer',
    live: null,
    code: 'https://github.com/SASIKUMAR-K/Voice-Controlled-Car',
    badge: 'IoT + ML Bridge',
    badgeColor: '#06b6d4',
    color: '#06b6d4',
    impact: 'Seamless software-to-silicon bridge uniting Python ML with embedded C++',
    architecture: ['Voice Audio Capture', 'MFCC + SVM Classifier', 'Serial Telemetry Bridge', 'Arduino Motor Actuation'],
  },
  {
    title: 'Autonomous Solar Panel Cleaning Robot',
    desc: 'Automated mechatronic cleaning system engineered for utility-scale solar arrays, integrating Arduino motor control with a Python/Django/MySQL monitoring stack.',
    tags: ['Arduino', 'Python', 'Django', 'MySQL', 'Mechatronics'],
    team: 4,
    role: 'Lead Programmer',
    live: null,
    doc: 'https://showlink.web.app/j',
    badge: 'CleanTech Robotics',
    badgeColor: '#f59e0b',
    color: '#f59e0b',
    impact: 'Restores photovoltaic efficiency across dusty large-scale solar installations',
    architecture: ['Django Control Telemetry', 'Arduino MCU Firmware', 'Dual Motor Driver Array', 'Automated Wiper Traverse'],
  },
  {
    title: 'Smart Gas Leakage Alarm & Auto-Response',
    desc: 'Safety-critical IoT hazard system that detects LPG/gas leaks, triggers an acoustic siren, activates an exhaust extraction fan, and automatically dials emergency contacts.',
    tags: ['Arduino', 'Gas Sensors', 'GSM Auto-Call', 'Motor Driver'],
    team: 4,
    role: 'Embedded Programmer',
    demo: 'https://showlink.web.app/m',
    doc: 'https://showlink.web.app/k',
    badge: 'Safety IoT',
    badgeColor: '#ef4444',
    color: '#ef4444',
    impact: 'Closed-loop hazard mitigation: sense -> alert -> ventilate -> phone call',
    architecture: ['MQ Gas Sensor Array', 'Arduino Threshold Logic', 'GSM Emergency Dialer', 'Exhaust Relay Actuator'],
  },
];

export const VAULT_REPOS = [
  { name: 'Attendance Management (at)', stack: 'JavaScript · Full-Stack', url: 'https://github.com/SASIKUMAR-K/at', desc: 'Smart student & workforce attendance tracking system' },
  { name: 'News Analyzer', stack: 'Python · NLP', url: 'https://github.com/SASIKUMAR-K/news-analyzer', desc: 'Automated Python news processing & insights pipeline' },
  { name: 'Serve Needy', stack: 'Java', url: 'https://github.com/SASIKUMAR-K/Serve-Needy', desc: 'Community social-impact platform built in Java' },
  { name: 'Java Spring Boot Suite', stack: 'Java · Spring Boot', url: 'https://github.com/SASIKUMAR-K/Java-Spring-boot', desc: 'Enterprise REST microservice patterns with Spring Boot' },
  { name: 'Robot Management', stack: 'Python', url: 'https://github.com/SASIKUMAR-K/Robot-Management', desc: 'Control & state orchestration utility for robotics' },
  { name: 'My QR API', stack: 'Python · REST API', url: 'https://github.com/SASIKUMAR-K/My-QR-Api', desc: 'Backend microservice generating programmatic QR payloads' },
  { name: 'Node + MongoDB Blog & Auth', stack: 'Node.js · MongoDB · EJS', url: 'https://github.com/SASIKUMAR-K/Simple-blog-website-using-node-and-mongodb', desc: 'Full-stack publishing & authentication service' },
  { name: 'Flask + MySQL Amazing CRUD', stack: 'Python · Flask · MySQL', url: 'https://github.com/SASIKUMAR-K/Crud-Operation-in-Mysql-with-Flask-with-Amazing-UI', desc: 'Polished relational database management interface' },
];

export function localAiFallback(query) {
  const q = query.toLowerCase();
  if (q.includes('tcs') || q.includes('work') || q.includes('job') || q.includes('role') || q.includes('experience')) {
    return "I'm currently working as a **System Engineer at Tata Consultancy Services (TCS)** in Chennai, while also building full-stack, cloud, and AI systems! My journey started in B.E. EEE at Sathyabama (8.6 CGPA), where I fell in love with software engineering and bridged hardware precision with modern cloud architecture.";
  }
  if (q.includes('react') || q.includes('skill') || q.includes('stack') || q.includes('tech')) {
    return "My core stack spans **React, JavaScript, HTML/CSS** on the frontend, **FastAPI, Python, Java, Spring Boot, Django, and Flask** on the backend, **MySQL, MongoDB, and Firebase** for data, plus **AWS, Docker, Terraform, and GitHub Actions CI/CD**! I've also solved **600+ LeetCode problems** (481 in Python, 191 in Java, 54 in MySQL).";
  }
  if (q.includes('leetcode') || q.includes('dsa') || q.includes('coding') || q.includes('algorithm')) {
    return "I've solved **600+ problems on LeetCode** with a **1,501 Contest Rating** (Global Rank ~110,640)! My strongest topics include Arrays (344), Strings (173), Hash Tables (143), Math (94), Sorting (91), Greedy (59), and Dynamic Programming (47).";
  }
  if (q.includes('project') || q.includes('build') || q.includes('built')) {
    return "I've built **20+ projects across 35+ GitHub repositories**! Standouts include this **AI-Twin Portfolio with Terraform & CI/CD**, the **first-ever Science Club Website at SIST**, **Horizon 2024 ACM Symposium site**, **Short Link & CGPA Calculator suites**, plus ML/IoT builds like **CNN Traffic Sign Prediction** and a **Voice-Controlled Arduino Car**!";
  }
  if (q.includes('education') || q.includes('college') || q.includes('cgpa') || q.includes('degree')) {
    return "I graduated with a **B.E. in Electrical & Electronics Engineering** from **Sathyabama Institute of Science and Technology (2021–2025)** with an **8.6 CGPA**, and earned **NPTEL Domain Scholar & NPTEL Star** honors across 7 CS courses (DSA, DBMS, Java, Data Science, Cloud Computing).";
  }
  if (q.includes('chess') || q.includes('badminton') || q.includes('hobb')) {
    return "Outside the terminal, I compete in **Chess** (Chess.com Elite League · 419 Rapid wins · 853 peak Rapid · 1,326 Tactics rating) and **Badminton** (local tournament champion)! Check out the **Arena (/hobbies)** page — you can actually play a live Chess Tactics puzzle and Shuttle Reflex mini-game there!";
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
    return "You can reach me anytime at **sasikumar05112004@gmail.com** or **+91 81221 04263**, or connect on LinkedIn (`mr-sasikumar-k`) and GitHub (`SASIKUMAR-K`). I respond within 24 hours!";
  }
  return "Hey! I'm **Sasikumar K** — System Engineer at **TCS**, Full-Stack & Cloud Developer, **600+ LeetCode** problem solver, and community leader at **Maatram Foundation**. Ask me about my projects, tech stack, TCS role, LeetCode stats, IoT builds, or hobbies — or email me directly at **sasikumar05112004@gmail.com**!";
}
