import {
  AppRoute,
  BusinessIdentity,
  CaseStudyItem,
  ClientTestimonial,
  DigitalService,
  FAQItem,
  LegalPageContent,
  PageMetadata,
  PricingPlan,
  ProcessStep,
  SocialProfile,
  ValueAdvantage
} from '../types';

/**
 * ============================================================================
 * OWNER CONFIGURATION — REPLACE BRACKETED PLACEHOLDERS BEFORE PUBLISHING
 * ============================================================================
 * Every page (About, Contact, Footer, Privacy Policy, Terms, Refund Policy)
 * reads directly from BUSINESS_IDENTITY below so company details remain
 * 100% consistent across the entire website.
 */
export const BUSINESS_IDENTITY: BusinessIdentity = {
  legalName: '[INSERT LEGAL LLC NAME]',
  tradeName: 'usrepairs.us',
  entityType: 'Limited Liability Company (LLC)',
  registrationState: '[INSERT STATE]',
  formationDate: '[INSERT DATE]',
  einReference: '[INSERT EIN OR "EIN on file"]',
  streetAddress: '[INSERT REGISTERED STREET ADDRESS]',
  city: '[INSERT CITY]',
  state: '[INSERT STATE]',
  zip: '[INSERT ZIP]',
  founderName: '[INSERT FULL NAME]',
  founderRole: 'Founder / Owner',
  founderBio:
    '[INSERT REAL BIO — Provide an accurate summary of the founder’s background and role operating the agency.]',
  founderPhoto: '', // Optional: paste relative image path or verified photo URL
  // Standardized across Hero, Pricing, FAQ, Terms, and Refund Policy.
  // Owner: confirm whether your policy is 7 calendar days or 7 business days before publishing.
  cancellationNoticeDays: 7,
  cancellationNoticeText: '7 calendar days',
  governingLawState: '[INSERT STATE]'
};

/**
 * Add your verified official business social profile URLs below.
 * Empty URLs are automatically hidden so visitors never encounter broken or fake links.
 */
export const SOCIAL_LINKS: SocialProfile[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: '' // e.g., 'https://www.linkedin.com/company/your-company'
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: '' // e.g., 'https://www.instagram.com/your-handle'
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: '' // e.g., 'https://www.facebook.com/your-page'
  }
];

export const BRAND = {
  name: 'usrepairs.us',
  legalName: BUSINESS_IDENTITY.legalName,
  domain: 'usrepairs.us',
  url: 'https://usrepairs.us',
  tagline: 'Digital Marketing Solutions Built for Business Growth',
  subheadline:
    'usrepairs.us helps businesses strengthen their digital presence through website development, digital marketing, advertising, e-commerce optimization, branding, and customer acquisition. We work remotely with businesses and brands to create scalable digital growth strategies.',
  domainExplanation:
    'usrepairs.us was built around the idea of helping businesses repair, improve, and strengthen their digital presence. While our domain carries the word "repairs," we do not perform physical hardware or device repairs—we operate exclusively as a remote digital marketing and online business growth agency.',
  email: 'info@usrepairs.us',
  phoneDisplay: '+1 (870) 339-8202',
  phoneTel: 'tel:+18703398202',
  hours: 'Monday–Friday, 9:00 AM–6:00 PM (ET)',
  model: '100% Remote Digital Marketing Services',
  coverageNote:
    'Working remotely with businesses, entrepreneurs, e-commerce brands, and service providers across the United States and worldwide.'
};

export const PAGE_METADATA: Record<AppRoute, PageMetadata> = {
  '/': {
    title: 'usrepairs.us | Digital Marketing, Websites & Business Growth',
    description: `usrepairs.us (${BUSINESS_IDENTITY.legalName}) provides remote digital marketing services, website development, SEO, Google & Meta Ads, branding, and customer acquisition solutions for businesses.`,
    path: '/'
  },
  '/about': {
    title: 'About Us | usrepairs.us Digital Marketing Agency',
    description: `Learn about usrepairs.us, operated by ${BUSINESS_IDENTITY.legalName}. Discover our mission, leadership, remote service model, and how we help businesses strengthen their online presence.`,
    path: '/about'
  },
  '/contact': {
    title: 'Contact Us | usrepairs.us',
    description: `Contact usrepairs.us (${BUSINESS_IDENTITY.legalName}) by email at info@usrepairs.us, phone at +1 (870) 339-8202, or our online inquiry form during Monday–Friday business hours.`,
    path: '/contact'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | usrepairs.us',
    description: `Read the Privacy Policy for usrepairs.us, operated by ${BUSINESS_IDENTITY.legalName}, detailing information collection, cookies, analytics, GDPR/CCPA rights, and data protection practices.`,
    path: '/privacy-policy'
  },
  '/terms': {
    title: 'Terms & Conditions | usrepairs.us',
    description: `Review the Terms & Conditions governing digital marketing services, retainers, advertising spend, intellectual property, and cancellation terms for usrepairs.us (${BUSINESS_IDENTITY.legalName}).`,
    path: '/terms'
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy | usrepairs.us',
    description: `Understand the service cancellation notice period (${BUSINESS_IDENTITY.cancellationNoticeText}), refund eligibility, third-party ad spend terms, and dispute resolution process at usrepairs.us.`,
    path: '/refund-policy'
  }
};

