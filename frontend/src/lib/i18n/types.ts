export interface NavDictionary {
  work: string;
  services: string;
  process: string;
  about: string;
  contact: string;
  switchLabel: string;
}

export interface FooterDictionary {
  tagline: string;
}

export interface ComparisonDictionary {
  eyebrow: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  caption: string;
  colCriterion: string;
  colPagina: string;
  colTemplates: string;
  colEnterprise: string;
  rows: {
    criterion: string;
    pagina: string;
    templates: string;
    enterprise: string;
  }[];
}

export interface RoiCalculatorDictionary {
  eyebrow: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  monthlyRevenueLabel: string;
  otaShareLabel: string;
  otaFeeLabel: string;
  adminHoursLabel: string;
  annualMarginRecoveredLabel: string;
  hoursSavedLabel: string;
  paybackLabel: string;
  disclaimer: string;
  cta: string;
}

export interface HomeDictionary {
  badge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  heroPanel: {
    statusLabel: string;
    statusValue: string;
    title: string;
    subtitle: string;
    metrics: {
      label: string;
      value: string;
    }[];
    stackLabel: string;
    stackValue: string;
  };
  featuredWork: {
    eyebrow: string;
    titlePrefix: string;
    titleBold: string;
    viewAll: string;
  };
  wedges: {
    eyebrow: string;
    titlePrefix: string;
    titleBold: string;
    items: {
      code: string;
      title: string;
      pain: string;
      solution: string;
    }[];
  };
  capabilitiesEyebrow: string;
  capabilitiesTitlePrefix: string;
  capabilitiesTitleBold: string;
  capabilities: {
    code: string;
    title: string;
    description: string;
  }[];
  comparison: ComparisonDictionary;
  roi: RoiCalculatorDictionary;
  ctaBanner: {
    eyebrow: string;
    titlePrefix: string;
    titleBold: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

export interface WorkDictionary {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  filterLabel: string;
  categories: {
    all: string;
    hospitality: string;
    saas: string;
    commerce: string;
    tools: string;
  };
  viewCaseStudy: string;
  visitLive: string;
  nextEyebrow: string;
  nextTitle: string;
  nextDescription: string;
  nextCta: string;
  detail: {
    backToWork: string;
    challengeTitle: string;
    architectureTitle: string;
    decisionsTitle: string;
    outcomesTitle: string;
    techStackTitle: string;
    startSimilarProject: string;
  };
}

export interface ServicesDictionary {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  headerCta: string;
  tiers: {
    code: string;
    title: string;
    timeline: string;
    priceRange: string;
    summary: string;
    deliverables: string[];
  }[];
}

export interface ProcessDictionary {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  headerCta: string;
  outputLabel: string;
  steps: {
    number: string;
    title: string;
    description: string;
    artifact: string;
  }[];
}

export interface AboutDictionary {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  stats: {
    label: string;
    value: string;
  }[];
  principlesTitle: string;
  principles: {
    code: string;
    title: string;
    description: string;
  }[];
  stackTitle: string;
  stackGroups: {
    category: string;
    items: string[];
  }[];
  ctaTitle: string;
  ctaButton: string;
}

export interface ContactDictionary {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  successBadge: string;
  successTitle: string;
  successMessage: string;
  channelsTitle: string;
  channelsSubtitle: string;
  channels: {
    label: string;
    value: string;
    hint: string;
    href?: string;
  }[];
  responseSla: string;
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    projectTypeLabel: string;
    projectTypes: {
      webPlatform: string;
      customSystem: string;
      retainer: string;
      other: string;
    };
    budgetLabel: string;
    budgets: {
      tier1: string;
      tier2: string;
      tier3: string;
      unsure: string;
    };
    timelineLabel: string;
    timelines: {
      urgent: string;
      standard: string;
      flexible: string;
      ongoing: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitIdle: string;
    submitPending: string;
    spamReady: string;
    spamProtected: string;
  };
}

export interface Dictionary {
  meta: {
    defaultTitle: string;
    description: string;
  };
  nav: NavDictionary;
  footer: FooterDictionary;
  home: HomeDictionary;
  work: WorkDictionary;
  services: ServicesDictionary;
  process: ProcessDictionary;
  about: AboutDictionary;
  contact: ContactDictionary;
}
