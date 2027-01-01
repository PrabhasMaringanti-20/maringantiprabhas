import Link from 'next/link';
import { getProject, type Project } from '@/data/projects';
import BrandMark from './BrandMark';
import Device from './Device';
import Icon from './Icon';
import Reveal from './Reveal';
import { tones } from './tones';

type Art = { kind: 'browser' | 'phone' | 'sheet'; name: string };

/** In page order. `size` is the card's place in the grid, `art` its real screens, back to front. */
const cards: { slug: string; size: 'full' | 'wide' | 'narrow' | 'third'; art?: Art[]; marks: string[] }[] = [
  {
    slug: 'eventradar-india',
    size: 'full',
    art: [
      { kind: 'browser', name: 'eventradar-map' },
      { kind: 'phone', name: 'eventradar-phone-discover' },
    ],
    marks: ['react', 'python', 'postgresql'],
  },
  {
    slug: 'ai-helpdesk',
    size: 'wide',
    art: [{ kind: 'browser', name: 'helpdesk-chat' }],
    marks: ['python', 'react', 'postgresql', 'docker'],
  },
  {
    slug: 'wardrobe-mirror',
    size: 'narrow',
    art: [
      { kind: 'phone', name: 'wardrobe-closet' },
      { kind: 'phone', name: 'wardrobe-mirror' },
    ],
    marks: [],
  },
  { slug: 'namaste', size: 'third', art: [{ kind: 'phone', name: 'namaste-welcome' }, { kind: 'phone', name: 'namaste-chat' }], marks: ['react'] },
  { slug: 'movie-post-studio', size: 'third', art: [{ kind: 'sheet', name: 'movie-calendar' }, { kind: 'sheet', name: 'movie-duotone' }], marks: [] },
  { slug: 'frame-os', size: 'third', art: [{ kind: 'sheet', name: 'frame-bars' }, { kind: 'sheet', name: 'frame-growth' }], marks: ['python'] },
  { slug: 'vet-ai', size: 'third', art: [{ kind: 'browser', name: 'vet-ai-idea' }], marks: ['python', 'googlegemini', 'react'] },
  { slug: 'royalbank', size: 'third', marks: ['csharp', 'dotnet', 'microsoftsqlserver'] },
  { slug: 'ai-mentor-hub', size: 'third', marks: ['javascript', 'googlegemini'] },
];

const sizes: Record<string, string> = {
  full: '(min-width: 1024px) 800px, 90vw',
  wide: '(min-width: 1024px) 720px, 90vw',
  narrow: '(min-width: 1024px) 260px, 45vw',
  third: '(min-width: 1024px) 420px, 90vw',
};

/** For projects without screens: the real path through the system. */
function Path({ steps }: { steps: Project['steps'] }) {
  return (
    <ol className="path">
      {steps.slice(0, 4).map((s) => (
        <li key={s.label}>{s.label}</li>
      ))}
    </ol>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="shell section">
      <Reveal>
        <h2 className="title">Selected work</h2>
      </Reveal>
      <ul className="bento mt-8 md:mt-11">
        {cards.map(({ slug, size, art, marks }, i) => {
          const p = getProject(slug)!;
          return (
            <li key={slug} className={`cell cell-${size}`}>
              <Reveal delay={size === 'third' ? (i % 3) * 70 : 0} className="h-full">
                <article className={`card ${tones[slug]}`}>
                  <div className="card-text">
                    <h3 className="text-[clamp(23px,2.1vw,30px)] leading-[1.1]">
                      <Link href={`/work/${slug}`} className="card-link">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-[34ch] opacity-85">{p.line}</p>
                    {marks.length > 0 && (
                      <ul aria-label="Built with" className="mt-4 flex gap-2">
                        {marks.map((m) => (
                          <li key={m} className="chip-mark">
                            <BrandMark slug={m} className="h-[18px] w-[18px]" />
                            <span className="sr-only">{m}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open the live ${p.title} site`}
                        className="live"
                      >
                        Live
                        <Icon name="external" className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <div className={`card-art art-${art?.length ?? 0} art-${art?.[0].kind ?? 'path'}`}>
                    {art ? (
                      art.map((a) => (
                        <Device
                          key={a.name}
                          kind={a.kind}
                          screen={p.screens.find((s) => s.src === `/projects/${a.name}.webp`)!}
                          sizes={a.kind === 'browser' ? sizes[size] : sizes.narrow}
                        />
                      ))
                    ) : (
                      <Path steps={p.steps} />
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
