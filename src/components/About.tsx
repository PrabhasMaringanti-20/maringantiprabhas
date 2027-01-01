import { skillGroups } from '@/data/skills';

const story = [
  'I work across the full stack, mostly on backend systems and generative AI.',
  'At Cognizant I build the onboarding and KYC compliance core of an enterprise banking platform. Before that, at Revive Tek, I built AI-driven CRM interfaces in React and the pipelines behind them.',
  'What holds my attention is the part most demos skip: making a system that can tell when it is wrong.',
];

export default function About() {
  return (
    <section id="about" className="shell pt-20 md:pt-28">
      <h2 className="heading">About me</h2>
      <div className="mt-8 max-w-[26em] space-y-[0.9em] text-[clamp(26px,3.5vw,50px)] leading-[1.28] tracking-[-0.025em] md:mt-12">
        {/* each word turns from grey to full strength as it is scrolled into view */}
        {story.map((p) => (
          <p key={p}>
            {p.split(' ').map((w, i) => (
              <span key={i}>
                <span className="lit">{w}</span>{' '}
              </span>
            ))}
          </p>
        ))}
      </div>

      <h3 className="mt-16 text-[22px] md:mt-24">What I work with</h3>
      <dl className="mt-5 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => (
          <div key={g.id} className="border-t border-line-2 pt-4">
            <dt className="text-[16px] text-ink-2">{g.label}</dt>
            <dd className="mt-1.5">{g.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
