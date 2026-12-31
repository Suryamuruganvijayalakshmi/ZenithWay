/**
 * ZenithWay Technologies — Startup Content & SEO Metadata
 * Migrated cleanly from the former SignBridge site and rebranded for
 * ZenithWay Technologies (zenithway.online).
 */

export const PAGE_META = {
    home: {
        path: '/',
        title: 'ZenithWay Technologies — Software, AI, Cloud, IoT & Smart Products',
        description:
            'ZenithWay Technologies (formerly SignBridge) builds NFC Smart Cards, FarmCargo, ToolSaga, LostPoll, AI systems, cloud software, IoT hardware, and rapid startup MVPs.',
    },
    products: {
        path: '/products',
        title: 'Products | ZenithWay Technologies',
        description:
            'Explore ZenithWay Technologies products: NFC Smart Card, FarmCargo agricultural procurement intelligence, ToolSaga Indian daily utilities, and LostPoll classroom polling.',
    },
    solutions: {
        path: '/solutions',
        title: 'Capabilities & Solutions | ZenithWay Technologies',
        description:
            'Full-stack software engineering, AI & machine learning, cloud infrastructure, IoT & embedded systems, signal processing, and rapid product development by ZenithWay Technologies.',
    },
    about: {
        path: '/about',
        title: 'About Us | ZenithWay Technologies',
        description:
            'About ZenithWay Technologies, formerly SignBridge—engineering philosophy, brand identity, transition to zenithway.online, and Erode studio details.',
    },
    approach: {
        path: '/approach',
        title: 'Our Process | ZenithWay Technologies',
        description:
            'Our 8-step engineering process from problem discovery, research, and prototyping through production build, testing, MVP launch, and deployment.',
    },
    contact: {
        path: '/contact',
        title: 'Contact | ZenithWay Technologies',
        description:
            'Start a project with ZenithWay Technologies. Call 9715915555 or 9842253267, email signbridge.aiauto@gmail.com, or visit 188/2, Kokkarayanpettai, Pappalayam, Erode.',
    },
    privacy: {
        path: '/privacy-policy',
        title: 'Privacy Policy | ZenithWay Technologies',
        description:
            'Privacy policy for ZenithWay Technologies (zenithway.online) covering website inquiries, orders, and contact details.',
    },
    terms: {
        path: '/terms-of-use',
        title: 'Terms of Use | ZenithWay Technologies',
        description:
            'Terms of use for ZenithWay Technologies (zenithway.online), products, and engineering engagements.',
    },
    accessibility: {
        path: '/accessibility',
        title: 'Accessibility Statement | ZenithWay Technologies',
        description:
            'Accessibility practices on zenithway.online and direct contact details for reporting barriers.',
    },
    notFound: {
        path: '/404',
        title: 'Page Not Found | ZenithWay Technologies',
        description: 'The requested page could not be found on zenithway.online.',
        noindex: true,
    },
};

export const DISCIPLINES = [
    'AI',
    'SOFTWARE',
    'WEB',
    'CLOUD',
    'IoT',
    'EDGE AI',
    'AUTOMATION',
    'INNOVATION',
    'COMPUTER VISION',
    'TINYML',
    'EMBEDDED',
    'REST APIS',
    'SPATIAL COMPUTE',
];

export const CAPABILITIES = [
    {
        num: '01',
        id: 'software',
        title: 'Software Engineering',
        desc: 'Scalable web applications, APIs, backend architectures, dashboards, and digital platforms.',
        tags: ['HTML5', 'React', 'Next.js', 'Node.js', 'TypeScript'],
        accent: 'blue',
    },
    {
        num: '02',
        id: 'ai',
        title: 'AI & Machine Learning',
        desc: 'Intelligent systems using machine learning, computer vision, and real-time inference models.',
        tags: ['Python', 'TensorFlow', 'MediaPipe', 'TinyML', 'OpenCV'],
        accent: 'teal',
    },
    {
        num: '03',
        id: 'cloud',
        title: 'Cloud & Backend',
        desc: 'Cloud-connected applications, authentication, databases, microservices, and real-time infrastructure.',
        tags: ['Firebase', 'Firestore', 'PostgreSQL', 'REST APIs'],
        accent: 'navy',
    },
    {
        num: '04',
        id: 'iot',
        title: 'IoT & Embedded Systems',
        desc: 'Connected hardware systems combining sensors, microcontrollers, and intelligent edge computing.',
        tags: ['ESP32', 'Arduino', 'Raspberry Pi', 'MicroPython'],
        accent: 'gold',
    },
    {
        num: '05',
        id: 'data',
        title: 'Data & Signal Processing',
        desc: 'Real-time data telemetry processing, current-signal analysis, and machine-learning feature extraction.',
        tags: ['FFT', 'Signal Analysis', 'Telemetry', 'Visualization'],
        accent: 'teal',
    },
    {
        num: '06',
        id: 'product',
        title: 'Product Development',
        desc: 'Transforming early concepts into functional prototypes, deployable MVPs, and production digital products.',
        tags: ['Rapid Prototyping', 'UI/UX', 'System Architecture'],
        accent: 'blue',
    },
];

