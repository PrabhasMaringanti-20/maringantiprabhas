import { site } from '@/lib/site';
import CopyEmail from './CopyEmail';
import Icon from './Icon';

const links = [
  { label: 'Send an email', href: `mailto:${site.email}` },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
  { label: 'Resume', href: site.resume },
];

export default function Footer() {
  return (
    <footer id="contact" className="shell pt-28 pb-10 md:pt-44">
      <h2 className="heading">Reach out</h2>
      <p className="mt-4 max-w-[40ch] text-[18px] text-ink-2 md:text-[20px]">
        Have a role or a project in mind? Write to me.
      </p>
      <div className="mt-9 md:mt-12">
        <CopyEmail />
      </div>
      <ul className="mt-9 flex flex-wrap gap-x-8">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-link"
              {...(l.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              {l.label}
              {l.href.startsWith('http') && <Icon name="external" />}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-20 flex flex-wrap justify-between gap-x-8 gap-y-1 text-[16px] text-ink-2 md:mt-32">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{site.location}</span>
      </p>
    </footer>
  );
}
