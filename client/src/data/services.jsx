import {
  FaCode, FaMobileAlt, FaCloud, FaChartLine, FaShieldAlt, FaHeadset,
  FaRocket, FaSearch, FaLayerGroup, FaBolt, FaSync, FaPlug,
  FaApple, FaAndroid, FaBell, FaServer, FaDatabase, FaLock,
  FaBullhorn, FaUsersCog, FaUserShield, FaFingerprint, FaClipboardCheck,
  FaPhoneVolume, FaTools, FaChartBar,
} from 'react-icons/fa';

// Single source of truth for the services shown on the Home page and their
// dedicated detail pages. Each entry carries everything a themed detail page needs.
export const services = [
  {
    slug: 'web-development',
    icon: <FaCode />,
    title: 'Web Development',
    desc: 'Custom websites and web applications built with modern technologies for optimal performance.',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=700&fit=crop',
    tagline: 'Fast, accessible, and beautiful web experiences engineered to convert and scale.',
    overview: [
      'We design and build web applications that feel effortless to use and are a joy to maintain. From marketing sites that load in milliseconds to complex dashboards handling millions of records, every project is grounded in clean architecture and measurable performance.',
      'Our engineers work in modern stacks — React, Next.js, TypeScript, and Node — paired with rigorous testing and CI/CD so you can ship confidently and often. The result is a product that performs on day one and keeps performing as you grow.',
    ],
    features: [
      { icon: <FaBolt />, title: 'Blazing Performance', desc: 'Core Web Vitals in the green, server-side rendering, and edge caching for instant loads everywhere.' },
      { icon: <FaLayerGroup />, title: 'Scalable Architecture', desc: 'Component-driven, well-tested codebases that stay easy to extend as your needs evolve.' },
      { icon: <FaPlug />, title: 'Seamless Integrations', desc: 'Connect CRMs, payment gateways, and any third-party API your business depends on.' },
      { icon: <FaSearch />, title: 'SEO & Accessibility', desc: 'Semantic, WCAG-compliant markup that ranks well and works for every visitor.' },
    ],
    deliverables: [
      'Responsive, pixel-perfect front-end built to your brand',
      'Robust APIs and database design',
      'Automated testing and CI/CD pipeline',
      'Analytics, monitoring, and SEO setup',
      'Documentation and team handover',
    ],
    stats: [
      { number: '98+', label: 'Lighthouse Score' },
      { number: '200+', label: 'Sites Shipped' },
      { number: '<1s', label: 'Avg Load Time' },
    ],
  },
  {
    slug: 'mobile-apps',
    icon: <FaMobileAlt />,
    title: 'Mobile Apps',
    desc: 'Native and cross-platform mobile applications that deliver seamless user experiences.',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=700&fit=crop',
    tagline: 'Native-quality apps for iOS and Android from a single, maintainable codebase.',
    overview: [
      'We craft mobile experiences your users will reach for every day. Whether you need a polished consumer app or a mission-critical field tool, we balance delightful design with the reliability and offline resilience real-world usage demands.',
      'Using React Native and Swift/Kotlin where it counts, we ship to both app stores faster and keep maintenance lean — without compromising on the smooth, native feel people expect from a top-tier app.',
    ],
    features: [
      { icon: <FaApple />, title: 'iOS Excellence', desc: 'Apps that respect Human Interface Guidelines and feel right at home on every iPhone and iPad.' },
      { icon: <FaAndroid />, title: 'Android Ready', desc: 'Material-driven interfaces tuned for the full diversity of the Android ecosystem.' },
      { icon: <FaBell />, title: 'Push & Real-Time', desc: 'Notifications, live updates, and offline sync that keep users engaged and informed.' },
      { icon: <FaSync />, title: 'One Codebase', desc: 'Cross-platform delivery that cuts cost and keeps both platforms perfectly in step.' },
    ],
    deliverables: [
      'App Store and Google Play submission',
      'Offline-first data synchronization',
      'Push notifications and deep linking',
      'Crash reporting and performance monitoring',
      'Ongoing release management',
    ],
    stats: [
      { number: '4.8★', label: 'Avg App Rating' },
      { number: '60+', label: 'Apps Launched' },
      { number: '1M+', label: 'Downloads' },
    ],
  },
  {
    slug: 'cloud-solutions',
    icon: <FaCloud />,
    title: 'Cloud Solutions',
    desc: 'Scalable cloud infrastructure and migration services for growing businesses.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=700&fit=crop',
    tagline: 'Resilient, cost-efficient cloud infrastructure that scales the moment you do.',
    overview: [
      'We help businesses move to the cloud and get the most out of it — designing infrastructure that is secure, observable, and automatically scales with demand. From lift-and-shift migrations to cloud-native rebuilds, we reduce risk and right-size your spend.',
      'With deep expertise across AWS, Google Cloud, and Azure, plus Docker, Kubernetes, and infrastructure-as-code, we give your team a platform that is reproducible, auditable, and ready for whatever comes next.',
    ],
    features: [
      { icon: <FaServer />, title: 'Auto-Scaling', desc: 'Infrastructure that grows and shrinks with traffic so you never over- or under-provision.' },
      { icon: <FaSync />, title: 'Zero-Downtime Migration', desc: 'Move workloads to the cloud without disrupting your customers or your team.' },
      { icon: <FaDatabase />, title: 'Managed Data', desc: 'Highly available databases with automated backups, failover, and disaster recovery.' },
      { icon: <FaChartBar />, title: 'Cost Optimization', desc: 'Continuous monitoring and tuning that typically cuts cloud bills by 20–40%.' },
    ],
    deliverables: [
      'Cloud architecture and migration plan',
      'Infrastructure-as-code (Terraform)',
      'CI/CD and container orchestration',
      'Monitoring, logging, and alerting',
      'Cost and security review',
    ],
    stats: [
      { number: '40%', label: 'Avg Cost Saved' },
      { number: '99.99%', label: 'Uptime Target' },
      { number: '3', label: 'Cloud Platforms' },
    ],
  },
  {
    slug: 'digital-strategy',
    icon: <FaChartLine />,
    title: 'Digital Strategy',
    desc: 'Data-driven strategies to help your business grow and stay ahead of competition.',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop',
    tagline: 'Turn ambitious goals into a clear, measurable roadmap your whole team can rally behind.',
    overview: [
      'Great technology only matters when it serves the business. We work alongside your leadership to translate goals into a pragmatic digital roadmap — prioritizing the initiatives that move the metrics that matter and sequencing them for early, visible wins.',
      'Grounded in research, analytics, and competitive insight, our strategists help you invest with confidence, avoid expensive detours, and build a foundation that compounds over time.',
    ],
    features: [
      { icon: <FaSearch />, title: 'Discovery & Research', desc: 'Deep dives into your market, users, and data to surface the real opportunities.' },
      { icon: <FaRocket />, title: 'Roadmapping', desc: 'A prioritized, phased plan with clear milestones, owners, and success metrics.' },
      { icon: <FaBullhorn />, title: 'Go-to-Market', desc: 'Positioning, channels, and launch plans that get your product in front of the right people.' },
      { icon: <FaChartBar />, title: 'Measurement', desc: 'Dashboards and KPIs so you always know what is working and what to do next.' },
    ],
    deliverables: [
      'Stakeholder and user research findings',
      'Prioritized opportunity backlog',
      'Phased digital roadmap',
      'KPI framework and dashboards',
      'Executive readout and recommendations',
    ],
    stats: [
      { number: '40%', label: 'Avg Engagement Lift' },
      { number: '120+', label: 'Strategy Engagements' },
      { number: '6wk', label: 'To First Insight' },
    ],
  },
  {
    slug: 'cybersecurity',
    icon: <FaShieldAlt />,
    title: 'Cybersecurity',
    desc: 'Comprehensive security solutions to protect your digital assets and data.',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=700&fit=crop',
    tagline: 'Protect what you have built with security woven into every layer of your stack.',
    overview: [
      'Security is not a checkbox — it is a continuous discipline. We help you find and fix vulnerabilities before attackers do, harden your infrastructure, and build a culture where security is everyone\'s job. Our approach follows OWASP best practices and proven frameworks.',
      'From penetration testing and code audits to compliance readiness for GDPR, HIPAA, and SOC 2, we give you the assurance — and the documentation — that your customers and regulators demand.',
    ],
    features: [
      { icon: <FaUserShield />, title: 'Penetration Testing', desc: 'Real-world attack simulations that reveal weaknesses before the wrong people find them.' },
      { icon: <FaFingerprint />, title: 'Identity & Access', desc: 'Least-privilege access, MFA, and secrets management done right across your systems.' },
      { icon: <FaLock />, title: 'Data Protection', desc: 'Encryption in transit and at rest, with sane key management and backup strategies.' },
      { icon: <FaClipboardCheck />, title: 'Compliance', desc: 'Guided readiness for GDPR, HIPAA, and SOC 2 — without the box-ticking theatre.' },
    ],
    deliverables: [
      'Vulnerability assessment and report',
      'Penetration test with remediation plan',
      'Hardened infrastructure configuration',
      'Incident response playbook',
      'Compliance documentation',
    ],
    stats: [
      { number: '24/7', label: 'Threat Monitoring' },
      { number: '100%', label: 'OWASP Coverage' },
      { number: '15min', label: 'Critical Response' },
    ],
  },
  {
    slug: '24-7-support',
    icon: <FaHeadset />,
    title: '24/7 Support',
    desc: 'Round-the-clock technical support to keep your operations running smoothly.',
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=700&fit=crop',
    tagline: 'A real human, any hour of the day, treating your uptime as seriously as you do.',
    overview: [
      'Software does not keep office hours, and neither do we. Our support teams monitor your systems around the clock, respond to incidents fast, and proactively head off problems before they reach your customers.',
      'With guaranteed response times, transparent reporting, and a named team that knows your stack, support stops being a cost centre and becomes a competitive advantage.',
    ],
    features: [
      { icon: <FaPhoneVolume />, title: 'Always Available', desc: 'Round-the-clock coverage with a real engineer on call — never a maze of phone menus.' },
      { icon: <FaBolt />, title: 'Rapid Response', desc: 'Critical issues acknowledged within 15 minutes and worked until they are resolved.' },
      { icon: <FaTools />, title: 'Proactive Maintenance', desc: 'Patches, updates, and monitoring that prevent fires instead of just fighting them.' },
      { icon: <FaUsersCog />, title: 'Dedicated Team', desc: 'A consistent crew that learns your systems and gets faster with every interaction.' },
    ],
    deliverables: [
      'Defined SLAs and escalation paths',
      'Proactive monitoring and alerting',
      'Monthly health and incident reports',
      'Patch and dependency management',
      'Dedicated support channel',
    ],
    stats: [
      { number: '15min', label: 'Critical Response' },
      { number: '99.9%', label: 'SLA Met' },
      { number: '24/7', label: 'Coverage' },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
