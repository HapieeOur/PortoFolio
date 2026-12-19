import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';
import Link from 'next/link';
import { cn } from '@/shared/lib/utils';

export type SharpButtonVariant = 'primary' | 'outline' | 'ghost';
export type SharpButtonSize = 'sm' | 'md';

const VARIANT_CLASSES: Record<SharpButtonVariant, string> = {
  primary:
    '[--bingkai:var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110] font-medium',
  outline:
    '[--bingkai:var(--border-strong)] bg-transparent text-[var(--ink-primary)] hover:[--bingkai:var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]',
  ghost:
    '[--bingkai:transparent] bg-transparent text-[var(--ink-muted)] hover:bg-[var(--bg-inset)] hover:text-[var(--ink-primary)]',
};

const SIZE_CLASSES: Record<SharpButtonSize, string> = {
  sm: 'px-3.5 py-2 gap-1.5',
  md: 'px-5 py-2.5 gap-2',
};

interface BaseSharpButtonProps {
  children: ReactNode;
  variant?: SharpButtonVariant;
  size?: SharpButtonSize;
  className?: string;
}

type ButtonAsButtonProps = BaseSharpButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseSharpButtonProps> & {
    href?: undefined;
  };

type ButtonAsAnchorProps = BaseSharpButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseSharpButtonProps> & {
    href: string;
  };

export type SharpButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

export function SharpButton(props: SharpButtonProps) {
  const {
    children,
    variant = 'outline',
    size = 'md',
    className,
    ...rest
  } = props;

  const classes = cn(
    'inline-flex min-h-[44px] items-center justify-center whitespace-nowrap bingkai-piksel font-silk text-xs tracking-[0.04em] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest as Omit<
      ButtonAsAnchorProps,
      keyof BaseSharpButtonProps
    >;
    if (href.startsWith('/')) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { type = 'button', ...buttonProps } = rest as Omit<
    ButtonAsButtonProps,
    keyof BaseSharpButtonProps
  >;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
