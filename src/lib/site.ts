export const site = {
  name: 'Maringanti Prabhas',
  shortName: 'Prabhas',
  role: 'Full-stack software engineer',
  location: 'Hyderabad, Telangana',
  email: 'maringantiprabhas@gmail.com',
  github: 'https://github.com/PrabhasMaringanti-20',
  linkedin: 'https://www.linkedin.com/in/prabhasmaringanti/',
  resume: '/Prabhas_Maringanti_Resume.pdf',
  // Overridable per environment; the default is the production origin so the
  // sitemap, canonical URL and OpenGraph tags are right even if the env var
  // is never set on the host.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://maringantiprabhas.vercel.app',
  headline: 'I build things that hold up.',
  intro: 'Software engineer in Hyderabad, making backend systems and AI products.',
  summary:
    'I’m Prabhas, a full-stack engineer in Hyderabad. I work on banking systems at Cognizant and ship my own AI products.',
} as const;

/** Drives the header. Links are absolute so they also work on project pages. */
export const navLinks = [
  { href: '/#projects', label: 'Work' },
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#recognition', label: 'Recognition' },
  { href: '/#contact', label: 'Contact' },
] as const;
