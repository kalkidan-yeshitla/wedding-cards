# Digital Wedding Invitation Showcase

A modern, mobile-first collection of **11 distinct digital wedding invitation templates** blending clean editorial design with **Ethiopian cultural visuals**, full **English ↔ Amharic (`EN | አማ`) localization**, **Light & Dark mode**, and **dual Ethiopian/Gregorian calendar** support.

## Highlights

- **11 Distinct Layouts & Opening Reveals:** Envelope doors, wax seal, velvet curtain, woven *tilet* gate, split editorial cover, bento grid, package builder card, sticky architectural rail, chaptered card deck, and triptych arch broadsheet.
- **Full Localization (`EN | አማ`):** Instant in-place switching across all 11 templates (plus the client config `?client=ela-kal`), opening reveals, forms, buttons, map cards, and the template switcher. Paired with `Noto Serif Ethiopic` and `Noto Sans Ethiopic` typography, persisting in `localStorage`.
- **Dual Calendar & Time Zone Support:** Mathematical Ethiopian (13-month *Pagume*) + Gregorian date displays alongside Addis Ababa (`EAT`) and visitor local time conversion.
- **Curated Dark & Light Mode:** Warm editorial light and dark palettes on every template (no harsh pure black/white), respecting `prefers-color-scheme`, adapting SVG motifs via `currentColor`, switching opening animations, and darkening embedded Google Maps automatically.
- **Full-Package Features (Demo Showcase):** Multi-day celebration schedule with cultural etiquette guides (*Telosh, Teklil, Reception, Melse*), interactive Smart RSVP (sample household lookup, sub-event selection, meal/dietary tags, song request, shuttle, reminder channel), region-aware gift options (Local `ETB`/Telebirr & International `USD/EUR`), travel blocks, accordion FAQ, calendar sync (Google Calendar & `.ics`), branded QR preview, privacy mode preview, and post-wedding memories hub.
- **Interactive Client Package Builder (`?template=jebena`):** 5-step Tiered Base (*Essential / Signature / Premier*) + modular add-ons selector that dynamically previews toggled sections and copies a booking summary.

## Template Catalog

| ID | Template Name | Tier / Style | Layout & Highlights |
| :--- | :--- | :--- | :--- |
| `classic` | Espresso & Gold Signature | All-In-One | Ribbon envelope doors, full-bleed hero, couple bios, horizontal gallery, map & photo guestbook |
| `garden` | Garden Romance | Mid-Tier | Wax seal reveal, arch portrait, alternating timeline, dress palette & 2-col polaroid grid |
| `editorial` | The Editorial Issue | Modern Minimal | Split-screen magazine cover, story chapters, asymmetric spread gallery & RSVP form |
| `heritage` | Royal Heritage Edition | Cultural Edition | Gold velvet curtain, oval portrait, diamond countdown, copyable gift card & text wishes |
| `savethedate` | Midnight Floral Save the Date | Starter | Floral midnight hero, monthly calendar postcard, Google Calendar & `.ics` download |
| `tilet` | Tibeb & Habesha Modern | Premier | Woven *tilet* gate reveal, sticky bilingual header, full multicultural suite, etiquette, travel, gifts, QR & privacy preview |
| `meskel` | Adey Abeba Bento | Signature | Asymmetric bento-grid dashboard with *Adey Abeba* daisy motifs, marigold/terracotta tones & compact RSVP |
| `jebena` | Bunna & Package Builder | Builder | *Jebena* & *Sefied* minimalist card paired with live 5-step Essential / Signature / Premier configurator |
| `axum` | Axum Sandstone Rail | Architectural | Fixed left monument/portrait rail + scrollable story, schedule, map & RSVP journal |
| `zema` | Zema Indigo Card Deck | Interactive Deck | Single-stage tabbed chapter deck (*Cover, Schedule, Gallery, Map, RSVP, Gifts*) with smooth transitions |
| `lalibela` | Lalibela Courtyard Broadsheet | Heritage Modern | Triptych arch photo collage hero + 2-column broadsheet newspaper grid |

## URL Query Parameters

Use query parameters to preview or share specific configurations:

- `?template=<id>` — Open any template directly (e.g., `?template=tilet`)
- `?lang=en|am` — Default the guest directly to English or Amharic
- `?mode=light|dark` — Force initial Light or Dark mode
- `?client=ela-kal` — Open the preserved real client invitation
- `?demo=true|false` — Show or hide the floating bottom-left **Templates** switcher

## Getting Started

```powershell
# Install dependencies cleanly from package-lock.json
npm ci

# Start local Vite dev server with Hot Module Replacement
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally |

### Type-Checking Only

```powershell
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.node.json --noEmit
```

## Notes for Production Deployment

- Interactive **Smart RSVP** household checks, reminder channels, **Post-Wedding** guestbook/album/thank-you tabs, the **Lock** privacy preview, and the decorative **QR** preview in the newer templates run **client-side as demo previews**. Connect them to your backend (`api/`), a real QR generator, and server-side auth before onboarding live weddings.
- Some of the newer templates share `TILET_COPY_PACK` and `/demo/*` placeholder imagery — swap in each couple's real copy, payment accounts, and photography per client.
- Keep secrets (such as Telegram bot tokens) strictly server-side in environment variables for `/api/guestbook`.

## Tech Stack

- **React 19** + **TypeScript 7** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion/react`) for opening reveals and transitions
- **React Icons** (`react-icons`)
- **Oxlint** for linting
