export type PreviewType = 'agent' | 'builder' | 'migration' | 'transit';

export type NodeAccent = 'zinc' | 'cyan' | 'mint';

export interface ProfileMetric {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  focus: string;
  location: string;
  timezoneLabel: string;
  status: string;
  email: string;
  phoneDisplay: string;
  whatsappNumber: string;
  website: string;
  websiteUrl: string;
  githubHandle: string;
  githubUrl: string;
  resumeUrl: string;
  metrics: ProfileMetric[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  sub: string;
  color: NodeAccent;
}

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  title: string;
  subtitle: string;
  tag: string;
  year: string;
  previewType: PreviewType;
  metrics: CaseStudyMetric[];
  stack: string[];
  architectureNodes: ArchitectureNode[];
  context: string;
  architecture: string[];
  reliabilityNotes: string;
  impact: string[];
}

export type ExperienceCategory = 'Leadership & AI' | 'Full-Stack' | 'Cloud & Early Career';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  category: ExperienceCategory;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface VentureItem {
  id: string;
  name: string;
  urlLabel: string;
  url: string | null;
  status: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
}

export type CertificationProvider = 'DataCamp' | 'LinkedIn Learning';

export interface CertificationItem {
  id: string;
  title: string;
  provider: CertificationProvider;
  date: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export type ProjectType =
  | 'Principal Frontend Role'
  | 'AI Engineering Role'
  | 'Advisory / Consulting'
  | 'Product Collaboration';

export interface ContactPayload {
  name: string;
  email: string;
  projectType: ProjectType;
  message: string;
}

export interface ContactResponse {
  ok: boolean;
  refId: string;
  message: string;
  whatsappUrl?: string;
}

export interface ContactService {
  submit(payload: ContactPayload): Promise<ContactResponse>;
}