export const ABOUT_SERVICES: { title: string; summary: string }[] = [
  {
    title: 'Website Design & Development',
    summary: 'Responsive, high-converting business websites built for speed, clarity, and user trust.'
  },
  {
    title: 'Digital Marketing',
    summary: 'Integrated multi-channel strategies tailored to attract, engage, and convert target buyers.'
  },
  {
    title: 'Search Engine Optimization (SEO)',
    summary: 'Technical site audits, keyword strategy, on-page structure, and organic search growth.'
  },
  {
    title: 'Google Ads Management',
    summary: 'Search, display, and high-intent campaign management focused on measurable cost efficiency.'
  },
  {
    title: 'Meta / Facebook Ads',
    summary: 'Targeted audience acquisition, creative testing, and conversion campaigns across Meta platforms.'
  },
  {
    title: 'E-Commerce Growth',
    summary: 'Storefront merchandising, product feed tuning, and full-funnel retention for online retailers.'
  },
  {
    title: 'Shopify Development',
    summary: 'Custom storefront setup, theme optimization, app integration, and checkout flow improvements.'
  },
  {
    title: 'Social Media Marketing',
    summary: 'Consistent content calendars, visual brand assets, publishing, and audience engagement.'
  },
  {
    title: 'Branding & Creative Services',
    summary: 'Cohesive visual identity systems, ad creatives, and clear brand positioning.'
  },
  {
    title: 'Marketing Automation',
    summary: 'Lead capture routing, email nurture workflows, and CRM lifecycle sequences.'
  },
  {
    title: 'Lead Generation',
    summary: 'Structured acquisition funnels engineered to generate qualified commercial inquiries.'
  },
  {
    title: 'Conversion Optimization (CRO)',
    summary: 'Landing page improvements, form friction reduction, and behavioral analytics tuning.'
  }
];

export const TRUST_STRIP = [
  '100% Remote Digital Marketing Services',
  'Flexible Monthly Retainers',
  'Transparent Analytics Reporting',
  'Strategic Campaign Optimization',
  'Client-Focused Support'
];

export const CORE_SERVICES: DigitalService[] = [
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    shortDescription:
      'Comprehensive organic search strategy, keyword research, technical SEO optimization, on-page structuring, and monthly performance tracking.',
    price: '$799',
    billingType: 'per month',
    additional: 'Custom quotes available for enterprise sites.',
    icon: 'Search',
    deliverables: [
      'In-depth competitor keyword research & gap matrix',
      'Technical site health audit & Core Web Vitals fixes',
      'On-page title, meta, schema, & header tag structuring',
      'High-authority backlink profiling & outreach planning',
      'Monthly organic search impressions & rankings report'
    ],
    keyOutcomes: ['Higher Google SERP visibility', 'Qualified organic search traffic', 'Long-term compounding ROI']
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDescription:
      'Strategic content planning, post creation, graphic design, social scheduling, and monthly engagement performance reporting across major social channels.',
    price: '$699',
    billingType: 'per month',
    additional: 'Custom tiered packages for multi-platform management.',
    icon: 'Share2',
    deliverables: [
      'Monthly content calendar with brand aesthetic alignment',
      'Custom graphic design assets & branded carousel decks',
      'Cross-platform post publishing & caption copywriting',
      'Community engagement monitoring & follower growth review',
      'End-of-month engagement & demographic analytics report'
    ],
    keyOutcomes: ['Consistent brand authority', 'Audience engagement & reach', 'Direct community inbound inquiries']
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    shortDescription:
      'High-quality, search-optimized blog posts, service page copy, case studies, downloadable guides, and brand copywriting tailored to your target market.',
    price: '$599',
    billingType: 'per month',
    additional: 'Fixed-price article bundles starting at $150 / article.',
    icon: 'FileText',
    deliverables: [
      'Search-intent optimized long-form articles (1,200–2,000 words)',
      'Persuasive service page and landing page copywriting',
      'Customer case studies & lead magnet guides',
      'Internal linking structure & semantic entity optimization',
      'Ready-to-publish formatting with custom editorial imagery'
    ],
    keyOutcomes: ['Topical domain authority', 'Engaging conversion-focused copy', 'Higher reader time-on-page']
  },
  {
    id: 'website-optimization',
    title: 'Website Optimization',
    shortDescription:
      'Technical speed improvements, mobile responsiveness enhancements, conversion-focused layout adjustments, and user experience refinements.',
    price: '$849',
    billingType: 'one-time project fee',
    additional: '$450 / month ongoing optimization.',
    icon: 'Gauge',
    deliverables: [
      'Asset compression, code minification & server response caching',
      'Mobile UX inspection & touch target refinement',
      'Above-the-fold CTA placement & hero section restructuring',
      'Form abandonment friction reduction & conversion flow tuning',
      'Cross-browser rendering verification & speed score audit'
    ],
    keyOutcomes: ['Sub-second page load times', 'Lower bounce rates', 'Increased conversion velocity']
  },
  {
    id: 'digital-advertising',
    title: 'Digital Advertising Management',
    shortDescription:
      'End-to-end setup, monitoring, bid management, and creative optimization for Google Ads Search & Display and Meta Ads Facebook & Instagram.',
    price: '$899',
    billingType: 'per month management retainer',
    importantNote: 'Ad spend is paid directly by the client to advertising platforms.',
    icon: 'Target',
    deliverables: [
      'Multi-tier campaign architecture (Search, Display, Meta)',
      'High-intent search query targeting & negative keyword pruning',
      'A/B headline, ad copy, and creative asset iteration',
      'ROAS pacing, smart bidding adjustments & audience exclusions',
      'Bi-weekly spend attribution & qualified lead verification'
    ],
    keyOutcomes: ['Lower Customer Acquisition Cost (CAC)', 'High commercial intent traffic', 'Scalable ad pipeline']
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    shortDescription:
      'Automated email sequences, promotional newsletter campaigns, audience list segmentation, responsive template design, and deliverability monitoring.',
    price: '$499',
    billingType: 'per month',
    additional: 'Custom quotes for high-volume subscriber lists.',
    icon: 'Mail',
    deliverables: [
      'Welcome sequence, abandoned funnel & post-purchase nurture flows',
      'Bi-weekly promotional newsletters & educational updates',
      'Audience demographic and engagement list segmentation',
      'Clean responsive HTML email template styling',
      'SPF, DKIM, DMARC domain health & inbox deliverability tracking'
    ],
    keyOutcomes: ['Higher customer lifetime value (LTV)', 'Consistent repeat purchases', 'Direct inbox relationship']
  },
  {
    id: 'marketing-strategy',
    title: 'Marketing Strategy & Consultation',
    shortDescription:
      'One-on-one strategic marketing consultation, competitor market analysis, channel allocation advisory, and custom 12-month digital growth roadmaps.',
    price: '$450',
    billingType: 'Single Strategic Consultation & Roadmap',
    additional: '$950 / month for ongoing monthly strategic advisory.',
    icon: 'Compass',
    deliverables: [
      'Deep-dive 60-minute executive strategy review session',
      'Comprehensive competitive landscape & channel gap analysis',
      'Custom 12-month multi-channel marketing growth roadmap',
      'Budget allocation recommendations based on target unit economics',
      'Prioritized tactical action plan with milestone tracking'
    ],
    keyOutcomes: ['Clear growth trajectory', 'Elimination of budget waste', 'Executive strategic clarity']
  },
  {
    id: 'analytics-reporting',
    title: 'Analytics & Reporting',
    shortDescription:
      'Google Analytics 4 configuration, conversion tracking setup, Google Tag Manager implementation, and custom real-time reporting dashboards.',
    price: '$499',
    billingType: 'one-time setup fee',
    additional: '$399 / month including ongoing maintenance and monthly executive reporting.',
    icon: 'BarChart3',
    deliverables: [
      'Complete Google Analytics 4 (GA4) property & stream setup',
      'Google Tag Manager (GTM) server & client-side trigger mapping',
      'Custom Looker Studio real-time executive dashboard',
      'Form submit, phone click, & purchase conversion event wiring',
      'Monthly executive video walkthrough of core metrics'
    ],
    keyOutcomes: ['Single source of marketing truth', 'Transparent channel attribution', 'Reliable ROI tracking']
  }
];

