This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to optimise DM Sans for copy and Cormorant Garamond for headings. The Tailwind v4 font tokens live in the `@theme` block in `src/app/globals.css`.

The app lives under `src/`: pages and global styles in `src/app`, components in `src/components`, site copy in `src/lib/translations.ts` and `src/data/dictionary.ts`, shared types in `src/types`, and site/Supabase helpers in `src/lib`.

## Pages & Language

| Route | Page |
| --- | --- |
| `/` | Homepage (hero, service areas, why RENIA, reviews, FAQ and quote CTA) |
| `/renia-home` | RENIA HOME: room-by-room cleaning, deep clean, ironing, FAQ and a quote CTA |
| `/renia-pro` | RENIA PRO: professional services, tailor-made solutions, Airbnb and a quote CTA |
| `/about` | About RENIA SERVICES, mission and values |
| `/gallery` | Recent work and uploaded media |
| `/faq` | Frequently asked questions |
| `/contact` | Contact details, unified quote form and direct WhatsApp link |
| `/mentions-legales`, `/politique-de-confidentialite`, `/cgv` | Legal pages |

The FR | EN toggle lives in the navbar. The selected language is stored in `localStorage` under `renia-lang-v3` and is shared across pages by `src/context/LanguageContext.tsx`. Only the exact values `fr` and `en` are accepted; the site defaults to French and never reads the browser language. Page copy lives in `src/lib/translations.ts`; shared navigation and footer copy lives in `src/data/dictionary.ts`. Both EN and FR objects must be kept in sync.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Email Delivery Setup

The contact and quote forms send every submission by email through [Resend](https://resend.com). Form submissions are never redirected to WhatsApp; the WhatsApp link on the contact page remains available as a normal direct-contact option.

### 1. Create the Resend account and verify the sending domain

1. Create a Resend account and add the domain used for the site (for example `reniaservices.fr`).
2. Add the DNS records shown by Resend and wait for the domain to be verified.
3. Create an API key that is allowed to send emails.

Until the domain is verified, Resend only lets you send from `onboarding@resend.dev` to the Resend account owner's address, so enquiries to the two recipients below will not be delivered.

### 2. Create `.env.local`

Create a file named `.env.local` in the project root (next to `package.json`) and add the email credentials. You can copy the included template:

```bash
copy .env.example .env.local   # Windows
cp .env.example .env.local     # macOS / Linux
```

```env
RESEND_API_KEY=re_your_api_key
RESEND_FROM_EMAIL="RENIA SERVICES <devis@reniaservices.fr>"
# Optional; defaults to both addresses below.
CONTACT_RECIPIENTS=contact@reniaservices.fr,sabiratakinboh@gmail.com
```

- `RESEND_API_KEY` is server-only. Never prefix it with `NEXT_PUBLIC_` and never commit `.env.local`.
- `RESEND_FROM_EMAIL` must use the domain verified in Resend.
- `CONTACT_RECIPIENTS` is optional. The route defaults to `contact@reniaservices.fr` and `sabiratakinboh@gmail.com`.

Restart `npm run dev` after changing these values. On Vercel, add the same variables under **Project → Settings → Environment Variables** for Production and Preview, then redeploy.

### 3. Test delivery

Submit the RENIA HOME form, the RENIA PRO form and the Airbnb form, then check both recipient inboxes (including spam). If the API key or sender is missing or invalid, the form shows an error and the server logs the Resend response; it does not show a success message.

### 4. Replace the brand images

The site expects these files in `public/images/`. Tasteful placeholders are included so every route renders without broken images; replace them with your own photography and logo, keeping the same filenames:

- `hero.jpg` — homepage hero background (landscape, ideally 2000px+ wide)
- `home-cleaning.jpg` — RENIA HOME card (portrait or square crops well)
- `pro-cleaning.jpg` — RENIA PRO card (portrait or square crops well)
- `logo.png` — transparent wordmark used in the footer (gold/light artwork works best on the dark green background)

Brand colors are defined in `src/app/globals.css`: forest green `#0F3A20`, gold `#C5A059`, and background `#FAFAFA`.

### Troubleshooting

- **The form shows “We could not send your request”** — check the server log for the Resend response. A missing or invalid `RESEND_API_KEY`, an unverified `RESEND_FROM_EMAIL` domain, or a sender that does not match the verified domain will block delivery.
- **Resend returns 403 / “domain is not verified”** — finish the DNS verification for the sending domain, then set `RESEND_FROM_EMAIL` to an address on that domain.
- **Only the Resend account owner receives the test** — `onboarding@resend.dev` is limited to the account owner until a domain is verified. Verify `reniaservices.fr` and use a sender on that domain.
- **Changes to `.env.local` are not picked up** — stop and restart `npm run dev` (or re-run `npm run build` for production).
