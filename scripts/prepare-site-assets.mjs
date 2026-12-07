import { cp, mkdir, rm } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const publicDir = new URL('.site-public/', root);

await rm(publicDir, { recursive: true, force: true });
const practiceMaterials = 'practice/prepare-materials/';
await Promise.all(['examples/', practiceMaterials].map((path) =>
  mkdir(new URL(path, publicDir), { recursive: true }),
));
await Promise.all([
  ...['dist', 'examples/mcp', 'examples/prd'].map((path) =>
    cp(new URL(path, root), new URL(path, publicDir), { recursive: true }),
  ),
  cp(
    new URL(`drafts/${practiceMaterials}asset-lending-prd.md`, root),
    new URL(`${practiceMaterials}asset-lending-prd.md`, publicDir),
  ),
]);