export const RESEARCH_PROJECTS = [
    {
        id: 'shopcart',
        num: '01',
        domain: 'WEB & COMMERCE',
        title: 'ShopCart',
        tagline: 'Student technology marketplace and shopping experience',
        image: '/images/shopcart.webp',
        imageAlt: 'ShopCart student technology marketplace interface',
        tags: ['Product UI', 'Responsive Web', 'E-Commerce'],
        href: null,
        accent: 'blue',
    },
    {
        id: 'indianoil-sales-hub',
        num: '02',
        domain: 'RETAIL OPERATIONS',
        title: 'IndianOil Sales Hub',
        tagline: 'Sales reporting, filtering, and automated business intelligence',
        image: '/images/salestracker.webp',
        imageAlt: 'IndianOil lubricant sales dashboard',
        tags: ['Dashboard UI', 'Data Tables', 'Reporting'],
        href: null,
        accent: 'gold',
    },
    {
        id: 'ecoclamp',
        num: '03',
        domain: 'IoT & EDGE AI',
        title: 'EcoClamp',
        tagline: 'Smart motor-monitoring system using localized TinyML anomaly detection',
        image: null,
        visual: 'ecoclamp',
        tags: ['ESP32', 'FFT Signal', 'Predictive Maint'],
        href: 'https://ecoclamp.vercel.app',
        accent: 'teal',
    },
    {
        id: 'space-debris',
        num: '04',
        domain: 'AEROSPACE TECH',
        title: 'Autonomous Space Debris',
        tagline: 'Sensor fusion, trajectory prediction, and companion spacecraft architecture',
        image: null,
        visual: 'orbital',
        tags: ['Sensor Fusion', 'AI Tracking', 'Orbital Kinematics'],
        href: null,
        accent: 'navy',
    },
];

export const APPROACH_STEPS = [
    { step: '01', title: 'Problem', desc: 'Identify the real-world bottleneck or market friction.' },
    { step: '02', title: 'Research', desc: 'Study users, evaluate technology feasibility, and select the stack.' },
    { step: '03', title: 'Idea', desc: 'Define system architecture, data models, and technical direction.' },
    { step: '04', title: 'Prototype', desc: 'Build and validate the initial interactive experience or circuit.' },
    { step: '05', title: 'Build', desc: 'Develop production software, ML models, APIs, and infrastructure.' },
    { step: '06', title: 'Test', desc: 'Stress-test reliability, latency, edge performance, and security.' },
    { step: '07', title: 'MVP', desc: 'Package and deploy the minimal viable product for real users.' },
    { step: '08', title: 'Deploy', desc: 'Launch scalable cloud backends, IoT devices, and ongoing monitoring.' },
];

export const PHILOSOPHY_PILLARS = [
    'Software Engineering',
    'Artificial Intelligence',
    'Computer Vision',
    'Edge Hardware',
    'Cloud Architecture',
    'Spatial Compute',
];

export const APPROACH_FAQS = [
    {
        question: 'What kind of projects does ZenithWay Technologies take on?',
        answer:
            'We engineer full-stack digital products, custom AI & machine learning systems, interactive web platforms, IoT and embedded hardware solutions, and rapid startup MVPs from concept to deployment.',
    },
    {
        question: 'Is ZenithWay Technologies the same company as SignBridge?',
        answer:
            'Yes. ZenithWay Technologies (formerly SignBridge) is our updated startup identity at zenithway.online. Existing phone numbers (9715915555, 9842253267), email (signbridge.aiauto@gmail.com), and our Erode office address remain unchanged.',
    },
    {
        question: 'Can you work with or upgrade an existing product?',
        answer:
            'Yes. We audit, redesign, accelerate performance, integrate custom AI models, or extend existing digital platforms and hardware architectures.',
    },
    {
        question: 'How do we get started on a collaboration?',
        answer:
            'Reach out via the Contact page, call 9715915555 / 9842253267, or email signbridge.aiauto@gmail.com. We will arrange a focused architecture call to discuss your requirements, bottlenecks, and delivery milestones.',
    },
    {
        question: 'Can ZenithWay Technologies develop on-device custom AI solutions?',
        answer:
            'Yes. We build embedded TinyML for microcontrollers (such as ESP32), computer vision models, real-time gesture & object recognition, and high-throughput cloud inference pipelines.',
    },
];
