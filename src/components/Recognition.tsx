import { credentials } from '@/data/credentials';

export default function Recognition() {
  return (
    <section id="recognition" className="shell pt-24 md:pt-40">
      <h2 className="heading">Education and recognition</h2>
      <ul className="credits mt-8 border-b border-line-2 md:mt-12">
        {credentials.map((c) => (
          <li
            key={c.title}
            className="grid items-baseline gap-x-10 gap-y-1.5 border-t border-line-2 py-6 md:grid-cols-2"
          >
            <h3 className="text-[clamp(23px,2.5vw,36px)] leading-[1.15] tracking-[-0.025em]">
              {c.title}
            </h3>
            <p className="text-ink-2 md:text-[18px]">{c.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
