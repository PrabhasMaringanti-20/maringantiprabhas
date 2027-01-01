import Image from 'next/image';
import type { Screen } from '@/data/projects';

/** A real screen in a browser window or a phone. Posters and video frames use `sheet`. */
export default function Device({
  kind,
  screen,
  sizes,
  className = '',
  priority = false,
}: {
  kind: 'browser' | 'phone' | 'sheet';
  screen: Screen;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`device device-${kind} ${className}`}>
      {kind === 'browser' && (
        <span aria-hidden className="device-bar">
          <i />
          <i />
          <i />
        </span>
      )}
      <Image
        quality={90}
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        sizes={sizes}
        priority={priority}
        draggable={false}
        className="block h-auto w-full"
      />
    </div>
  );
}
