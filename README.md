# Ishwarya Siddha Clinic — Clinic Website

A premium, single-page clinic website for a traditional Siddha practice in
Kerala. Built with React, Vite and Framer Motion, with a calm editorial design,
subtle layered motion and a strong focus on honest, clearly-labelled placeholder
content.

> **Development status:** this is a production-quality *frontend template*.
> Clinic details, practitioner profiles, reviews and photography are
> placeholders. Nothing here should be published as a real clinic record until
> it has been verified and replaced. The appointment form does **not** pretend
> to book anything unless a real endpoint is configured.

---

## Quick start

Requirements: Node.js 20.19+ or 22.12+ (developed on Node 22) and npm 10+.

```bash
cd ayurvedha
npm install
npm run dev
```

Open the URL printed by Vite (default `http://localhost:5173`).

### Production

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

### Lint

```bash
npm run lint
```

---

## Stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Vite 8 + React 19                                   |
| Routing    | React Router 7 (`BrowserRouter`)                    |
| Motion     | Framer Motion 15 (parallax, reveals, dialogs)       |
| Icons      | Lucide React (+ hand-drawn brand marks)             |
| Styling    | Hand-authored CSS with custom properties            |
| Fonts      | Self-hosted Playfair Display + Inter (WOFF2)        |
| Images     | Local WebP assets, JPEG hero/OG fallbacks           |
| Linting    | oxlint                                              |

No UI framework, no CSS-in-JS runtime, no Three.js. The "3D" hero is built from
layered CSS, depth shadows, pointer parallax and scroll parallax for good
performance on modest devices.

---

## Project structure

```
ayurvedha/
├─ index.html                 # static meta, OG/Twitter, JSON-LD, preloads
├─ vite.config.js
├─ .env.example               # appointment endpoint documentation
├─ public/
│  ├─ fonts/                  # self-hosted WOFF2 files
│  ├─ images/                 # optimised WebP imagery + OG cover
│  ├─ favicon.svg
│  ├─ robots.txt
│  ├─ sitemap.xml
│  └─ _redirects              # Netlify-style SPA fallback
└─ src/
   ├─ main.jsx                # React root + BrowserRouter
   ├─ App.jsx                 # routes, scroll manager, chrome
   ├─ components/
   │  ├─ Header.jsx           # transparent → solid header, mobile menu
   │  ├─ Hero.jsx             # layered hero composition + parallax
   │  ├─ About.jsx
   │  ├─ Treatments.jsx       # 25 condition cards + detail dialog
   │  ├─ WhyChooseUs.jsx
   │  ├─ Doctors.jsx          # sample profiles + detail dialog
   │  ├─ Wellness.jsx         # journal feature + article dialog
   │  ├─ Gallery.jsx          # masonry gallery
   │  ├─ Lightbox.jsx         # accessible keyboard lightbox
   │  ├─ Testimonials.jsx
   │  ├─ Appointment.jsx      # validated form, demo/real submission
   │  ├─ Contact.jsx          # details + Google Maps embed
   │  ├─ Footer.jsx
   │  └─ …                    # Modal, Picture, Reveal, Decor, etc.
   ├─ content/
   │  ├─ site.js              # clinic details, nav, SEO meta
   │  ├─ treatments.js
   │  ├─ doctors.js
   │  ├─ wellness.js
   │  ├─ gallery.js
   │  ├─ testimonials.js
   │  └─ credits.js
   ├─ context/BookingContext.jsx
   ├─ hooks/                  # scroll spy, body lock, focus trap, title
   ├─ lib/
   │  ├─ appointments.js      # endpoint integration + WhatsApp helpers
   │  └─ validation.js
   ├─ pages/                  # Home, Privacy, Terms, Credits, 404
   └─ styles/
      ├─ base.css             # tokens, typography, buttons, forms
      ├─ layout.css           # header, footer, legal, WhatsApp float
      ├─ sections.css         # every page section
      └─ index.css
```

---

## Editing clinic content

All editable content lives in `src/content/`.

| File              | What to update                                                        |
| ----------------- | --------------------------------------------------------------------- |
| `site.js`         | Clinic name, phone, email, WhatsApp, address, hours, map, socials      |
| `treatments.js`   | Condition names, descriptions, durations, suitability notes              |
| `doctors.js`      | Verified practitioner names, qualifications, experience, photos        |
| `wellness.js`     | Editorial articles (data-driven, ready for a CMS)                      |
| `gallery.js`      | Image list, captions and alt text                                      |
| `testimonials.js` | Only verified, consent-based reviews                                   |
| `credits.js`      | Image attribution                                                      |

### Placeholder rules

The build deliberately makes placeholder status visible:

- Clinic phone/email/address/open hours are marked as placeholders in the UI.
- Doctor profiles carry a **Sample profile** chip and a disclaimer.
- Testimonials carry a **Sample review** chip and a disclaimer.
- Gallery imagery is described as illustrative, not clinic photography.
- The footer repeats a clinic-wide disclaimer.

Do not remove these labels until the corresponding content is verified. Do not
add invented certifications, awards, years of experience, cure claims or ratings.

