# Solera website (Soumaya)

The website of **Solera**, a one-person property advisory in Ibiza, at **solera-ibiza.com**. **Soumaya** is the advisor: the site speaks in her voice ("I"). Languages: English, Spanish, French.

## Who you're working with

Patricio Guzman runs this project. He is not a developer or designer: explain results in plain words, keep replies short and scannable, and never ask him to run commands. He decides; Soumaya approves anything in her voice.

## How changes go live

- Pushing to `main` publishes the site: Vercel project "soumaya" builds from this repo.
- Before every push: `npm test` and `npm run build` must pass (0 errors).
- Check layout changes at phone width (390px) and desktop (1280px), in all three languages. Look for overflow and squeezed text.
- Commit messages say in plain words what changed for visitors.
- Since 8 Dec 2026, IndexNow tells Bing which pages changed after each push to `main` and once a day (`.github/workflows/indexnow.yml`, `scripts/indexnow.mjs`; key file in `public/`, build marker `/build.txt`). Google Search Console and Bing Webmaster Tools are set up (Patricio's accounts).

## Where things are

- All interface and page text, EN/ES/FR: `src/data/ui.ts` (JSON inside; keep the 1-space JSON formatting).
- Names, email, phone, domain: `src/data/brand.ts` (`agency` = Solera, `name` = Soumaya, `fullName` = Soumaya Fedan Mani (approved 10 Dec), `instagram`, `wordmark`, `email` = soumaya@solera-ibiza.com).
- Areas of the island (used by the filter and the map on home pages): `src/data/ibiza.ts`. Legal and privacy: `src/data/legal.ts`. Homepage images: `src/data/homepage.ts`.
- Styles: `src/styles/site.css` (later rules at the end override earlier ones). Pages: `src/pages/[lang]/[...slug].astro`, routes in `src/lib/routes.ts`, redirects in `vercel.json`.
- **Solera's own text for each home** (10 Dec 2026): `src/data/homes/<reference>.json`, EN/ES/FR, so Solera's pages are not copies of AUBA's (and of other sites built on AUBA, e.g. GOULD Properties). Same facts as AUBA, never new ones; it replaces AUBA's wording piece by piece, and its French replaces the "en anglais" note. `sourceHash` = AUBA's English it was written from: when AUBA changes, `npm run sync` and `npm test` name the home to recheck. Style approved by Patricio on 10 Dec; all 38 homes written on 10 Dec. A new home from AUBA has none yet: `npm run sync` lists homes still to write.
- Listings are synced at build time from the AUBA repo (`scripts/sync-auba.mjs`; Vercel uses `AUBA_GITHUB_TOKEN`: one key for Production, a second read-only key "Solera previews" for Preview, added 28 Nov 2026, expires after one year: renew it on GitHub then, or branch previews stop building). Since 29 Nov, every change to AUBA's website on its `main` branch rebuilds Solera automatically (AUBA's `.github/workflows/rebuild-solera.yml` calls the Vercel deploy hook "AUBA changed", stored in AUBA as the secret `SOLERA_DEPLOY_HOOK`). Don't edit `src/data/auba/`.

## Contact form

- Since 3 Dec 2026 the form sends each letter through Resend (region Ireland) from website@solera-ibiza.com to soumaya@solera-ibiza.com, with Reply-To set to the visitor. The key is `RESEND_API_KEY` in Vercel (Production only); without it the form falls back to opening the visitor's email app. The domain's sending records in Vercel DNS were added by Resend; Resend's "receiving" stays off so Soumaya's own inbox is untouched. The privacy page names Resend: keep it in step if the provider changes.

## Rules that must not be broken

- **Her bio** (`aboutBio` in every language) is her own words: never rewrite it.
- **No fees or commission** anywhere on the site. One exception (Patricio, 11 Dec 2026): the buying guide may state the usual agent's commission in Ibiza (3 to 5% plus VAT, paid by the seller) as general market information. Never Solera's own fee.
- **Never mention AUBA** on the site, even though the listings come from it.
- **Her portrait** appears only in "Meet Soumaya" and on About, never in the homepage hero.
- **Clients are international:** never single out nationalities. No presentations in Arabic (she speaks it; the site isn't in it).
- **Nothing in bold.** All text is regular weight; only the logo keeps its own weight.
- Don't invent claims about what she does. Confirmed: she checks every rental villa in person, drives clients to viewings, helps renters if something breaks, keeps sellers informed, introduces builders/gardeners/plumbers after a sale, studied law, and many buyers first came for a holiday. Confirmed 8 Dec: she replies within two hours; she works with only a few clients at a time; she goes over every detail of a search with the client before starting (not a formal written brief); she knows many owners, some ready to sell and some only considering it; many rental clients fall in love with the island and then buy. Confirmed 11 Dec: Spanish anti-money-laundering law obliges her to know her clients (KYC), and that starts by asking for their ID. Not "chasseuse immobilière" as a page label (too close to another firm's wording); her own line is "I search. You choose."
- She has no rental inventory: holiday villas are sourced for each client.

