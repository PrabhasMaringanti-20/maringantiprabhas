import { UI, type UIIcon } from '@/lib/ui-icons';

export default function Icon({
  name,
  className = 'h-[18px] w-[18px]',
}: {
  name: UIIcon;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`flex-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={UI[name]} />
    </svg>
  );
}
