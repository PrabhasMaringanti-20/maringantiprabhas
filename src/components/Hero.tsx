import Link from 'next/link';
import { getProject } from '@/data/projects';
import { site } from '@/lib/site';
import HeroStage, { type Scene } from './HeroStage';
import Icon from './Icon';

const shot = (slug: string, name: string) =>
  getProject(slug)!.screens.find((s) => s.src === `/projects/${name}.webp`)!;

const scenes: Scene[] = [
  {
    slug: 'eventradar-india',
    title: 'EventRadar India',
    short: 'EventRadar',
    layout: 'pair',
    layers: [
      { kind: 'browser', screen: shot('eventradar-india', 'eventradar-home') },
      { kind: 'phone', screen: shot('eventradar-india', 'eventradar-phone-plan') },
    ],
  },
  {
    slug: 'ai-helpdesk',
    title: 'AI Helpdesk',
    short: 'Helpdesk',
    layout: 'double',
    layers: [
      { kind: 'browser', screen: shot('ai-helpdesk', 'helpdesk-chat') },
      { kind: 'browser', screen: shot('ai-helpdesk', 'helpdesk-admin') },
    ],
  },
  {
    slug: 'wardrobe-mirror',
    title: 'Wardrobe Mirror',
    short: 'Wardrobe',
    layout: 'trio',
    layers: [
      { kind: 'phone', screen: shot('wardrobe-mirror', 'wardrobe-layers') },
      { kind: 'phone', screen: shot('wardrobe-mirror', 'wardrobe-ethnic') },
      { kind: 'phone', screen: shot('wardrobe-mirror', 'wardrobe-mirror') },
    ],
  },
];

export default function Hero() {
  return (
    <section className="hero relative overflow-hidden">
      <div aria-hidden className="hero-sky" />
      <div className="shell relative grid items-center gap-x-10 gap-y-10 pt-10 pb-14 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-10">
        <div className="hero-copy">
          <h1 className="text-[clamp(38px,5vw,70px)] leading-[1.02]">
            I build things that <span className="text-link">hold&nbsp;up.</span>
          </h1>
          <p className="mt-5 max-w-[32ch] text-[19px] text-ink-2 md:text-[21px]">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#projects" className="btn btn-primary">
              See my work
              <Icon name="arrowRight" />
            </Link>
            <Link href="/#contact" className="btn btn-quiet">
              Contact me
            </Link>
          </div>
        </div>
        <HeroStage scenes={scenes} />
      </div>
    </section>
  );
}
