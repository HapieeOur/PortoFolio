import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1360px] flex-col items-start justify-center px-6 sm:px-10 lg:px-12">
      <span className="bingkai-piksel bg-[var(--ink-primary)] px-2.5 py-1 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)]">
        404
      </span>
      <h1 className="mt-5 font-pixel text-[length:var(--text-section)] leading-[1.05] tracking-tight text-[var(--ink-primary)]">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-body)] sm:text-base">
        The page you were looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="bingkai-piksel mt-6 inline-flex min-h-[44px] items-center justify-center bg-[var(--ink-primary)] px-5 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)] transition-colors hover:[--bingkai:var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110]"
      >
        Back to home
      </Link>
    </section>
  );
}
