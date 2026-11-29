const rawBase = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix root-relative internal paths with Astro's configured base path. */
export function withBase(path: string): string {
  if (!path) return rawBase || '/';
  if (/^https?:\/\//.test(path) || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${rawBase}${normalized}`;
}

const previewPaths = new Set([
  '/images/cygnss/southern_amazon_cygnss.png',
  '/images/terramind/06_segmentation_comparison.png',
  '/images/terramind/02_frozen_regions.png',
  '/images/prithvi/04_segmentation_comparison.png',
  '/images/enmap/02_crop_spectra.png',
  '/images/enmap/04_parcel_maps.png',
  '/images/lucas/04_aggregate_observed_predicted.png',
]);

/** Use small display derivatives for previews while keeping the original scientific files. */
export function thumbnailSrc(path: string): string {
  if (!previewPaths.has(path)) return withBase(path);
  const name = path.slice('/images/'.length).replace('/', '-').replace(/\.png$/, '-thumb.webp');
  return withBase(`/images/previews/${name}`);
}

/** Format a UTC date concisely for academic notes (e.g. "27 Nov 2026"). */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Estimate reading time in minutes from raw Markdown body text. */
export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const plain = body
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`|\[\]()]/g, ' ');
  const words = plain.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Build a clean BibTeX citation string for a research note. */
export function buildNoteBibtex(opts: {
  id: string;
  title: string;
  date: Date;
  url: string;
}): string {
  const year = opts.date.getUTCFullYear();
  const slugPart = opts.id.replace(/[^a-z0-9]/gi, '').slice(0, 14).toLowerCase();
  const key = `kabore${year}${slugPart}`;
  return [
    `@misc{${key},`,
    `  author       = {Kabore, Ibrahim},`,
    `  title        = {${opts.title}},`,
    `  year         = {${year}},`,
    `  howpublished = {Research note, \\url{${opts.url}}},`,
    `  note         = {Published: ${opts.date.toISOString().slice(0, 10)}}`,
    `}`,
  ].join('\n');
}
