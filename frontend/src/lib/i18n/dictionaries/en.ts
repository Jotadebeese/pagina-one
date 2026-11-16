import type { Dictionary } from "../types";

export const enDictionary: Dictionary = {
  meta: {
    defaultTitle: "Pagina — Web Apps, Systems & Digital Platforms",
    description:
      "Software and web engineering studio building custom web applications, booking and operations systems, and digital platforms in Thailand and worldwide.",
  },
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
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
      "We listen to your operational bottleneck or product idea and solve it with clean, reliable software—built for growing businesses in Thailand and teams worldwide.",
    primaryCta: "Start a project",
    secondaryCta: "See selected work",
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
        title: "Backend APIs & Automation",
        description:
          "Reliable databases, payment integrations, automated notifications, and high-performance services built to scale cleanly.",
      },
    ],
  },
  work: {
    metaTitle: "Work",
    metaDescription:
      "Selected web applications, booking platforms, and custom software systems built by Pagina.",
    badge: "Selected Work",
    titlePrefix: "Systems & platforms",
    titleBold: "shipped in production.",
    subtitle:
      "A focused look at client web platforms and custom software systems.",
    visitLive: "Visit live site",
    nextEyebrow: "YOUR PROJECT NEXT",
    nextTitle: "Need a custom system or platform?",
    nextDescription:
      "From internal operations dashboards to customer-facing web apps, let's scope what you need built.",
    nextCta: "Get in touch",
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
        summary:
          "Fast, mobile-first Next.js websites and direct-booking foundations engineered for hospitality, clinics, and high-growth businesses.",
        deliverables: [
          "Static-first Next.js build for sub-second mobile loads",
          "Direct inquiry / booking capture with conversion tracking",
          "SEO schema, clean bilingual readiness, and security headers",
        ],
      },
      {
        code: "02 / CUSTOM SYSTEM",
        title: "Operations System & Web App MVP",
        timeline: "4–8 Weeks",
        summary:
          "Tailored internal tools, client portals, and automated backend workflows replacing fragile spreadsheets and manual chat handoffs.",
        deliverables: [
          "Role-based auth, PostgreSQL schema, and admin dashboards",
          "Payment, LINE OA / WhatsApp, and notification integrations",
          "Automated PDF, invoice, or document processing pipelines",
        ],
      },
      {
        code: "03 / PARTNER",
        title: "Technical Partner Retainer",
        timeline: "Monthly",
        summary:
          "Continuous product engineering, conversion rate optimization (CRO), analytics, and feature iteration without hiring overhead.",
        deliverables: [
          "Priority feature delivery and architecture maintenance",
          "Core Web Vitals, PostHog/GA4 telemetry, and funnel tuning",
          "Direct principal-engineer collaboration via Slack or LINE",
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
  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Start a project with Pagina — custom web apps, software systems, and platforms.",
    titlePrefix: "Tell us what you're",
    titleBold: "building.",
    subtitle:
      "Share a quick overview of your app, booking platform, or operational bottleneck. You'll hear directly from the engineer building your system.",
    successBadge: "Inquiry Received",
    successTitle: "Thank you.",
    successMessage:
      "Your inquiry was submitted successfully. We'll follow up shortly.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      projectTypeLabel: "Project Type",
      projectTypes: {
        webPlatform: "High-Velocity Web & Direct-Booking Platform",
        customSystem: "Custom Operations System / Web App MVP",
        retainer: "Technical Partner Retainer",
        other: "Other / Architecture Review",
      },
      messageLabel: "Project Scope",
      messagePlaceholder:
        "What problem are we solving, and what timeline are you aiming for?",
      submitIdle: "Send inquiry",
      submitPending: "Sending...",
      spamReady: "Spam protection ready",
      spamProtected: "Protected against automated spam",
    },
  },
};
