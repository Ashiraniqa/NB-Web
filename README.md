# Noman Brothers website

## Contact form email delivery (required for real submissions)

The contact form posts to `/api/contact` and sends email via [Resend](https://resend.com).

Create a `.env.local` file in the project root:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=call.nomanbrothers@gmail.com
CONTACT_FROM_EMAIL="Noman Brothers Website <onboarding@resend.dev>"
```

Notes:
- `RESEND_API_KEY` is required. Without it, the form will show a friendly error and ask users to contact via phone/WhatsApp.
- For production, verify your domain in Resend and set `CONTACT_FROM_EMAIL` to an address on that domain (e.g. `website@nomanbrothers.com`).
- Never commit real API keys.

## Replace sample portfolio content

- Project images in `src/lib/projects.ts` are sample placeholders. Replace with genuine Noman Brothers project photos (put files in `public/images/projects/` and update the image paths).
- Insight articles in `src/lib/insights.ts` are starter content and can be edited/replaced with real company updates.
- The official logo extracted from `NB LOGO.pdf` is at `public/logo/nb-logo-official.png` (also used for `src/app/icon.png` and `public/logo/nb-logo-icon.png`).

## Google Map

The contact page embeds a Google Maps query for the office address. If you have an exact Google Maps share/embed link, replace `mapEmbedUrl` and `mapDirectionsUrl` in `src/lib/site.ts`.

## Development

```bash
npm run dev
```

## Production build

```bash
npm run build
npm run start
```
