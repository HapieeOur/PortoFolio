import { cn } from '@/shared/lib/utils';

export interface DashedDividerProps {
  className?: string;
}

export function DashedDivider({ className }: DashedDividerProps) {
  return (
    <hr
      className={cn(
        'w-full border-0 border-t-2 border-dashed border-[var(--border-dashed)]',
        className
      )}
    />
  );
}
