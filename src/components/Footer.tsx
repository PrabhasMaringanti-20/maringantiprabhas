import { site } from '@/lib/site';
import EmailButton from './EmailButton';
import Icon from './Icon';

const links = [
  { label: 'Send an email', href: `mailto:${site.email}` },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
  { label: 'Resume', href: site.resume },
];

export default function Footer() {
  return (
    <footer id="contact" className="shell section pb-8">
      <div className="contact">
        <h2 className="max-w-[14ch] text-[clamp(32px,4.4vw,60px)] leading-[1.04]">
          Let’s build something that ships
        </h2>
        <div className="mt-8 md:mt-10">
          <EmailButton />
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-7">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline"
                {...(l.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {l.label}
                {l.href.startsWith('http') && <Icon name="external" className="h-4 w-4" />}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-1 text-[16px] text-ink-2">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{site.location}</span>
      </p>
    </footer>
  );
}
