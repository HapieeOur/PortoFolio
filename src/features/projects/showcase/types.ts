import type {
  LocalizedText,
  ProjectVisualKey,
} from '@/types/portfolio';

export interface ShowcaseResult {
  value: string;
  label: LocalizedText;
}

export interface ShowcaseLink {
  kind: 'repo' | 'demo';
  label: string;
  href: string;
}

export interface ShowcaseProject {
  slug: string;
  index: string;
  title: string;
  status: string;
  statusLabel: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  problem: LocalizedText;
  built: LocalizedText;
  tags: string[];
  results: ShowcaseResult[];
  stack: string[];
  links: ShowcaseLink[];
  images: string[];
  visualKey: ProjectVisualKey;
  year: string;
}
