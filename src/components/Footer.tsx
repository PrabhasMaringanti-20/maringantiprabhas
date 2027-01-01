import { site } from '@/lib/site';
import EmailAction from './EmailAction';

export default function Footer() {
  return (
    <footer id="contact" className="on-blue mt-24 bg-accent text-white md:mt-36">
      <div className="shell pt-14 pb-10 md:pt-24">
        <h2 className="max-w-[17ch] text-[clamp(32px,4.4vw,60px)]">
          Have a role or a project in mind? Write to me
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <EmailAction />
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-on-blue"
          >
            LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-on-blue"
          >
            GitHub
          </a>
          <a href={site.resume} className="btn btn-on-blue">
            Resume
          </a>
        </div>
        <p className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-1 text-[16px] md:mt-24">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>{site.location}</span>
        </p>
      </div>
    </footer>
  );
}