export const ADVANTAGES: ValueAdvantage[] = [
  {
    title: 'Data-Driven Strategies',
    description:
      'We focus on measurable outcomes. Every ad campaign, keyword target, and creative iteration is designed to improve visibility and marketing efficiency.',
    icon: 'LineChart'
  },
  {
    title: 'Dedicated Marketing Specialists',
    description:
      'Our team focuses on Google Ads search, Meta ad placements, technical SEO, and conversion-oriented landing page development.',
    icon: 'Award'
  },
  {
    title: 'Transparent Reporting',
    description:
      'Get comprehensive monthly performance reports detailing campaign activity, ad spend management, and key performance metrics without confusing jargon.',
    icon: 'FileCheck'
  },
  {
    title: 'Analytical Testing & Optimization',
    description:
      'We run structured testing, analyze traffic trends, and refine keyword targeting to continuously improve campaign performance over time.',
    icon: 'Zap'
  },
  {
    title: 'Engaging Creative Design',
    description:
      'We craft targeted visual assets, compelling ad copywriting, and responsive landing pages designed to engage your target audience.',
    icon: 'Palette'
  },
  {
    title: 'Direct Client Support',
    description:
      'We operate as an agile remote marketing partner. Connect with our team via email, phone, and scheduled video consultations during business hours.',
    icon: 'Headphones'
  },
  {
    title: 'Transparent Monthly Terms',
    description: `We provide flexible month-to-month digital marketing retainers with clear deliverables and a consistent ${BUSINESS_IDENTITY.cancellationNoticeText} cancellation notice.`,
    icon: 'ShieldCheck'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Analysis',
    description:
      'We review your existing digital presence, analyze target customer segments, and understand your core business objectives.'
  },
  {
    step: '02',
    title: 'Market & Search Research',
    description:
      'We analyze high-intent search keywords, evaluate competitive positioning, and identify valuable organic and paid traffic opportunities.'
  },
  {
    step: '03',
    title: 'Strategy Formulation',
    description:
      'We build a tailored marketing roadmap outlining recommended channels, target demographics, ad budget allocation, and milestones.'
  },
  {
    step: '04',
    title: 'Campaign & Asset Launch',
    description:
      'Our team designs custom ad creatives, drafts compelling ad copy, configures conversion tracking pixels, and deploys targeted campaigns.'
  },
  {
    step: '05',
    title: 'Active Optimization',
    description:
      'We monitor search query data, adjust bidding models, refine audience targeting, and optimize landing page engagement.'
  },
  {
    step: '06',
    title: 'Reporting & Strategic Review',
    description:
      'We provide detailed monthly analytics reports and hold strategic review sessions to evaluate campaign performance and plan future iterations.'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    label: 'Foundational Tier',
    description:
      'Designed to help small and emerging businesses establish foundational search visibility and digital marketing infrastructure.',
    price: '$599',
    billing: 'Month-to-Month',
    includedServices: [
      'Targeted Keyword Research & Mapping',
      'Foundational On-Page SEO Optimizations',
      'Setup & Management of 1 Primary Ad or Social Channel',
      'Google Analytics 4 & Conversion Tag Configuration',
      'Visual Creative Design (8 Custom Assets / Month)'
    ],
    deliverables: [
      'Monthly SEO & Search Query Performance Report',
      'Ad / Social Campaign Structure Setup & Creative Delivery',
      'Digital Asset Archive via Shared Cloud Folder',
      '100% Remote Delivery via Email & Cloud Docs',
      'Email Support with 24-Hour Business SLA'
    ]
  },
  {
    id: 'growth',
    name: 'Growth',
    label: 'Most Popular for Scaling',
    badge: 'Most Popular',
    popular: true,
    description:
      'A comprehensive package designed for businesses looking for ongoing multi-channel marketing, active optimization, and growth support.',
    price: '$1,199',
    billing: 'Month-to-Month',
    includedServices: [
      'Full-Funnel SEO Strategy & Technical Health Audits',
      'Multi-Channel Campaign Management (Google Ads & Meta Ads)',
      'Continuous Bidding Optimization & Negative Keyword Pruning',
      'Content Strategy & 2 Optimized SEO Articles / Month',
      'Visual Creative Production (18 Custom Assets / Month)',
      'Conversion Rate Optimization Landing Page Reviews'
    ],
    deliverables: [
      'Bi-Weekly Campaign Performance & Spend Pacing Review',
      'Multi-Channel Search & Social Ad Sets with A/B Copy Variations',
      'Comprehensive Monthly Analytics & Channel Attribution Report',
      'Monthly 45-Minute Strategic Video Consultation',
      'Priority Email & Scheduled Video Call Support'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    label: 'Comprehensive Enterprise',
    description:
      'Our highest-tier package with the most comprehensive services, tailored multi-channel strategy, high-volume asset production, and senior support.',
    price: '$2,099',
    billing: 'Month-to-Month',
    includedServices: [
      'Complete Omnichannel Strategy (Search, Paid Social, Video & Web)',
      'Advanced Search Engine Optimization & Core Web Vitals Tuning',
      'Multi-Platform Paid Advertising (Google Search, Display, Meta, LinkedIn)',
      'Automated Email Marketing & Customer Nurture Sequences',
      'High-Volume Creative Production (35+ Custom Assets / Month)',
      '4 In-Depth SEO Long-Form Articles & Landing Page Copywriting',
      'Funnel & Conversion Rate Optimization Implementation'
    ],
    deliverables: [
      'Live Real-Time Performance Dashboard (Looker Studio)',
      'Weekly Campaign Optimization & Budget Pacing Adjustments',
      'Bi-Weekly Executive Strategy & Roadmap Review Meetings',
      'Dedicated Senior Marketing Specialist & Account Lead',
      'Priority Direct Support via Email, Phone & Scheduled Video Sessions'
    ]
  },
  {
    id: 'custom',
    name: 'Custom',
    label: 'Bespoke Solution',
    description:
      'Tailored digital marketing architecture, high-scale multi-channel deployment, and bespoke strategy for organizations with unique scope requirements.',
    price: 'Custom Pricing',
    billing: 'Flexible Scope',
    includedServices: [
      'Fully Customized Omnichannel Marketing Architecture',
      'Dedicated Multi-Channel Campaign Management & Scaling',
      'Bespoke Analytics & Tailored Executive KPI Dashboards',
      'High-Volume Multi-Format Asset Production & Video',
      'Custom Technical Integrations & CRO Architecture'
    ],
    deliverables: [
      'Custom Delivery Schedule & Milestone Strategic Roadmap',
      'Dedicated Senior Account Executive & Strategy Director',
      'Tailored Reporting Cadence (Weekly / Real-Time)',
      'Direct Strategy Sessions via Scheduled Video Calls',
      'Priority SLA & Dedicated Support Communication'
    ]
  }
];

/**
 * Add only real, verified client testimonials and case studies here.
 * Leave arrays empty until verified client proof is ready to publish.
 */
export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [];
export const VERIFIED_CASE_STUDIES: CaseStudyItem[] = [];

export const ENGAGEMENT_STANDARDS = [
  {
    number: '01',
    title: 'Clear Deliverable Scope',
    description:
      'Every project and monthly retainer begins with a written scope defining deliverables, reporting cadence, and direct platform ownership.'
  },
  {
    number: '02',
    title: 'Client-Owned Ad Accounts',
    description:
      'Clients maintain full ownership of their Google Ads, Meta Business Manager, Shopify, and analytics properties with delegated partner access.'
  },
  {
    number: '03',
    title: 'Measurable Analytics Cadence',
    description:
      'Progress is documented through structured reporting covering traffic, campaign pacing, conversion tracking, and active optimizations.'
  },
  {
    number: '04',
    title: 'Direct Remote Communication',
    description:
      'Collaborate directly with specialists via scheduled video calls, email (info@usrepairs.us), and phone support during US Eastern business hours.'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'What is usrepairs.us and why does the domain include "repairs"?',
    answer: `usrepairs.us is a trade name operated by ${BUSINESS_IDENTITY.legalName}, a ${BUSINESS_IDENTITY.registrationState} ${BUSINESS_IDENTITY.entityType}. The brand was built around helping businesses repair, modernize, and strengthen their digital presence—focusing on underperforming websites, search visibility, advertising funnels, and customer acquisition. We do not perform physical computer or hardware repair services; all services are remote digital marketing and online growth solutions.`
  },
  {
    id: 2,
    question: 'How are your digital marketing services delivered?',
    answer:
      'All services are delivered remotely through email, scheduled online video meetings, digital marketing platforms, cloud deliverable folders, analytics dashboards, and electronic communication channels. No physical products are shipped.'
  },
  {
    id: 3,
    question: 'How do monthly retainers and billing work?',
    answer: `Our services operate through transparent month-to-month retainers or clearly defined one-time project fees. Clients may cancel any upcoming billing cycle by providing written notice at least ${BUSINESS_IDENTITY.cancellationNoticeText} prior to the next scheduled renewal date.`
  },
  {
    id: 4,
    question: 'What is your refund and cancellation policy?',
    answer: `Our Refund & Cancellation Policy is available at /refund-policy. Because digital marketing services require dedicated specialist time and custom asset production, completed work and active billing cycles that have commenced are generally non-refundable. Upcoming monthly retainers may be canceled with ${BUSINESS_IDENTITY.cancellationNoticeText} written notice prior to the renewal date.`
  },
  {
    id: 5,
    question: 'How do I contact customer support or request a consultation?',
    answer:
      'Customers can contact our team directly at info@usrepairs.us or +1 (870) 339-8202 during business hours (Monday–Friday, 9:00 AM–6:00 PM ET), or submit a request on our /contact page.'
  }
];

const fullAddress = `${BUSINESS_IDENTITY.streetAddress}, ${BUSINESS_IDENTITY.city}, ${BUSINESS_IDENTITY.state} ${BUSINESS_IDENTITY.zip}`;

export const PRIVACY_POLICY_PAGE: LegalPageContent = {
  title: 'Privacy Policy',
  subtitle: `Governing personal and business data collected through ${BRAND.domain} (${BUSINESS_IDENTITY.legalName}).`,
  lastUpdated: 'December 2026',
  effectiveDate: 'December 1, 2026',
  sections: [
    {
      id: 'introduction',
      heading: '1. Introduction',
      paragraphs: [
        `This Privacy Policy describes how ${BUSINESS_IDENTITY.legalName}, doing business as ${BUSINESS_IDENTITY.tradeName} ("we," "us," or "our"), collects, uses, stores, and protects information obtained from visitors, prospective clients, and customers who access ${BRAND.url} or engage our remote digital marketing services.`,
        'By accessing our website or submitting information through our forms, you acknowledge the data practices described in this Privacy Policy.'
      ]
    },
    {
      id: 'legal-business-name',
      heading: '2. Legal Business Name & Entity Identity',
      paragraphs: [
        `The website ${BRAND.domain} is owned and operated by ${BUSINESS_IDENTITY.legalName}, a ${BUSINESS_IDENTITY.registrationState} ${BUSINESS_IDENTITY.entityType}, formed on ${BUSINESS_IDENTITY.formationDate}.`,
        `Registered Business Address: ${fullAddress}. Tax Identification Reference: ${BUSINESS_IDENTITY.einReference}.`
      ]
    },
    {
      id: 'website-company-info',
      heading: '3. Website and Company Information',
      paragraphs: [
        `${BUSINESS_IDENTITY.tradeName} operates as a 100% remote digital marketing, web development, branding, and online business growth agency serving clients across the United States and internationally. We do not provide physical hardware or device repair services.`,
        `Official Website: ${BRAND.url} | Primary Email: ${BRAND.email} | Telephone: ${BRAND.phoneDisplay}.`
      ]
    },
    {
      id: 'information-collected',
      heading: '4. Information Collected',
      paragraphs: [
        'We collect information that you voluntarily provide to us as well as limited technical information generated automatically when you browse our website. The scope of collection depends on how you interact with our website and services.'
      ]
    },
    {
      id: 'personal-information',
      heading: '5. Personal & Business Information',
      paragraphs: [
        'When you inquire about services, schedule a consultation, or enter into a service engagement, we may collect:'
      ],
      bullets: [
        'Full name and job title or role',
        'Business or organization name and website URL',
        'Business email address and telephone number',
        'Marketing goals, target industries, and estimated advertising or service budgets',
        'Billing contact details and invoicing correspondence (payment cards are processed through third-party payment processors rather than stored directly on our site servers)'
      ]
    },
    {
      id: 'contact-form-information',
      heading: '6. Contact Form & Consultation Submissions',
      paragraphs: [
        'Information entered into our Contact page form, Marketing Audit form, or Strategy Call scheduling form is used strictly to evaluate your inquiry, prepare requested proposals or audits, schedule consultations, and communicate with you regarding your project.',
        'We include anti-spam honeypot fields on web forms to filter automated bot submissions without interfering with legitimate visitor inquiries.'
      ]
    },
    {
      id: 'cookies-tracking',
      heading: '7. Cookies and Tracking Technologies',
      paragraphs: [
        'Our website may use essential browser storage, session cookies, or similar technologies to preserve form state, remember navigation preferences, and maintain site functionality and security.',
        'You can configure your web browser to refuse cookies or alert you when cookies are being placed. Disabling certain browser storage features may affect interactive elements of the site.'
      ]
    },
    {
      id: 'analytics',
      heading: '8. Website Analytics',
      paragraphs: [
        'We may utilize standard web analytics tools (such as Google Analytics 4) to understand aggregate visitor traffic patterns, referral sources, page performance, and technical errors. Where configured, these insights help us improve site speed, content clarity, and user experience.'
      ]
    },
    {
      id: 'advertising-marketing-tech',
      heading: '9. Advertising and Marketing Technologies',
      paragraphs: [
        'When managing paid advertising or conversion tracking for our own outreach or for active clients, platforms such as Google Ads or Meta Ads may utilize conversion tags or pixels in accordance with their respective platform policies and applicable user consent settings. Client advertising accounts remain strictly segregated from our agency website data.'
      ]
    },
    {
      id: 'how-info-is-used',
      heading: '10. How Information Is Used',
      paragraphs: ['We use collected information solely for legitimate business operations, including:'],
      bullets: [
        'Responding to inquiries, audit requests, and consultation bookings',
        'Preparing customized digital marketing proposals and service agreements',
        'Delivering website development, SEO, paid advertising, and analytics services',
        'Processing invoices, managing renewals, and handling cancellation requests',
        'Maintaining website security, preventing spam/fraud, and complying with legal obligations'
      ]
    },
    {
      id: 'data-storage-retention',
      heading: '11. Data Storage and Retention',
      paragraphs: [
        'We retain business contact records, project documentation, and billing correspondence only for as long as necessary to fulfill the purposes outlined in this policy, maintain active client relationships, and satisfy applicable tax, accounting, or legal recordkeeping requirements.',
        'When personal data is no longer required for active service delivery or statutory retention, we securely delete or anonymize it.'
      ]
    },
    {
      id: 'data-sharing',
      heading: '12. Data Sharing and Third-Party Service Providers',
      paragraphs: [
        `${BUSINESS_IDENTITY.legalName} does not sell, rent, or trade your personal or business data to third-party data brokers.`,
        'We share information only with essential operational service providers (such as cloud hosting infrastructure, email delivery tools, video conferencing platforms, analytics tools, and payment processors) strictly as needed to operate our business, or when required by valid legal process.'
      ]
    },
    {
      id: 'data-security',
      heading: '13. Data Security',
      paragraphs: [
        'We implement commercially reasonable administrative, technical, and organizational safeguards designed to protect submitted data against unauthorized access, alteration, or disclosure. Client ad accounts and analytics properties are accessed exclusively through official partner delegation permissions rather than shared personal passwords whenever supported.',
        'No method of electronic transmission or storage is completely immune from risk; accordingly, we encourage clients not to transmit sensitive credentials through unencrypted contact forms.'
      ]
    },
    {
      id: 'user-privacy-rights',
      heading: '14. User Privacy Rights',
      paragraphs: [
        'Depending on your location, you may have the right to request access to the personal information we hold about you, request corrections to inaccurate information, object to certain processing activities, or request deletion of your personal data.'
      ]
    },
    {
      id: 'gdpr',
      heading: '15. GDPR Considerations (EEA / UK Visitors)',
      paragraphs: [
        'For individuals located in the European Economic Area (EEA) or the United Kingdom, we process personal data on recognized legal bases where applicable, including your consent (such as when submitting an inquiry form), performance of a contract or pre-contractual steps requested by you, compliance with legal obligations, and our legitimate business interests in operating and securing our services.',
        'EEA/UK individuals may request access, rectification, portability, restriction, or erasure of their personal information by contacting us at info@usrepairs.us.'
      ]
    },
    {
      id: 'ccpa-cpra',
      heading: '16. CCPA / CPRA Considerations (California Residents)',
      paragraphs: [
        'To the extent applicable under the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA), California residents may request disclosure of the categories and specific pieces of personal information collected, request deletion of personal information (subject to legal exceptions), and confirm that we do not sell personal information or share it for cross-context behavioral advertising without required disclosures.',
        'We do not discriminate against individuals for exercising applicable privacy rights.'
      ]
    },
    {
      id: 'international-transfers',
      heading: '17. International Data Transfers',
      paragraphs: [
        `Our business operates from the United States (${BUSINESS_IDENTITY.registrationState}). If you access ${BRAND.domain} or communicate with us from outside the United States, your information may be transferred to and processed in the United States or jurisdictions where our cloud service providers operate.`
      ]
    },
    {
      id: 'childrens-privacy',
      heading: "18. Children's Privacy",
      paragraphs: [
        'Our website and B2B digital marketing services are intended solely for adult business representatives and are not directed to individuals under the age of 16 (or 13 where applicable). We do not knowingly collect personal information from children. If you believe a minor has submitted information to us, please contact info@usrepairs.us so we can promptly delete it.'
      ]
    },
    {
      id: 'data-deletion',
      heading: '19. Data Deletion Requests',
      paragraphs: [
        `You may request correction or deletion of your contact records at any time by emailing ${BRAND.email} with the subject line "Privacy / Data Request" and sufficient verification details so we can locate and verify your identity. Certain billing or tax records may be retained where required by law.`
      ]
    },
    {
      id: 'privacy-contact',
      heading: '20. Privacy Contact Information',
      paragraphs: [
        `Privacy Inquiries & Data Requests: ${BUSINESS_IDENTITY.legalName} d/b/a ${BUSINESS_IDENTITY.tradeName}`,
        `Attn: Privacy Compliance (${BUSINESS_IDENTITY.founderName})`,
        `Registered Address: ${fullAddress}`,
        `Email: ${BRAND.email} | Phone: ${BRAND.phoneDisplay}`
      ]
    },
    {
      id: 'policy-updates',
      heading: '21. Policy Updates',
      paragraphs: [
        'We may update this Privacy Policy periodically to reflect operational, legal, or regulatory changes. Any revised version will be posted on this page with an updated effective date.'
      ]
    },
    {
      id: 'effective-date',
      heading: '22. Effective Date',
      paragraphs: ['This Privacy Policy is effective as of December 1, 2026.']
    }
  ]
};

export const TERMS_PAGE: LegalPageContent = {
  title: 'Terms & Conditions',
  subtitle: `Terms governing website use and remote digital marketing services provided by ${BUSINESS_IDENTITY.legalName} d/b/a ${BRAND.domain}.`,
  lastUpdated: 'December 2026',
  effectiveDate: 'December 1, 2026',
  sections: [
    {
      id: 'introduction',
      heading: '1. Introduction',
      paragraphs: [
        `Welcome to ${BRAND.domain}. These Terms & Conditions ("Terms") govern your access to and use of ${BRAND.url} and the remote digital marketing, website development, advertising, and consulting services provided by ${BUSINESS_IDENTITY.legalName}, doing business as ${BUSINESS_IDENTITY.tradeName} ("Company," "we," "us," or "our").`,
        'By accessing this website or engaging our services, you agree to be bound by these Terms.'
      ]
    },
    {
      id: 'business-identity',
      heading: '2. Legal Entity & Business Identity',
      paragraphs: [
        `Legal Entity Name: ${BUSINESS_IDENTITY.legalName} (${BUSINESS_IDENTITY.entityType}, registered in ${BUSINESS_IDENTITY.registrationState}; Formation Date: ${BUSINESS_IDENTITY.formationDate}).`,
        `Trade / Brand Name: ${BUSINESS_IDENTITY.tradeName} | Tax ID Reference: ${BUSINESS_IDENTITY.einReference}.`,
        `Registered Business Address: ${fullAddress}.`
      ]
    },
    {
      id: 'website-use',
      heading: '3. Website Use',
      paragraphs: [
        'You agree to use this website solely for lawful business evaluation and communication purposes. You may not attempt to interfere with site security, scrape automated data, submit fraudulent form entries, or misrepresent your identity or authority to act on behalf of a business.'
      ]
    },
    {
      id: 'services-offered',
      heading: '4. Services Offered',
      paragraphs: [
        `${BUSINESS_IDENTITY.tradeName} provides 100% remote digital marketing and online growth services—including website design and development, Shopify development, search engine optimization (SEO), Google Ads and Meta Ads management, social media marketing, content creation, branding, email automation, lead generation, analytics setup, and conversion rate optimization. We do not sell physical merchandise or perform physical device repairs.`
      ]
    },
    {
      id: 'scope-of-services',
      heading: '5. Scope of Services',
      paragraphs: [
        'Specific deliverables, project milestones, timelines, and monthly retainer inclusions are defined in your selected package, written proposal, or executed Statement of Work (SOW). Requests falling outside the agreed scope may require a written scope addendum or separate quote.'
      ]
    },
    {
      id: 'service-agreements',
      heading: '6. Service Agreements & Order of Precedence',
      paragraphs: [
        'Where an individual client executes a custom Master Services Agreement (MSA) or Statement of Work with us, the specific terms of that signed agreement govern in the event of any conflict with these general website Terms.'
      ]
    },
    {
      id: 'client-responsibilities',
      heading: '7. Client Responsibilities',
      paragraphs: [
        'Timely project execution depends on client cooperation. Clients agree to provide accurate business information, timely feedback, brand guidelines, and delegated administrative/partner access to relevant website hosting, Shopify, CMS, Google Analytics, Google Ads, or Meta Business Manager accounts as required for service delivery.'
      ]
    },
    {
      id: 'payment-terms',
      heading: '8. Payment Terms',
      paragraphs: [
        'Monthly service retainers and one-time project fees are billed in U.S. Dollars (USD) in advance of each service cycle or milestone unless otherwise stated in writing on an invoice or proposal. Published package pricing reflects our standard tiers and may be customized via written quote for enterprise scopes.'
      ]
    },
    {
      id: 'late-payments',
      heading: '9. Late Payments',
      paragraphs: [
        'If an invoice becomes past due beyond the stated due date, we reserve the right to pause active campaign management, deliverable production, or consulting sessions until the account balance is brought current. Pausing services due to non-payment does not waive accrued fees.'
      ]
    },
    {
      id: 'advertising-budgets',
      heading: '10. Advertising Budgets and Third-Party Ad Spending',
      paragraphs: [
        'Agency management fees and monthly retainers compensate us solely for strategy, campaign setup, creative production, monitoring, and optimization labor. Direct media and advertising spend paid to Google Ads, Meta (Facebook/Instagram), LinkedIn, or other third-party platforms is separate from agency service fees and is billed directly by those platforms to the client’s own payment method.'
      ]
    },
    {
      id: 'service-cancellations',
      heading: '11. Service Cancellations',
      paragraphs: [
        `Recurring monthly retainers operate on a month-to-month basis with no long-term contract lock-in. To cancel a future billing cycle, the client must submit written cancellation notice via email to ${BRAND.email} at least ${BUSINESS_IDENTITY.cancellationNoticeText} (${BUSINESS_IDENTITY.cancellationNoticeDays} days) prior to the next scheduled billing or renewal date.`,
        'Services remain active through the end of the already-paid billing cycle unless otherwise mutually agreed.'
      ]
    },
    {
      id: 'refund-policy-ref',
      heading: '12. Refund Policy Reference',
      paragraphs: [
        'All refund eligibility, partial-cycle terms, deposits, and dispute procedures are governed by our standalone Refund & Cancellation Policy, available at /refund-policy and incorporated into these Terms by reference.'
      ]
    },
    {
      id: 'intellectual-property',
      heading: '13. Intellectual Property',
      paragraphs: [
        'Upon receipt of full payment for the applicable deliverables or billing cycle, clients receive ownership or full commercial usage rights to custom deliverables produced specifically for their brand (such as custom ad copy, articles, and bespoke graphics), subject to any third-party stock font/media license terms.',
        'The Company retains ownership of its pre-existing methodologies, templates, internal scripts, and analytical frameworks.'
      ]
    },
    {
      id: 'website-content',
      heading: '14. Website Content and Materials',
      paragraphs: [
        `All text, branding, layouts, custom graphics, and documentation published on ${BRAND.domain} are the property of ${BUSINESS_IDENTITY.legalName} or its licensors and may not be copied, reproduced, or redistributed for competing commercial use without prior written permission.`
      ]
    },
    {
      id: 'third-party-platforms',
      heading: '15. Third-Party Platforms and Services',
      paragraphs: [
        'Our services often integrate with third-party platforms including Google, Meta, Shopify, email service providers, and web hosts. We are not responsible for outages, policy changes, account reviews, algorithm updates, or suspensions enforced by independent third-party platforms.'
      ]
    },
    {
      id: 'no-guarantees',
      heading: '16. No Guarantee of Specific Marketing Results',
      paragraphs: [
        'Digital marketing performance is influenced by market demand, competition, client pricing, website quality, and third-party platform algorithms. While we apply structured, data-driven methodologies, we do not guarantee specific search engine rankings, impression volumes, lead counts, or financial returns.'
      ]
    },
    {
      id: 'limitation-of-liability',
      heading: '17. Limitation of Liability',
      paragraphs: [
        `To the maximum extent permitted by applicable law, ${BUSINESS_IDENTITY.legalName} and its owner, employees, and contractors shall not be liable for any indirect, incidental, consequential, special, or lost-profit damages arising out of website use or marketing services.`,
        'Our aggregate total liability for any claim arising under these Terms shall not exceed the total service fees actually paid by the client to the Company during the three (3) months immediately preceding the event giving rise to the claim.'
      ]
    },
    {
      id: 'indemnification',
      heading: '18. Indemnification',
      paragraphs: [
        'Clients agree to indemnify and hold harmless the Company from claims, liabilities, or expenses arising out of client-supplied product claims, unapproved copyrighted materials provided by the client, or client violations of applicable advertising or consumer protection laws.'
      ]
    },
    {
      id: 'dispute-resolution',
      heading: '19. Dispute Resolution',
      paragraphs: [
        `In the event of any billing question or service dispute, both parties agree to first contact each other in writing at ${BRAND.email} and attempt in good faith to resolve the matter informally within thirty (30) days before initiating formal legal proceedings.`
      ]
    },
    {
      id: 'governing-law',
      heading: '20. Governing Law and Jurisdiction',
      paragraphs: [
        `These Terms and any disputes arising out of or relating to our services shall be governed by and construed in accordance with the laws of the State of ${BUSINESS_IDENTITY.governingLawState}, United States, without regard to conflict-of-law principles.`
      ]
    },
    {
      id: 'termination',
      heading: '21. Termination of Services',
      paragraphs: [
        'Either party may terminate an ongoing service relationship in accordance with the notice period specified in Section 11 or immediately upon written notice in the event of a material breach that remains uncured after ten (10) days written notice.'
      ]
    },
    {
      id: 'modifications',
      heading: '22. Modifications to Terms',
      paragraphs: [
        'We reserve the right to update these Terms at any time by posting the revised version on this page. Continued use of the website or services after the effective date of revised Terms constitutes acceptance of those updates.'
      ]
    },
    {
      id: 'contact-information',
      heading: '23. Contact Information',
      paragraphs: [
        `Legal Entity: ${BUSINESS_IDENTITY.legalName} d/b/a ${BUSINESS_IDENTITY.tradeName}`,
        `Registered Address: ${fullAddress}`,
        `Email: ${BRAND.email} | Phone: ${BRAND.phoneDisplay} | Hours: ${BRAND.hours}`
      ]
    }
  ]
};

export const REFUND_POLICY_PAGE: LegalPageContent = {
  title: 'Refund & Cancellation Policy',
  subtitle: `Clear cancellation notice terms, refund eligibility, and billing guidelines for ${BUSINESS_IDENTITY.legalName} d/b/a ${BRAND.domain}.`,
  lastUpdated: 'December 2026',
  effectiveDate: 'December 1, 2026',
  sections: [
    {
      id: 'cancellation-process',
      heading: '1. Service Cancellation Process',
      paragraphs: [
        `Clients on month-to-month digital marketing retainers may cancel upcoming billing cycles without long-term lock-in penalties. To submit a cancellation request, send written notice from an authorized company email address to ${BRAND.email} with your business name and the service or retainer being canceled.`,
        'Upon receipt, our billing team will send a written confirmation of cancellation and record the final active service date.'
      ]
    },
    {
      id: 'notice-period',
      heading: '2. Standardized Notice Period',
      paragraphs: [
        `Cancellation requests must be received at least ${BUSINESS_IDENTITY.cancellationNoticeText} (${BUSINESS_IDENTITY.cancellationNoticeDays} days) prior to your next scheduled monthly billing or renewal date in order to prevent charges for the upcoming cycle.`,
        'If a cancellation request is submitted fewer than 7 calendar days before the next renewal date, the upcoming cycle may already be scheduled for specialist allocation and resource assignment, and cancellation will take effect cleanly at the conclusion of that cycle.'
      ]
    },
    {
      id: 'refund-eligibility',
      heading: '3. Refund Eligibility Overview',
      paragraphs: [
        'Because our agency provides customized professional labor, technical SEO execution, campaign architecture, and creative production tailored to each client, fees are tied directly to specialist capacity and completed work.',
        'Refunds are considered only where duplicate billing occurred in error, where an unauthorized charge was processed, or where a scheduled one-time project or consultation has not yet commenced and is canceled in advance in accordance with Section 5.'
      ]
    },
    {
      id: 'completed-and-started-work',
      heading: '4. Services Completed & Work Already Started',
      paragraphs: [
        'Fees paid for digital marketing services, audits, strategy deliverables, or monthly retainers are non-refundable once deliverables have been transmitted or active specialist work for that billing cycle has commenced.',
        'We do not issue prorated mid-month refunds for partial unused days once a monthly billing cycle is underway; instead, your team continues executing scheduled deliverables through the remainder of the paid cycle.'
      ]
    },
    {
      id: 'deposits-advance-payments',
      heading: '5. Deposits, One-Time Projects & Consultations',
      paragraphs: [
        'For single paid strategy consultations or one-time technical website audits, rescheduling is permitted with at least 24 hours advance notice at no charge. Once a strategic audit roadmap has been delivered or a consultation session has been conducted, the fee is non-refundable.',
        'For custom website development or Shopify build deposits, any refundable portion prior to project kickoff is governed by the milestone schedule outlined in the project proposal.'
      ]
    },
    {
      id: 'third-party-and-ad-expenses',
      heading: '6. Third-Party & Advertising Platform Expenses',
      paragraphs: [
        'Direct advertising spend (such as Google Ads, Meta Ads, or LinkedIn Ads click/impression budgets) is paid directly by the client to the respective third-party advertising platform and is never collected as agency revenue by usrepairs.us. Any refund or billing adjustment for direct ad spend must be requested from the respective advertising platform under its own terms.',
        'Similarly, third-party software subscriptions, Shopify plans, domain registrations, hosting fees, or stock media licenses purchased on a client’s behalf are non-refundable once incurred.'
      ]
    },
    {
      id: 'subscription-services',
      heading: '7. Subscription-Based & Ongoing Retainer Services',
      paragraphs: [
        'All recurring digital marketing retainers (Starter, Growth, Premium, or single-service monthly retainers) renew automatically every month unless canceled in writing at least 7 calendar days prior to the renewal date as detailed in Section 2.'
      ]
    },
    {
      id: 'refund-processing-timeline',
      heading: '8. Refund Processing Timeline',
      paragraphs: [
        'When a refund is approved (for example, in the case of a verified billing error or eligible pre-work cancellation), the refund will be initiated back to the original payment method within five (5) to ten (10) business days. Actual posting times depend on the policies of your card issuer or financial institution.'
      ]
    },
    {
      id: 'dispute-process',
      heading: '9. Billing Inquiries & Dispute Resolution Process',
      paragraphs: [
        `If you believe a charge was made in error or have concerns about deliverable quality or scope, please contact our team at ${BRAND.email} or ${BRAND.phoneDisplay} before initiating a bank or card chargeback. Our leadership team reviews billing and service inquiries within one (1) to two (2) business days so issues can be resolved directly and transparently.`
      ]
    },
    {
      id: 'contact-email',
      heading: '10. Billing & Cancellation Contact Information',
      paragraphs: [
        `Legal Entity: ${BUSINESS_IDENTITY.legalName} d/b/a ${BUSINESS_IDENTITY.tradeName}`,
        `Cancellation & Billing Email: ${BRAND.email}`,
        `Telephone: ${BRAND.phoneDisplay} (${BRAND.hours})`,
        `Registered Address: ${fullAddress}`
      ]
    }
  ]
};
