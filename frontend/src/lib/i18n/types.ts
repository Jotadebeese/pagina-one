export interface NavDictionary {
  work: string;
  services: string;
  process: string;
  contact: string;
  switchLabel: string;
}

export interface FooterDictionary {
  tagline: string;
}

export interface HomeDictionary {
  badge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  capabilitiesEyebrow: string;
  capabilitiesTitlePrefix: string;
  capabilitiesTitleBold: string;
  capabilities: {
    code: string;
    title: string;
    description: string;
  }[];
}

export interface WorkDictionary {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  visitLive: string;
  nextEyebrow: string;
  nextTitle: string;
  nextDescription: string;
  nextCta: string;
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

export interface ContactDictionary {
  metaTitle: string;
  metaDescription: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: string;
  successBadge: string;
  successTitle: string;
  successMessage: string;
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
  contact: ContactDictionary;
}
