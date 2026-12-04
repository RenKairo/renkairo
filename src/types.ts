export type PlatformId = 'windows-setup' | 'windows-portable' | 'linux-node' | 'macos-source';

export interface InstallerArtifact {
  id: PlatformId;
  label: string;
  shortLabel: string;
  platform: string;
  arch: string;
  version: string;
  channel: string;
  buildDate: string;
  fileName: string;
  displayFileSize: string;
  fileSizeBytes: number;
  downloadUrl: string;
  bootstrapperUrl: string;
  bootstrapperName: string;
  checksumUrl: string;
  sha256: string;
  md5: string;
  sha512?: string;
  cliVerifyCmd: string;
  cliInstallCmd: string;
  silentSupported: boolean;
  notes: string;
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  author: {
    name: string;
    role: string;
    initials: string;
  };
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  summary: string;
  content: string;
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
}

export interface InstallerInfo {
  version: string;
  buildDate: string;
  fileSize: string;
  fileSizeBytes: number;
  fileName: string;
  downloadUrl: string;
  sha256: string;
  md5: string;
  sha512: string;
  minRequirements: {
    os: string;
    cpu: string;
    ram: string;
    disk: string;
    optional: string[];
  };
  recommendedRequirements: {
    os: string;
    cpu: string;
    ram: string;
    disk: string;
    network: string;
  };
  features: string[];
  changelog: {
    version: string;
    date: string;
    highlights: string[];
  }[];
  editions: InstallerArtifact[];
}

export interface ArchitectureComponent {
  id: string;
  name: string;
  type: 'client' | 'companion' | 'gateway' | 'backend' | 'sandbox' | 'compute';
  port?: string;
  description: string;
  tech: string[];
  details: string;
  files: string[];
  status: 'active' | 'isolated' | 'disposable';
}

export interface IntentSimStep {
  phase: string;
  status: 'pending' | 'running' | 'completed';
  detail: string;
  timestamp: string;
  log?: string;
}

export type ActiveTab =
  | 'home'
  | 'articles'
  | 'architecture'
  | 'simulator'
  | 'install'
  | 'hosting'
  | 'about'
  | 'startup'
  | 'docs';
