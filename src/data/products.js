/**
 * ZenithWay Technologies — Migrated Product Catalog
 *
 * Preserves exact product names, descriptions, features, options, and INR
 * pricing migrated from the former SignBridge site (d709778), rebranded for
 * ZenithWay Technologies (zenithway.online).
 *
 * Availability note flagged for owner confirmation:
 * The former products data flagged NFC Smart Card as `isComingSoon: true`
 * while the checkout UI also enabled direct purchase at ₹199 / ₹349 / ₹499.
 * Confirm whether direct checkout or waitlist mode should be primary.
 */

export const NFC_PACK_OPTIONS = [
    {
        id: 'single',
        qty: 1,
        label: 'Single Card',
        price: 199,
        originalPrice: 999,
        badge: 'SPECIAL ₹199',
        popular: false,
    },
    {
        id: 'duo',
        qty: 2,
        label: 'Duo Pack',
        price: 349,
        originalPrice: 1998,
        badge: 'BEST VALUE',
        popular: true,
    },
    {
        id: 'team',
        qty: 3,
        label: 'Team Pack',
        price: 499,
        originalPrice: 2997,
        badge: 'SAVE MORE',
        popular: false,
    },
];

export const PRODUCTS_DATA = [
    {
        id: 'nfc-smart-card',
        number: '01',
        slug: 'nfc-smart-card',
        family: 'NFC Digital Identity',
        name: 'NFC Smart Card',
        category: 'Digital Identity Solutions | Business & Personal',
        tagline: 'One tap. Every connection.',
        statusLabel: 'Order Online',
        availabilityNote:
            'Available in Single (₹199), Duo (₹349), and Team (₹499) packs via Razorpay checkout. Shipping terms are confirmed with your order.',
        startingPrice: 199,
        currency: 'INR',
        shortDescription:
            'A unified contactless NFC identity card engineered for both business networking and personal portfolios. Share company branding, services, and enquiry forms—or your projects, skills, and resume with a single tap.',
        description:
            'ZenithWay Technologies NFC Smart Card bridges physical interaction with instant digital connectivity. Engineered with an ultra-responsive contactless NFC chip and custom finish, one single card powers both your professional business profile and your personal portfolio. Tap against any compatible smartphone to share your services, products, resume, contact channels, and portfolio instantly—with zero apps required.',
        problemStatement:
            'Carrying traditional paper visiting cards and sharing multiple fragmented links (resumes, LinkedIn, GitHub, portfolios, WhatsApp) creates friction, leads to lost connections, and requires costly reprints whenever contact information or offerings change.',
        ourSolution:
            'ZenithWay Technologies NFC Smart Card unifies your complete professional and personal presence into one physical contactless card backed by dual-mode digital profiles. Seamlessly toggle between your Company Business Profile and your Personal Career Portfolio from a single intuitive dashboard, and share everything with a single tap—no app download needed.',
        highlightedFeatures: [
            'For Business & Personal Use (Dual-Mode)',
            'One tap contactless NFC & unique URL',
            'Company branding, services & lead capture',
            'Personal portfolio, projects & resume download',
        ],
        features: [
            'Personalized contactless NFC Smart Card with premium finish',
            'Dual-mode profile: Switch between Business & Personal modes',
            'Digital company profile with logo, branding & services showcase',
            'Personal portfolio with projects, technical skills & achievements',
            'One-tap resume (PDF) download for recruiters & clients',
            'Direct WhatsApp, email & phone quick-action triggers',
            'Social & developer links (LinkedIn, GitHub, Instagram, Web)',
            'Business enquiry and lead capture form',
            'Unique personal and business profile URLs (e.g., zenithway.online/u/...)',
            'Real-time cloud profile management dashboard for instant updates',
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Configure Your Profiles',
                desc: 'Set up your Business profile (branding, services, lead capture) and Personal portfolio (projects, skills, resume) in the dashboard.',
            },
            {
                step: '02',
                title: 'Tap Card to Any Smartphone',
                desc: 'Hold your NFC Smart Card to the back of any modern iPhone or Android smartphone during meetings, networking, or interviews.',
            },
            {
                step: '03',
                title: 'Instant Profile Experience',
                desc: 'Your tailored digital profile opens instantly in their mobile browser with zero app installation required.',
            },
            {
                step: '04',
                title: 'Connect & Convert',
                desc: 'Visitors browse your offerings, message on WhatsApp, download your resume, save contact details, or submit enquiries directly.',
            },
        ],
        targetAudience: [
            'Entrepreneurs & Startups',
            'Business Professionals & Sales Teams',
            'Freelancers & Consultants',
            'Developers & Designers',
            'College Students & Job Seekers',
            'Content Creators & Agencies',
        ],
        image: '/images/zenithway-nfc-smart-card.svg',
        imageAlt: 'ZenithWay Technologies contactless NFC Smart Card mockup showing the approved globe and building emblem',
        accent: 'blue',
        hasCheckout: true,
        packs: NFC_PACK_OPTIONS,
        ctaLabel: 'Order via Razorpay',
    },
    {
        id: 'farmcargo',
        number: '02',
        slug: 'farmcargo',
        family: 'Agricultural Procurement Intelligence',
        name: 'FarmCargo',
        category: 'Agricultural Technology | Procurement Intelligence',
        tagline: 'Predict. Plan. Procure.',
        statusLabel: 'Demo / Inquiry',
        availabilityNote: 'Demo / inquiry-based platform. Contact us for onboarding and pricing details.',
        startingPrice: null,
        currency: null,
        shortDescription:
            'An agricultural procurement intelligence and operations management platform transforming traditional procurement into a predictable, organized, data-driven lifecycle.',
        description:
            'FarmCargo is an agricultural procurement intelligence and operations management platform designed to transform traditional agricultural procurement into a predictable, organized, and data-driven process. It helps procurement centres understand how much agricultural produce will arrive, when it will arrive, where it will come from, and what resources will be required. FarmCargo focuses on the complete procurement lifecycle, beginning before harvest and continuing through procurement operations.',
        problemStatement:
            'Agricultural procurement centres often lack visibility into upcoming harvest volumes, arrival dates, and origin locations. Without pre-harvest arrival intelligence, centres face sudden intake surges, unscheduled queues, warehouse capacity strain, and manual receipt and payment bottlenecks.',
        ourSolution:
            'FarmCargo manages the complete procurement lifecycle—from cultivation tracking and pre-harvest crop arrival prediction to smart token and slot scheduling, procurement centre capacity monitoring, quality verification, weighing management, procurement receipts, payment tracking, and administrative analytics.',
        highlightedFeatures: [
            'Crop arrival quantity & timing prediction',
            'Smart procurement scheduling & token slots',
            'Centre capacity monitoring & quality check',
            'Weighing, receipts, payment tracking & analytics',
        ],
        features: [
            'Farmer and cultivation information management',
            'Harvest planning',
            'Crop arrival quantity prediction',
            'Expected arrival time and location estimation',
            'Smart procurement scheduling',
            'Token and slot management',
            'Procurement centre capacity monitoring',
            'Crop quality verification',
            'Weighing management',
            'Procurement receipts',
            'Payment tracking',
            'Administrative dashboards and analytics',
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Pre-Harvest Cultivation & Planning',
                desc: 'Capture farmer and cultivation records early to establish visibility into upcoming harvest schedules.',
            },
            {
                step: '02',
                title: 'Arrival Quantity & Location Prediction',
                desc: 'Estimate how much produce will arrive, expected arrival windows, and originating locations so centres can prepare resources.',
            },
            {
                step: '03',
                title: 'Smart Slot & Capacity Scheduling',
                desc: 'Coordinate token and slot allocations against real-time procurement centre and warehouse capacity.',
            },
            {
                step: '04',
                title: 'Quality Verification & Weighing',
                desc: 'Standardize intake operations with structured crop quality verification and digital weighing management.',
            },
            {
                step: '05',
                title: 'Receipts, Payments & Admin Analytics',
                desc: 'Issue procurement receipts, track payment status, and monitor centre-wide operations through administrative dashboards.',
            },
        ],
        targetAudience: [
            'Agricultural Procurement Centres',
            'Mill Operators',
            'Procurement Organizations',
            'Agricultural Institutions',
        ],
        image: '/images/zenithway-farmcargo-platform.svg',
        imageAlt: 'FarmCargo agricultural procurement intelligence dashboard mockup displaying lifecycle stages',
        accent: 'teal',
        hasCheckout: false,
        externalUrl: null,
        packs: [],
        ctaLabel: 'Request FarmCargo Demo',
    },
    {
        id: 'toolsaga',
        number: '03',
        slug: 'toolsaga',
        family: 'Daily Utility Platform',
        name: 'ToolSaga',
        category: 'Consumer Web Utilities | Browser-Private Tools',
        tagline: 'Fast, Private Indian Daily Utility Hub.',
        statusLabel: 'Free · Live',
        availabilityNote: 'Live free web platform at toolsaga.in — no sign-ups and no watermarks.',
        startingPrice: null,
        currency: null,
        shortDescription:
            'A free, 100% browser-private Indian daily utility hub bringing together exam photo & PDF tools, passport sheet generation, audio studio, everyday calculators, ATS resume & GST invoice makers, rates, and govt exam alerts.',
        description:
            'ToolSaga (toolsaga.in) is a free, 100% browser-private online utility hub built for Indian students, competitive exam aspirants, job seekers, and small businesses. Every utility runs with privacy first—requiring no sign-ups and adding no watermarks—across exam preparation, PDF workflows, audio editing, financial calculations, business documents, daily rates, and government exam notifications.',
        problemStatement:
            'Students, job seekers, and small businesses routinely juggle cluttered, ad-heavy, or watermarked sites just to resize a 20KB exam photo, merge PDFs, build an ATS resume, generate a GST invoice, or check daily city rates.',
        ourSolution:
            'ToolSaga consolidates essential Indian daily utilities into one fast, privacy-friendly web platform—covering exam photo & PDF resizers, a 300 DPI passport photo maker, 5-in-1 audio studio, regional & financial calculators, resume/invoice generators, daily gold & fuel rates, and exam alerts.',
        highlightedFeatures: [
            '100% browser-private, free, no sign-ups or watermarks',
            'Exam Photo & PDF Resizer + 13 PDF management tools',
            'EMI, SIP, GST, Age, CGPA, TN Land & Salary calculators',
            'ATS Resume Maker, GST Invoice PDF, Rates & Exam Alerts',
        ],
        features: [
            'Exam Photo & Signature Resizer (including 20KB requirements for TNPSC / SSC)',
            '13 browser-based PDF management tools',
            'Passport Photo Maker (300 DPI passport & stamp sheet generator)',
            '5-in-1 Audio Studio (ringtone cutting, audio boosting & video-to-MP3)',
            'EMI, SIP & GST financial calculators',
            'Exam Age, CGPA, Salary & Tamil Nadu Land calculators',
            'Free zero-watermark ATS-friendly Resume Maker',
            'Quick GST Invoice PDF Generator for small businesses',
            'Daily Gold & Fuel Rates across Indian cities',
            'Government Exam Alerts (TNPSC, SSC, UPSC, RRB)',
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Open ToolSaga in Your Browser',
                desc: 'Visit toolsaga.in directly on mobile or desktop with zero account creation or login required.',
            },
            {
                step: '02',
                title: 'Pick the Utility You Need',
                desc: 'Choose from exam photo/PDF tools, passport sheets, audio studio, calculators, resume/invoice makers, or daily rates.',
            },
            {
                step: '03',
                title: 'Process Privately on Device',
                desc: 'Browser-private processing keeps files and everyday calculations fast without forced uploads or watermarks.',
            },
            {
                step: '04',
                title: 'Download or Share Immediately',
                desc: 'Export exam-ready photos, PDFs, ATS resumes, GST invoices, or audio clips ready for immediate submission.',
            },
        ],
        targetAudience: [
            'Indian Students & College Applicants',
            'Competitive Exam Aspirants (TNPSC, SSC, UPSC, RRB)',
            'Job Seekers & Professionals',
            'Small Businesses & Freelancers',
            'Everyday Indian Users',
        ],
        image: '/images/zenithway-toolsaga-platform.svg',
        imageAlt: 'ToolSaga browser-private Indian daily utility hub dashboard mockup listing exam, PDF, calculator, resume, audio, rate, and alert tools',
        accent: 'gold',
        hasCheckout: false,
        externalUrl: 'https://toolsaga.in',
        packs: [],
        ctaLabel: 'Launch ToolSaga',
    },
    {
        id: 'lostpoll',
        number: '04',
        slug: 'lostpoll',
        family: 'Classroom Polling Platform',
        name: 'LostPoll',
        category: 'Education & Campus Utilities | Polling & Reports',
        tagline: 'Classroom polls with complete attendance clarity.',
        statusLabel: 'Live Workspace',
        availabilityNote: 'Live web workspace at poll.signbridge.click.',
        startingPrice: null,
        currency: null,
        shortDescription:
            'Everything required to run classroom polls without spreadsheets or chat follow-ups—with separate tables per classroom, live synchronization, student invite links, polled & unpolled lists, and PDF reports.',
        description:
            'LostPoll (poll.signbridge.click) is a live classroom polling workspace designed for schools, colleges, and student teams. Manage open and closed polls with separate classroom tables, shareable student invite links, instant polled and unpolled tracking, live synchronization, and downloadable chart-based PDF reports.',
        problemStatement:
            'Coordinating classroom polls across chat threads and manual spreadsheets creates confusion, duplicate responses, and missing follow-ups on who has or has not responded.',
        ourSolution:
            'LostPoll keeps each classroom organized in its own table with student invite links, real-time synchronization, clear polled vs. unpolled lists, and one-click charts and PDF reports.',
        highlightedFeatures: [
            'Separate tables per classroom',
            'Student invite links & live synchronization',
            'Clear polled & unpolled student lists',
            'Charts & downloadable PDF reports',
        ],
        features: [
            'Separate tables per classroom',
            'Live synchronization across open and closed polls',
            'Shareable student invite links',
            'Polled and unpolled participant lists',
            'Student register-number and name tracking',
            'Built-in charts and downloadable PDF reports',
            'Account security and classroom management workspace',
            'Run polls cleanly without spreadsheets or chat follow-ups',
        ],
        howItWorks: [
            {
                step: '01',
                title: 'Create Classroom & Poll',
                desc: 'Set up your classroom table and launch an open poll in seconds inside LostPoll.',
            },
            {
                step: '02',
                title: 'Share Student Invite Link',
                desc: 'Distribute the generated invite link so students respond directly using their register details.',
            },
            {
                step: '03',
                title: 'Track Responses Live',
                desc: 'View polled and unpolled lists updating in real time with live synchronization.',
            },
            {
                step: '04',
                title: 'Export Charts & PDF Reports',
                desc: 'Close the poll when ready and download a structured PDF summary report with charts.',
            },
        ],
        targetAudience: [
            'Colleges & University Classrooms',
            'Faculty & Class Coordinators',
            'Class Representatives & Student Teams',
            'Educational Institutions',
        ],
        image: '/images/zenithway-lostpoll-platform.svg',
        imageAlt: 'LostPoll classroom polling dashboard mockup showing polled/unpolled progress, live sync, and PDF report features',
        accent: 'navy',
        hasCheckout: false,
        externalUrl: 'https://poll.signbridge.click',
        packs: [],
        ctaLabel: 'Launch LostPoll',
    },
];

