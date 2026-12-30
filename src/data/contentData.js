/**
 * ZenithWay Solutions — Page Metadata & Editable Content Modules
 *
 * Notice: No legacy products, customer names, testimonials, metrics,
 * certifications, or unverified service claims are included here.
 * Any section marked with `placeholder: true` or bracketed `[EDIT: ...]`
 * text is an intentional editable slot for the site owner to confirm.
 */

export const PAGE_META = {
    home: {
        path: '/',
        title: 'ZenithWay Solutions — Your Path to What’s Next',
        description:
            'Official website for ZenithWay Solutions. Explore our structured approach, planned solutions, and contact options to start a conversation.',
    },
    solutions: {
        path: '/solutions',
        title: 'Solutions | ZenithWay Solutions',
        description:
            'Overview of ZenithWay Solutions offerings, focus areas, and engagement structure. Confirm exact service lines with the site owner prior to launch.',
    },
    about: {
        path: '/about',
        title: 'About Us | ZenithWay Solutions',
        description:
            'Learn about ZenithWay Solutions, our brand principles, visual identity, and commitment to clear, thoughtful delivery.',
    },
    approach: {
        path: '/approach',
        title: 'Our Approach | ZenithWay Solutions',
        description:
            'Discover how ZenithWay Solutions moves from discovery and planning through execution, quality review, and ongoing support.',
    },
    contact: {
        path: '/contact',
        title: 'Contact | ZenithWay Solutions',
        description:
            'Get in touch with ZenithWay Solutions. Send an inquiry or view business contact details and office placeholders.',
    },
    privacy: {
        path: '/privacy-policy',
        title: 'Privacy Policy | ZenithWay Solutions',
        description:
            'Draft privacy policy template for ZenithWay Solutions covering website inquiries, data handling, and editable legal placeholders.',
    },
    terms: {
        path: '/terms-of-use',
        title: 'Terms of Use | ZenithWay Solutions',
        description:
            'Draft terms of use template for the ZenithWay Solutions website with editable legal jurisdiction and contact placeholders.',
    },
    accessibility: {
        path: '/accessibility',
        title: 'Accessibility Statement | ZenithWay Solutions',
        description:
            'Learn about accessibility standards, keyboard navigation, contrast, and responsive design practices on the ZenithWay Solutions website.',
    },
    notFound: {
        path: '/404',
        title: 'Page Not Found | ZenithWay Solutions',
        description: 'The requested page could not be found on the ZenithWay Solutions website.',
        noindex: true,
    },
};

export const SOLUTION_SLOTS = [
    {
        id: 'solution-area-1',
        index: '01',
        eyebrow: 'Solution Pillar · Editable',
        title: '[Solution Area One — Confirm Title]',
        summary:
            '[Add a concise 2-sentence description of your primary confirmed service, product line, or advisory area and the outcome it supports.]',
        audience: '[Target audience — e.g., team or industry]',
        deliverables: [
            '[Key capability or deliverable 1]',
            '[Key capability or deliverable 2]',
            '[Key capability or deliverable 3]',
        ],
        accent: 'teal',
        visualKey: 'architecture',
    },
    {
        id: 'solution-area-2',
        index: '02',
        eyebrow: 'Solution Pillar · Editable',
        title: '[Solution Area Two — Confirm Title]',
        summary:
            '[Describe your second confirmed offering in plain, outcome-focused language without unsupported metrics or unverifiable claims.]',
        audience: '[Target audience — e.g., organization type]',
        deliverables: [
            '[Key capability or deliverable 1]',
            '[Key capability or deliverable 2]',
            '[Key capability or deliverable 3]',
        ],
        accent: 'blue',
        visualKey: 'foundation',
    },
    {
        id: 'solution-area-3',
        index: '03',
        eyebrow: 'Solution Pillar · Editable',
        title: '[Solution Area Three — Confirm Title]',
        summary:
            '[Summarize a third confirmed focus area, ongoing support program, or implementation capability—or remove this card if not needed.]',
        audience: '[Target audience — e.g., stakeholder group]',
        deliverables: [
            '[Key capability or deliverable 1]',
            '[Key capability or deliverable 2]',
            '[Key capability or deliverable 3]',
        ],
        accent: 'gold',
        visualKey: 'precision',
    },
];

export const CORE_PRINCIPLES = [
    {
        id: 'clarity',
        title: 'Clarity First',
        description:
            'Every engagement, page, and recommendation is structured in plain language so stakeholders know what happens next.',
        accent: 'teal',
    },
    {
        id: 'foundations',
        title: 'Thoughtful Foundations',
        description:
            'We favor maintainable decisions, clean documentation, and scalable organization over unnecessary complexity.',
        accent: 'blue',
    },
    {
        id: 'accessibility',
        title: 'Accessible by Design',
        description:
            'Readable typography, strong contrast, keyboard navigation, and responsive layouts are treated as baseline standards.',
        accent: 'navy',
    },
    {
        id: 'transparency',
        title: 'Honest Communication',
        description:
            'We keep claims grounded in confirmed facts—clearly distinguishing verified details from items still in review.',
        accent: 'gold',
    },
];

export const APPROACH_STEPS = [
    {
        step: '01',
        title: 'Discover',
        description:
            'Clarify objectives, constraints, audience needs, and verified requirements before defining scope.',
    },
    {
        step: '02',
        title: 'Plan',
        description:
            'Organize priorities, milestones, responsibilities, and measurable acceptance criteria with clear owners.',
    },
    {
        step: '03',
        title: 'Execute',
        description:
            'Deliver focused increments with consistent quality checks, accessible presentation, and steady progress updates.',
    },
    {
        step: '04',
        title: 'Refine & Support',
        description:
            'Review outcomes after launch, incorporate feedback, and document handover steps clearly for long-term care.',
    },
];

export const APPROACH_FAQS = [
    {
        question: 'How do we initiate a conversation with ZenithWay Solutions?',
        answer:
            'Visit the Contact page to submit an inquiry brief or use the verified contact channels once published by the site owner in siteConfig.js.',
    },
    {
        question: 'Are the solution categories on this preview final?',
        answer:
            'No. Items displayed inside square brackets such as [Solution Area One — Confirm Title] are intentional editable placeholders so ZenithWay Solutions can publish only accurate, confirmed services without fabricated claims.',
    },
    {
        question: 'Which locations and industries does ZenithWay Solutions serve?',
        answer:
            'Confirmed service regions and primary industries should be entered in the site configuration ([SERVICE_LOCATIONS]) and reflected on the Solutions and About pages prior to launch.',
    },
    {
        question: 'Does this website include verified client testimonials or certifications?',
        answer:
            'Not yet. No quotes, customer logos, awards, statistics, or certifications have been fabricated. Verified stories and credentials can be added when approved for publication.',
    },
];
