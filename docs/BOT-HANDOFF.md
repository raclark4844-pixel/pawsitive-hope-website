# Bot handoff: Pawsitive Hope site v2

Version 2.0.0 · 2026-12-20 · Branch `redesign-2026`

The site moved from hand-written HTML files to **Astro** (static output, still hosted on Vercel).
Pages share one header, footer and mobile menu, and content now lives in small data files.
**Bots should edit data files, not page templates.** The build checks every link and button on each push.

## Where things live now

| What | File | Who edits |
|---|---|---|
| Emails, social links, Shelterluv / Petfinder / PayPal / wishlist URLs | `src/data/site.json` | Content, SEO bots |
| Pages, previous URLs, button IDs, analytics events | `src/data/registry.json` | SEO, Analytics bots |
| FAQ questions and answers | `src/data/faq.json` | Content bot |
| Events (one file each) | `src/content/events/*.md` (copy `_TEMPLATE.md`) | Content bot |
| Recovery stories and memorials | `src/content/stories/*.md` (copy `_TEMPLATE.md`) | Content bot (needs approval) |
| Program pages | `src/content/programs/*.md` | Content bot |
| Redirects for old URLs | `vercel.json` | SEO bot |
| AI-readable site summary | `public/llms.txt` | SEO bot |
| Sitemap | generated from `registry.json` at `/sitemap.xml` | automatic |
| Machine-readable site map for bots | generated at `/site-manifest.json` | automatic |

Old files such as `index.html`, `adopt.html` and `styles.css` at the repository root are gone.
A bot that writes HTML files directly must be switched to the files above.

## Rules for every bot

1. **Find buttons by `data-action`, never by button text.** Text and icons will change; IDs will not. The list is in `registry.json` and at `/site-manifest.json`.
2. **Never push to `main` without approval.** Open a branch or pull request. Vercel builds a preview for every branch.
3. **The build must pass.** `npm run build` fails on a broken internal link or a `data-action` that isn't in `registry.json`. If you add a button, add its action to `registry.json` first.
4. **No personal data in analytics.** Events record species, page and destination only.
5. **Publish stories only with approval.** A story appears only when `approved: true`, and a photo needs `photoPermission: true`.

## Per-bot changes

### Content bot
- Add events as new files in `src/content/events/`. Past events disappear automatically; the homepage shows the next one, and hides the block when there is none.
- Add stories in `src/content/stories/` with `kind: recovery | adopted | memorial`. Memorials appear under "Crossing the Rainbow Bridge" on `/stories`.
- Remove expired calls to action; flag missing photo permission instead of publishing.

### Adoption bot
- Availability comes from the **Shelterluv embed (GID 35222)** on `/adopt`, the same account the current site uses. Petfinder is a backup link only.
- If the embed fails, the page shows Petfinder and the adoption email automatically. Never infer a match or promise approval.

### SEO bot
- After any route change, update `registry.json` (`url`, `previous`), add a redirect to `vercel.json`, and check `/sitemap.xml`, `/llms.txt` and canonical tags.
- New pages: `/how-to-help`, `/events`, `/stories`. `/howtohelp` now redirects to `/how-to-help` (was `/donate`); `/events` is a real page (was redirected to `/contact`).

### Analytics bot (GA4 `G-6SBGFF6R65`)
Kept: `petfinder_click`, `donate_click`, `contact_email_click`, `volunteer_interest_click`.
Added: `mobile_nav_click`, `foster_form_click` (param `species`), `pet_profile_open`, `donate_nav_click`, `social_click`.
Every event carries `action_id` and `page_id`. Removed: `foster_interest_click` (fostering now uses the Shelterluv forms, tracked as `foster_form_click`).
Mark `donate_click` and `foster_form_click` as key events. Treat outbound clicks as interest, not completed donations or applications.

### Web optimization bot
- Images are optimized automatically at build (WebP, several sizes). Put new photos in `src/assets/` when used in templates, or `public/images/stories/` for stories.
- Check on a preview: mobile bottom bar overlap, Shelterluv gallery load, 320 px width, 200% text size.

### Visitor chat
Still off (`features.chat: false` in `site.json`). There is no `/api/chat` backend. Test approved FAQs, unknown answers and human handoff before turning it on; route medical questions to a veterinarian.

## Test checklist after a bot change
- [ ] `npm run build` passes (includes the link check)
- [ ] Preview: affected page, homepage, `/site-manifest.json`
- [ ] One analytics event per intended click (GA4 DebugView)
- [ ] Old URLs still redirect once, then return 200
