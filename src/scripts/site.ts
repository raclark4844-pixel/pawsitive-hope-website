// Site behaviour: More sheet, analytics by data-action, reveal-on-scroll.
// Events come from src/data/registry.json so analytics never depends on button text.
import registry from '../data/registry.json';

type Action = { id: string; event: string; params?: Record<string, string> };
const actions = new Map<string, Action>((registry.actions as Action[]).map((a) => [a.id, a]));

declare global {
  interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
}

function send(name: string, params: Record<string, unknown> = {}) {
  const payload = { ...params, page_id: document.body.dataset.page, transport_type: 'beacon' };
  if (typeof window.gtag === 'function') window.gtag('event', name, payload);
  else (window.dataLayer ||= []).push({ event: name, ...payload });
}

document.addEventListener('click', (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>('[data-action]');
  if (!el) return;
  const action = actions.get(el.dataset.action!);
  if (!action) return;
  const params: Record<string, unknown> = { action_id: action.id, ...(action.params ?? {}) };
  if (el instanceof HTMLAnchorElement) params.link_url = el.href;
  if (el.dataset.label) params.label = el.dataset.label;
  send(action.event, params);
});

// "More" bottom sheet: native <dialog> gives focus trapping, Escape, and focus return.
const sheet = document.getElementById('more-sheet') as HTMLDialogElement | null;
const moreBtn = document.querySelector<HTMLButtonElement>('.more-btn');
if (sheet && moreBtn) {
  moreBtn.setAttribute('aria-expanded', 'false');
  moreBtn.addEventListener('click', () => {
    sheet.showModal();
    moreBtn.setAttribute('aria-expanded', 'true');
    sheet.querySelector<HTMLElement>('a, button')?.focus();
  });
  sheet.addEventListener('close', () => {
    moreBtn.setAttribute('aria-expanded', 'false');
    moreBtn.focus();
  });
  sheet.querySelector('[data-close]')?.addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
  window.addEventListener('resize', () => { if (window.innerWidth >= 900 && sheet.open) sheet.close(); });
}

// Gentle reveal on scroll (skipped when the visitor prefers reduced motion).
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => { el.classList.add('will-reveal'); io.observe(el); });
}
