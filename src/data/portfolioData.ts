export type ProjectFilter = 'All' | 'AI & Data' | 'Cybersecurity' | 'Full-Stack & IoT';

export type ArtworkKind =
  | 'nirvachan'
  | 'civilens'
  | 'cyberdefence'
  | 'agriculture'
  | 'leadmgmt'
  | 'financialrisk';

export interface StackEntry {
  layer: string;
  tools: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  projectType: string;
  domain: string;
  filterCategories: Exclude<ProjectFilter, 'All'>[];
  featured?: boolean;
  summary: string;
  overview: string;
  features: string[];
  technologies: string[];
  stackBreakdown?: StackEntry[];
  objective?: string;
  contribution?: string;
  statusNote?: string;
  artwork: ArtworkKind;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  timeline: string;
  score: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  domain: 'Productivity' | 'Data & AI' | 'Cloud & Security' | 'Web & Systems';
  detail: string;
}

export const PROFILE = {
  name: 'Polukonda Dharani Sai',
  shortName: 'Dharani Sai',
  roleLine: 'Aspiring Data Engineer · Python Developer · AI & Data Enthusiast',
  location: 'Vijayawada, Andhra Pradesh',
  graduation: 'B.Tech Computer Engineering (2027)',
  email: 'dharanipolukonda26@gmail.com',
  phone: '+91 9492816181',
  linkedin: 'https://linkedin.com/in/dharani-sai-polukonda-9940472b6',
  github: 'https://github.com/polukondadharanisai-sketch',
  resumePath: '/assets/aistudio/Dharani_Sai_Resume_College_4d1f1219.pdf',
  careerObjective:
    'Motivated and enthusiastic Computer Engineering student seeking an entry-level opportunity as a Data Engineer or Data Scientist. Passionate about working with data, solving real-world problems, and building efficient data-driven solutions with analytical thinking and disciplined software architecture.',
  languages: ['English', 'Telugu', 'Hindi'],
  strengths: [
    'Strong Analytical Skills',
    'Problem Solving',
    'Quick Learner',
    'Team Collaboration',
    'Adaptability',
    'Critical Thinking',
    'Attention to Detail',
    'Time Management',
  ],
  hobbies: [
    'Exploring Data Analytics',
    'Learning Artificial Intelligence',
    'Solving Coding Problems',
    'Reading Technology Blogs',
    'Building Software Projects',
  ],
};

