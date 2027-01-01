import About from '@/components/About';
import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Recognition from '@/components/Recognition';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Recognition />
    </main>
  );
}
