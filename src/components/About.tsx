import Reveal from './Reveal';
import Stack from './Stack';

export default function About() {
  return (
    <section id="about" className="shell section">
      <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <h2 className="title">I build systems that check their own answers</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] text-ink-2">
            I work across the full stack, mostly on backend and generative AI. What holds my
            attention is the part most demos skip: making a system that can tell when it is wrong.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <Stack />
        </Reveal>
      </div>
    </section>
  );
}
