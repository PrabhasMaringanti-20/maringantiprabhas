import { credentials } from '@/data/credentials';
import { skillGroups } from '@/data/skills';

export default function About() {
  return (
    <section id="about" className="shell pt-20 md:pt-28">
      <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="text-[clamp(28px,3vw,40px)]">About</h2>
          <div className="mt-6 max-w-[58ch] space-y-5 text-[18px] md:text-[20px]">
            <p>
              I work across the full stack, mostly on backend systems and generative AI. At
              Cognizant I build the onboarding and KYC compliance core of an enterprise banking
              platform. Before that, at Revive Tek, I built AI-driven CRM interfaces in React and
              the pipelines behind them.
            </p>
            <p>
              What holds my attention is the part most demos skip: making a system that can tell
              when it is wrong. Retrieval that cites its sources. A gate that escalates instead of
              guessing.
            </p>
          </div>

          <h3 className="mt-12 text-[22px]">Education and recognition</h3>
          <ul className="mt-4 border-b border-line">
            {credentials.map((c) => (
              <li key={c.title} className="border-t border-line py-4">
                <p className="font-medium">{c.title}</p>
                <p className="text-[16px] text-ink-2">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pt-1.5">
          <h3 className="text-[22px] lg:text-[28px]">What I work with</h3>
          <dl className="mt-4 border-b border-line lg:mt-6">
            {skillGroups.map((g) => (
              <div key={g.id} className="border-t border-line py-5">
                <dt className="text-[16px] text-ink-2">{g.label}</dt>
                <dd className="mt-1 text-[18px]">{g.skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
