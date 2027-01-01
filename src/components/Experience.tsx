import { roles } from '@/data/experience';
import { credentials } from '@/data/credentials';
import Icon from './Icon';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <>
      <section id="experience" className="shell section">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="title lg:sticky lg:top-28 lg:self-start">Experience</h2>
          <ol className="rail">
            {roles.map((role) => (
              <li key={role.id}>
                <Reveal>
                  <div className="panel p-6 md:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="text-[clamp(21px,1.9vw,26px)]">{role.title}</h3>
                      <p className="text-[16px] text-ink-2">{role.period}</p>
                    </div>
                    <p className="mt-1 font-medium text-link">{role.company}</p>
                    <p className="mt-4 max-w-[56ch] text-ink-2">{role.summary}</p>
                    <details className="job mt-2">
                      <summary>
                        What I worked on
                        <Icon name="plus" className="job-sign h-5 w-5" />
                      </summary>
                      <ul className="max-w-[64ch] list-disc space-y-2 pt-1 pb-3 pl-5 text-ink-2 marker:text-link">
                        {role.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="recognition" className="shell section">
        <Reveal>
          <h2 className="title">Recognition</h2>
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-11 lg:grid-cols-4">
          {credentials.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="panel medal h-full p-6">
                  <span aria-hidden className="medal-icon">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-8 text-[20px]">{c.title}</h3>
                  <p className="mt-1.5 text-[16px] text-ink-2">{c.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
