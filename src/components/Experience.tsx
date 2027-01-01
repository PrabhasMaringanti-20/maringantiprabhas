import { roles } from '@/data/experience';
import Icon from './Icon';

export default function Experience() {
  return (
    <section id="experience" className="shell pt-24 md:pt-40">
      <h2 className="heading">Experience</h2>
      <div className="mt-8 border-b border-line-2 md:mt-12">
        {roles.map((role, i) => (
          <details key={role.id} open={i === 0} className="job border-t border-line-2">
            <summary className="flex cursor-pointer items-start justify-between gap-5 py-7">
              <span>
                <span className="block text-[clamp(25px,3.1vw,44px)] leading-[1.1] font-medium tracking-[-0.03em]">
                  {role.company}
                </span>
                <span className="mt-2.5 block text-[18px]">{role.title}</span>
                <span className="block text-ink-2">
                  {role.period}, {role.location}
                </span>
              </span>
              <Icon name="plus" className="job-sign mt-1.5 h-7 w-7" />
            </summary>
            <div className="grid gap-x-16 gap-y-5 pb-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div>
                <p className="max-w-[36ch] text-[20px] leading-[1.45]">{role.summary}</p>
                <p className="mt-4 max-w-[40ch] text-[16px] text-ink-2">{role.tech.join(', ')}</p>
              </div>
              <ul className="max-w-[64ch] list-disc space-y-3 pl-5 text-ink-2 marker:text-line-2">
                {role.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
