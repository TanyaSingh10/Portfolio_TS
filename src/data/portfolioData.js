const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const SITE_CONFIG = {
  name: 'Tanya Singh',
  monogram: 'TS / 26',
  title: 'DEVOPS & CLOUD ENGINEERING',
  supportingLine: 'Building systems. Exploring possibilities. Creating beyond code.',
  availability: 'Available for DevOps, Cloud Engineering & SRE opportunities',
  location: 'India',
  email: 'tanyaeco13@gmail.com',
  githubUrl: 'https://github.com/TanyaSingh10',
  githubHandle: 'github.com/TanyaSingh10',
  linkedinUrl: 'https://www.linkedin.com/in/tanya-singh-6539b524b',
  resumeUrl: withBase('Tanya_Singh_Resume.pdf'),
  resumeFilename: 'Tanya_Singh_Resume.pdf',
};

export const NAV_ITEMS = [
  { id: 'home', index: '00', label: 'Index' },
  { id: 'selected-work', index: '01', label: 'Selected Work' },
  { id: 'experience', index: '02', label: 'Experience' },
  { id: 'skills', index: '03', label: 'Skills' },
  { id: 'about', index: '04', label: 'About' },
  { id: 'beyond', index: '05', label: 'Beyond the Code' },
  { id: 'contact', index: '06', label: 'Contact' },
];

export const PROJECTS = [
  {
    id: 'ansible-nginx',
    number: '01',
    title: 'End-to-End DevOps Automation with Ansible and Nginx',
    shortDomain: 'CONFIGURATION MANAGEMENT / INFRASTRUCTURE AS CODE',
    summary:
      'Automated Nginx server provisioning using Ansible playbooks, roles and inventory management to create consistent and repeatable deployment environments.',
    technologies: ['Ansible', 'Nginx', 'Linux', 'GitHub'],
    accent: '#253BEE',
    diagramType: 'ansible',
    repositoryUrl: 'https://github.com/TanyaSingh10',
    repositoryLabel: 'View GitHub Profile (@TanyaSingh10)',
    details: {
      objective:
        'Eliminate manual server setup drift by automating Nginx provisioning and configuration across Linux hosts using structured, idempotent Ansible automation.',
      architecture:
        'Control node executes modular Ansible playbooks against categorized host inventories over SSH. Reusable roles isolate package installation, Nginx configuration templating, virtual host setup, and service state handlers.',
      implementation: [
        'Structured inventory files to separate host groups and target variables cleanly.',
        'Authored reusable Ansible roles with task separation, Jinja2 templates, and idempotent service handlers.',
        'Automated Nginx installation, firewall/port readiness, server block deployment, and daemon reload verification.',
        'Version-controlled playbooks and role definitions on GitHub for repeatable environment provisioning.',
      ],
    },
  },
  {
    id: 'ec2-cloudwatch-lambda',
    number: '02',
    title: 'Governing EC2 Instances Using CloudWatch and Lambda',
    shortDomain: 'CLOUD GOVERNANCE / EVENT-DRIVEN AUTOMATION',
    summary:
      'Implemented CloudWatch monitoring and automated EC2 instance resizing using Lambda functions.',
    technologies: ['AWS EC2', 'CloudWatch', 'Lambda', 'IAM', 'Python', 'Boto3'],
    accent: '#FF5733',
    diagramType: 'aws',
    repositoryUrl: 'https://github.com/TanyaSingh10',
    repositoryLabel: 'View GitHub Profile (@TanyaSingh10)',
    details: {
      objective:
        'Automate compute governance on AWS by continuously evaluating EC2 instance telemetry and dynamically resizing instances when utilization alarms fire - without manual console intervention.',
      architecture:
        'Amazon CloudWatch collects EC2 metrics and evaluates alarm thresholds. Breached states dispatch notifications that trigger an AWS Lambda function written in Python (Boto3), operating under least-privilege IAM execution policies to stop, modify instance type, and restart target EC2 instances.',
      implementation: [
        'Configured CloudWatch metric alarms to monitor EC2 instance utilization thresholds.',
        'Engineered an event-driven Python Lambda handler using the Boto3 SDK to orchestrate safe stop, attribute modification, and start sequences.',
        'Scoped dedicated IAM roles and policies restricting Lambda permissions strictly to required EC2 and CloudWatch logging actions.',
        'Verified automated state transitions so compute capacity responds predictably to workload signals.',
      ],
    },
  },
  {
    id: 'finance-api',
    number: '03',
    title: 'Finance Dashboard Backend API',
    shortDomain: 'BACKEND ARCHITECTURE / ACCESS CONTROL',
    summary:
      'Developed secure backend APIs with JWT authentication, role-based access control, financial record management, filtering and dashboard insights.',
    technologies: ['FastAPI', 'SQLAlchemy', 'SQLite', 'GitHub'],
    accent: '#171717',
    diagramType: 'fastapi',
    repositoryUrl: 'https://github.com/TanyaSingh10',
    repositoryLabel: 'View GitHub Profile (@TanyaSingh10)',
    details: {
      objective:
        'Design a structured, secure, and maintainable REST API layer capable of powering financial record tracking, multi-criteria querying, and aggregated dashboard insights.',
      architecture:
        'Incoming HTTP requests pass through FastAPI dependency injection layers for JWT signature verification and Role-Based Access Control (RBAC) enforcement before reaching modular route handlers backed by SQLAlchemy ORM models and a relational SQLite store.',
      implementation: [
        'Implemented stateless JWT token issuance and verification dependencies for authenticated endpoints.',
        'Enforced Role-Based Access Control (RBAC) to separate administrative and standard user capabilities.',
        'Modeled financial transactions and categories in SQLAlchemy with clean schema validation and query filtering.',
        'Exposed structured summary endpoints to deliver clean dashboard insights from stored financial records.',
      ],
    },
  },
];

