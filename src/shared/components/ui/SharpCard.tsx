import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

export interface SharpCardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
  as?: 'div' | 'article';
}

export function SharpCard({
  children,
  interactive = false,
  className,
  as: Component = 'div',
  ...rest
}: SharpCardProps) {
  return (
    <Component
      className={cn(
        'bingkai-piksel bg-[var(--bg-surface)]',
        interactive &&
          'hover:[--bingkai:var(--color-line-strong)] hover:bg-[var(--bg-inset)]',
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
