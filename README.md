# InnoAI Labs · 360° tours (Bengaluru)

Marketing site for InnoAI Labs' 360° virtual tour and 3D property explorer service.
Next.js 16 (App Router, Cache Components), Tailwind CSS 4, three.js, GSAP ScrollTrigger, Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

The site address comes from `NEXT_PUBLIC_SITE_URL` if set, otherwise from the Vercel or Netlify production URL at build time (see `src/content/site.ts`). Link previews load the share images in `public/og/` from that address, so set `NEXT_PUBLIC_SITE_URL` when you add a custom domain.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Everything in brief: live 360° hero, figures, who it's for, the scroll explainer, work, day/evening, services, team, process, FAQ |
| `/work`, `/work/[slug]` | The three projects, each with a live panorama, facts, the embedded tour and stills |
| `/services` | The five things we make, with proof links |
| `/industries` | Six Bengaluru sectors: the problem, the answer, what goes in the tour |
| `/process` | Five steps, what decides the price, what you receive, all questions |
| `/about` | The team and how we work |
| `/contact` | Request form (opens the visitor's email app; WhatsApp once a number is set) |

## Where to edit things

| What | File |
| --- | --- |
| Email, WhatsApp number, city | `src/content/site.ts` |
| Projects (facts, links, images, Bengaluru takeaway) | `src/content/projects.ts` |
| Sectors, services, process, price factors, FAQ | `src/content/offer.ts` |
| Team | `src/content/team.ts` |
| Hero places and panoramas | `src/content/panoramas.ts` |
| Colours, type, easing | `src/app/globals.css` (`@theme`) |

Panoramas live in `public/pano` as `<name>-2048.webp` and `<name>-4096.webp`, cut from the 11,904 px originals in
`../Miscellaneous` and `../Chiesa-Spirito-Santo-Botrugno/images`. The 2048 file loads first; 4096 replaces it on larger screens.

## Design direction

- Idea: "step inside". The hero is a live panorama in a window that opens to the full screen as you scroll, and the
  display type uses Archivo's width axis the way a 360° photo is stretched when laid flat.
- Colour, royal plum: warm white page `#fbf9f6`, plum-black text `#1f1a1e`, one deep plum accent `#5b2245`
  (text on it is white, `on-accent`). Swapping theme is only a change to the `@theme` tokens in `globals.css`.
  No gradients.
- Type: Archivo only. `.display` (width 125) for headlines, `.display-tight` (width 112) for smaller headings,
  normal width for reading. No monospace.
- Motion (GSAP + ScrollTrigger + SplitText, Lenis smooth scroll): headline lines rising from a mask (`motion/Text.tsx`), the hero window opening
  (`home/Hero.tsx`), a statement that fills word by word, pinned sideways work (`home/WorkRail.tsx`), the pinned
  explainer, the process line drawing with the scroll (`home/ProcessLine.tsx`), a magnetic call-to-action button,
  rolling button labels, an orange wipe between pages (`app/template.tsx`) and a "Drag" / "Open" label beside the
  pointer (`motion/CursorLabel.tsx`).
- Phones get the same content in a normal vertical flow: nothing pins below 1024 px. Reduced motion turns every
  scroll effect and smooth scrolling off.
- Kept simple on request: the industries on the home page are a plain grid of six, the navbar always stays visible,
  and the footer has no large wordmark. The home page ends with the contact form (`contact/ContactSection.tsx`);
  the same form is on `/contact`.
- Copy: sentence case, no exclamation marks, no hype words. Never add a number, client name or testimonial that is not real.
- The team section shows Avinash only (`src/content/team.ts`).

## Open questions before launch

Things the copy avoids or states carefully until they are confirmed:

1. **Who shoots in Bengaluru.** The site says "we shoot" (process, sectors). Confirm InnoAI Labs does capture itself, or with a named partner.
2. **More projects.** The work pages show a selection (three so far) and never state a count. Add the others to `src/content/projects.ts`; cards, case-study pages, the footer and the sitemap pick them up automatically.
3. **Photography credit.** Cala dei Balcani and Spirito Santo are credited "Photography by Antonio Cantoro". Confirm the wording with him.
4. **Phone / WhatsApp.** `CONTACT.whatsappNumber` is empty, so WhatsApp buttons are hidden.
5. **Email.** The site uses kumaravinash.job@gmail.com from the team portfolio. A domain address would read better.
6. **Capabilities described but not yet shown in a project:** visit counts per place, leads to a CRM, Kannada and Hindi labels, a unit picker for towers under construction. All are buildable; confirm you want to offer them.
7. **Prices.** No figures anywhere. If you want a "starting from" line, add it to `PRICE_FACTORS` or the FAQ.
8. **Sector pictures.** Hotels, offices and schools use photos from the Italian venue, captioned as such. Replace them with Bengaluru shoots when you have them, and add the first Bengaluru project to `projects.ts`.
9. **Fisher Island picture.** It is the explorer's real opening screen, so it carries that site's title and "Discover" button. A clean render from the client would make a better cover.
