import { getCollection } from 'astro:content';

export async function readingOrder() {
  const pages = await getCollection('novel', ({ data }) => !data.draft);
  pages.sort((a,b) => a.data.chapter - b.data.chapter || a.data.page - b.data.page);
  return pages.map((entry,i) => {
    const { chapter, page, title } = entry.data;
    const slug = chapter === 0 ? 'prologue' : 'chapter-' + chapter;
    if (i && pages[i-1].data.chapter === chapter && pages[i-1].data.page === page)
      throw new Error('Duplicate reading page ' + slug + '/' + page);
    return { entry, chapter, page, title, slug, label: chapter === 0 ? 'Prologue' : 'Chapter ' + chapter,
      href: '/light-novel/' + slug + '/' + page + '/' };
  });
}
