// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit this file, not the components.
// ─────────────────────────────────────────────────────────────

import gdIcon from '../assets/glassdoctor/icon.png'
import gdDashboard from '../assets/glassdoctor/dashboard.webp'
import gdMenu from '../assets/glassdoctor/menu.webp'
import gdLogin from '../assets/glassdoctor/login.webp'
import gdProfit from '../assets/glassdoctor/profit.webp'
import gdReceivables from '../assets/glassdoctor/receivables.webp'
import gdJobs from '../assets/glassdoctor/jobs.webp'
import gdPayables from '../assets/glassdoctor/payables.webp'
import gdwHome from '../assets/glassdoctor-web/home.webp'
import gdwServices from '../assets/glassdoctor-web/services.webp'
import gdwAbout from '../assets/glassdoctor-web/about.webp'
import gdwMobile from '../assets/glassdoctor-web/mobile.webp'

export const profile = {
  name: 'Joel Joseph',
  location: 'Kerala, India',
  roleWords: ['AI Engineer', 'Full Stack Developer', 'Java Backend Engineer', 'Flutter App Developer', 'GenAI Builder'],
  headline: 'AI Engineer and Full Stack Developer',
  tagline: 'I build applications that teach, and AI systems that can be trusted.',
  openTo: 'Open to Java backend, full stack and GenAI engineering roles',
  shortBio:
    'I am a software engineer at TCS with 1.5 years of experience building backend services, full-stack and mobile apps, and AI systems. I enjoy turning complex ideas into tools people can learn from and trust.',
  longBio: [
    'I am Joel Joseph, an Associate System Engineer at Tata Consultancy Services (TCS) in Kerala, India. Over the past year and a half I have built Java and Spring Boot microservices, React front ends, Flutter mobile apps live on Google Play, and GenAI applications in Python.',
    'My AI work covers agents, RAG pipelines, MCP tools and LLM evaluation, and I add guardrails, hallucination detection, content filtering, human-in-the-loop review and PII protection to everything I ship.',
    'I am a Claude Certified Architect - Professional (Anthropic), and I am completing my MCA alongside my job.',
  ],
  interests: [
    { icon: '🧠', title: 'Studying random concepts', text: 'If it is a good idea, I will go down the rabbit hole.' },
    { icon: '🎌', title: 'Anime', text: 'Long arcs, big stakes. Great for unwinding.' },
    { icon: '🎓', title: 'Teaching', text: 'Explaining something well is the best way to learn it.' },
  ],
  stats: [
    { value: 1.5, suffix: '+ yrs', label: 'Professional experience', decimals: 1 },
    { value: 400, suffix: '+', label: 'Trainees supported' },
    { value: 350, suffix: '+', label: 'UAT users supported' },
    { value: 5, suffix: '', label: 'AI & cloud certifications' },
  ],
}

export const links = {
  email: 'joeljoseph.mail@gmail.com',
  // Phone is hidden by default on a public site. Set showPhone to true if you want it visible.
  phone: '+91 9567340282',
  showPhone: false,
  linkedin: 'https://www.linkedin.com/in/joel-joseph0',
  github: 'https://github.com/JoelJoseph0',
  githubProfileRepo: 'https://github.com/JoelJoseph0/JoelJoseph0',
  leetcode: 'https://leetcode.com/u/Joel0611/',
  credly: 'https://www.credly.com/users/joel-joseph.72be2c7f',
  // File lives in /public. To switch to a PDF, export it from Word, drop it in /public and change this name.
  resume: 'Joel_Joseph_Resume.docx',
}

