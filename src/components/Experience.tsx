import { roles } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="shell pt-20 md:pt-28">
      <h2 className="text-[clamp(28px,3vw,40px)]">Experience</h2>
      <ol className="mt-6 border-b border-line">
        {roles.map((role) => (
          <li
            key={role.id}
            className="grid gap-x-10 gap-y-3 border-t border-line py-8 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]"
          >
            <p className="text-ink-2">
              {role.period}
              <br />
              {role.location}
            </p>
            <div className="max-w-[68ch]">
              <h3 className="text-[22px] tracking-[-0.01em]">
                {role.title}, {role.company}
              </h3>
              <p className="mt-2">{role.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2 marker:text-line-2">
                {role.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-4 text-[16px] text-ink-2">{role.tech.join(', ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
