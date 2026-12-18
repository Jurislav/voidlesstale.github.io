import { getCollection } from 'astro:content';

export async function readingOrder() {
  const chapters = await getCollection('novel', ({ data }) => !data.draft);
  chapters.sort((a,b) => a.data.chapter - b.data.chapter);
  return chapters.map((entry,i) => {
    const { chapter, title } = entry.data;
    const slug = chapter === 1 ? 'prologue' : 'chapter-' + chapter;
    if (i && chapters[i-1].data.chapter === chapter)
      throw new Error('Duplicate chapter ' + chapter);
    return { entry, chapter, title, slug, label: chapter === 1 ? 'Prologue' : 'Chapter ' + chapter,
      href: '/light-novel/' + slug + '/' };
  });
}
