import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main id="main" className="shell flex min-h-[55svh] flex-col justify-center py-16">
      <h1 className="max-w-[16ch] text-[clamp(36px,5vw,68px)]">This page does not exist</h1>
      <p className="mt-5 max-w-[46ch] text-[18px] text-ink-2">
        The link may be old, or the project may have moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/#projects" className="btn btn-primary">
          See all projects
        </Link>
        <Link href="/" className="btn btn-quiet">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
