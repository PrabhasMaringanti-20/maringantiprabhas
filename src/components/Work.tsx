import Link from 'next/link';
import type { ReactNode } from 'react';
import { leadProjects, moreProjects, type Project } from '@/data/projects';
import CheckDemo from './demos/CheckDemo';
import EventDemo from './demos/EventDemo';
import OutfitDemo from './demos/OutfitDemo';
import Icon from './Icon';
import MoreProjects from './MoreProjects';
import { panelClass } from './panels';

function Lead({
  project,
  className,
  children,
}: {
  project: Project;
  className: string;
  children: ReactNode;
}) {
  return (
    <article className={`flex flex-col ${className}`}>
      <div className={`flex-1 overflow-hidden rounded-[24px] ${panelClass[project.panel]}`}>{children}</div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-8">
        <div className="min-w-0 flex-1 basis-[240px]">
          <h3 className="text-[24px] md:text-[28px]">{project.title}</h3>
          <p className="mt-1.5 max-w-[46ch] text-ink-2">{project.line}</p>
        </div>
        <Link href={`/work/${project.slug}`} className="text-link">
          See the real screens<span className="sr-only"> of {project.title}</span>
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
        <h2 className="text-[clamp(34px,4.6vw,64px)] tracking-[-0.03em]">Go on, play with them</h2>
        <p className="mt-3 max-w-[52ch] text-[18px] text-ink-2 md:text-[20px]">
          Three projects, each cut down to the one idea I like most in it.
        </p>

        <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-14 md:gap-y-20 lg:grid-cols-12">
          <Lead project={events} className="lg:col-span-12">
            <EventDemo />
          </Lead>
          <Lead project={desk} className="lg:col-span-7">
            <CheckDemo />
          </Lead>
          <Lead project={wardrobe} className="lg:col-span-5">
            <OutfitDemo />
          </Lead>
        </div>
      </section>

      <section className="shell pt-20 md:pt-28" aria-labelledby="more-work">
        <h2 id="more-work" className="text-[clamp(28px,3vw,40px)]">
          More projects
        </h2>
        <MoreProjects
          rows={moreProjects.map(({ slug, title, line, stack, screens }) => ({
            slug,
            title,
            line,
            stack,
            screens: screens.slice(0, 1),
          }))}
        />
      </section>
    </>
  );
}
