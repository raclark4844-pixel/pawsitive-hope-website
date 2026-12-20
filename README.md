# Pawsitive Hope website

Website for Pawsitive Hope, Inc., a vet-run, foster-based 501(c)(3) animal rescue serving Stark County and Northeast Ohio.
Built with [Astro](https://astro.build) as a static site and deployed on Vercel.

## What's in v2
- Warm, modern design in the rescue's own logo colors (plum and orange), soft serif headings, cat-and-dog illustration, and the rescue's real team photo.
- Mobile bottom bar (Home, Adopt, Foster, Donate, More) with an accessible "More" sheet.
- Live adoptable-pet gallery from Shelterluv on `/adopt`, with a Petfinder fallback if it fails to load.
- Separate dog and cat foster applications (Shelterluv) on `/foster`.
- New pages: How to Help, Events, Stories (with the Crossing the Rainbow Bridge memorial), and a 404 page.
- Donate page led by PayPal, then supplies (Amazon, Chewy), then shop-to-support (ShopRaise, rescue gear, Ohio Pet Fund plates).
- Content in data files that people and bots can edit safely. See [docs/BOT-HANDOFF.md](docs/BOT-HANDOFF.md).
- GA4 events tied to stable `data-action` button IDs, a generated sitemap, `llms.txt`, `/site-manifest.json`, structured data (Organization, Breadcrumb, FAQ, Event).
- Redirects from every old WordPress URL, including the broken raffle link.
- Build fails on broken internal links or unregistered buttons.

## Work on it
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # builds to dist/ and runs the link check
```

## Edit content
| To change | Edit |
|---|---|
| Emails, social, donation and Shelterluv links | `src/data/site.json` |
| FAQ | `src/data/faq.json` |
| Events | add a file to `src/content/events/` (copy `_TEMPLATE.md`) |
| Stories | add a file to `src/content/stories/` (copy `_TEMPLATE.md`) |
| Program pages | `src/content/programs/*.md` |
| Old-URL redirects | `vercel.json` |

## Deploying
Vercel builds every push. Pushes to branches create preview deployments; `main` is production for the Vercel project.
The `pawsitivehope.org` domain is **not** connected to this Vercel project yet, so nothing here changes the live site until the domain is moved.

Designed and built by Demore Technology Solutions for Pawsitive Hope, Inc.
