export type Language = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export type ProjectCategory = 'all' | 'backend' | 'mobile' | 'web' | 'ai-tools';

export type ProjectStatusCode = 'PROD' | 'LIVE' | 'INTERNAL' | 'ARCH' | 'LABS';

export type ProjectVisualKey =
  | 'huniyuk'
  | 'wirapos'
  | 'avms'
  | 'spc'
  | 'fiber'
  | 'promptforge'
  | 'satusekolah'
  | 'gobite'
  | 'invenlab'
  | 'taskmanager'
  | 'peminjamanlab';

export interface ProjectItem {
  id: string;
  visualKey: ProjectVisualKey;
  title: string;
  year: string;
  featured?: boolean;
  statusCode: ProjectStatusCode;
  categories: Exclude<ProjectCategory, 'all'>[];
  role: LocalizedText;
  status: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText;
  highlights: {
    en: string[];
    id: string[];
  };
  tech: string[];
  metrics: {
    label: LocalizedText;
    value: string;
  }[];
  /** Optional screenshot paths (public URLs). Falls back to the schematic visual. */
  images?: string[];
  links?: {
    repo?: string;
    demo?: string;
  };
}

export interface ExperienceItem {
  id: string;
  title: LocalizedText;
  organization: string;
  location: string;
  period: string;
  badge: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    id: string[];
  };
  tags: string[];
}

export interface TimelineItem {
  id: string;
  kindTag: LocalizedText;
  title: LocalizedText;
  organization: string;
  location: string;
  period: string;
  summary: LocalizedText;
  highlights: {
    en: string[];
    id: string[];
  };
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  program: LocalizedText;
  locationAndPeriod: LocalizedText;
  focus: LocalizedText;
}

export interface TechCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface FocusArea {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  stack: string[];
}

export interface SkillAreaItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  stack: string[];
}

export interface SkillsModalData {
  areas: SkillAreaItem[];
  stack: string[];
}

export interface SocialLink {
  id: 'email' | 'github' | 'instagram' | 'whatsapp';
  label: string;
  handle: string;
  href: string;
}

export interface UiCopy {
  nav: {
    overview: LocalizedText;
    projects: LocalizedText;
    about: LocalizedText;
    experience: LocalizedText;
    stack: LocalizedText;
    contact: LocalizedText;
    skillsButton: LocalizedText;
    availableBadge: LocalizedText;
    toggleTheme: LocalizedText;
    toggleLanguage: LocalizedText;
  };
  hero: {
    eyebrow: LocalizedText;
    ctaProjects: LocalizedText;
    ctaContact: LocalizedText;
    ctaSkills: LocalizedText;
    locationLabel: LocalizedText;
    focusHeading: LocalizedText;
  };
  projects: {
    sectionIndex: string;
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    featuredBadge: LocalizedText;
    inspectButton: LocalizedText;
    filterLabels: Record<ProjectCategory, LocalizedText>;
    modal: {
      roleLabel: LocalizedText;
      statusLabel: LocalizedText;
      yearLabel: LocalizedText;
      problemHeading: LocalizedText;
      architectureHeading: LocalizedText;
      highlightsHeading: LocalizedText;
      stackHeading: LocalizedText;
      metricsHeading: LocalizedText;
      closeLabel: LocalizedText;
    };
  };
  about: {
    sectionIndex: string;
    eyebrow: LocalizedText;
    heading: LocalizedText;
    portraitAlt: LocalizedText;
    skillsButton: LocalizedText;
  };
  skillsModal: {
    title: LocalizedText;
    subtitle: LocalizedText;
    areasHeading: LocalizedText;
    stackHeading: LocalizedText;
    closeLabel: LocalizedText;
  };
  experience: {
    sectionIndex: string;
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    educationHeading: LocalizedText;
  };
  stack: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
  };
  contact: {
    sectionIndex: string;
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    directChannelsLabel: LocalizedText;
    copyEmailLabel: LocalizedText;
    copiedEmailLabel: LocalizedText;
    form: {
      title: LocalizedText;
      nameLabel: LocalizedText;
      namePlaceholder: LocalizedText;
      emailLabel: LocalizedText;
      emailPlaceholder: LocalizedText;
      subjectLabel: LocalizedText;
      subjectPlaceholder: LocalizedText;
      messageLabel: LocalizedText;
      messagePlaceholder: LocalizedText;
      submitButton: LocalizedText;
      mailtoNotice: LocalizedText;
      successMessage: LocalizedText;
    };
  };
  footer: {
    builtWith: LocalizedText;
    rights: LocalizedText;
    terminalTitle: LocalizedText;
    wibLabel: LocalizedText;
  };
}

export interface PortfolioData {
  identity: {
    fullName: string;
    nickname: string;
    handle: string;
    monogram: string;
    role: LocalizedText;
    location: string;
    availability: LocalizedText;
    tagline: LocalizedText;
    bio: LocalizedText;
  };
  portraitPath: string;
  /** Optional CV file in /public. The button is hidden until this is set. */
  cvUrl?: string;
  aboutParagraphs: {
    en: string[];
    id: string[];
  };
  marqueeDomains: {
    en: string[];
    id: string[];
  };
  marqueeStack: string[];
  skillsModal: SkillsModalData;
  focusAreas: FocusArea[];
  projects: ProjectItem[];
  experienceTimeline: TimelineItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  techCategories: TechCategory[];
  socials: SocialLink[];
  terminalLines: string[];
  uiCopy: UiCopy;
}
