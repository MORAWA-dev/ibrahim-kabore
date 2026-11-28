import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { withBase } from '../utils/site';

export async function GET(context: { site: URL | undefined }) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: 'Ibrahim Kabore — Research Notes',
    description:
      'Geomatics, remote sensing, GeoAI, and spatial data science notes by Ibrahim Kabore.',
    site: context.site ?? 'https://morawa-dev.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      categories: post.data.tags,
      link: withBase(`/notes/${post.id}/`),
    })),
    customData: '<language>en-us</language>',
  });
}
