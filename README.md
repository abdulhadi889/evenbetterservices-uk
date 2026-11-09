# Even Better Services

Premium multi-page marketing site for [evenbetterservices.uk](https://evenbetterservices.uk).

## Stack

- Next.js 16 App Router + React 19 + TypeScript
- Tailwind CSS 4
- GSAP (scroll reveals), Three.js (hero canvas), Framer Motion (page/nav transitions)
- Deployed on Vercel (`evenbetteraisolutionsteam`)

## Local

```bash
npm install
npm run dev
```

## Contact form

The `/contact` form uses a Server Action (`src/app/actions/contact.ts`) and also exposes `POST /api/contact`.

Submissions are validated, appended to `.data/contact-submissions.jsonl` (local/server filesystem), logged, and optionally emailed via Resend.

### Environment variables (Vercel)

| Variable | Required | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | No | When set, enquiries are emailed |
| `CONTACT_TO_EMAIL` | No | Defaults to `hello@evenbetterservices.uk` |
| `CONTACT_FROM_EMAIL` | No | Must be a verified Resend sender; defaults to Resend onboarding address |

Without `RESEND_API_KEY`, the form still succeeds with a clear confirmation and server-side logging.

## Deploy

```bash
vercel --prod --scope evenbetteraisolutionsteam
```

## Routes

`/`, `/about`, `/services`, `/services/[slug]`, `/blog`, `/blog/[slug]`, `/faqs`, `/contact`, `/privacy`, `/terms`, plus `/sitemap.xml` and `/robots.txt`.