export const EXPERIENCE = [
  {
    id: 'intellect',
    period: 'May 2026 – July 2026',
    role: 'Associate Consultant - Fintech Engineer',
    organization: 'Intellect Design Arena Ltd.',
    type: 'INDUSTRY ENGAGEMENT',
    highlights: [
      'Contributed to enterprise fintech application development and support.',
      'Worked with SQL, debugging, software testing and development practices.',
    ],
  },
  {
    id: 'gokboru',
    period: 'June 2024 – July 2024',
    role: 'Internship Trainee',
    organization: 'Gokboru Tech',
    type: 'CLOUD & INFRASTRUCTURE INTERNSHIP',
    highlights: [
      'Gained hands-on experience with AWS fundamentals and cloud infrastructure.',
      'Developed practical skills in system setup, troubleshooting and cloud operations.',
    ],
  },
];

export const TECHNICAL_SKILLS = [
  {
    code: '01',
    category: 'Cloud',
    priority: 'PRIMARY',
    description: 'Core cloud platforms, IAM governance, compute orchestration & cloud administration.',
    items: ['AWS', 'Microsoft Azure'],
  },
  {
    code: '02',
    category: 'DevOps & Infrastructure',
    priority: 'PRIMARY',
    description: 'Containerization, declarative configuration management, orchestration & web serving.',
    items: ['Docker', 'Kubernetes', 'Ansible', 'Puppet', 'Git', 'Linux', 'Nginx'],
  },
  {
    code: '03',
    category: 'Monitoring & Observability',
    priority: 'PRIMARY',
    description: 'Telemetry collection, alerting thresholds, visualization & service health checks.',
    items: ['Prometheus', 'Grafana', 'Nagios'],
  },
  {
    code: '04',
    category: 'Programming',
    priority: 'CORE',
    description: 'Automation scripting, relational querying, web logic & systems fundamentals.',
    items: ['Python', 'SQL', 'JavaScript', 'C++'],
  },
  {
    code: '05',
    category: 'Development',
    priority: 'CORE',
    description: 'API engineering, backend frameworks & clean frontend interfaces.',
    items: ['FastAPI', 'Django', 'React.js', 'HTML', 'CSS'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  institution: 'Lovely Professional University',
  period: 'August 2022 – May 2026',
};

export const CERTIFICATIONS = [
  {
    title: 'Microsoft Certified: Azure Administrator Associate',
    issuer: 'Microsoft',
    code: 'CERT-AZ',
  },
  {
    title: 'SAP Certified – Data Analyst – SAP Analytics Cloud',
    issuer: 'SAP',
    code: 'CERT-SAP',
  },
  {
    title: 'Social Networks',
    issuer: 'NPTEL',
    code: 'CERT-NPTEL',
  },
];

export const COURSES = [
  {
    title: 'Certified Kubernetes Administrator course',
    provider: 'Coursera',
    code: 'CRS-K8S',
  },
  {
    title: 'IBM DevOps and Software Engineering',
    provider: 'IBM',
    code: 'CRS-DEVOPS',
  },
  {
    title: 'Understanding Cloud Fundamentals',
    provider: 'Cloud Foundations',
    code: 'CRS-CLOUD',
  },
  {
    title: 'Communication Strategies for a Virtual Age',
    provider: 'Professional Communication',
    code: 'CRS-COMM',
  },
];

export const ABOUT_CONTENT = {
  portrait: withBase('media/portrait-garden.jpg'),
  portraitCaption: 'TANYA SINGH - ARCHIVE PORTRAIT',
  paragraphs: [
    'I am a Computer Science graduate interested in DevOps, cloud infrastructure, automation and building reliable systems.',
    'Beyond technology, I am a creative and deeply curious person. I enjoy drawing, oil pastel colouring, arts and crafts, swimming and badminton.',
    'I believe in spirituality, personal growth and understanding life beyond professional achievements.',
    'I aspire to become more proactive, physically healthier, independent and disciplined while creating a peaceful and meaningful life.',
  ],
};

export const EXHIBITION_WORKS = [
  {
    id: 'pomegranates',
    plate: 'PLATE I',
    title: 'Blueberries & Pomegranates',
    medium: 'Oil pastel on paper',
    image: withBase('media/art-oilpastel-pomegranate.jpg'),
    note: 'Layered ultramarine and crimson oil pastel study exploring dense texture and bold color fields.',
    aspect: 'aspect-[3/4]',
    isPlaceholder: false,
  },
  {
    id: 'cupcake',
    plate: 'PLATE II',
    title: 'Color Study with Camel Pastels',
    medium: 'Oil pastel on paper',
    image: withBase('media/art-oilpastel-cupcake.jpg'),
    note: 'Playful impasto strokes contrasting bright yellow, cyan, and magenta.',
    aspect: 'aspect-[3/4]',
    isPlaceholder: false,
  },
  {
    id: 'pixilart',
    plate: 'PLATE III',
    title: 'Character Studies in Grid',
    medium: 'Digital pixel art (100x100)',
    image: withBase('media/art-pixilart.jpg'),
    note: 'Small-scale grid compositions built pixel by pixel - precision and play on the same canvas.',
    aspect: 'aspect-[4/5]',
    isPlaceholder: false,
  },
  {
    id: 'craft',
    plate: 'PLATE IV',
    title: 'Tactile Sculpted Miniatures',
    medium: 'Hand-molded clay craft',
    image: withBase('media/art-craft-clay.jpg'),
    note: 'Working with hands away from screens - shaping small everyday forms.',
    aspect: 'aspect-[3/4]',
    isPlaceholder: false,
  },
  {
    id: 'varanasi-sun',
    plate: 'PLATE V',
    title: 'River Horizon & Overhead Lines',
    medium: '35mm-style architectural observation',
    image: withBase('media/photo-ghat-sun.jpg'),
    note: 'Light, wire geometry, and stillness along the ghats at dawn.',
    aspect: 'aspect-[3/4]',
    isPlaceholder: false,
  },
];

export const DRAGGABLE_POLAROIDS = [
  {
    id: 'swim',
    label: '01 / NIGHT SWIM',
    caption: 'Water resets perspective - steady breathing and rhythm.',
    image: withBase('media/life-swimming.jpg'),
    initialX: 0,
    initialY: 0,
    rotate: -2.5,
  },
  {
    id: 'cycle',
    label: '02 / OUTDOORS',
    caption: 'Long shadow on afternoon pavement.',
    image: withBase('media/life-cycling.jpg'),
    initialX: 28,
    initialY: 16,
    rotate: 2,
  },
  {
    id: 'chess',
    label: '03 / QUIET STRATEGY',
    caption: 'Wooden board, unhurried moves.',
    image: withBase('media/life-chess.jpg'),
    initialX: -12,
    initialY: 22,
    rotate: -1.2,
  },
  {
    id: 'ghat',
    label: '04 / GANGA MAHAL GHAT',
    caption: 'Stone steps, architecture, and evening stillness.',
    image: withBase('media/portrait-varanasi.jpg'),
    initialX: 18,
    initialY: -8,
    rotate: 1.8,
  },
  {
    id: 'coast',
    label: '05 / HORIZON',
    caption: 'Empty shoreline and long shadow geometry.',
    image: withBase('media/photo-coast.jpg'),
    initialX: -8,
    initialY: 12,
    rotate: -1.6,
  },
  {
    id: 'stillness',
    label: '06 / SANCTUARY',
    caption: 'Quiet proportion, carved wood, and unhurried presence.',
    image: withBase('media/photo-buddha.jpg'),
    initialX: 14,
    initialY: -4,
    rotate: 2.2,
  },
];

export const MOVEMENT_DISCIPLINES = [
  {
    name: 'Swimming',
    tag: 'ENDURANCE & BREATH',
    detail:
      'Laps in quiet water build steady focus, breath control, and physical discipline away from terminals and dashboards.',
    image: withBase('media/life-swimming.jpg'),
  },
  {
    name: 'Badminton',
    tag: 'AGILITY & PRECISION',
    detail:
      'Fast footwork, split-second reads, and clean rallies - an active counterbalance to long engineering sessions.',
    image: null,
  },
];

export const DEFAULT_ASPIRATIONS = [
  {
    id: 'asp-1',
    pillar: '01 / PROACTIVE DISCIPLINE',
    text: 'Build consistent daily routines across systems engineering, study, and physical training.',
  },
  {
    id: 'asp-2',
    pillar: '02 / HEALTH & VITALITY',
    text: 'Stay physically healthier through regular swimming, badminton, and mindful movement.',
  },
  {
    id: 'asp-3',
    pillar: '03 / INDEPENDENCE',
    text: 'Grow into a self-reliant cloud and reliability engineer who takes full ownership of systems.',
  },
  {
    id: 'asp-4',
    pillar: '04 / STILLNESS & MEANING',
    text: 'Keep space for spirituality, art, and a peaceful life beyond external milestones.',
  },
];

export const REFLECTIONS = [
  {
    index: 'NOTE 01',
    title: 'Reliability is a quiet art',
    body: 'Well-designed infrastructure rarely calls attention to itself. Like good architecture or a steady breath, you notice it most through calm continuity.',
  },
  {
    index: 'NOTE 02',
    title: 'Seeing like an artist helps debugging',
    body: 'Oil pastels teach patience with layers; architecture teaches proportion. Both sharpen how I trace complex system dependencies.',
  },
  {
    index: 'NOTE 03',
    title: 'Beyond output',
    body: 'Curiosity, spirituality, and movement keep engineering grounded. Building a meaningful life matters as much as building resilient servers.',
  },
];


export const HERO_TICKER_ITEMS = [
  'DEVOPS AUTOMATION',
  'CLOUD INFRASTRUCTURE',
  'SITE RELIABILITY',
  'ANSIBLE & NGINX',
  'AWS EC2 / CLOUDWATCH / LAMBDA',
  'KUBERNETES & DOCKER',
  'PROMETHEUS & GRAFANA',
  'FASTAPI & SQLALCHEMY',
];

export const SKILL_CONTEXT = {
  AWS: {
    layer: 'Cloud Infrastructure & IAM Governance',
    role: 'Compute provisioning, CloudWatch metric alarms, Lambda event automation, and least-privilege IAM roles.',
    appliedIn: 'Project 02 - Governing EC2 Instances Using CloudWatch and Lambda & Gokboru Tech Internship',
  },
  'Microsoft Azure': {
    layer: 'Cloud Administration',
    role: 'Virtual networks, resource governance, identity management, and cloud workload operations.',
    appliedIn: 'Microsoft Certified: Azure Administrator Associate',
  },
  Docker: {
    layer: 'Container Runtime & Packaging',
    role: 'Packaging services into reproducible container images for predictable deployment across environments.',
    appliedIn: 'IBM DevOps and Software Engineering',
  },
  Kubernetes: {
    layer: 'Container Orchestration',
    role: 'Declarative workload scheduling, cluster state management, and service resilience.',
    appliedIn: 'Certified Kubernetes Administrator course (Coursera)',
  },
  Ansible: {
    layer: 'Configuration Management (IaC)',
    role: 'Agentless SSH orchestration using playbooks, modular roles, Jinja2 templates, and host inventories.',
    appliedIn: 'Project 01 - End-to-End DevOps Automation with Ansible and Nginx',
  },
  Puppet: {
    layer: 'Declarative Configuration Management',
    role: 'Enforcing consistent system baselines and infrastructure state definitions across hosts.',
    appliedIn: 'DevOps & Infrastructure Tooling',
  },
  Git: {
    layer: 'Source Control & Change History',
    role: 'Branching workflows, versioned playbooks, infrastructure manifests, and reproducible releases.',
    appliedIn: 'Projects 01, 02 & 03 (GitHub)',
  },
  Linux: {
    layer: 'Host Operating System',
    role: 'System administration, process diagnostics, permissions, networking, and daemon management.',
    appliedIn: 'Project 01 - End-to-End DevOps Automation with Ansible and Nginx',
  },
  Nginx: {
    layer: 'Web Serving & Reverse Proxy',
    role: 'Automated server block deployment, syntax validation, and zero-drift HTTP service reloads.',
    appliedIn: 'Project 01 - End-to-End DevOps Automation with Ansible and Nginx',
  },
  Prometheus: {
    layer: 'Metrics & Telemetry Scraping',
    role: 'Time-series metric collection and alerting rule evaluation for infrastructure observability.',
    appliedIn: 'Monitoring & Observability Stack',
  },
  Grafana: {
    layer: 'Observability Visualization',
    role: 'Operational dashboards correlating host health, service latency, and resource utilization.',
    appliedIn: 'Monitoring & Observability Stack',
  },
  Nagios: {
    layer: 'Host & Service Health Checks',
    role: 'Active uptime monitoring and threshold alerting for hosts and network services.',
    appliedIn: 'Monitoring & Observability Stack',
  },
  Python: {
    layer: 'Automation & Backend Engineering',
    role: 'Cloud automation scripts with Boto3 SDK and asynchronous REST API services.',
    appliedIn: 'Project 02 (AWS Lambda / Boto3) & Project 03 (FastAPI)',
  },
  SQL: {
    layer: 'Relational Data & Diagnostics',
    role: 'Querying, debugging, and validating enterprise data integrity in fintech and backend systems.',
    appliedIn: 'Intellect Design Arena Ltd. & Project 03 (SQLite)',
  },
  JavaScript: {
    layer: 'Interactive Web Logic',
    role: 'Client-side interactivity, state coordination, and modern React component architecture.',
    appliedIn: 'Portfolio & Web Engineering',
  },
  'C++': {
    layer: 'Systems & Algorithmic Foundations',
    role: 'Core computer science problem solving, memory concepts, and structured logic.',
    appliedIn: 'B.Tech Computer Science and Engineering',
  },
  FastAPI: {
    layer: 'High-Performance Python APIs',
    role: 'Dependency-injected JWT authentication, RBAC guards, and typed REST endpoints.',
    appliedIn: 'Project 03 - Finance Dashboard Backend API',
  },
  Django: {
    layer: 'Full-Featured Python Web Framework',
    role: 'Structured server-side models, routing, and administrative workflows.',
    appliedIn: 'Backend Web Development',
  },
  'React.js': {
    layer: 'Component UI Architecture',
    role: 'Modular user interfaces, interactive state transitions, and responsive layouts.',
    appliedIn: 'Frontend Development & Portfolio',
  },
  HTML: {
    layer: 'Semantic Document Structure',
    role: 'Accessible landmark hierarchy and clean markup.',
    appliedIn: 'Web Engineering',
  },
  CSS: {
    layer: 'Editorial Layout & Styling',
    role: 'Grid architecture, responsive typography, and hardware-accelerated transitions.',
    appliedIn: 'Web Engineering',
  },
};
