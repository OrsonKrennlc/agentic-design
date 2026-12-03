import type { Tutorial } from '@/lib/site';

interface Props {
  previous?: Tutorial;
  next?: Tutorial;
}

export function ChapterNavigation({ previous, next }: Props) {
  return (
    <nav
      className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--hairline)] pt-6 sm:grid-cols-2"
      aria-label="章节导航"
    >
      {previous ? (
        <a
          rel="prev"
          href={previous.href}
          className="group flex flex-col justify-between border border-[var(--hairline)] bg-[var(--ground)] p-4 no-underline transition-colors hover:bg-[var(--surface-tint)]"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            ‹ 上一节
          </span>
          <strong className="mt-1.5 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--ultramarine)]">
            {previous.navTitle ?? previous.title}
          </strong>
        </a>
      ) : <div />}

      {next && (
        <a
          rel="next"
          href={next.href}
          className="group flex flex-col justify-between border border-[var(--hairline)] bg-[var(--surface-tint)] p-4 text-left no-underline transition-colors hover:bg-[var(--surface-lavender)] sm:text-right"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            下一节 ›
          </span>
          <strong className="mt-1.5 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--ultramarine)]">
            {next.navTitle ?? next.title}
          </strong>
        </a>
      )}
    </nav>
  );
}