## Voice

Warm, calm, personal, never salesy. She takes the client by the hand. Avoid agency language: "exclusive", "finest", "luxury", "secure the deal", "my network". Exception (10 Dec 2026): "luxury / de lujo / de luxe" in the Google titles of the homepage and Homes for sale only (`src/data/seo.ts`), never in page text. Say **home / casa / maison**, not property / propiedad / bien (except in legal text, and the chapter label "The property" / "La propiedad" / "La propriété" on each home's page, kept by Patricio's choice on 8 Dec). One person: "my selection", never "our".

- **English:** "Let's find your home in Ibiza, together." Eyebrow "Bespoke property advice".
- **Spanish:** "tú", neutral Spanish that reads well in Latin America (no "vosotros/sois", "niñera" not "canguro"). ¿ and ¡ always, « » for quotes, "Hola, Soumaya:".
- **French:** "vous". Non-breaking space before : ; ? ! and inside « » (a scan of the built French pages must find none missing). Curly apostrophe ’. Gender-neutral by wording ("au courant", not "informé").
- Write each language as a native would; never translate word for word.

## Site structure

- Menu: Homes for sale · Holiday rentals · How I work · About, plus "Speak with Soumaya". The Ibiza page and its six area pages were removed on 29 Nov; their old addresses redirect to Homes for sale (`vercel.json`). The area data in `src/data/ibiza.ts` is still used by the Homes for sale filter and the map on each home's page.
- How I work has two parts, `#buying` and `#selling`; old /buy/ and /sell/ redirect there.
- Homepage: hero (a selected home, not her photo; reassurance line "I reply within two hours" under the buttons) → Meet Soumaya (large portrait, same size as on About) → three doors → "You'll always speak to me" / "Few clients" → selected homes → island band (text only, no link) → "Let's start with a coffee." (plus "In Ibiza, or a call wherever you are").
- How I work → Buying: five steps numbered I–V, "From the first message to the keys".
- Logo (chosen 7 Dec 2026): SOLERA with a flowing R, a fine olive line, IBIZA in Manrope Light; SVG files in `public/logo/` (main, phone version with a larger IBIZA, stacked, and a 720 px square for Google and social profiles). Header and footer show it as an image; the link keeps its text label.
- Fonts: Cormorant Garamond (headings) and Manrope (text). A switch to EB Garamond is under consideration; don't change fonts without asking.

## Still pending

- Legal details filled in on 10 Dec (`src/data/legal.ts`): Soumaya Fedan Mani, self-employed, trading as Solera, NIE and address, as Spanish law (LSSI art. 10) requires; the legal notice and privacy pages are back in search. A lawyer's review is still recommended.
- Guide and FAQ pages (decided 10 Dec; shape chosen 11 Dec): a short buying guide adapted from AUBA's (about a third of its length, in her voice, no worked examples or checklists) and its own FAQ page about working with her, both linked from the footer and How I work, not the menu. Approved by Soumaya and live since 11 Dec 2026 (`src/data/guide.ts`, `src/data/faq.ts`; tested in `tests/soumaya.test.mjs`). Tax rates in the guide ("Rates as of December 2026"): recheck each January.
- German version: wanted later, not now (10 Dec).
- Prices on other portals differ for some homes; Casa Bloom's figures on Solera are correct (Patricio, 10 Dec): leave them. ("Why I chose it" lines for selected homes: dropped on 7 Dec.)
- Google Business Profile for Soumaya (being prepared 7 Dec); once it exists, add its link as `sameAs` in `src/lib/structured-data.ts` (Instagram is already there).
- Decided 8 Dec: her Sotheby's profile does not link to Solera. Don't suggest it again. 10 Dec: no mention of Sotheby's anywhere, schema included.

