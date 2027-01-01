import About from '@/components/About';
import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Projects />
      <About />
      <Experience />
    </main>
  );
}
