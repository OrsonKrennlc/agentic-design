import { Download } from 'lucide-react';

export interface SkillCardItem {
  name: string;
  title: string;
  description: string;
  zipHref: string;
  flatZipHref: string;
}

const tileTones = [
  'bg-[var(--surface-tint)]',
  'bg-[var(--surface-lavender-deep)]',
  'bg-[var(--surface-frost)]',
];

export function SkillCards({ items }: { items: SkillCardItem[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 border border-[var(--hairline)] p-0 md:grid-cols-3">
      {items.map((skill, index) => (
        <li
          key={skill.name}
          className={`min-w-0 border-b border-[var(--hairline)] last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 ${tileTones[index % tileTones.length]}`}
        >
          <article className="flex h-full flex-col justify-between p-6">
            <div>
              <p className="m-0 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] break-words">
                {skill.name}
              </p>
              <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[var(--ink)]">
                {skill.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {skill.description}
              </p>
            </div>
            <footer className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-black/10">
              <a
                href={skill.zipHref}
                aria-label={`下载 ${skill.title} 标准 ZIP`}
                className="navy-btn navy-btn-dark min-h-9 px-3 text-xs"
              >
                <Download className="size-3.5 shrink-0" aria-hidden="true" />
                <span>标准 ZIP</span>
              </a>
              <a
                href={skill.flatZipHref}
                aria-label={`下载 ${skill.title} Flat ZIP`}
                className="navy-link-arrow text-xs font-medium text-[var(--ink)]"
              >
                Flat ZIP
              </a>
            </footer>
          </article>
        </li>
      ))}
    </ul>
  );
}