export const experience = [
  {
    role: 'Associate System Engineer',
    org: 'Tata Consultancy Services (TCS)',
    place: 'Kerala, India',
    period: '26 June 2025 – Present',
    current: true,
    points: [
      'Design and develop RESTful APIs and microservices in Java and Spring Boot (Spring MVC, Spring Data JPA, Hibernate) over PostgreSQL and MySQL, secured with Spring Security, JWT and OAuth 2.0.',
      'Build React and TypeScript front ends that consume the REST APIs, with Redux state management and error handling.',
      'Implemented Kafka messaging on containerised services (Docker, Kubernetes) for CBL, an internal TCS application.',
      'Supported UAT with 350+ users, tracing and debugging issues through logs.',
      'Run JUnit, Postman and integration tests in Jenkins on every build, and diagnose failing and flaky tests.',
      'Build LLM applications with LangChain and LangGraph, including RAG pipelines with FAISS and agents with tool calling and MCP, with guardrails, hallucination detection, content filtering, PII masking, LangSmith evaluation and human-in-the-loop review.',
      'Use Claude Code, GitHub Copilot and Cursor for code analysis, refactoring, test writing and documentation, with human review.',
    ],
    tags: ['Java', 'Spring Boot', 'Kafka', 'Kubernetes', 'React', 'TypeScript', 'LangGraph'],
  },
  {
    role: 'Teaching Assistant, TCS Ignite',
    org: 'Tata Consultancy Services (TCS)',
    place: 'Kerala, India',
    period: '1 year',
    current: false,
    points: [
      'Supported 400+ trainees in web technologies: React, Angular, Node.js, Express and MongoDB.',
      'Worked with batches of 50+ trainees at a time.',
    ],
    tags: ['React', 'Angular', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    role: 'Flutter Intern',
    org: 'Inmakes Infotech Pvt. Ltd.',
    place: 'Kochi, Kerala',
    period: '3 months, ended 22 May 2025',
    current: false,
    points: [
      'Worked on the company\u2019s Flutter projects as a Flutter intern.',
      'Completed assigned projects and met deadlines.',
    ],
    tags: ['Flutter'],
  },
]

import growvaIcon from '../assets/growva/icon.png'
import growvaHome from '../assets/growva/home.webp'
import growvaProduct from '../assets/growva/product.webp'
import growvaCart from '../assets/growva/cart.webp'

import zenovaIcon from '../assets/zenova/icon.png'
import zenovaDoctors from '../assets/zenova/doctors.webp'
import zenovaHospitals from '../assets/zenova/hospitals.webp'
import zenovaPlatform from '../assets/zenova/platform.webp'
import zenovaCare from '../assets/zenova/care.webp'

// Source code for office and client projects is private, so live apps are linked instead.
export const projectsIntro =
  'Two Flutter apps live on Google Play, a business app and a live website for a UAE glass company, and three platforms built at TCS. The TCS projects are internal, so their source is private.'

export const projects = [
  {
    id: 'growva',
    visual: 'phones',
    icon: growvaIcon,
    screens: [
      { src: growvaHome, alt: 'Growva home screen with a banner, category tiles, search and Ozone Washed products' },
      { src: growvaProduct, alt: 'Growva product page for apples with price, Ozone washed badge and Add to Cart button' },
      { src: growvaCart, alt: 'Growva cart with quantity controls, promo code, free delivery and a Go to Checkout button' },
    ],
    kicker: 'Mobile app · Live on Google Play',
    title: 'Growva',
    summary:
      'A grocery delivery app for fresh vegetables, meat and fish, built around produce that is ozone washed. Built and released end to end, and live on the Google Play Store.',
    points: [
      'Browse by category with search, a wishlist, product pages and an Ozone Washed, pesticide-free collection.',
      'Cart with quantity controls, promo codes and checkout, with real-time order tracking and secure in-app Razorpay payments.',
      'Admin module for product management, real-time order status updates and revenue analytics filterable by day, month or year.',
    ],
    tech: ['Flutter', 'Firebase', 'Razorpay'],
    links: [{ label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=app.growvagreen.store' }],
  },
  {
    id: 'zenova-med',
    visual: 'phones',
    accent: '30, 30, 160',
    icon: zenovaIcon,
    screens: [
      { src: zenovaDoctors, alt: 'Zenova Med booking screen listing doctors by specialization with slots available today and Book Appointment buttons' },
      { src: zenovaHospitals, alt: 'Zenova Med hospital listing with photos, ratings, distance and specialties' },
      { src: zenovaPlatform, alt: 'Zenova Med feature list: smarter appointment booking, real-time doctor availability, one app for healthcare, secure experience' },
      { src: zenovaCare, alt: 'Zenova Med app overview: Your Care, Our Priority' },
    ],
    kicker: 'Healthcare platform · Patient app live on Google Play',
    title: 'Zenova Med',
    summary:
      'A three-module healthcare platform for hospitals and clinics in Kyrgyzstan. The patient app is live on the Google Play Store.',
    points: [
      'Patient app: find nearby hospitals, find doctors by specialization or name, book appointments and consult doctors.',
      'Hospital module to manage bookings and allocate doctor schedules.',
      'Admin module to onboard and manage hospitals.',
    ],
    tech: ['Flutter', 'Firebase'],
    links: [{ label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.zenovapatient.app' }],
  },
  {
    id: 'glass-doctor',
    visual: 'devices',
    wide: true,
    icon: gdIcon,
    devices: {
      wide: [
        { src: gdProfit, label: 'Profit and loss', alt: 'The Glass Doctor profit and loss report with revenue, costs, margins and a six month chart' },
        { src: gdReceivables, label: 'Customer receivables', alt: 'The Glass Doctor customer receivables with overdue totals, invoice ageing and post-dated cheques' },
        { src: gdJobs, label: 'Job management', alt: 'The Glass Doctor job management with job counts, a stage chart and the job list' },
        { src: gdPayables, label: 'Supplier payables', alt: 'The Glass Doctor supplier payables with outstanding balances and scheduled cheques' },
      ],
      phones: [
        { src: gdDashboard, alt: 'The Glass Doctor phone dashboard with receivable, payable, cash and revenue totals' },
        { src: gdMenu, alt: 'The Glass Doctor phone menu listing jobs, customers, payroll and accounts' },
        { src: gdLogin, alt: 'The Glass Doctor owner login screen' },
      ],
    },
    kicker: 'Flutter app · Business management · In active development',
    title: 'The Glass Doctor',
    summary:
      'A Flutter and Firebase app that runs the day-to-day books of a glass-fitting business in the UAE. It follows each job from order to invoice to payment, and works out receivables, payables, cash and profit live from a single transaction ledger.',
    points: [
      'Jobs from New to Closed with customer advances, numbered VAT invoices as PDFs, and credit notes.',
      'Receivables and payables with ageing, part payments, customer statements and post-dated cheques that post on their cheque date.',
      'Payroll, cash and bank accounts, a partners’ account, profit and loss (overall and per job) and a VAT summary.',
      'Firestore rules limit every record to its owner. The money calculations are plain Dart, covered by 50 automated tests.',
    ],
    tech: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    links: [],
  },
  {
    id: 'glass-doctor-web',
    visual: 'devices',
    accent: '140, 112, 70',
    icon: gdIcon,
    devices: {
      wide: [
        { src: gdwHome, label: 'Home', alt: 'The Glass Doctor website home page with a glass office photo and the headline Excellence Through Transparency' },
        { src: gdwServices, label: 'Services', alt: 'The Glass Doctor website services page with photos of glass partitions and aluminium work' },
        { src: gdwAbout, label: 'About', alt: 'The Glass Doctor website about page' },
      ],
      phones: [{ src: gdwMobile, alt: 'The Glass Doctor website home page on a phone' }],
    },
    kicker: 'Business website · Live',
    title: 'The Glass Doctor Website',
    summary:
      'The public website for The Glass Doctor, a glass and aluminium company in Sharjah, UAE. It presents the services, completed work and areas served, and lets visitors ask for a quote.',
    points: [
      'Home, about, services, projects and contact pages, with a gallery of commercial and residential work.',
      'Quote requests through a contact form (EmailJS) and a one-tap WhatsApp button.',
      'Pages pre-rendered at build time for search engines, with layouts for phone and desktop.',
      'Deployed to the company’s own domain with GitHub Actions.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'EmailJS'],
    links: [{ label: 'Visit website', href: 'https://theglassdoctor.ae/' }],
  },
  {
    id: 'stack-bridge',
    visual: 'stack',
    kicker: 'Learning platform · TCS project',
    title: 'Stack-Bridge: CBL and LearnX',
    summary:
      'Two connected learning applications. CBL teaches Java, Python, C# and JavaScript with an in-built code editor. LearnX teaches full stacks (React, Angular, Spring Boot, Django) and lets learners compare frameworks side by side.',
    points: [
      'Monolith re-architected into Spring Boot microservices over Kafka on Kubernetes, with a Jenkins pipeline.',
      'LLM-generated coding questions and test cases, reviewed by an admin before they reach learners.',
      'LLM tutor for learners’ doubts, a RAG chatbot and an LLM-based code evaluation service.',
      'Learn Angular by comparison with React, with a practice editor built in.',
    ],
    tech: ['Java', 'Spring Boot', 'Kafka', 'Docker', 'Kubernetes', 'Jenkins', 'Python', 'LangChain', 'FAISS'],
    links: [], // e.g. { label: 'Live demo', href: 'https://...' }, { label: 'Source', href: 'https://github.com/...' }
  },
  {
    id: 'code2agent',
    visual: 'embeddings',
    kicker: 'Interactive GenAI course · TCS project',
    title: 'Code2Agent',
    summary:
      'An agentic AI learning platform that teaches GenAI from the basics, so a learner who knows Python and FastAPI can become confident building with LLMs.',
    points: [
      'Video and text lectures for every concept, plus notebooks and a Monaco editor where an AI agent reviews the learner’s code.',
      'Playgrounds that show what happens inside: visualised embeddings with similarity search, tokenisation and token counts, prompting across models.',
      'Playgrounds for RAG pipelines, tool calling, MCP servers, agentic AI and step-by-step LangGraph workflows.',
    ],
    tech: ['Python', 'LangChain', 'LangGraph', 'MCP', 'Monaco Editor'],
    links: [],
  },
  {
    id: 'nexora',
    visual: 'scanner',
    kicker: 'Security tooling · TCS project',
    title: 'Nexora: LLM Codebase Scanner',
    summary:
      'A full-stack platform where LLM agents scan a codebase and flag security vulnerabilities, with findings shown in a dashboard and D3.js visualisations.',
    points: [
      'Agent workflows built with LangChain and LangGraph.',
      'React dashboard and D3.js visualisations backed by FastAPI and Django services with PostgreSQL.',
    ],
    tech: ['React', 'Python', 'FastAPI', 'Django', 'D3.js', 'PostgreSQL', 'LangChain', 'LangGraph'],
    links: [],
  },
]

export const trustedAi = {
  title: 'AI you can put your name on',
  text: 'Every AI feature I ship goes through the same safety layers, so it is useful on day one and still safe on day one hundred.',
  items: [
    { name: 'Guardrails', text: 'Input and output rules that keep models inside the lines.' },
    { name: 'Hallucination detection', text: 'Grounding checks against retrieved sources.' },
    { name: 'Content filtering', text: 'Unsafe or off-topic content is blocked before it ships.' },
    { name: 'Human-in-the-loop', text: 'An admin reviews generated content before learners see it.' },
    { name: 'PII protection', text: 'Personal data is masked before it reaches a model.' },
    { name: 'Tracing & evaluation', text: 'LangSmith traces and evals to catch regressions.' },
  ],
}

export const skillGroups = [
  { name: 'Languages', color: 'indigo', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  {
    name: 'Backend',
    color: 'teal',
    items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'FastAPI', 'Django', 'Node.js', 'Express.js', 'REST APIs', 'Microservices', 'Apache Kafka', 'JWT', 'OAuth 2.0', 'Swagger / OpenAPI'],
  },
  { name: 'Frontend & Mobile', color: 'coral', items: ['React', 'Next.js', 'Angular', 'Redux', 'TypeScript', 'HTML', 'CSS', 'Flutter', 'Firebase', 'Razorpay'] },
  {
    name: 'AI & GenAI',
    color: 'violet',
    items: ['LangChain', 'LangGraph', 'LlamaIndex', 'AI agents', 'RAG', 'MCP', 'Embeddings', 'FAISS', 'Tool calling', 'Prompt engineering', 'Structured outputs', 'Tokenisation', 'Token tracking', 'Pydantic', 'Pydantic AI', 'PyTorch', 'TensorFlow'],
  },
  {
    name: 'Responsible AI',
    color: 'indigo',
    items: ['Guardrails', 'Hallucination detection', 'Content filtering', 'Human-in-the-loop review', 'PII protection', 'LangSmith tracing & evals'],
  },
  { name: 'Databases', color: 'teal', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { name: 'Testing', color: 'coral', items: ['JUnit', 'Postman', 'Selenium', 'Integration testing', 'Flaky-test diagnosis'] },
  {
    name: 'DevOps & Cloud',
    color: 'violet',
    items: ['Jenkins CI/CD', 'Docker', 'Kubernetes', 'Git / GitHub', 'Linux', 'AWS (EC2, RDS, S3, Route 53, CloudFront, IAM, Lambda, API Gateway)', 'Azure AI', 'Terraform (working knowledge)'],
  },
  { name: 'AI coding tools', color: 'indigo', items: ['Claude Code', 'GitHub Copilot', 'Cursor'] },
]

export const studiedOnly = { name: 'Studied, tutorial level', items: ['AutoGen', 'Voice agents'] }

// Words shown on the 3D skill sphere (a highlight reel, the full list is next to it)
export const sphereSkills = [
  ['Java', 'indigo'], ['Spring Boot', 'teal'], ['Python', 'indigo'], ['React', 'coral'], ['Kafka', 'teal'],
  ['LangChain', 'violet'], ['LangGraph', 'violet'], ['RAG', 'violet'], ['MCP', 'violet'], ['AI agents', 'violet'],
  ['FastAPI', 'teal'], ['Django', 'teal'], ['Kubernetes', 'indigo'], ['Docker', 'indigo'], ['Jenkins', 'indigo'],
  ['PostgreSQL', 'coral'], ['MongoDB', 'coral'], ['TypeScript', 'indigo'], ['Angular', 'coral'], ['Next.js', 'coral'],
  ['FAISS', 'violet'], ['Guardrails', 'teal'], ['LangSmith', 'violet'], ['JUnit', 'coral'], ['AWS', 'indigo'],
  ['Claude Code', 'violet'], ['Embeddings', 'violet'], ['Microservices', 'teal'], ['Flutter', 'coral'], ['Firebase', 'coral'], ['Pydantic', 'indigo'],
]

export const certifications = [
  {
    group: 'pro',
    badge: 'PRO',
    issuer: 'Anthropic',
    name: 'Claude Certified Architect - Professional',
    status: 'Issued Oct 24, 2026 · Expires Oct 24, 2027',
    blurb: 'For experienced solution architects: designing and leading enterprise-scale Claude deployments, architecting integrations, and applying governance and responsible deployment practices. Earned by passing a proctored exam.',
    color: 'coral',
    featured: true,
    skills: ['AI Governance', 'Context engineering', 'Enterprise Architecture', 'Evaluation & optimization', 'Integration Architecture', 'Risk Management', 'Solution Design', 'Stakeholder Management'],
  },
  {
    group: 'pro',
    badge: 'ASSOC',
    issuer: 'Anthropic',
    name: 'Claude Certified Associate - Foundations',
    status: 'Valid until Jul 25, 2027',
    color: 'coral',
    skills: [],
  },
  {
    group: 'pro',
    badge: 'AZ',
    issuer: 'Microsoft',
    name: 'Microsoft Certified: Azure AI Engineer Associate',
    status: 'Earned Apr 13, 2026 · Expires Apr 14, 2027 · Active',
    color: 'indigo',
    skills: [],
  },
  {
    group: 'pro',
    badge: 'GEM',
    issuer: 'Google Cloud',
    name: 'Build with Gemini',
    status: 'Issued Sep 22, 2026 · Skill badge, intermediate',
    blurb: 'Validates knowledge of AI platform governance and security with Gemini.',
    color: 'violet',
    skills: ['Artificial Intelligence (AI)', 'Gemini Enterprise', 'Prompt Engineering'],
  },
  {
    group: 'pro',
    badge: 'T2',
    issuer: 'Explore Google Cloud',
    name: 'Build with Gemini - Track 2: Platform IT Developer',
    status: 'Issued Oct 6, 2026',
    color: 'teal',
    skills: [],
  },
]

export const training = [
  {
    badge: 'AWS',
    issuer: 'NxtWave · CCBP 4.0 Academy',
    name: 'Building and deploying an application on AWS',
    status: 'Certificate of completion · Jun 11, 2024',
    color: 'teal',
    skills: ['EC2', 'RDS', 'Route 53', 'S3', 'CloudFront'],
  },
  {
    badge: 'FLT',
    issuer: 'Zoople Technologies',
    name: 'Flutter Development course',
    status: 'Certificate of completion · May 6 – Jul 6, 2024 (2 months)',
    color: 'coral',
    skills: [],
  },
  {
    badge: 'WS',
    issuer: 'Zoople Technologies',
    name: 'Flutter Development workshop',
    status: 'Certificate of participation · one-day workshop, Jul 2, 2024',
    color: 'coral',
    skills: [],
  },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Sikkim Manipal University', period: 'Jan 2026 – 2028 (expected)', note: 'Online distance education, alongside full-time work' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'Kristu Jyoti College of Management and Technology', period: '2022 – 2025', note: '' },
]
