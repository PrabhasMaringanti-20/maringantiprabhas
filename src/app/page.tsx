import About from '@/components/About';
import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import Work from '@/components/Work';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Work />
      <Experience />
      <About />
    </main>
  );
}
