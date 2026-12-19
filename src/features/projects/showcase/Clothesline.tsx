import { cn } from '@/shared/lib/utils';

export interface ClotheslineProps {
  className?: string;
}

/**
 * Diagonal wire that the cards hang from. The endpoint track matches the
 * card anchors in ProjectCard and runs past both viewport edges.
 */
export function Clothesline({ className }: ClotheslineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    >
      <defs>
        <linearGradient id="showcaseWire" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5E564B" stopOpacity="0.15" />
          <stop offset="18%" stopColor="#A89F8E" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#EFE8D8" stopOpacity="0.95" />
          <stop offset="88%" stopColor="#8F8678" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#5E564B" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <line
        x1="1200"
        y1="32"
        x2="0"
        y2="627"
        stroke="rgba(0, 0, 0, 0.45)"
        strokeWidth="4"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="1200"
        y1="30"
        x2="0"
        y2="625"
        stroke="url(#showcaseWire)"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
