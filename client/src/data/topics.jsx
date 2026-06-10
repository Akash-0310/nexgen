import {
  FaCode, FaMobileAlt, FaCloud, FaShieldAlt, FaRobot, FaChartLine,
  FaServer, FaShoppingCart, FaBolt, FaApple, FaAndroid, FaSync, FaRocket,
  FaCogs, FaChartBar, FaUserShield, FaClipboardCheck, FaLock, FaFingerprint,
  FaDatabase, FaSearch, FaBullhorn,
} from 'react-icons/fa';

// Topics shown in the Resources "Explore What Interests You" grid.
// Each links to a themed topic landing page.
export const topics = [
  {
    slug: 'web-development',
    icon: <FaCode />,
    title: 'Web Development',
    count: '42 articles',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=700&fit=crop',
    tagline: 'Everything on building fast, accessible, and maintainable web experiences.',
    overview: [
      'From your first component to a platform serving millions, this collection covers the patterns, tools, and trade-offs behind modern web development. Our team distills what actually works in production — not just what trends on social media.',
      'Expect deep dives on architecture, performance, accessibility, and developer experience, all written by engineers who ship this work every day.',
    ],
    points: [
      'Modern front-end architecture with React and Next.js',
      'API design and back-end best practices',
      'Core Web Vitals and performance tuning',
      'Accessibility and SEO fundamentals',
    ],
    subtopics: [
      { icon: <FaCode />, title: 'Front-End', desc: 'Component architecture, state management, and design systems that scale.' },
      { icon: <FaServer />, title: 'Back-End & APIs', desc: 'REST and GraphQL design, auth, and data modelling done right.' },
      { icon: <FaShoppingCart />, title: 'E-Commerce', desc: 'Headless commerce, checkout optimization, and conversion patterns.' },
      { icon: <FaBolt />, title: 'Performance', desc: 'Caching, rendering strategies, and shipping under-one-second loads.' },
    ],
    articles: [
      { title: 'Choosing Between SSR, SSG, and CSR', readTime: '9 min read' },
      { title: 'A Practical Guide to Design Systems', readTime: '12 min read' },
      { title: 'Database Indexing for Web Developers', readTime: '7 min read' },
      { title: 'Hitting 100 on Core Web Vitals', readTime: '10 min read' },
    ],
  },
  {
    slug: 'mobile',
    icon: <FaMobileAlt />,
    title: 'Mobile',
    count: '28 articles',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=700&fit=crop',
    tagline: 'Designing and shipping native-quality apps for iOS and Android.',
    overview: [
      'Mobile users are demanding and unforgiving — a slow or clunky app gets deleted in seconds. This topic gathers our best thinking on building apps people keep on their home screen.',
      'We cover the full journey: platform conventions, offline resilience, performance, and the realities of getting through app-store review.',
    ],
    points: [
      'Native vs cross-platform decision making',
      'Offline-first data and sync patterns',
      'Push notifications and deep linking',
      'App Store and Play Store optimization',
    ],
    subtopics: [
      { icon: <FaApple />, title: 'iOS', desc: 'Swift, SwiftUI, and Human Interface Guidelines in practice.' },
      { icon: <FaAndroid />, title: 'Android', desc: 'Kotlin, Material Design, and handling device fragmentation.' },
      { icon: <FaSync />, title: 'Cross-Platform', desc: 'Sharing one codebase with React Native without the compromises.' },
      { icon: <FaRocket />, title: 'Launch & Growth', desc: 'Store optimization, analytics, and retention strategies.' },
    ],
    articles: [
      { title: 'React Native vs Native in 2024', readTime: '11 min read' },
      { title: 'Designing for Offline-First Mobile', readTime: '8 min read' },
      { title: 'Surviving App Store Review', readTime: '6 min read' },
      { title: 'Mobile Performance Profiling 101', readTime: '9 min read' },
    ],
  },
  {
    slug: 'cloud-devops',
    icon: <FaCloud />,
    title: 'Cloud & DevOps',
    count: '35 articles',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=700&fit=crop',
    tagline: 'Building infrastructure that scales, heals, and stays affordable.',
    overview: [
      'Great infrastructure is invisible — it just works, scales when you need it, and never wakes you up at 3am. This collection covers how to design, automate, and operate cloud systems with confidence.',
      'From CI/CD pipelines to Kubernetes and cost optimization, these guides are grounded in real production experience across AWS, GCP, and Azure.',
    ],
    points: [
      'Infrastructure-as-code with Terraform',
      'CI/CD pipelines that ship safely',
      'Containers, Kubernetes, and serverless',
      'Observability and cost optimization',
    ],
    subtopics: [
      { icon: <FaCogs />, title: 'CI/CD', desc: 'Automated, reliable pipelines from commit to production.' },
      { icon: <FaCloud />, title: 'Containers', desc: 'Docker and Kubernetes patterns for real workloads.' },
      { icon: <FaServer />, title: 'Infrastructure as Code', desc: 'Reproducible, reviewable infrastructure with Terraform.' },
      { icon: <FaChartBar />, title: 'Observability', desc: 'Logging, metrics, and tracing you can actually act on.' },
    ],
    articles: [
      { title: 'Cutting Your Cloud Bill by 40%', readTime: '10 min read' },
      { title: 'Zero-Downtime Deployments Explained', readTime: '8 min read' },
      { title: 'Do You Actually Need Kubernetes?', readTime: '12 min read' },
      { title: 'Terraform Patterns That Scale', readTime: '9 min read' },
    ],
  },
  {
    slug: 'security',
    icon: <FaShieldAlt />,
    title: 'Security',
    count: '19 articles',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=700&fit=crop',
    tagline: 'Protecting your product, your data, and your customers\' trust.',
    overview: [
      'Security is a continuous discipline, not a one-time audit. This topic brings together practical guidance on finding and fixing vulnerabilities, hardening systems, and meeting compliance requirements.',
      'Whether you are preparing for SOC 2, locking down access, or responding to an incident, these resources help you do it methodically and without the fear-mongering.',
    ],
    points: [
      'OWASP Top 10 and how to defend against it',
      'Identity, access, and secrets management',
      'Encryption in transit and at rest',
      'Compliance readiness: SOC 2, GDPR, HIPAA',
    ],
    subtopics: [
      { icon: <FaUserShield />, title: 'Penetration Testing', desc: 'Find weaknesses before attackers do, then fix them.' },
      { icon: <FaClipboardCheck />, title: 'Compliance', desc: 'Pragmatic paths to SOC 2, GDPR, and HIPAA readiness.' },
      { icon: <FaLock />, title: 'Data Protection', desc: 'Encryption, backups, and sane key management.' },
      { icon: <FaFingerprint />, title: 'Identity & Access', desc: 'MFA, least-privilege, and zero-trust fundamentals.' },
    ],
    articles: [
      { title: 'A Founder\'s Guide to SOC 2', readTime: '13 min read' },
      { title: 'Stopping the OWASP Top 10', readTime: '11 min read' },
      { title: 'Secrets Management Done Right', readTime: '7 min read' },
      { title: 'Writing an Incident Response Plan', readTime: '9 min read' },
    ],
  },
  {
    slug: 'ai-machine-learning',
    icon: <FaRobot />,
    title: 'AI & Machine Learning',
    count: '23 articles',
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=700&fit=crop',
    tagline: 'Adding intelligence to your product in ways that genuinely help.',
    overview: [
      'AI can transform a product — or quietly erode user trust. This collection focuses on the pragmatic side of machine learning: where it adds real value, how to ship it responsibly, and how to keep humans in control.',
      'From large language models to recommendation engines and automation, we cut through the hype to what actually moves the needle.',
    ],
    points: [
      'Choosing problems where AI truly helps',
      'Building with LLMs and RAG safely',
      'Evaluation, guardrails, and human oversight',
      'Managing cost, latency, and privacy',
    ],
    subtopics: [
      { icon: <FaRobot />, title: 'LLMs & Assistants', desc: 'Prompting, RAG, and shipping reliable AI features.' },
      { icon: <FaDatabase />, title: 'Data & Pipelines', desc: 'Clean data, feature stores, and training workflows.' },
      { icon: <FaCogs />, title: 'Automation', desc: 'Document processing and workflow automation that scales.' },
      { icon: <FaChartLine />, title: 'Predictive Analytics', desc: 'Forecasting and recommendations that drive decisions.' },
    ],
    articles: [
      { title: 'When (Not) to Use an LLM', readTime: '10 min read' },
      { title: 'Building a Production RAG Pipeline', readTime: '14 min read' },
      { title: 'Evaluating AI Features Honestly', readTime: '8 min read' },
      { title: 'Controlling AI Cost and Latency', readTime: '7 min read' },
    ],
  },
  {
    slug: 'strategy-growth',
    icon: <FaChartLine />,
    title: 'Strategy & Growth',
    count: '31 articles',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop',
    tagline: 'Turning technology investment into measurable business growth.',
    overview: [
      'Technology only matters when it serves the business. This topic explores how to set the right priorities, measure what matters, and grow sustainably without chasing every shiny object.',
      'Drawing on dozens of engagements, these resources help leaders make confident, data-driven decisions about where to invest next.',
    ],
    points: [
      'Building a pragmatic digital roadmap',
      'Defining KPIs that actually matter',
      'Go-to-market and positioning',
      'Measuring and improving over time',
    ],
    subtopics: [
      { icon: <FaSearch />, title: 'Discovery & Research', desc: 'Understanding your market, users, and real opportunities.' },
      { icon: <FaRocket />, title: 'Roadmapping', desc: 'Prioritized, phased plans with clear success metrics.' },
      { icon: <FaBullhorn />, title: 'Go-to-Market', desc: 'Positioning, channels, and launches that land.' },
      { icon: <FaChartBar />, title: 'Measurement', desc: 'Dashboards and KPIs that guide the next decision.' },
    ],
    articles: [
      { title: 'Building a Roadmap That Survives Reality', readTime: '11 min read' },
      { title: 'KPIs vs Vanity Metrics', readTime: '6 min read' },
      { title: 'Positioning for Crowded Markets', readTime: '9 min read' },
      { title: 'From Idea to MVP in 90 Days', readTime: '10 min read' },
    ],
  },
];

export const getTopic = (slug) => topics.find((t) => t.slug === slug);
