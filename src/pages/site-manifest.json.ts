// Machine-readable map of pages, buttons and outbound links for the Grok bots.
import type { APIRoute } from 'astro';
import registry from '../data/registry.json';
import site from '../data/site.json';
import { upcomingEvents } from '../lib/content';

export const GET: APIRoute = async () => {
  const events = (await upcomingEvents()).map((e) => ({ id: e.id, title: e.data.title, date: e.data.date.toISOString().slice(0, 10), location: e.data.location }));
  const { $comment, ...reg } = registry as Record<string, unknown>;
  return new Response(JSON.stringify({ generated: new Date().toISOString(), site: { name: site.name, url: site.url, email: site.email, social: site.social, links: site.links }, ...reg, upcomingEvents: events }, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
