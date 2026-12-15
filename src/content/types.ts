export type ProjectStatus = "production" | "demo" | "prototype";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "code" | "case-study";
}

export interface ProjectMetric {
  value: string;
  label: string;
  note: string;
}

export interface ProjectLayer {
  label: string;
  title: string;
  items: string[];
}

export interface ProjectChallenge {
  challenge: string;
  response: string;
}

export interface ProjectVisual {
  src?: string;
  alt?: string;
  caption?: string;
  disclaimer?: string;
  blueprint?: {
    code: string;
    title: string;
    subtitle: string;
    cells: { label: string; value: string }[];
  };
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  year: string;
  period: string;
  status: ProjectStatus;
  statusLabel: string;
  maturity: string;
  tagline: string;
  summary: string;
  role: string;
  featured: boolean;
  visual: ProjectVisual;
  links: ProjectLink[];
  stack: string[];
  context: string[];
  objective: string;
  solution: string[];
  features: { title: string; description: string }[];
  architectureIntro: string;
  architecture: ProjectLayer[];
  challenges: ProjectChallenge[];
  metrics: ProjectMetric[];
  verification: string;
  limits: string[];
  disclaimer?: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  organisation: string;
  description: string;
  current?: boolean;
}

export interface SkillGroup {
  id: string;
  number: string;
  icon: "bot" | "code" | "database" | "workflow" | "shield" | "camera" | "teaching";
  title: string;
  intro: string;
  skills: string[];
  examples: { label: string; href: string }[];
}

export interface MethodStep {
  number: string;
  title: string;
  intent: string;
  deliverables: string[];
  evidence: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  note: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}
