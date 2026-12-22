export type SocialId = 'linkedin' | 'github' | 'email';

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const profile = {
  name: 'Nigel Vere',
  role: 'Senior software engineer',
  location: 'Leeds, UK',
  summary:
    'Full stack engineer with six years in agile delivery teams, building cloud-based systems for banks and government. I take technical ownership of new features from design through to release, and I use AI tooling to speed up development and review.',
} as const;

export const socials: SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/nvere' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/kuponasourcecodecustoms' },
  { id: 'email', label: 'Email', href: 'mailto:nigelvere@gmail.com' },
];

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
  { title: 'Frameworks', items: ['React', 'Node.js', 'Jest'] },
  { title: 'Cloud and delivery', items: ['Terraform', 'Pulumi', 'Docker', 'Kubernetes', 'Argo CD', 'GitHub Actions'] },
  { title: 'Data', items: ['CloverDX', 'Palantir Foundry'] },
];