export const KEY_METRICS = [
  {
    value: '8.5 / 10',
    label: 'B.Tech CGPA · Class of 2027',
  },
  {
    value: '06',
    label: 'Engineered Technical Projects',
  },
  {
    value: '10',
    label: 'Verified Industry Certifications',
  },
  {
    value: '3 Languages',
    label: 'English · Telugu · Hindi',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nirvachan-secure',
    index: '01',
    title: 'Nirvachan Secure',
    subtitle: 'Privacy-Preserving, Multilingual and AI-Assisted Secure Electronic Voting Prototype',
    projectType: 'Final-Year Academic Project',
    domain: 'Cybersecurity · Artificial Intelligence · Mobile Application Development',
    filterCategories: ['Cybersecurity', 'AI & Data', 'Full-Stack & IoT'],
    featured: true,
    summary:
      'A privacy-preserving electronic voting prototype featuring dual voter and admin portals, hash-linked tamper-evident audit records, AI-assisted anomaly monitoring, and multilingual accessibility.',
    overview:
      'Nirvachan Secure is an academic project that aims to develop a secure and accessible electronic voting prototype. The system focuses on protecting voter privacy, preventing duplicate voting, maintaining tamper-evident audit records, and providing multilingual support to improve accessibility. The application is designed with a mobile-based voter portal and a separate admin portal, supported by a secure backend for voter verification, election management, and monitoring.',
    features: [
      'OTP-based voter verification',
      'Optional face verification for identity confirmation',
      'Election-specific voter eligibility and one-time voting authorization',
      'Privacy-focused separation of voter identity and ballot records',
      'Tamper-evident audit logs using hash-linked records',
      'AI-assisted detection of suspicious voting activities',
      'Multilingual interface and chatbot assistance',
      'Admin portal for election management and notifications',
    ],
    technologies: ['Flutter', 'Python', 'FastAPI', 'PostgreSQL', 'OTP Auth', 'Hash-Linked Audit Logs', 'Anomaly Detection'],
    stackBreakdown: [
      { layer: 'Frontend', tools: 'Flutter (Mobile Voter Portal & Admin Interface)' },
      { layer: 'Backend', tools: 'Python, FastAPI' },
      { layer: 'Database', tools: 'PostgreSQL' },
      { layer: 'Security', tools: 'OTP authentication, access control, hash-linked audit records' },
      { layer: 'AI', tools: 'Anomaly detection for suspicious activity monitoring' },
    ],
    objective:
      'To explore how privacy-preserving security techniques, AI-assisted monitoring, and accessible mobile technologies can support the development of a secure electronic voting prototype.',
    contribution:
      'Contributed to the project’s planning and design, including system architecture, feature identification, security workflow, database planning, and implementation approach.',
    statusNote:
      'Academic prototype under development. The system is intended for research and demonstration purposes and is not an officially approved election platform.',
    artwork: 'nirvachan',
  },
  {
    id: 'civilens-ai',
    index: '02',
    title: 'CiviLens AI',
    subtitle: 'Smart Civic Issue Reporting Platform',
    projectType: 'Applied AI Web Application',
    domain: 'Artificial Intelligence · Civic Tech · Web Development',
    filterCategories: ['AI & Data', 'Full-Stack & IoT'],
    summary:
      'An AI-powered platform enabling image-based civic complaint submission, automated issue categorization, and a clean tracking dashboard.',
    overview:
      'CiviLens AI streamlines municipal issue reporting by allowing citizens to upload photographs of infrastructure or sanitation problems, automatically classifying complaint types and routing them through a structured status dashboard.',
    features: [
      'Developed an AI-powered platform for reporting civic issues',
      'Enabled image-based complaint submission and automated issue categorization',
      'Designed a user-friendly dashboard for end-to-end complaint tracking',
    ],
    technologies: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    artwork: 'civilens',
  },
  {
    id: 'cyber-defence-ids',
    index: '03',
    title: 'Cyber Defence System',
    subtitle: 'Network Monitoring via Intrusion Detection System',
    projectType: 'Network Security Project',
    domain: 'Cybersecurity · Packet Inspection · Alert Visualization',
    filterCategories: ['Cybersecurity'],
    summary:
      'A network security monitoring solution integrating IDS tooling to inspect traffic, flag suspicious patterns, and visualize real-time alerts.',
    overview:
      'Designed to monitor live network activity using Snort and Wireshark, this system captures and evaluates network packets for anomalous signatures and surfaces structured security alerts inside a Flask and SQLite dashboard.',
    features: [
      'Built a network security monitoring system using industry-standard IDS tools',
      'Analysed network traffic and detected suspicious packet activities',
      'Developed a web dashboard to visualize categorized security alerts',
    ],
    technologies: ['Python', 'Snort', 'Wireshark', 'SQLite', 'Flask', 'Kali Linux'],
    artwork: 'cyberdefence',
  },
  {
    id: 'financial-risk-ai',
    index: '04',
    title: 'Financial Risk Detection & Alert System',
    subtitle: 'AI-Based Risk Pattern Analysis & Monitoring',
    projectType: 'FinTech & AI Analytics Project',
    domain: 'Artificial Intelligence · Data Analytics · Full-Stack TypeScript',
    filterCategories: ['AI & Data', 'Full-Stack & IoT'],
    summary:
      'An AI-powered financial monitoring system integrating Gemini AI to uncover risk patterns, generate actionable insights, and trigger timely alerts.',
    overview:
      'Built with TypeScript, Node.js, and Vite, this application analyzes structured financial metrics to identify risk anomalies and pairs automated alert thresholds with Gemini AI-generated risk assessments.',
    features: [
      'Analyzes financial data streams to identify potential risk patterns',
      'Integrates Gemini AI to generate intelligent insights and support risk assessment',
      'Interactive dashboard to monitor risk indicators and surface timely alerts',
      'Responsive architecture built with TypeScript, Node.js, and Vite',
    ],
    technologies: ['TypeScript', 'Node.js', 'Vite', 'Gemini AI'],
    artwork: 'financialrisk',
  },
  {
    id: 'lead-management-system',
    index: '05',
    title: 'Lead Management System',
    subtitle: 'Full-Stack Pipeline & Role-Secured CRM Dashboard',
    projectType: 'Full-Stack Web Application',
    domain: 'Full-Stack Engineering · Authentication · Workflow Design',
    filterCategories: ['Full-Stack & IoT'],
    summary:
      'A full-stack CRM application to capture, organize, and track customer leads with JWT/bcrypt authentication and follow-up pipeline management.',
    overview:
      'Engineered to streamline lead capture and follow-up execution, the system provides secure user authentication and authorization alongside a responsive React and TypeScript interface.',
    features: [
      'Full-stack lead capture, organization, and lifecycle tracking',
      'Secure user authentication and authorization using JWT and bcrypt',
      'Intuitive dashboard for managing lead records and follow-up status',
      'Responsive UI crafted with React, TypeScript, Express, and Tailwind CSS',
    ],
    technologies: ['React', 'TypeScript', 'Express', 'Tailwind CSS', 'JWT', 'bcrypt'],
    artwork: 'leadmgmt',
  },
  {
    id: 'smart-agriculture-iot',
    index: '06',
    title: 'Smart Agricultural System',
    subtitle: 'Automated Environmental Sensing & Irrigation Using IoT',
    projectType: 'Embedded IoT System',
    domain: 'Internet of Things · Sensor Telemetry · Automation',
    filterCategories: ['Full-Stack & IoT'],
    summary:
      'An ESP32-driven smart irrigation prototype collecting real-time environmental sensor data to automate water delivery and field monitoring.',
    overview:
      'Developed to reduce manual intervention and conserve water, this IoT solution continuously samples soil and environmental sensors via ESP32 and dispatches automated irrigation triggers and telemetry to a mobile interface.',
    features: [
      'Developed an IoT-based smart irrigation control solution',
      'Collected real-time sensor telemetry and automated irrigation cycles',
      'Improved field monitoring through continuous environmental data visibility',
    ],
    technologies: ['ESP32', 'IoT Sensors', 'Blynk'],
    artwork: 'agriculture',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    items: ['Python', 'Java', 'C'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'Oracle SQL', 'PostgreSQL', 'SQLite'],
  },
  {
    category: 'Data & Analytics',
    items: ['Data Analysis', 'Data Visualization (Basic)', 'SQL Queries', 'Data Preprocessing'],
  },
  {
    category: 'AI & Machine Learning',
    items: ['Basic Machine Learning', 'Artificial Intelligence Fundamentals', 'Anomaly Detection'],
  },
  {
    category: 'Web & Mobile Technologies',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Flutter'],
  },
  {
    category: 'Tools & Frameworks',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Flask', 'FastAPI', 'Node.js', 'Express'],
  },
  {
    category: 'Operating Systems',
    items: ['Windows', 'Linux (Basic)', 'Kali Linux'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Computer Engineering',
    institution: 'Andhra Loyola Institute of Engineering and Technology',
    location: 'Vijayawada',
    timeline: 'Expected Graduation: 2027',
    score: 'CGPA: 8.5 / 10',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Narayana Junior College',
    location: 'Vijayawada',
    timeline: 'Pursued: 2023',
    score: '98%',
  },
  {
    degree: 'SSC (Secondary School)',
    institution: 'Nava Bharath School',
    location: 'Vijayawada',
    timeline: 'Pursued: 2021',
    score: '100%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-office-2022',
    index: '01',
    title: 'MS Office 2022',
    issuer: 'Microsoft Office Suite',
    domain: 'Productivity',
    detail: 'Spreadsheet modeling, structured documentation, and analytical reporting (2022)',
  },
  {
    id: 'ibm-customer-data',
    index: '02',
    title: 'IBM Customer Data Analysis',
    issuer: 'IBM',
    domain: 'Data & AI',
    detail: 'Exploratory customer analytics, segmentation, and data-driven insights',
  },
  {
    id: 'ibm-ds-tools',
    index: '03',
    title: 'IBM Data Science Tools',
    issuer: 'IBM',
    domain: 'Data & AI',
    detail: 'Jupyter Notebook workflows, Python data ecosystems, and collaborative repositories',
  },
  {
    id: 'ms-ai-passport',
    index: '04',
    title: 'Microsoft AI Skills Passport',
    issuer: 'Microsoft',
    domain: 'Data & AI',
    detail: 'Foundational artificial intelligence concepts and practical workflow applications',
  },
  {
    id: 'google-genai',
    index: '05',
    title: 'Google Skills — Generative AI',
    issuer: 'Google',
    domain: 'Data & AI',
    detail: 'Generative AI architectures, prompt design, and responsible AI practices',
  },
  {
    id: 'aws-cloud',
    index: '06',
    title: 'AWS Cloud Computing',
    issuer: 'Amazon Web Services',
    domain: 'Cloud & Security',
    detail: 'Core cloud infrastructure, storage services, and scalable deployment fundamentals',
  },
  {
    id: 'aotms-cyber',
    index: '07',
    title: 'AOTMS — Cyber Defence with AI',
    issuer: 'AOTMS',
    domain: 'Cloud & Security',
    detail: 'Threat detection workflows combining cybersecurity monitoring with AI methods',
  },
  {
    id: 'microit-frontend',
    index: '08',
    title: 'MICRO IT — Front-end Development',
    issuer: 'MICRO IT',
    domain: 'Web & Systems',
    detail: 'Responsive web interfaces, modern layout architecture, and interactive scripting',
  },
  {
    id: 'nptel-hci',
    index: '09',
    title: 'NPTEL — Human Computer Interaction',
    issuer: 'NPTEL',
    domain: 'Web & Systems',
    detail: 'Usability engineering, interface ergonomics, and user-centered interaction design',
  },
  {
    id: 'iot-certified',
    index: '10',
    title: 'Certified with Internet of Things',
    issuer: 'IoT Certification Program',
    domain: 'Web & Systems',
    detail: 'Microcontroller interfacing, environmental sensing, and connected telemetry',
  },
];
