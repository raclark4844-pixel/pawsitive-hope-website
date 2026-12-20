import { getCollection } from 'astro:content';

const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

/** Published events that have not ended yet, soonest first. */
export async function upcomingEvents() {
  const all = await getCollection('events', (e) => !e.data.draft);
  return all
    .filter((e) => (e.data.endDate ?? e.data.date) >= today())
    .sort((a, b) => +a.data.date - +b.data.date);
}

/** Approved stories; anything with a photo also needs photo permission. */
export async function publishedStories() {
  const all = await getCollection('stories', (s) => s.data.approved && (!s.data.photo || s.data.photoPermission));
  return all.sort((a, b) => +b.data.date - +a.data.date);
}

export async function programs() {
  return (await getCollection('programs')).sort((a, b) => a.data.order - b.data.order);
}

export const fmtMonth = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
export const fmtDay = (d: Date) => d.toLocaleDateString('en-US', { day: 'numeric', timeZone: 'UTC' });
export const fmtLong = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