export const NFC_COMPARISON_ROWS = [
    {
        dimension: 'Primary Purpose',
        business: 'Share company identity, products/services catalog, and capture business enquiries.',
        portfolio: 'Showcase personal qualifications, technical skills, projects, achievements, and resume.',
    },
    {
        dimension: 'Profile Content',
        business: 'Business logo & branding, services catalog, company contact, website & enquiry form.',
        portfolio: 'Profile photo & bio, education, technical skills, project portfolio & downloadable resume.',
    },
    {
        dimension: 'Key Integrations',
        business: 'WhatsApp business chat, email, website link, social channels & lead capture.',
        portfolio: 'GitHub, LinkedIn, social media links, direct contact & unique personal profile URL.',
    },
    {
        dimension: 'Management Experience',
        business: 'Customizable dashboard tailored for corporate brand, services & team updates.',
        portfolio: 'Secure profile dashboard tailored for career, project & CV updates.',
    },
    {
        dimension: 'Ideal Scenarios',
        business: 'Client meetings, corporate conferences, product demos, vendor partnerships.',
        portfolio: 'Interviews, campus placements, tech meetups, hackathons, freelance proposals.',
    },
];

export function getProductBySlug(slug) {
    if (slug === 'nfc-business-card' || slug === 'nfc-portfolio-card') {
        return PRODUCTS_DATA.find((p) => p.id === 'nfc-smart-card');
    }
    return PRODUCTS_DATA.find((p) => p.slug === slug);
}
