import { getCollection } from 'astro:content';

const entries = await getCollection('handbook');
const paths = new Set<string>();

export const articles = entries.map((entry) => {
  const { path, section, anchors } = entry.data;
  if (!path.startsWith(`/${section}/`) || paths.has(path)) {
    throw new Error(`Invalid or duplicate handbook path: ${path}`);
  }
  paths.add(path);

  const ids = anchors.flatMap(({ id, aliases = [] }) => [id, ...aliases]);
  if (new Set(ids).size !== ids.length) {
    throw new Error(`Duplicate handbook anchor: ${path}`);
  }

  return { ...entry.data, entry };
}).sort((a, b) => a.order - b.order || a.path.localeCompare(b.path));

export type Article = (typeof articles)[number];
