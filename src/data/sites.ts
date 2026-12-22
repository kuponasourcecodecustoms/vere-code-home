export interface Landing {
  title: string;
  image: { src: string; alt: string };
}

export interface SiteLink {
  id: string;
  label: string;
  description: string;
  href: string;
  /** Internal links use the router; everything else opens in a new tab. */
  internal?: boolean;
}

export const landing: Landing = {
  title: 'Verecode',
  // To use your own image: drop it in public/images/ and change src,
  // e.g. '/images/landing.jpg'.
  image: { src: '/images/landing.svg', alt: 'Circuit traces on a green board' },
};

export const sites: SiteLink[] = [
  {
    id: 'portfolio',
    label: 'Who is Nigel Vere?',
    description: 'CV, skills and professional profiles',
    href: '/portfolio',
    internal: true,
  },
  { id: 'kaaskazini', label: 'Personal Project 1: Kaaskazini', description: 'A minimalist marketing site for Kaaskazini, a Leeds-based AfroHouse club night', href: 'https://kaaskazini.verecode.uk/' },
];
