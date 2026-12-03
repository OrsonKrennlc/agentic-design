import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

export type ArticleSection = 'start' | 'workflows' | 'patterns' | 'toolkit';

export type ArticleHeading = {
  id: string;
  title: string;
  aliases?: readonly string[];
};

export type ArticleMeta = {
  title: string;
  navTitle?: string;
  description: string;
  section: ArticleSection;
  order: number;
  eyebrow?: string;
  sections?: readonly ArticleHeading[];
  draft?: boolean;
};

const metadata = import.meta.glob<{ default: unknown }>('../articles/*/meta.ts', { eager: true });
const bodies = import.meta.glob<{ default: AstroComponentFactory }>('../articles/*/index.astro');
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const validSections = new Set<ArticleSection>(['start', 'workflows', 'patterns', 'toolkit']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isHeading(value: unknown): value is ArticleHeading {
  return isRecord(value) && isText(value.id) && slugPattern.test(value.id) && isText(value.title)
    && (value.aliases === undefined || (Array.isArray(value.aliases) && value.aliases.every(isText)));
}

function isArticleMeta(value: unknown): value is ArticleMeta {
  return isRecord(value) && isText(value.title) && isText(value.description)
    && isText(value.section) && validSections.has(value.section as ArticleSection)
    && Number.isFinite(value.order)
    && (value.navTitle === undefined || isText(value.navTitle))
    && (value.eyebrow === undefined || isText(value.eyebrow))
    && (value.draft === undefined || typeof value.draft === 'boolean')
    && (value.sections === undefined || (Array.isArray(value.sections) && value.sections.every(isHeading)));
}

const directories = new Set([...Object.keys(metadata), ...Object.keys(bodies)].map((path) => path.slice(0, path.lastIndexOf('/'))));

export const articles = [...directories].map((directory) => {
  const slug = directory.slice(directory.lastIndexOf('/') + 1);
  const meta = metadata[`${directory}/meta.ts`]?.default;
  const load = bodies[`${directory}/index.astro`];

  if (!slugPattern.test(slug) || !load || !isArticleMeta(meta)) {
    throw new Error(`Invalid article at src/articles/${slug}. Check the slug, meta.ts and index.astro.`);
  }

  const anchors = meta.sections?.flatMap(({ id, aliases = [] }) => [id, ...aliases]) ?? [];
  if (new Set(anchors).size !== anchors.length) {
    throw new Error(`Duplicate section anchor in src/articles/${slug}/meta.ts.`);
  }

  return { ...meta, slug, path: `/${meta.section}/${slug}/`, load };
}).filter(({ draft }) => !draft || import.meta.env.DEV);

export type Article = (typeof articles)[number];