### Brand tokens

Palette and typography are defined once in `src/styles/base.css`:

```css
--forest: #234735;
--forest-deep: #142f24;
--sage: #a5b69a;
--ivory: #f7f4eb;
--gold: #b69a62;
--charcoal: #292f29;
```

Headings: Playfair Display. Body/UI: Inter. Both are self-hosted from
`public/fonts/` and loaded with `font-display: swap` plus preloads.

---

## Appointment form integration

The form collects:

`name`, `phone`, `email`, `treatment`, `date`, `time`, `message`, `consent`

### Demo mode (default)

With `VITE_APPOINTMENT_ENDPOINT` unset:

1. Input is validated client-side.
2. The visitor sees **“Online booking is not connected yet.”**
3. Nothing is sent and no appointment is created.
4. A prefilled WhatsApp message and a “copy details” action are offered.

This is intentional. The interface never shows a fake success state.

### Connecting a backend

Create `.env` (or `.env.production`) from `.env.example`:

```bash
VITE_APPOINTMENT_ENDPOINT=https://api.yourclinic.com/appointments
```

Your endpoint must accept:

```http
POST /appointments
Content-Type: application/json

{
  "name": "…",
  "phone": "…",
  "email": "…",
  "treatment": "…",
  "date": "YYYY-MM-DD",
  "time": "HH:MM",
  "message": "…",
  "consent": true,
  "submittedAt": "ISO-8601 timestamp"
}
```

Return any `2xx` response (JSON is optional) on success. Non-2xx responses and
network/timeout failures are surfaced as an error with phone/WhatsApp fallbacks.
Requests time out after 15 seconds. Duplicate identical submissions within 45
seconds are blocked in the UI.

**Backend checklist**

- Enable CORS for the site origin only.
- Validate and sanitise every field server-side; do not trust client validation.
- Rate-limit and add bot protection (the form already includes a honeypot).
- Store consent and a submission timestamp.
- Send a clinic notification and an optional confirmation to the visitor.
- Never return success unless the request has actually been persisted.
- Comply with applicable privacy law; update `/privacy` with real practices.

Before launch, also replace the WhatsApp placeholder number in
`src/content/site.js` (`whatsappNumber: '910000000000'`). Until then, WhatsApp
links open a placeholder number and the UI marks them as such.

---

## Accessibility

- Skip link, semantic landmarks and labelled sections.
- Visible focus styles on every interactive element.
- Dialogs and the mobile menu trap focus, close on `Escape`, restore focus and
  lock background scroll.
- Gallery lightbox supports arrow keys, previous/next buttons and labelled
  controls.
- Reduced-motion preference disables transitions, parallax and smooth scrolling.
- Form fields use real labels, `aria-invalid`, `aria-describedby`, an
  `aria-live` status region and focus movement to the first error.
- Decorative SVG artwork is hidden from assistive technology.
- Images have descriptive alt text; illustrative images say so.
- Text colours were checked against their section backgrounds: muted body copy,
  form hints/placeholders, footer disclaimers and small labels meet WCAG AA
  (4.5:1) on both ivory and forest surfaces. Decorative, `aria-hidden` marks are
  intentionally low-contrast.

## Performance & SEO

- Self-hosted variable WOFF2 fonts, font preloads, `font-display: swap`.
- AVIF + WebP imagery with responsive `srcset`/`sizes`; hero also offers a JPEG
  fallback for very old browsers.
- Hero image and primary fonts preloaded; below-the-fold images lazy-loaded.
- No animation library beyond Framer Motion; no WebGL.
- Static meta, canonical, Open Graph, Twitter cards and `MedicalClinic` JSON-LD
  in `index.html`.
- `robots.txt`, `sitemap.xml`, custom 404 and per-route document titles.

### Before publishing

- Replace `https://ishwaryasiddha.example` in `index.html`, `robots.txt`,
  `sitemap.xml` and `src/content/site.js` with the live domain.
- Add verified clinic address/hours to the JSON-LD once available (they are
  intentionally omitted while placeholders).
- For maximum SEO on legal routes, add prerendering/SSG or update route-level
  meta through your deployment platform.
- Replace all illustrative images and update alt text/captions.
- Update the sitemap if routes are added.

---

## Deployment

The site uses `BrowserRouter`, so the host must serve `index.html` for unknown
paths.

- **Netlify:** `public/_redirects` is included (`/* /index.html 200`).
- **Vercel:** add a rewrite of `/(.*)` to `/index.html` if not auto-detected.
- **Nginx:** `try_files $uri $uri/ /index.html;`
- **Apache:** rewrite all non-file requests to `index.html`.

Build command: `npm run build` · Output directory: `dist`

Set `VITE_APPOINTMENT_ENDPOINT` in the host's environment variables for
production builds. Environment variables are baked in at build time by Vite.

---

## Licence & credits

Code is provided for the clinic project. Fonts are licensed under the SIL Open
Font License 1.1. Image credits and licences are listed in
[`CREDITS.md`](./CREDITS.md) and on the `/credits` route. Replace illustrative
imagery with verified clinic photography before launch.
