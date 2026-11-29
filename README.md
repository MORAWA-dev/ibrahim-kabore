# Ibrahim Kabore — research portfolio

Astro static site deployed with GitHub Pages. Install Node.js 22 and run `npm install`, then `npm run dev`. Run `npm run build` before committing.

To publish a research note, create a Markdown file in `src/content/blog/` with title, description, date and tags in YAML frontmatter. Set `draft: true` to keep an article out of the generated site. Do not add private application documents or restricted source datasets. Updates to main trigger GitHub Actions deployment.

The site is configured for the custom domain `https://ibrahimkabore.me/` via `public/CNAME` and `astro.config.mjs`.
