import chapters from '../content/chapters.json';

export const eventIds = ['4', '5', '6', '7', '9'] as const;
export const isEvent = (id: string) => (eventIds as readonly string[]).includes(id);
export const academyChapters = chapters.filter(chapter => !isEvent(chapter.id));
export const eventChapters = chapters.filter(chapter => isEvent(chapter.id));
export const chapterPath = (id: string) => (isEvent(id) ? '/eventos/' : '/manual/') + id;
export const pad = (number: number) => String(number).padStart(2, '0');
export const moduleNumber = (index: number, total: number) => ({ current: pad(index + 1), total: pad(total) });
export const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const matches = (chapter: (typeof chapters)[number], query: string) =>
  normalize(chapter.title + ' ' + chapter.sections.map(section => section.title + ' ' + section.body).join(' ')).includes(normalize(query.trim()));
