import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="shell grid grid-cols-1 items-center gap-x-12 gap-y-10 pt-8 pb-4 md:pt-12 lg:min-h-[min(calc(100svh-120px),780px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-4">
        <div>
          <h1 className="max-w-[14ch] text-[clamp(38px,5.3vw,76px)] leading-[1.03] tracking-[-0.03em]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-[40ch] text-[18px] text-ink-2 md:text-[20px]">{site.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#work" className="btn btn-primary">
              See the work
            </Link>
            <a href={site.resume} className="btn btn-quiet">
              Resume
            </a>
          </div>
        </div>

        {/* The screen is wider than its column and runs off the right edge. */}
        <Link
          href="/work/eventradar-india"
          aria-label="EventRadar India, read the story"
          className="hero-screen block w-[132%] overflow-hidden rounded-[16px] sm:w-[115%] lg:w-[138%]"
        >
          <Image
            quality={90}
            src="/projects/eventradar-home.webp"
            alt="EventRadar home page: I’m free tomorrow in all of India, show me anything"
            width={2560}
            height={1600}
            priority
            sizes="(min-width: 1024px) 62vw, 125vw"
            className="h-auto w-full"
          />
        </Link>
      </div>
    </section>
  );
}
