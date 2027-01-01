import Link from 'next/link';
import { site } from '@/lib/site';
import Name from './Name';

export default function Hero() {
  return (
    <section className="shell flex min-h-[calc(100svh-72px)] flex-col justify-center pt-6 pb-14">
      <Name />
      <div className="mt-10 grid items-end gap-x-16 gap-y-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_auto]">
        <p className="max-w-[34ch] text-[clamp(20px,2.1vw,30px)] leading-[1.35] tracking-[-0.01em]">
          {site.intro}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/#projects" className="btn btn-primary">
            See projects
          </Link>
          <a href={site.resume} className="btn btn-quiet">
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
