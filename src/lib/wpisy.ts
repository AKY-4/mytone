// Wspólne dane dla bloku „Nasze wpisy” na stronie głównej i dla podstron /wpisy/.
//
// Krótkie wpisy pochodzą z marketing/posty.json (to samo idzie do mediów społecznościowych).
// Rozwinięte artykuły leżą w src/artykuly/*.md; pole „post” w nagłówku pliku łączy artykuł
// z numerem wpisu, a stamtąd biorą się data publikacji, etykieta i grafika.
//
// Wpis i jego artykuł pojawiają się dopiero w dniu publikacji (pole „data”), przy najbliższym
// zbudowaniu strony. W `astro dev` oraz przy POSTS_PREVIEW=1 widać wszystkie.
import type { ImageMetadata, MarkdownInstance } from 'astro';
import campaign from '../../marketing/posty.json';

interface Graphic {
  plik: string;
  etykieta: string;
  naglowek: string;
  podpis?: string;
  lista?: string[];
  pasek?: string;
}

interface Frontmatter {
  post: number;
  title: string;
  seoTitle?: string;
  description: string;
}

const images = import.meta.glob<ImageMetadata>('../../marketing/grafiki/*.png', { eager: true, import: 'default' });
const files = import.meta.glob<MarkdownInstance<Frontmatter>>('../artykuly/*.md', { eager: true });

export const today = new Date().toISOString().slice(0, 10);
export const preview = import.meta.env.DEV || process.env.POSTS_PREVIEW === '1';
export const isVisible = (date: string) => preview || date <= today;

export const imageFor = (file: string): ImageMetadata | undefined => images[`../../marketing/grafiki/${file}`];

const dateFormat = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00Z`));

/** Opis grafiki dla czytników ekranu: wszystko, co jest na niej napisane. */
export const graphicAlt = (graphic: Graphic) =>
  [graphic.naglowek.replace(/<[^>]+>/g, ''), graphic.podpis, graphic.lista?.join(', '), graphic.pasek]
    .filter(Boolean)
    .join(' ');

/** Polska typografia: „a, i, o, u, w, z” nie zostają same na końcu wiersza (twarda spacja w tekście, poza znacznikami). */
export const nbsp = (text: string) => text.replace(/(?<=^|[\s(„])([aiouwz]) +/gi, '$1\u00a0');
const orphans = (html: string) =>
  html
    .split(/(<[^>]+>)/)
    .map((part) => (part.startsWith('<') ? part : nbsp(part)))
    .join('');

export const posts = campaign.posty as Array<(typeof campaign.posty)[number] & { grafika: Graphic }>;

export const articles = Object.entries(files)
  .map(([path, file]) => {
    const slug = path.split('/').pop()!.replace(/\.md$/, '');
    const post = posts.find((item) => item.nr === file.frontmatter.post);
    const image = post && imageFor(post.grafika.plik);
    if (!post || !image) throw new Error(`Artykuł ${slug}: brak wpisu nr ${file.frontmatter.post} albo jego grafiki.`);

    return {
      slug,
      href: `/wpisy/${slug}/`,
      post: post.nr,
      title: file.frontmatter.title,
      seoTitle: file.frontmatter.seoTitle ?? file.frontmatter.title,
      description: file.frontmatter.description,
      date: post.data,
      dateLabel: formatDate(post.data),
      planned: post.data > today,
      tag: post.grafika.etykieta,
      image,
      alt: graphicAlt(post.grafika),
      html: async () => orphans(await file.compiledContent()),
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export type Article = (typeof articles)[number];

/** Artykuły, które wolno już pokazać, od najnowszego. */
export const visibleArticles = articles.filter((article) => isVisible(article.date));

/** Adres rozwiniętego artykułu do wpisu o danym numerze, jeśli taki artykuł jest już widoczny. */
export const articleHref = (nr: number) => visibleArticles.find((article) => article.post === nr)?.href;
