import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { leadProjects, moreProjects, type Project } from '@/data/projects';
import Icon from './Icon';
import { panelClass } from './panels';

function Lead({
  project,
  picture,
  className,
}: {
  project: Project;
  picture: ReactNode;
  className: string;
}) {
  return (
    <article className={`group relative ${className}`}>
      <div className={`overflow-hidden rounded-[20px] ${panelClass[project.panel]}`}>{picture}</div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-8">
        <div className="min-w-0 flex-1 basis-[240px]">
          <h3 className="text-[24px] md:text-[28px]">{project.title}</h3>
          <p className="mt-1.5 max-w-[46ch] text-ink-2">{project.line}</p>
        </div>
        {/* the link covers the whole card, so the picture is clickable too */}
        <Link
          href={`/work/${project.slug}`}
          className="text-link after:absolute after:inset-0 after:content-['']"
        >
          Read the story<span className="sr-only"> of {project.title}</span>
          <Icon name="arrowRight" />
        </Link>
      </div>
    </article>
  );
}

export default function Work() {
  const [events, desk, wardrobe] = leadProjects;

  return (
    <>
      <section id="work" className="shell pt-20 md:pt-28">
        <h2 className="text-[clamp(28px,3vw,40px)]">Selected work</h2>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-20">
          <Lead
            project={events}
            className="md:col-span-12"
            picture={
              <div className="lift flex h-[380px] items-start justify-center gap-8 px-5 pt-9 sm:h-[440px] md:aspect-[2.3] md:h-auto md:px-12 md:pt-12">
                <Image
                  quality={90}
                  {...events.screens[1]}
                  alt={events.screens[1].alt}
                  sizes="(min-width: 768px) 22vw, 232px"
                  className="h-auto w-[232px] flex-none rounded-[18px] md:w-[21%]"
                />
                <Image
                  quality={90}
                  {...events.screens[0]}
                  alt={events.screens[0].alt}
                  sizes="70vw"
                  className="hidden h-auto min-w-0 flex-1 rounded-[14px] md:block"
                />
              </div>
            }
          />
          <Lead
            project={desk}
            className="md:col-span-7"
            picture={
              <div className="lift h-[330px] pt-9 pl-6 md:h-[clamp(360px,34vw,520px)] md:pt-12 md:pl-12">
                <Image
                  quality={90}
                  {...desk.screens[0]}
                  alt={desk.screens[0].alt}
                  sizes="(min-width: 768px) 75vw, 190vw"
                  className="screen h-auto w-[620px] max-w-none rounded-tl-[14px] md:w-[125%]"
                />
              </div>
            }
          />
          <Lead
            project={wardrobe}
            className="md:col-span-5"
            picture={
              <div className="lift flex h-[400px] justify-center pt-9 md:h-[clamp(360px,34vw,520px)] md:pt-12">
                <Image
                  quality={90}
                  {...wardrobe.screens[0]}
                  alt={wardrobe.screens[0].alt}
                  sizes="260px"
                  className="screen h-auto w-[230px] self-start rounded-[22px] md:w-[min(60%,270px)]"
                />
              </div>
            }
          />
        </div>
      </section>

      <section className="shell pt-20 md:pt-28" aria-labelledby="more-work">
        <h2 id="more-work" className="text-[clamp(28px,3vw,40px)]">
          More projects
        </h2>
        <ul className="mt-6 border-b border-line">
          {moreProjects.map((p) => (
            <li key={p.slug} className="border-t border-line">
              <Link
                href={`/work/${p.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 transition-colors hover:bg-hover md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3fr)_auto] md:px-3"
              >
                <h3 className="text-[20px] tracking-[-0.01em]">{p.title}</h3>
                <p className="col-start-1 md:col-start-2">{p.line}</p>
                <p className="col-start-1 text-[16px] text-ink-2 md:col-start-3">{p.stack}</p>
                <Icon
                  name="arrowRight"
                  className="col-start-2 row-span-3 row-start-1 h-5 w-5 text-ink-2 transition-colors group-hover:text-link md:col-start-4 md:row-span-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
