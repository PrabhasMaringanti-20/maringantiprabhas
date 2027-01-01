import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { panelClass } from '@/components/panels';
import { getProject, projects, type Screen } from '@/data/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  return {
    title: project.title,
    description: project.line,
    alternates: { canonical: url },
    openGraph: { title: project.title, description: project.line, url },
    twitter: { card: 'summary_large_image', title: project.title, description: project.line },
  };
}

const isTall = (s: Screen) => s.height > s.width;

/** Opens the picture itself, so small text in a screenshot can be read on a phone. */
function FullSize({
  screen,
  sizes,
  className = '',
  priority = false,
}: {
  screen: Screen;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <a
      href={screen.src}
      target="_blank"
      rel="noopener noreferrer"
      title="Open full size"
      className={`block min-w-0 ${className}`}
    >
      <Image
        {...screen}
        alt={screen.alt}
        sizes={sizes}
        priority={priority}
        className="screen h-auto w-full rounded-[inherit]"
      />
      <span className="sr-only">Open full size in a new tab</span>
    </a>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const wide = project.screens.filter((s) => !isTall(s));
  const tall = project.screens.filter(isTall);
  // Lead with a desktop screen when there is one, otherwise with a row of up to
  // four phone screens (or posters), two to a row on a phone.
  const opening = wide.length > 0 ? wide.slice(0, 1) : tall.slice(0, 4);
  const rest = project.screens.filter((s) => !opening.includes(s));
  const restWide = rest.filter((s) => !isTall(s));
  const restTall = rest.filter(isTall);

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main">
      <div className="shell pt-4 md:pt-8">
        <Link href="/#work" className="text-link">
          <Icon name="arrowLeft" />
          All projects
        </Link>

        <div className="mt-5 grid items-end gap-x-16 gap-y-6 md:mt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h1 className="text-[clamp(40px,6vw,84px)] leading-[1.02] tracking-[-0.03em]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-[36ch] text-[20px] text-ink-2 md:text-[24px] md:leading-[1.35]">
              {project.line}
            </p>
          </div>
          <div className="lg:justify-self-end">
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Open the live site
                  <Icon name="external" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-quiet"
                >
                  Source on GitHub
                  <Icon name="external" />
                </a>
              )}
            </div>
            {(project.note || !project.githubUrl) && (
              <p className="mt-3 max-w-[44ch] text-[16px] text-ink-2">
                {project.note ?? 'The source code for this project is private.'}
              </p>
            )}
          </div>
        </div>
      </div>

      {opening.length > 0 && (
        <div className="shell mt-10 md:mt-14">
          <div
            className={`flex flex-wrap items-start justify-center gap-3 rounded-[20px] p-4 sm:gap-6 sm:flex-nowrap sm:p-8 md:gap-10 md:p-14 ${panelClass[project.panel]}`}
          >
            {opening.map((s, i) => (
              <FullSize
                key={s.src}
                screen={s}
                priority={i === 0}
                sizes={isTall(s) ? '(min-width: 768px) 290px, 45vw' : '(min-width: 1100px) 1100px, 92vw'}
                className={
                  isTall(s)
                    ? 'w-[calc(50%-6px)] max-w-[290px] rounded-[14px] sm:w-full md:rounded-[22px]'
                    : 'w-full max-w-[1100px] rounded-[8px] md:rounded-[14px]'
                }
              />
            ))}
          </div>
          {project.caption && <p className="mt-3 text-[16px] text-ink-2">{project.caption}</p>}
        </div>
      )}

      <div className="shell pt-14 md:pt-20">
        <p className="max-w-[46ch] text-[clamp(21px,2.2vw,30px)] leading-[1.38] tracking-[-0.01em]">
          {project.overview}
        </p>

        <div className="mt-14 grid gap-x-16 gap-y-10 md:mt-20 md:grid-cols-2">
          <section>
            <h2 className="text-[24px]">The problem</h2>
            <p className="mt-3 max-w-[58ch] text-[18px] text-ink-2">{project.problem}</p>
          </section>
          <section>
            <h2 className="text-[24px]">What I built</h2>
            <p className="mt-3 max-w-[58ch] text-[18px] text-ink-2">{project.solution}</p>
          </section>
        </div>

        <div className="mt-14 grid gap-x-16 gap-y-12 md:mt-20 md:grid-cols-2">
          <section>
            <h2 className="text-[24px]">What it does</h2>
            <ul className="mt-4 border-b border-line">
              {project.features.map((f) => (
                <li key={f} className="border-t border-line py-4">
                  {f}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-[24px]">How it works</h2>
            <ol className="mt-4">
              {project.steps.map((s, i) => (
                <li key={s.label} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < project.steps.length - 1 && (
                    <span aria-hidden className="absolute top-9 bottom-0 left-4 w-px bg-line-2" />
                  )}
                  <span
                    aria-hidden
                    className="grid h-[33px] w-[33px] flex-none place-items-center rounded-full border border-line-2 text-[15px] tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <div className="pt-[3px]">
                    <p className="font-medium">{s.label}</p>
                    <p className="text-ink-2">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2 className="mt-10 text-[24px]">Built with</h2>
            <p className="mt-3 text-ink-2">{project.technologies.join(', ')}</p>
          </section>
        </div>
      </div>

      {rest.length > 0 && (
        <section className="shell pt-16 md:pt-24">
          <h2 className="text-[24px]">More screens</h2>
          {restWide.length > 0 && (
            <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8">
              {restWide.map((s, i) => (
                <FullSize
                  key={s.src}
                  screen={s}
                  sizes="(min-width: 768px) 50vw, 92vw"
                  className={`rounded-[10px] ${
                    // an odd one out takes the whole row rather than leaving a hole
                    restWide.length % 2 === 1 && i === 0 ? 'md:col-span-2' : ''
                  }`}
                />
              ))}
            </div>
          )}
          {restTall.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8 md:gap-8">
              {restTall.map((s) => (
                <FullSize
                  key={s.src}
                  screen={s}
                  sizes="(min-width: 768px) 280px, 45vw"
                  className="w-[calc(50%-8px)] max-w-[280px] rounded-[16px] md:rounded-[20px]"
                />
              ))}
            </div>
          )}
        </section>
      )}

      <div className="shell pt-20 md:pt-28">
        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-6 border-y border-line py-7 transition-colors hover:bg-hover md:px-3"
        >
          <span>
            <span className="block text-ink-2">Next project</span>
            <span className="mt-1 block text-[26px] font-medium tracking-[-0.02em] md:text-[34px]">
              {next.title}
            </span>
          </span>
          <Icon name="arrowRight" className="h-7 w-7 text-ink-2 group-hover:text-link" />
        </Link>
      </div>
    </main>
  );
}
