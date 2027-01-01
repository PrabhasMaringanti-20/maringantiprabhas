import { projects } from '@/data/projects';
import Ring from './Ring';

export default function Projects() {
  return (
    <section id="projects" className="overflow-x-clip pt-24 md:pt-36">
      <div className="shell flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
        <h2 className="heading">Projects</h2>
        <p className="text-ink-2">Spin the ring, or tap a screen</p>
      </div>
      <Ring
        items={projects.map(
          ({ slug, title, line, overview, stack, liveUrl, githubUrl, cover }) => ({
            slug,
            title,
            line,
            overview,
            stack,
            liveUrl,
            githubUrl,
            cover,
          }),
        )}
      />
    </section>
  );
}
