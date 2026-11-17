import type { Dictionary } from "../types";

export const enDictionary: Dictionary = {
  meta: {
    defaultTitle: "Pagina — Web Apps, Systems & Digital Platforms",
    description:
      "Software and web engineering studio building custom web applications, direct-booking platforms, and AI-enabled operations systems in Thailand and worldwide.",
  },
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    about: "About",
    contact: "Contact",
    switchLabel: "Switch language",
  },
  footer: {
    tagline: "Web apps, systems & digital platforms.",
  },
  home: {
    badge: "THAILAND & REMOTE WORLDWIDE",
    heroTitlePrefix: "We build custom",
    heroTitleHighlight: "web apps, systems & platforms",
    heroTitleSuffix: "from the ground up.",
    heroDescription:
      "We listen to your operational bottleneck or product idea and solve it with clean, reliable software—built in Thailand for local businesses and remote teams worldwide.",
    primaryCta: "Start a project",
    secondaryCta: "Explore case studies",
    heroPanel: {
      statusLabel: "SYSTEM BLUEPRINT",
      statusValue: "PRODUCTION READY",
      title: "Zero-bloat architecture built for speed and margin.",
      subtitle:
        "Static edge storefronts paired with typed Go + PostgreSQL services when you need AI workflows or client portals.",
      metrics: [
        { label: "Mobile Load Target", value: "< 1.0s LCP" },
        { label: "Delivery Window", value: "2–8 Weeks" },
        { label: "Idle Cloud Overhead", value: "~$0–$20/mo" },
        { label: "Languages", value: "EN / TH Native" },
      ],
      stackLabel: "CORE STACK",
      stackValue: "Next.js 16 · TypeScript · Go · PostgreSQL · LINE / PromptPay / Stripe",
    },
    featuredWork: {
      eyebrow: "Selected Case Studies",
      titlePrefix: "Real systems",
      titleBold: "shipped to production.",
      viewAll: "All case studies",
    },
    wedges: {
      eyebrow: "Who We Build For",
      titlePrefix: "Built for teams outgrowing",
      titleBold: "templates and spreadsheets.",
      items: [
        {
          code: "01 / HOSPITALITY & VILLAS",
          title: "Direct-Booking Platforms",
          pain: "Losing 15–22% per booking to Agoda/Booking.com while slow websites drop mobile guests.",
          solution:
            "Sub-second bilingual showcases, instant room/villa filtering, and direct PromptPay, Stripe, or LINE booking flows.",
        },
        {
          code: "02 / SMEs & PRIVATE CLINICS",
          title: "Operations & Client Portals",
          pain: "Approvals, invoices, patient/client notes, and schedules scattered across LINE chats and Excel files.",
          solution:
            "Tailored web portals, role-based dashboards, automated PDF generation, and LINE OA notifications.",
        },
        {
          code: "03 / STARTUPS & PRODUCT TEAMS",
          title: "0-to-1 SaaS & AI MVPs",
          pain: "Enterprise agencies quote 6 months and 2M+ THB before shipping a single testable user flow.",
          solution:
            "Principal-led Next.js + Go/Postgres MVPs with Stripe billing, auth, and AI workflows shipped in weeks.",
        },
      ],
    },
    capabilitiesEyebrow: "What we build",
    capabilitiesTitlePrefix: "Practical engineering.",
    capabilitiesTitleBold: "Zero template bloat.",
    capabilities: [
      {
        code: "01 / WEB APPS",
        title: "Custom Web Applications",
        description:
          "Fast, tailored Next.js and TypeScript web applications designed around real business workflows instead of rigid templates.",
      },
      {
        code: "02 / PLATFORMS",
        title: "Booking & Operations Systems",
        description:
          "End-to-end customer portals, property & hospitality booking platforms, inventory dashboards, and internal tools.",
      },
      {
        code: "03 / ARCHITECTURE",
        title: "Backend APIs & AI Automation",
        description:
          "Reliable databases, payment integrations (PromptPay/Stripe/Omise), LINE bots, and Go/Node background workers built to scale.",
      },
    ],
    comparison: {
      eyebrow: "Why Pagina",
      titlePrefix: "Built for the",
      titleBold: "missing middle.",
      subtitle:
        "Senior engineering standards from Melbourne's agency & startup ecosystem—without Bangkok enterprise bureaucracy or fragile WordPress shortcuts.",
      caption: "Comparison of Pagina vs. local template shops and enterprise software houses",
      colCriterion: "Dimension",
      colPagina: "Pagina",
      colTemplates: "Local WP / Template Shops",
      colEnterprise: "Enterprise Consultancies",
      rows: [
        {
          criterion: "Who writes your code",
          pagina: "Principal full-stack engineer directly",
          templates: "Junior freelancers or plugin assemblers",
          enterprise: "Account managers + rotating junior squads",
        },
        {
          criterion: "Typical timeline",
          pagina: "2–8 weeks to production",
          templates: "2–4 weeks (brittle customization)",
          enterprise: "3–6+ months before launch",
        },
        {
          criterion: "Budget expectation",
          pagina: "120k–650k THB (~$3.5k–$19k USD)",
          templates: "30k–100k THB (hidden rebuild costs)",
          enterprise: "1.5M–5M+ THB ($45k–$150k+ USD)",
        },
        {
          criterion: "Speed & caching",
          pagina: "Static-first Next.js 16 + on-demand cache",
          templates: "Heavy plugins, slow on 4G mobile",
          enterprise: "Over-engineered cloud infra overhead",
        },
        {
          criterion: "Thai + local payments/LINE",
          pagina: "Bilingual EN/TH + LINE OA / PromptPay / Stripe",
          templates: "Broken Thai plugins, basic contact forms",
          enterprise: "Custom scoped at extra enterprise fees",
        },
      ],
    },
    roi: {
      eyebrow: "Interactive ROI Estimator",
      titlePrefix: "Estimate margin recovered from",
      titleBold: "direct bookings & automation.",
      subtitle:
        "Adjust the sliders (placeholder defaults for a mid-size villa or service business) to see how cutting OTA fees and manual admin hours pays back a custom platform.",
      monthlyRevenueLabel: "Monthly Booking / Sales Volume (THB)",
      otaShareLabel: "Share Currently via OTAs / Middlemen (%)",
      otaFeeLabel: "Average Commission Rate (%)",
      adminHoursLabel: "Manual Admin / Chat Hours per Week",
      annualMarginRecoveredLabel: "Est. Annual Margin Recovered (at 35% shift to direct)",
      hoursSavedLabel: "Admin Hours Freed / Year",
      paybackLabel: "Estimated Platform Payback",
      disclaimer:
        "Illustrative estimator for planning conversations; actual results depend on traffic, pricing, and operations.",
      cta: "Scope your ROI",
    },
    ctaBanner: {
      eyebrow: "Ready to build",
      titlePrefix: "Have a system bottleneck or",
      titleBold: "platform worth shipping?",
      description:
        "Talk directly with the engineer who will design and build it. Get a clear scope, architecture plan, and fixed timeline.",
      primaryCta: "Start your project brief",
      secondaryCta: "Read how we work",
    },
  },
  work: {
    metaTitle: "Work",
    metaDescription:
      "Selected web applications, booking platforms, e-commerce systems, and browser-native engineering case studies by Pagina.",
    badge: "Selected Work",
    titlePrefix: "Systems & platforms",
    titleBold: "shipped in production.",
    subtitle:
      "Real client platforms, SaaS backends, and browser-native tools—filtered instantaneously on cached static data.",
    filterLabel: "Filter case studies by category",
    categories: {
      all: "All Work",
      hospitality: "Hospitality",
      saas: "SaaS & Ops",
      commerce: "Commerce",
      tools: "Systems & Tools",
    },
    viewCaseStudy: "Read case study",
    visitLive: "Visit live site",
    nextEyebrow: "YOUR PROJECT NEXT",
    nextTitle: "Need a custom system or platform?",
    nextDescription:
      "From direct-booking hospitality sites to internal operations dashboards and AI workflows, let's scope what you need built.",
    nextCta: "Get in touch",
    detail: {
      backToWork: "Back to all work",
      challengeTitle: "01 / The Constraint & Problem",
      architectureTitle: "02 / System Architecture",
      decisionsTitle: "03 / Key Engineering Decisions",
      outcomesTitle: "04 / Commercial & Technical Outcomes",
      techStackTitle: "Technology Stack",
      startSimilarProject: "Build something similar",
    },
  },
  services: {
    metaTitle: "Services",
    metaDescription:
      "Productized web platforms, custom operations systems, and technical engineering retainers by Pagina.",
    badge: "Services",
    titlePrefix: "Clear scopes.",
    titleBold: "Built for business ROI.",
    subtitle:
      "Direct principal engineering without agency bloat—structured around fixed sprints or long-term product partnership.",
    headerCta: "Discuss scope",
    tiers: [
      {
        code: "01 / WEB PLATFORM",
        title: "High-Velocity Web & Direct-Booking Platform",
        timeline: "2–3 Weeks",
        priceRange: "120k–250k THB (~$3.5k–$7.5k)",
        summary:
          "Fast, mobile-first Next.js websites and direct-booking foundations engineered for hospitality, clinics, and high-growth businesses.",
        deliverables: [
          "Static-first Next.js 16 build for sub-second mobile loads",
          "Direct inquiry / booking capture with conversion tracking",
          "Bilingual EN/TH architecture, SEO JSON-LD, and security headers",
        ],
      },
      {
        code: "02 / CUSTOM SYSTEM",
        title: "Operations System & SaaS / Portal MVP",
        timeline: "4–8 Weeks",
        priceRange: "280k–650k+ THB (~$8k–$19k+)",
        summary:
          "Tailored internal tools, client portals, and automated Go/Node + PostgreSQL workflows replacing fragile spreadsheets and manual chat handoffs.",
        deliverables: [
          "Role-based auth, PostgreSQL schema, and admin/client portals",
          "PromptPay, Stripe, LINE OA / WhatsApp, and webhook integrations",
          "Automated PDF, invoice, or AI brief processing pipelines",
        ],
      },
      {
        code: "03 / PARTNER",
        title: "Technical Partner Retainer",
        timeline: "Monthly",
        priceRange: "45k–120k THB/mo (~$1.3k–$3.5k/mo)",
        summary:
          "Continuous product engineering, conversion rate optimization (CRO), analytics, and feature iteration without hiring overhead.",
        deliverables: [
          "Priority feature delivery and architecture maintenance",
          "Core Web Vitals, PostHog/GA4 telemetry, and funnel tuning",
          "Direct principal-engineer collaboration via LINE or Slack",
        ],
      },
    ],
  },
  process: {
    metaTitle: "Process",
    metaDescription:
      "How Pagina scopes, architects, tests, and launches custom web applications and software systems.",
    badge: "Process",
    titlePrefix: "Senior engineering.",
    titleBold: "Zero middlemen.",
    subtitle:
      "Every project is scoped, architected, and shipped cleanly with on-demand caching and low recurring operating costs.",
    headerCta: "Start a project",
    outputLabel: "Output:",
    steps: [
      {
        number: "01 / DISCOVERY & SCOPE",
        title: "Scope & System Architecture",
        description:
          "You speak directly with the engineer building your system. We map business bottlenecks, integrations, timeline, and exact deliverables up front.",
        artifact: "Written technical scope & fixed milestones",
      },
      {
        number: "02 / BUILD",
        title: "Rapid Prototype & Core Build",
        description:
          "We ship a working staging URL early so you can test real flows on mobile and desktop rather than waiting months for a big reveal.",
        artifact: "Live staging preview + weekly builds",
      },
      {
        number: "03 / HARDENING",
        title: "QA, Telemetry & Speed Tuning",
        description:
          "Before launch we verify mobile responsiveness, conversion tracking, security headers, caching strategy, and Core Web Vitals.",
        artifact: "Production checklist & analytics wiring",
      },
      {
        number: "04 / LAUNCH",
        title: "Launch, Handover or Retainer",
        description:
          "Clean repository ownership, DNS/SSL cutover, and documentation—followed by optional ongoing optimization as your business grows.",
        artifact: "Live production platform & full code ownership",
      },
    ],
  },
  about: {
    metaTitle: "About",
    metaDescription:
      "About Pagina — principal-led web application and systems engineering studio in Thailand, founded by Juan Diego Bedoya.",
    badge: "About Pagina",
    titlePrefix: "Principal-led engineering,",
    titleBold: "built to last.",
    subtitle:
      "Pagina is an independent software and web studio founded by Juan Diego Bedoya (jotadebeese.com)—combining 8 years in Melbourne's tech & agency ecosystem with direct on-the-ground execution in Thailand.",
    storyTitle: "Why Pagina exists",
    storyParagraphs: [
      "Too many growing businesses in Thailand and across APAC get stuck choosing between cheap template websites that break under real operations and slow enterprise consultancies charging millions of baht before shipping a line of production code.",
      "Having served as founding sole engineer at Craate Creative in Melbourne—shipping multi-tenant SaaS products, headless commerce storefronts, and automated document pipelines—Pagina brings that exact senior engineering discipline directly to founders, hospitality groups, and operations teams without agency bloat.",
      "You talk directly to the engineer designing your database, writing your frontend, and wiring your payments, LINE workflows, and analytics.",
    ],
    stats: [
      { label: "Melbourne Tech & Agency Base", value: "8 Years" },
      { label: "Operating Timezone", value: "UTC+7 (Thailand)" },
      { label: "Coverage", value: "APAC · EU · US" },
      { label: "Production Focus", value: "Next.js · Go · Postgres" },
    ],
    principlesTitle: "How we operate",
    principles: [
      {
        code: "01 / NO MIDDLEMEN",
        title: "Direct Principal Ownership",
        description:
          "The engineer scoping your architecture is the same engineer writing, testing, and deploying your system.",
      },
      {
        code: "02 / ZERO WASTE",
        title: "Low Ongoing Cloud Bills",
        description:
          "Static-first edge caching with Next.js 16 and compiled Go binaries keep recurring infrastructure lean and predictable.",
      },
      {
        code: "03 / MEASURABLE ROI",
        title: "Built for Commercial Outcomes",
        description:
          "Every build ships with clean analytics, SEO structure, and conversion tracking focused on bookings, revenue, or saved hours.",
      },
    ],
    stackTitle: "Production Stack",
    stackGroups: [
      {
        category: "Frontend & Edge",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"],
      },
      {
        category: "Backend & Data",
        items: ["Go (net/http, sqlc)", "PostgreSQL / Neon", "Node.js", "Docker"],
      },
      {
        category: "Thailand & Global Integrations",
        items: ["LINE OA / LIFF", "PromptPay & Stripe", "Cloudflare Turnstile", "Resend & PostHog"],
      },
    ],
    ctaTitle: "Want to talk through a build?",
    ctaButton: "Start a project brief",
  },
  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Start a project with Pagina — interactive project brief builder and direct Thailand/global contact channels.",
    badge: "Project Brief",
    titlePrefix: "Tell us what you're",
    titleBold: "building.",
    subtitle:
      "Pick your project type, budget band, and timeline below—or reach out directly via LINE, WhatsApp, or email.",
    successBadge: "Inquiry Received",
    successTitle: "Thank you.",
    successMessage:
      "Your project brief has been received. We'll review your scope and respond within 1 business day.",
    channelsTitle: "Direct Channels",
    channelsSubtitle:
      "Prefer a quick chat before filling out a brief? Connect directly across Thailand or international timezones.",
    channels: [
      {
        label: "LINE Official / Chat",
        value: "@pagina.works (Placeholder)",
        hint: "Fastest for Thailand hospitality & SME inquiries",
      },
      {
        label: "WhatsApp / Call",
        value: "+66 (0) 00-000-0000 (Placeholder)",
        hint: "Mon–Fri · APAC, EU afternoon & US morning overlap",
      },
      {
        label: "Email",
        value: "hello@paginaworks.com",
        hint: "Direct to principal engineer",
        href: "mailto:hello@paginaworks.com",
      },
    ],
    responseSla: "Typical response time: under 24 hours on business days (ICT / UTC+7).",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      projectTypeLabel: "01 / What are we building?",
      projectTypes: {
        webPlatform: "Web & Direct-Booking Platform",
        customSystem: "Operations System / SaaS MVP",
        retainer: "Technical Partner Retainer",
        other: "AI / LINE Automation / Review",
      },
      budgetLabel: "02 / Estimated Budget",
      budgets: {
        tier1: "120k–250k THB (~$3.5k–$7.5k)",
        tier2: "280k–650k THB (~$8k–$19k)",
        tier3: "650k+ THB / Custom Scope",
        unsure: "Not sure yet — advise me",
      },
      timelineLabel: "03 / Target Timeline",
      timelines: {
        urgent: "ASAP (2–3 weeks)",
        standard: "1–2 Months",
        flexible: "Flexible / Q1–Q2",
        ongoing: "Monthly Retainer",
      },
      messageLabel: "04 / Scope & Context",
      messagePlaceholder:
        "What operational bottleneck or product goal are we solving? Include links if you have an existing site.",
      submitIdle: "Send project brief",
      submitPending: "Sending brief...",
      spamReady: "Spam protection ready",
      spamProtected: "Protected against automated spam",
    },
  },
};
