import { articles } from './articles';

export const brand = 'Agentic Design';
export const repository = 'https://github.com/OrsonKrennlc/agentic-design';

export function sitePath(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export const promptBuilderPath = '/toolkit/prompt-builder/';
export const promptBuilderHref = sitePath(promptBuilderPath);

const sections = ['intro', 'setup', 'practice', 'tips', 'about'] as const;

export type Tutorial = {
  title: string;
  description: string;
  path: string;
  href: string;
};

export const navSections = sections.map((id) => {
  const topic = articles.find(({ path }) => path === `/${id}/`);
  if (!topic) throw new Error(`Missing handbook section: ${id}`);

  const children: Tutorial[] = articles
    .filter(({ section, path }) => section === id && path !== topic.path)
    .map(({ path, title, description }) => ({ path, title, description, href: sitePath(path) }));

  return { id, title: topic.title, description: topic.description, path: topic.path, children };
});

export const topics = Object.fromEntries(navSections.map((topic) => [topic.id, topic])) as
  Record<(typeof sections)[number], (typeof navSections)[number]>;
