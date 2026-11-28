import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// To switch to your custom domain (e.g. from GitHub Student Developer Pack):
// 1. Update `site` to 'https://ibrahimkabore.me' (or '.dev')
// 2. Remove `base` (or set it to '/')
// 3. Add `public/CNAME` containing your domain name
const site = 'https://morawa-dev.github.io';
const base = '/ibrahim-kabore';

/** Prefix root-relative `/images/...` links in Markdown with `base` when deployed under a subpath. */
function rehypeBaseImages(basePath) {
  const prefix = basePath.replace(/\/$/, '');
  if (!prefix) return () => {};

  function walk(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'raw' && typeof node.value === 'string') {
      node.value = node.value
        .replaceAll('src="/images/', `src="${prefix}/images/`)
        .replaceAll('href="/images/', `href="${prefix}/images/`);
    }
    if (node.type === 'element' && node.properties) {
      for (const attr of ['src', 'href']) {
        const val = node.properties[attr];
        if (
          typeof val === 'string' &&
          (val.startsWith('/images/') ||
            val.startsWith('/blog/') ||
            val.startsWith('/research/') ||
            val.startsWith('/projects/') ||
            val.startsWith('/cv/') ||
            val.startsWith('/about/'))
        ) {
          node.properties[attr] = `${prefix}${val}`;
        }
      }
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) walk(child);
    }
  }

  return (tree) => {
    walk(tree);
  };
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, () => rehypeBaseImages(base)],
  },
});
