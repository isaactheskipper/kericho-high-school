# Kericho High School Website — Full Audit

**Audit date:** 1 December 2026
**Scope:** Existing project at `/home/isaac/kericho high school`
**Type:** Read-only audit. During the audit itself no source, configuration, dependency, asset, or route was changed. The only file created was this report.
**Post-audit note:** After the audit was completed, the owner requested deployment to GitHub Pages. The changes required for that deployment (hash routing, relative asset paths, a Pages 404 fallback, Pages metadata, a `.gitignore`, and a GitHub Actions workflow) were made **after** the audit findings below and are not part of the audited state.
**Evidence sources:** project source inspection; `RESEARCH.md`; TypeScript check; production build; Playwright route/viewport/interaction sweeps; axe-core scans; Lighthouse; production-preview network and layout measurements; desktop/mobile screenshots.

> **Server note:** The Vite dev server was running during the browser and Lighthouse tests. It was stopped by an external restart while this report was being written. No audit conclusion depends on the server being currently up.

---

## 1. Executive Summary

### Current state

A complete React/Vite/TypeScript marketing website has been implemented for Kericho High School. It contains 14 named pages plus an article-detail template and a 404 page. The homepage is a 14-section editorial campaign with oversized type, full-bleed photography, strong green/cream/orange color blocking, and motion. The site is functionally coherent: navigation, mobile menu, article routing, gallery lightbox, accordion, form validation, and contact links were tested and work.

### Overall quality

This is a noticeably art-directed site, not a generic school template. It successfully translates the provided reference poster's visual language — giant cropped typography, overlapping type and photography, saturated fields, organic shapes, small editorial labels, circular CTA — into a Kenyan school identity. The homepage is the strongest work. Secondary pages share a common `PageIntro` pattern that is consistent but less distinctive.

### Major strengths

1. **Strong, unique visual identity.** Locked palette is respected; oversized typography and asymmetric composition are used deliberately. No off-palette accent colors or generic gradients were found.
2. **Content honesty.** `RESEARCH.md` documents sources and conflicts. The site avoids inventing fees, deadlines, rankings, testimonials, or fake news, and includes an image disclosure.
3. **Working interactions.** Desktop nav, mobile menu, route changes, scroll-to-top, article navigation, accordion, form validation, mailto drafting, gallery lightbox (with Escape and arrow keys), phone/email/social links all behaved correctly in browser tests.
4. **Comprehensive responsive work.** Viewports from 1920px to 360px were tested. No horizontal panning was measured on any tested route or viewport.
5. **Clean build.** TypeScript check and production build pass. No runtime errors or failed network requests were observed.

### Major weaknesses

1. **Footer word breaks on mobile.** At 390px and 360px, the giant footer word "KERICHO" wraps mid-word as "KERICH / O High." This appears on every page and looks broken. (Evidence: `/tmp/opencode/audit-sections/footer-giant-360.png`; source `src/styles/components.css:194-205`.)
2. **Confirmed color-contrast failures.** axe-core reports serious failures for orange on green (3.1:1), orange on dark green (4.34:1), and orange on cream (2.7:1). Lighthouse accessibility score is 0.96, not 1.0.
3. **Dialog focus management is incomplete.** The lightbox does not trap focus and does not restore focus after close; the mobile menu does not restore focus to the trigger after Escape; the skip link changes the hash but does not move keyboard focus to `<main>`.
4. **Photography authenticity risk.** All photographs are illustrative stock images. The disclosure is only in the footer; gallery captions such as "Assembly", "Brotherhood", and "In class" can still read as claims about Kericho High.
5. **The Events page is orphaned.** `/events` exists and is in the sitemap, but no internal link to it was found in the app. Users cannot discover it through the UI.
6. **Performance basics are unoptimized.** No responsive image `srcset`, no WebP/AVIF, seven separate font files (~238 KB) where fewer variable files would suffice, 1.65 MB of unused images left in `public/images`, and no page-level code splitting.

### Most important risks

- Misrepresenting generic stock photos as school life or facilities.
- Accessibility failures on elements using the locked orange as small text or on cream.
- Keyboard users escaping an open dialog into background content.
- Families being unable to find the Events page or relying on stale fee information from other sites.
- Very long homepage (about 16,974px tall at 1440px) without section navigation.

### Overall assessment

The site is strong enough to be a credible premium school website, but it is not finished to the standard implied by the brief. The main gaps are accessibility polish, photographic honesty at the point of use, one obvious mobile typography defect, discoverability of one page, and asset optimization.

---

## 2. Project Overview

### Technology stack

| Area | Implementation |
|---|---|
| Framework | React 18.3.1 |
| Build tool | Vite 6.4.6 |
| Language | TypeScript 5.7.2, strict mode enabled |
| Routing | react-router-dom 6.30.6, BrowserRouter |
| Motion | framer-motion 11.18.2 |
| Icons | lucide-react 0.468.0 |
| Styling | Hand-written CSS, CSS custom properties, six stylesheets |
| Fonts | Self-hosted Archivo, DM Sans, Instrument Serif |
| Backend/API | None. No environment variables, no fetch to a school backend. |
| Tests | None configured |
| Lint | None configured |
| Package manager | npm (package-lock.json present) |
| Version control | Not a Git repository |

### Build and entry points

- `index.html` — static shell, initial metadata, `#root`, module script to `/src/main.tsx`.
- `src/main.tsx` — mounts React, installs `BrowserRouter` and `MotionConfig reducedMotion="user"`, imports all CSS.
- `src/App.tsx` — route table.
- `tsconfig.json` — strict TypeScript, `noUnusedLocals`, `noUnusedParameters`, bundler resolution.
- `vite.config.ts` — React plugin, dev server on `0.0.0.0:5173`.

### Architecture in plain language

The app is a client-side rendered single-page application. `Layout` wraps every route with a skip link, scroll restoration, the header, `<main>`, and footer. Pages live in `src/pages`. Reusable homepage story blocks live in `src/sections`. Shared UI primitives live in `src/components`. Almost all editorial content (school facts, departments, articles, gallery items, FAQs, alumni, clubs) is centralized in `src/data/site.ts`, which makes content updates straightforward.

### Important files and how they connect

| File | Purpose |
|---|---|
| `src/data/site.ts` | Single content source for school facts, navigation, departments, timeline, leadership, clubs, alumni, articles, gallery, FAQs, image disclosure |
| `src/App.tsx` | Defines all routes; unknown paths render `NotFound` |
| `src/components/Layout.tsx` | Persistent header/footer, skip link, scroll-to-top |
| `src/components/Header.tsx` | Sticky header, desktop nav, full-screen mobile menu |
| `src/components/Footer.tsx` | Giant brand lockup, four-column footer, image disclosure |
| `src/components/Seo.tsx` | Client-side title, description, Open Graph, canonical |
| `src/components/GalleryGrid.tsx` | Masonry-style gallery and accessible lightbox controls |
| `src/components/EnquiryForm.tsx` | Validated frontend form that drafts a mailto, with explicit no-backend notice |
| `src/components/Reveal.tsx` | Shared Framer Motion scroll reveal |
| `src/sections/*.tsx` | Homepage section implementations |
| `src/styles/tokens.css` | Design tokens: locked colors, type scale, spacing, layout, motion |
| `src/styles/base.css` | Reset, typography primitives, buttons, containment |
| `src/styles/components.css` | Header, menu, footer, page intro, CTAs, article cards, lightbox, forms |
| `src/styles/home.css` | All homepage section layouts |
| `src/styles/pages.css` | Secondary page layouts |
| `src/styles/responsive.css` | Breakpoints at 1280, 1024, 700, 380px and reduced-motion rules |
| `public/images`, `public/fonts` | Local assets; no remote image dependency at runtime |

### Dependencies assessment

All five runtime dependencies are used. No obviously unused or suspicious package was found. `framer-motion` is the heaviest dependency and is used for hero entrances, scroll reveals, menu reveal, and lightbox transitions. No test, lint, or UI-framework dependency is installed.

---

## 3. Website Structure

All routes below were navigated directly in Playwright; each returned 200 from the dev server and rendered a unique page or the intended 404.

| Route | Page | Purpose | Structure | Status |
|---|---|---|---|---|
| `/` | Home | Flagship editorial experience | 14 homepage sections + footer | Working |
| `/about` | About | Identity, history summary, vision/mission/values, leadership | PageIntro, split story, identity grid, leadership list, CTA | Working |
| `/history` | History | Founding story and timeline | PageIntro, two-column intro, five-row timeline, quote, CTA | Working |
| `/academics` | Academics | Five curriculum groupings, CBC note, learning culture | PageIntro, pathway grid, editorial note, green content section, CTA | Working |
| `/departments` | Departments | Department details | PageIntro, five alternating image/text rows, note, CTA | Working |
| `/student-life` | Student Life | Boarding, clubs, societies | PageIntro, green section, club grid, image panels, CTA | Working |
| `/sports` | Sports | Athletics, games, Green Bisons disclosure | Full-bleed hero, three fact cards, image panels, CTA | Working |
| `/news` | News | Noticeboard | PageIntro, featured story, story cards, editorial note, CTA | Working |
| `/news/:slug` | Article detail | Three documented articles | Article header, hero image, body, source link, next story, CTA | Working for all three slugs |
| `/events` | Events | Honest empty-state page for recurring activities | PageIntro, date disclaimer, three recurring rhythms, CTA | Working but **orphaned** |
| `/alumni` | Alumni | Publicly documented alumni | PageIntro, quote, numbered alumni list, source note, CTA | Working |
| `/admissions` | Admissions | Process, key information, FAQ | PageIntro, three steps, fee warning, info strip, accordion, CTA | Working |
| `/gallery` | Gallery | 12-image masonry gallery + lightbox | PageIntro, gallery grid, disclosure | Working |
| `/contact` | Contact | Address, phone, email, map, enquiry form | PageIntro, contact details, validated form, CTA | Working |
| `/does-not-exist` (and any unknown path) | 404 | Missing-page state | Giant 404, back button, footer | Working |

### Missing or hidden pages

- No page is missing relative to the brief. All requested page types exist.
- `/events` has **no internal link** anywhere in the source. It is reachable only by direct URL or sitemap. `grep -R 'to="/events"\|href="/events"' src public` returned no matches.
- `/departments` is only linked from the Academics page CTA, not from primary navigation.
- About, History, Gallery, and Contact are linked from homepage/footer/CTA paths, but not from the top navigation.

---

## 4. Homepage Section Audit

The homepage measured 16,974px tall at 1440×900. It contains 14 distinct sections. Screenshots reviewed: `/tmp/opencode/audit-sections/contact-desktop.jpg` and `contact-mobile.jpg`.

### Section 01 — Hero

**Implementation:** `src/sections/Hero.tsx`, `src/styles/home.css:4-119`.
Full-height green field, giant "RAISED" in cream and "TO RISE." in orange with outlined "RISE.", cut-out-style arched photo, blobs, editorial labels, verified numeric rail (1959 / 11 / 02), circular admissions CTA, scroll cue, Framer Motion entrance sequence.

**Strengths:** Strongest section on the site; directly reflects the reference poster's typographic confidence. The outlined treatment makes "RISE." legible over the photograph. Mobile recomposition is deliberate rather than a shrunken desktop hero.

**Problems:** At mid-widths around 800–900px, the numeric rail overlaps the photo and is partially difficult to read (visible in the 820px screenshot review). The hero is visually strong but information-dense on small screens.

**Suggestions:** Re-test and tune the rail/photo relationship between 760–1000px; consider hiding the rail sooner or moving it below the photo.

### Section 02 — Introduction

**Implementation:** `Intro()` in `StorySections.tsx`, `src/styles/home.css` intro rules.

**Strengths:** Clear hierarchy: "A SEEDBED OF GREATNESS." + concise founding story + photo + "Read our story" link. Asymmetry works.

**Problems:** Copy is slightly generic in the middle paragraph ("more than six decades later, that purpose still shapes..."). The orange stamp overlaps the image edge intentionally but could be questioned as decoration.

**Suggestions:** Tighten the copy and replace the stamp with a more informative fact if desired.

### Section 03 — Legacy

**Implementation:** `Legacy()`, ghost "1959", five-row timeline.

**Strengths:** Large outlined year and timeline rows create a documentary feel. Verified dates and facts are used.

**Problems:** The ghost "1959" crosses the heading and can reduce heading legibility on mobile. Some timeline prose contains inferences not in `RESEARCH.md`: "routines of boarding life, discipline and worship take root" and "becomes a regional force in secondary education."

**Suggestions:** Reduce ghost-year opacity or reposition it on mobile; remove or source the inferred claims.

### Section 04 — Greatness / Values

**Implementation:** `Greatness()`, orange field, five typographic value rows, monochrome photo.

**Strengths:** Excellent color blocking. Values are presented as large editorial rows rather than generic cards. Strong transition from deep green to orange.

**Problems:** Value "notes" are newly written interpretations (for example "Brotherhood before self"), not official school definitions, though the values themselves are verified. The photo caption "The daily work" is ambiguous about whether it depicts the school.

**Suggestions:** Label the notes as editorial interpretation or remove them; make the image disclosure more local.

### Section 05 — Academics

**Implementation:** `Academics()`, sticky left heading, five department rows, hover thumbnails.

**Strengths:** Strong typographic list; department names and blurbs are sourced from the school. Hover thumbnails add interaction without card grids.

**Problems:** Hover thumbnails are unavailable on touch devices, so mobile gets text only. The sticky heading may feel static on short viewports.

**Suggestions:** Provide a mobile-visible image treatment or remove the desktop-only interaction reliance.

### Section 06 — Student Life

**Implementation:** `Life()`, six-cell collage with orange "BROTHERHOOD" label and club tags.

**Strengths:** Energetic collage and good mobile recomposition. Clubs and societies are sourced from the school's official page.

**Problems:** Caption labels such as "Assembly" and "Brotherhood" sit on generic stock photography and can imply these are real Kericho High scenes. Two collage cells are hidden on mobile, reducing the intended density.

**Suggestions:** Add a small inline "Illustrative image" caption or badge in the collage.

### Section 07 — Sports

**Implementation:** `Sports()`, black/deep-green full-bleed background, outlined "GREEN BISONS", three verified/disclosed facts.

**Strengths:** Distinct cinematic treatment; honest about what is and is not verified; avoids fake championships.

**Problems:** "Green Bisons" is marked UNCONFIRMED in `RESEARCH.md` but is used as the dominant headline. The sports photo is generic and not captioned as such on the page.

**Suggestions:** Keep the disclosure but consider visually demoting the mascot until the school confirms it; add an inline image note.

### Section 08 — Achievements

**Implementation:** `Achievements()`, five stat blocks with source lines.

**Strengths:** Numbers are dated and sourced; no invented trophies or rankings.

**Problems:** Dense numerical presentation could still be read as current performance despite source notes. Achievements section follows another cream section with only a subtle top border, so the transition is weak.

**Suggestions:** Add a stronger section boundary and a short "These are historical, published figures" lead-in above the grid.

### Section 09 — News

**Implementation:** `News()`, featured story plus two smaller article links and an editorial note.

**Strengths:** Magazine-like layout; article links work; honest empty-state handling.

**Problems:** Only three research-derived items exist, two about the same KCSE topic. The note explaining that this is not a live feed is easy to miss at the bottom.

**Suggestions:** Move the note near the heading and diversify article topics if additional verified sources are found.

### Section 10 — Alumni

**Implementation:** `AlumniSection()`, green field, orange blob, ten-name list, source note.

**Strengths:** Prestigious editorial tone; avoids attaching stock portraits to named people; source note is present.

**Problems:** Alumni list comes from weak reference sources; the note is small. The same "Beyond the gate" headline is reused on the Alumni page.

**Suggestions:** Give the source note more prominence; vary the homepage and page headline.

### Section 11 — Admissions

**Implementation:** `AdmissionsHome()`, orange field, three steps, fee warning, CTA.

**Strengths:** Honest and useful. The warning against relying on old fee figures is excellent.

**Problems:** The three steps are short and do not include a direct phone/email link on the homepage; users must navigate to Admissions or Contact.

**Suggestions:** Add a visible "Call/Email the office" link in this section.

### Section 12 — Gallery

**Implementation:** `GalleryHome()`, eight-item masonry grid with lightbox.

**Strengths:** Varied aspect ratios and strong cropping; full-screen viewing works.

**Problems:** Captions repeat alt text (axe `image-redundant-alt`). Images are illustrative but labels are short and assertive.

**Suggestions:** Use decorative `alt=""` inside labelled gallery buttons and add an inline illustrative-image note.

### Section 13 — Final CTA

**Implementation:** `FinalCTA()`, giant "YOUR STORY STARTS HERE." with outline/serif treatment and circular apply CTA.

**Strengths:** Memorable closing moment; strong use of green, cream, and orange.

**Problems:** Very large type can push the circular CTA low on short desktop screens, though no clipping was measured.

**Suggestions:** None critical.

### Section 14 — Footer

**Implementation:** `Footer.tsx`, `components.css:194-205`.

**Strengths:** Includes name, motto, scripture, contact details, navigation, verified X account, admissions/contact links, copyright, and the image disclosure.

**Problems:** **High-severity visual defect:** at 390px and 360px "KERICHO" wraps as "KERICH / O High." because `white-space: normal` and `overflow-wrap: anywhere` were used to prevent horizontal overflow. Footer column headings use orange on dark green at 4.34:1, failing axe contrast.

**Suggestions:** Use a font-size that fits one word per line, insert an explicit line break, or use `clamp()` with no mid-word wrapping; darken/brighten the label color or increase size/weight to satisfy contrast.

---

## 5. Page-by-Page Audit

| Page | Content quality | Visual quality | Functionality | Problems / improvements |
|---|---|---|---|---|
| `/about` | Good; vision, mission, values, leadership sourced. Some editorial phrasing. | Cream split layout works; photo crops well. | Links to History work. | Principal conflict with older sources is disclosed well. Identity grid uses many h3s directly after h2; acceptable but repetitive. |
| `/history` | Good, mostly sourced. | Strong timeline; tea-hill image used as contextual header. | Timeline static, no issues. | "Regional force" claim needs sourcing or removal. Ghost year could overlap heading on mobile. |
| `/academics` | Good; five groupings verified; CBC/C2 info disclosed as directory-sourced. | Pathway grid is clean but more conventional than homepage. | Departments CTA works. | PageIntro pattern nearly identical to other pages. |
| `/departments` | Good descriptions from official site. | Alternating rows are clear but visually calmer. | Row images load. | Top of page has substantial cream whitespace before first row; could use a stronger opening visual. |
| `/student-life` | Good; named patrons add specificity. | Club grid and collage are lively. | Links work. | Club cards are a grid-like pattern, though not the repetitive three-card template. Add inline image disclosure. |
| `/sports` | Honest, but relies on an unverified nickname as hero. | Cinematic and distinct. | Links work. | Green Bisons should be visibly marked as unconfirmed on the page hero, not only lower down. Sports images generic. |
| `/news` | Good; three sourced stories. | Magazine feel achieved. | All article links work. | Two KCSE stories overlap in topic; editorial note is too low. |
| `/news/:slug` | Accurate to research; source links present. | Strong article header, readable body. | Source link and next-story link work. | Heading order jumps h1 → h3 for "Next story". Sitemap omits article URLs. |
| `/events` | Good empty-state handling; no invented dates. | Clear but plain. | No interactions beyond links. | **Orphan page** — no internal link found. This is the most discoverability issue on the site. |
| `/alumni` | Names documented in weak sources, clearly noted. | Strong list treatment. | Contact link works. | Source note small; roles such as "longest-serving CEO" are not independently verified. |
| `/admissions` | Excellent honesty on fees/deadlines; FAQs useful. | Clear, strong orange intro. | Accordion works; contact links work. | Form on Contact does not submit; that is honestly disclosed. Form errors are not associated with fields for screen readers. |
| `/gallery` | Good labels and disclosure. | Strong masonry. | Lightbox opens, arrows and Escape work. | Focus escapes dialog; 12 redundant alts; h1 → footer h3 heading-order violation. |
| `/contact` | Complete, verified contact info and map link. | Clean split layout. | Validation works; mailto drafting works. | Errors are not announced; focus stays on submit button after validation. |
| `404` | Adequate. | Bold giant 404. | Back link works. | Canonical is set to the invalid URL; no `noindex`. Heading order jumps h1 → footer h3. |

---

## 6. Visual Design Audit

### Branding and palette

The locked palette is implemented through CSS variables in `src/styles/tokens.css`. Only green, cream, orange, black, white, and their alpha variants were found. No blue, purple, pink, random gradient, or competing accent was detected. The identity is consistent.

### Typography

- Display: Archivo 700–900, uppercase, tight tracking (-0.065em to -0.085em).
- Body/UI: DM Sans 400–700.
- Editorial accent: Instrument Serif regular and italic.
- Fluid scale via `clamp()` is used effectively from hero to body copy.

The pairing is distinctive and appropriate. The main typographic defect is the mobile footer word break. Some headings concatenate in extracted text ("A seedbedof greatness.", "A legacyin motion.") because line breaks are implemented with `<br>`; visually acceptable, but extraction and some screen-reader contexts may lose the space.

### Color and contrast

Color blocking is a major strength: green foundation, cream editorial sections, tangerine interruptions, black sports section. Confirmed axe failures:

| Element | Colors | Ratio | Verdict |
|---|---|---|---|
| Hero small label `strong` | #FF5A36 on #164E36 | 3.1:1 | Fails for small bold text |
| Footer column headings | #FF5A36 on #0F3526 | 4.34:1 | Fails for small bold text |
| Page-intro index number | #FF5A36 on #F3EFE5 | 2.7:1 | Fails even for large text threshold |

Orange on green/orange on cream should be reserved for large graphics or adjusted to a darker/lighter token when used for text.

### Layout and composition

The homepage uses genuinely different compositions: hero overlap, split intro, timeline, oversized values, sticky academic list, collage, full-bleed sports, stat grid, magazine news, alumni list, steps, masonry gallery, final CTA. This is a real strength and avoids the requested AI-template patterns.

Secondary pages do share a single `PageIntro` structure (eyebrow, giant title, lede, index number, optional photo). This creates consistency but also a visible sameness across About, History, Academics, Departments, Student Life, News, Events, Alumni, Admissions, Gallery, and Contact. The internal body layouts vary enough to prevent duplication, but the repeated top treatment is the strongest "template" impression.

### Imagery

Images are high-resolution (mostly 1400px wide), sharply cropped, and used as design elements. The photo selection is coherent: school uniforms, assemblies, tea landscapes, athletics. However, none are authentic Kericho High photographs. The footer disclosure is necessary but not sufficient at points where captions imply specific school settings.

### Decoration, borders, radius, shadows

- Decorative use is controlled: blobs, outlined typography, small labels.
- Almost no rounded corners except circular CTAs and blobs, which is appropriate.
- One box-shadow on the hero photo; no shadow-heavy UI.
- No glassmorphism or random circles beyond intentional blobs.

### Whitespace and rhythm

Whitespace is generally purposeful. The homepage's long length is a deliberate editorial choice; however, nearly 17,000px without a section index makes linear browsing tiring. The Departments and Gallery page tops contain more empty space than needed before content begins.

### Overall verdict on visual quality

The homepage is convincingly premium and distinctive. The secondary pages are polished but less art-directed. The footer mobile break and contrast issues prevent a fully premium assessment.

---

## 7. Responsive Audit

### Tested viewports

Playwright tests were run at:

- 1920×1080 (large desktop)
- 1440×900 (standard desktop)
- 1280×800 (laptop)
- 820×1180 (tablet)
- 390×844 (mobile)
- 360×740 (small mobile)

### Results by viewport

| Viewport | Navigation | Hero | Grids | Text | Overflow | Notable issues |
|---|---|---|---|---|---|---|
| 1920×1080 | Full desktop nav visible | Very large type, photo right | Four-column gallery | Comfortable | No panning measured | Images max 1400px display slightly soft at this width |
| 1440×900 | Full nav | Strong composition | Intended multi-column layouts | Comfortable | No panning | Homepage very long; footer correct |
| 1280×800 | Full nav | Slightly tighter type | Layouts hold | Comfortable | No panning | No new issues |
| 820×1180 | Hamburger menu | Photo and stats compete | Two-column sections collapse as intended | Mostly good | No panning | Hero numeric rail overlaps photo at this width |
| 390×844 | Full-screen menu | Recomposed successfully | Single column/masonry two columns | Good, but small labels remain ~11px | No panning | **Footer word breaks mid-word**; gallery captions tiny |
| 360×740 | Full-screen menu | Still usable | Two-column gallery is tight | Good | No panning | Footer break confirmed; some inline links 22px tall, below 24px guidance |

### What works well

- No horizontal panning was measured on any tested route at any tested viewport.
- Mobile menu is full-screen, legible, and visually strong.
- Hero, collage, timeline, stats, admissions steps, and footer grids are recomposed rather than merely scaled.
- Reduced-motion CSS disables CSS animation and Framer Motion respects `MotionConfig reducedMotion="user"`.

### What needs attention

1. Footer word wrapping at ≤390px (confirmed).
2. Hero statistic/photo overlap around 820px.
3. Small footer and inline text links measured 18–22px high, below the 24px target-size guidance.
4. Very small editorial labels (11px) remain on mobile; contrast of the orange variant is also low.
5. Desktop-only hover thumbnails in Academics do not translate to touch.

---

## 8. Functionality Audit

| Element | Location | Expected | Actual | Status | Problem |
|---|---|---|---|---|---|
| Desktop nav links | Header | Route to each section | Worked; `/academics` tested directly | PASS | None |
| Mobile menu open | Header ≤1024px | Full-screen menu opens | Worked, animated, visible | PASS | None |
| Mobile menu navigation | Menu | Click Sports opens `/sports` | Worked | PASS | None |
| Menu Escape close | Menu | Close on Escape | Closed | PARTIAL | Focus returned to `<body>`, not trigger |
| Skip link | All pages | Move focus to main content | Hash became `#main`; focus stayed on link | PARTIAL | `<main>` lacks `tabindex="-1"` |
| Scroll-to-top | Route change | Return to top | Scroll position was 0 after route change | PASS | None |
| Hero scroll cue | Home | Jump to `#discover` | Hash link present | PASS | Not separately click-tested, but native anchor target exists |
| Circular admissions CTA | Home hero/footer | Open `/admissions` | Link present and routed | PASS | None |
| Article cards | Home/News | Open detail pages | Opened correct article | PASS | None |
| Article source link | Article detail | Open external source | One source link present with safe `rel` | PASS | Not externally followed during audit |
| Accordion | Admissions | Toggle one panel at a time | First open initially; clicking second closed first | PASS | Native buttons, keyboard operable |
| Form validation | Contact | Show errors for invalid fields | Four errors displayed, `aria-invalid` set | PARTIAL | Errors not linked via `aria-describedby`; focus not moved to first invalid field |
| Form valid flow | Contact | Draft email without pretending to submit | Success panel and mailto link produced correctly | PASS | Honest no-backend notice |
| Gallery open | Gallery/Home | Lightbox opens | Opened, focus on close button | PASS | None |
| Gallery next/prev | Lightbox | Change image | ArrowRight changed 01/12 → 02/12 | PASS | Buttons work; focus is reset to close button on each change |
| Gallery Escape | Lightbox | Close and restore body scroll | Closed; overflow reset | PARTIAL | Focus not restored; Tab escapes dialog |
| Telephone link | Footer/Contact | `tel:` dial | `tel:+254724695627` present | PASS | Not dialled (no telephony) |
| Email link | Footer/Contact | `mailto:` compose | Correct address | PASS | Not sent externally |
| Map link | Contact | Open Google Maps | Correct encoded query, safe `rel` | PASS | Not externally opened during audit |
| X social link | Footer/Contact | Open verified account | `https://x.com/KerichoHigh`, safe `rel` | PASS | Not externally opened |
| "Official website" link | Footer | Open official site | Points to `https://kerichohigh.sc.ke/` | PARTIAL | Same as canonical; may be circular if deployed there |
| Download links | Admissions | Real documents only | None implemented | PASS | Correct: no fake downloads |
| Search/filters/tabs | Site | N/A | Not implemented | N/A | Not required; no misleading controls |
| Unknown route | Any | 404 page | 404 rendered with back link | PASS | SEO handling needs improvement |
| Page transitions | Route changes | Optional animated transitions | Instant route swap | N/A | Opportunity, not a defect |

No button with an empty click handler, `href="#"`, placeholder text, or fake submission was found.

---

## 9. Content Audit

### Verified content

- Founding date 15 June 1959; 11 boys; two teachers; John Bowles and Wesley Rono.
- Motto "Education for Life" / "Elimu ni Uhai"; vision "To be a seedbed of greatness"; mission and five values.
- Leadership names as published on the current official management page.
- Five academic groupings and their descriptions.
- Clubs and societies with named patrons.
- Athletics department and competition levels.
- Contact address, phone, email, office hours.
- Historical KCSE figures with dates and sources.
- No fabricated fees or deadlines.

### Content needing correction

1. **`src/data/site.ts:187`:** "The motto — Education for Life, or Elimu ni Uhai in Swahili — carries that idea in four words." Both phrases contain three words, not four.
2. **`src/data/site.ts:83`:** "routines of boarding life, discipline and worship take root" is an inference, not documented in `RESEARCH.md`.
3. **`src/data/site.ts:88`:** "The school becomes a regional force in secondary education" is not sourced.
4. **`src/data/site.ts:98`:** "Alumni serve across Kenya in science, public service, law and leadership" includes "law", which is not supported by the listed alumni roles.

### Unverified but disclosed content

- Green Bisons nickname (`RESEARCH.md` UNCONFIRMED; used with disclosure).
- Alumni list (`RESEARCH.md` UNCONFIRMED/CONFLICTING; source note on site).
- CBC C2 cluster and KEMIS placement language (directory-sourced; disclosed on Academics/Admissions).
- KCSE figures are from third-party publications, not the school; dates and sources are shown.

### Outdated/conflicting information

- Current principal conflict: older sources name Dr Daniel Chelule; current official page names Mr Richard Mibei. The site correctly uses the more recent official listing and explains the conflict on About.
- Older phone/email/domain from directories are not used. Good.
- "58 years since inception" language from the old website is not repeated as current. Good.

### Missing content

- No current admissions documents or fee schedule, correctly omitted.
- No current news feed or dated future events, honestly handled.
- No detailed subject-by-grade curriculum table, but current sources do not verify one.
- No school history photographs; none were publicly accessible.

### Repeated content

- "Your place is waiting" appears on the homepage Admissions section and the Admissions page.
- "Beyond the gate" appears on the homepage Alumni section and the Alumni page.
- "A seedbed of greatness" is repeated as a central brand idea, which is intentional.
- KCSE figures are repeated across homepage, News, and article pages, which is reasonable but gives the small news archive a results-heavy bias.

---

## 10. Image and Asset Audit

### Asset totals

- 27 JPEGs in `public/images`, total **6,216,783 bytes** (~6.2 MB).
- 11 WOFF2 files in `public/fonts`, total **~392 KB**.
- All images are 1200–1400px wide; no `srcset` or modern WebP/AVIF variants.

### Major image inventory and usage

| Image | Uses | Where | Assessment |
|---|---:|---|---|
| `hero-students.jpg` | 4 | Hero, About, OG metadata, Gallery | Strong visual; repeated across key pages; 198 KB |
| `students-uniform-group.jpg` | 1 | Homepage intro | Good composition |
| `boys-writing.jpg` | 3 | Values, History, Gallery | Effective monochrome editorial image |
| `assembly.jpg` | 4 | Student life, Departments data, Gallery | Good, but labelled as if real school assembly |
| `athletics-start.jpg` | 3 | Sports hero/background, Gallery | Strong, generic; displayed at 1440px from a 1400px source |
| `exam-hall.jpg` | 2 | News/feature article, Gallery | Relevant, generic |
| `classroom-lecture.jpg` | 3 | Departments data, Student Life, Academics | Relevant, generic |
| `classroom-smiling.jpg` | 3 | Student life, Departments data, Gallery | Relevant, generic |
| `tea-highlands.jpg` | 2 | Article, Gallery | Good regional context, not school property |
| `students-laughing.jpg` | 3 | Student life, Gallery | Good human image |
| `teacher-class.jpg` | 2 | Departments data, Gallery | Relevant, generic |
| `runners-sunset.jpg` | 2 | Sports page, Gallery | Strong editorial sports image |

### Unused assets

Six images are present in `public/images` but not referenced anywhere in `src` or `index.html`:

- `classroom-zambia.jpg`
- `corridor-runners.jpg`
- `cycling.jpg`
- `lecture-hall.jpg`
- `tea-farmhouses.jpg`
- `tea-fields.jpg`

These total **1,655,223 bytes** (~1.65 MB) and are copied into `dist`.

### Broken images and loading

- No failed image requests were observed.
- On a full desktop scroll, all 24 homepage images completed with non-zero natural width.
- On mobile, several lazy images were still in progress at measurement time; this is lazy-loading behavior, not a broken asset.
- The hero image is eagerly loaded and is the only above-fold image on the homepage.

### Authenticity and misrepresentation risk

No photograph on the site is documented as depicting Kericho High School. This is disclosed in the footer (`IMAGE_DISCLOSURE`, `src/data/site.ts:235-236`) and in some page body copy, but not consistently at the point of use. Captions such as "Assembly", "In class", "The work", and "Brotherhood", paired with real-looking student images, create a strong impression of authenticity. This is the single most important content/ethics risk in the asset strategy.

### Optimization

- No responsive `srcset`/`sizes`.
- No WebP/AVIF.
- Some images are displayed larger than their native width at large desktop sizes.
- Six fonts are loaded on the homepage; five Archivo weights appear to be duplicate-size variable font files under different names.
- `index.html:15` preconnects to `fonts.gstatic.com` even though fonts are self-hosted.

---

## 11. Animation Audit

### Implemented motion

1. **Hero entrance** (`Hero.tsx`): staggered type and photo entrance, 0.7–1.1s durations, easing `[0.22, 1, 0.36, 1]`.
2. **Scroll reveals** (`Reveal.tsx`): reusable `whileInView`, `once: true`, 0.75s, 30px upward movement. Used throughout homepage and secondary pages.
3. **Mobile menu** (`Header.tsx`): clip-path reveal, 0.45s, staggered links.
4. **Lightbox** (`GalleryGrid.tsx`): opacity fade.
5. **CSS hover transitions** on buttons, department names, gallery images, nav underlines.
6. **CSS keyframes**: infinite `marquee` (28s) and `nudge` on the scroll arrow. The `.marquee` CSS exists but is not used in any component.

### Assessment

Motion is restrained and purposeful. Hero animation enhances the campaign feel without blocking content. Scroll reveals are consistent and use a single shared component. Durations are reasonable; no scroll hijacking was found.

### Accessibility

- `MotionConfig reducedMotion="user"` is correctly set in `main.tsx`.
- `responsive.css` has a `prefers-reduced-motion: reduce` block disabling CSS animations and transitions.
- Hero content remains in the DOM and is not dependent on animation completion for access.

### Issues

- Infinite `nudge` animation continues indefinitely; minor, but it can be distracting and serves little purpose after the user has understood the scroll cue.
- Unused `.marquee` CSS adds dead code.
- Lightbox fade has no focus transition, so motion ends before a keyboard user's focus context is resolved.

---

## 12. Technical Audit

### Architecture

Strengths: clear separation of pages, sections, components, styles, and data. Centralized content makes maintenance easier. Route definitions are explicit. No backend coupling.

Weaknesses: `Reveal` and `PageIntro` are used so widely that many sections share the same motion behavior; acceptable, but it contributes to visual similarity. There is no route-level code splitting.

### React

- No React errors or key warnings were observed in console.
- `useEffect` cleanup is present for scroll, menu, and lightbox listeners.
- No unnecessary global state; all state is local (`useState` in Header, GalleryGrid, EnquiryForm, Admissions).
- `autoFocus` on the mobile close button works, but focus is not managed holistically.
- Body `overflow` is directly manipulated in two components; if both overlay states could coexist, cleanup could conflict. No current path opens both simultaneously.

### TypeScript

- `strict: true` with no unused locals/parameters.
- Typecheck passes.
- No `any` was found in source.
- `GALLERY` items include a `span` property that is not used by gallery components (minor dead data).

### CSS

- Six stylesheets with clear responsibilities.
- Tokens are used for palette, type, spacing, layout, and motion.
- Almost no duplicate selectors across files.
- Responsive logic centralized in `responsive.css`.
- Around 75 inline `style={{...}}` usages across TSX files; this weakens the "custom CSS design system" purity and makes override/theme work harder.
- `.marquee` CSS is unused.
- `contain: paint` is applied broadly to sections with absolute decorations; effective but should be documented.

### Dependencies

All dependencies are used. No test runner, lint config, or formatter config exists. React Router emits two v7 future-flag warnings in the console (not errors).

### Assets

Assets are local and load reliably. Fonts are self-hosted but duplicated by weight. Images are large but not broken.

### Errors observed

- Console: two React Router future-flag warnings (repeated across navigations).
- No page errors.
- No failed requests.
- No broken routes.

---

## 13. Performance Audit

### Actual measurements

Measured with Playwright against a local production `vite preview` build at 127.0.0.1:4173, 1440×900, no network throttling:

| Metric | Value |
|---|---|
| TTFB / responseStart | 10 ms |
| DOMContentLoaded | 119 ms |
| Load | 119 ms |
| First paint | 56 ms |
| First Contentful Paint | 384 ms |
| Layout shift (PerformanceObserver, 1.5s) | 0.0008 |
| Initial resource requests | 12 |
| Initial transferred/body bytes (uncompressed) | ~1,010,409 bytes |
| JS | 364,624 bytes raw (~112 KB gzip in build output) |
| CSS | 56,842 bytes raw (~10.5 KB gzip) |
| Images initially loaded | 2, ~350 KB |
| Fonts initially loaded | 7 files, ~238 KB |

Production build output:

- `dist/index.html` — 1.29 kB
- CSS — 56.84 kB / 10.49 kB gzip
- JS — 364.62 kB / 111.86 kB gzip

Lighthouse was run in the in-app browser on the homepage. It returned scores for **accessibility 0.96**, **best practices 1.00**, **SEO 1.00**. It did **not** return a performance score in this configuration, so no Lighthouse performance score is claimed.

### Estimated/observed concerns

- No throttled or field performance data was collected; local numbers should not be treated as real-world user timings.
- 7 font files for 3 families is avoidable; self-hosted variable files could reduce requests and bytes.
- No responsive images: a 1400px source is used even for small gallery tiles and mobile photos.
- No WebP/AVIF conversion.
- 1.65 MB of unused image assets ship in `dist`.
- Framer Motion adds ~112 KB gzip JS budget; acceptable for the design but could be trimmed with route-level splitting.
- All homepage images are stacked in one long document; lazy loading mitigates initial load, but DOM/article columns are still created.

### Verdict

Local performance is good: FCP 384ms, near-zero CLS, small gzipped CSS/JS. The main performance debt is asset format/duplication and lack of responsive image delivery.

---

## 14. Accessibility Audit

### Confirmed findings

 axe-core scans on `/`, `/admissions`, `/contact`, `/gallery`; Lighthouse on `/`.

| Issue | Severity | Evidence |
|---|---|---|
| Color contrast: orange #FF5A36 on green #164E36 = 3.1:1 for 11px bold text | Serious | axe home hero label |
| Color contrast: orange on #0F3526 = 4.34:1 for 11px footer headings | Serious | axe on all four scanned pages |
| Color contrast: orange on cream #F3EFE5 = 2.7:1 for large page index | Serious | axe `/gallery`, `/contact` |
| Brand link accessible name "Kericho High School — home" does not contain visible text "Kericho High" | Serious | axe label-content-name-mismatch on all scanned pages |
| Lightbox focus escapes to background after two Tab presses | Serious (manual) | Keyboard test on `/gallery` |
| Lightbox does not restore focus after Escape | Moderate (manual) | Keyboard test |
| Mobile menu does not restore focus to trigger after Escape | Moderate (manual) | Focus landed on `<body>` |
| Skip link changes hash but focus remains on link | Moderate | `<main id="main">` has no `tabindex="-1"` |
| Form errors lack `aria-describedby` and no live announcement | Moderate | `EnquiryForm.tsx:62-80` |
| Heading order h1 → h3 on Gallery/404/article next-story | Moderate | axe `/gallery`, route heading dumps |
| Gallery images repeat caption text in alt | Minor | axe 8 nodes home, 12 nodes gallery |
| Footer and inline text links measured 18–22px high | Minor/moderate | viewport target-size scan |
| Small 11px editorial labels on mobile | Minor | visual review |

### What works well

- One `<h1>` per page.
- Semantic landmarks: header, nav, main, footer present on all pages.
- Native buttons for menu, accordion, gallery controls, and form submit.
- Visible `:focus-visible` outline in base CSS.
- Alt text is present on meaningful images; decorative images use `alt=""`.
- Reduced motion is supported in both CSS and Framer Motion.
- Form labels are correctly associated with inputs.
- External links opened with `target="_blank"` all include `rel="noreferrer noopener"`.

### Verdict

Accessibility is better than average for a visually experimental site, but not compliant. Lighthouse's 0.96 score hides manual issues (dialog focus, skip-link focus, form error association) and the contrast failures must be resolved.

---

## 15. SEO Audit

### Implemented correctly

- Unique `<title>`, meta description, canonical, and Open Graph title/description/URL/image per route via `Seo.tsx`.
- `<html lang="en">`, viewport meta, theme color.
- Semantic headings and one h1 per page.
- `robots.txt` allows all and references sitemap.
- `sitemap.xml` lists 13 routes.
- Descriptive internal links and article source links.
- Image alt text present.

### Issues

1. **Canonical is JavaScript-managed.** `index.html:13` has a static canonical to `/` for every URL until React runs. Non-JS or early crawlers can see the wrong canonical.
2. **Sitemap is incomplete.** It omits all three article URLs: `/news/2023-kcse-university-entry`, `/news/2023-kcse-county-table`, `/news/education-for-life`.
3. **No structured data.** No `School` or `Article` JSON-LD was found.
4. **No Twitter/X card metadata** beyond Open Graph.
5. **404 page gets a canonical to itself and no `noindex`.** Should not be indexed.
6. **Article `og:type` is set to `article` but no article published-time/author metadata** is provided.
7. **Domain risk.** Canonical and sitemap use `https://kerichohigh.sc.ke`, which did not resolve during research. If deployed elsewhere, all canonicals and sitemap URLs will be wrong.
8. **`og:image` uses a stock image** that does not depict the school; sharing value is good, accuracy is questionable.
9. **Unused font preconnect** to `fonts.gstatic.com` in `index.html:15`.

---

## 16. Security and Privacy Audit

### Findings

- No secrets, API keys, tokens, passwords, or environment-variable references were found in source or config.
- No `innerHTML`, `dangerouslySetInnerHTML`, or `eval()` usage.
- No backend submission, analytics script, tracking pixel, cookie use, or third-party runtime script was found.
- The contact form explicitly does not send data to a server; it drafts a mailto using `encodeURIComponent`. This is privacy-friendly and honest.
- All `target="_blank"` links use `rel="noreferrer noopener"`.
- External URLs are static constants from `SCHOOL` or article data; no user input is injected into external navigation except the mailto body, which is encoded.
- No suspicious dependency was identified.

### Risks / minor concerns

- The "Official website" link points to the same domain used for canonical URLs; if this site is deployed at that domain, the link is circular rather than pointing to a separate legacy source.
- No Content Security Policy or security headers are configured; for a static SPA this is a deployment-level concern, not an app-code defect.
- No privacy policy, but no personal data is collected or stored.

No credential value is reproduced in this report because none was found.

---

## 17. Build and Testing Results

| Check | Status | Details |
|---|---|---|
| Typecheck | PASS | `npm run typecheck` → `tsc -b --pretty`, no output/errors |
| Lint | NOT CONFIGURED | No ESLint/TSLint config or lint script in `package.json` |
| Tests | NOT CONFIGURED | No test runner, test files, or test script found |
| Production build | PASS | `npm run build` succeeded: 1972 modules, CSS 56.84 kB (10.49 kB gzip), JS 364.62 kB (111.86 kB gzip), built in 3.50s |
| Browser testing | PASS with caveats | All 16 routes, 6 viewports, desktop/mobile/tablet screenshots, navigation, menu, accordion, form, gallery, article flow, axe, and Lighthouse tested. No runtime errors or failed requests. Manual focus defects recorded. |
| Lighthouse | PARTIAL | Accessibility 0.96, Best Practices 1.00, SEO 1.00; no performance score in this browser-tool configuration |
| Git status | N/A | Directory is not a Git repository |

---

## 18. Issues Ranked by Severity

### CRITICAL

No critical failure was found. Core routing, navigation, build, and primary interactions work.

### HIGH

| ID | Severity | Page/area | Problem | Why it matters | Recommended solution |
|---|---|---|---|---|---|
| H1 | High | Footer, all pages | At ≤390px, "KERICHO" breaks as "KERICH / O High." | Visible on every page; makes the brand look broken | Use explicit line break or fit-to-width font sizing; avoid `overflow-wrap: anywhere` mid-word |
| H2 | High | Hero, footer, page intros | Orange text fails contrast: 3.1:1, 4.34:1, 2.7:1 | Users with low vision cannot reliably read labels/headings; axe serious violations | Adjust the foreground token for small text or increase size/weight per context |
| H3 | High | All image-heavy sections | Generic stock photos can be read as authentic school photography | Ethical and trust risk for students, parents, and alumni | Add inline "Illustrative image" labels at point of use, not only footer |
| H4 | High | Menu, lightbox, skip link | Dialogs do not trap/restore focus; skip link does not move focus; lightbox focus escapes to background | Keyboard and screen-reader users can be stranded or read background content | Add focus trap, focus restoration, `tabindex="-1"` on `<main>` |
| H5 | High | `/events` | Page is orphaned; no internal link found | A requested page is effectively undiscoverable | Link it from News, footer, or navigation |
| H6 | High | Global brand link | Accessible name does not include visible "Kericho High" text | axe serious label-content-name mismatch; voice-control users may fail to target it | Make the accessible name include the visible words |

### MEDIUM

| ID | Severity | Area | Problem | Why it matters | Recommended solution |
|---|---|---|---|---|---|
| M1 | Medium | Article "Education for Life" | Claims the motto is "four words" when both versions have three | Factual/editorial error | Correct the sentence |
| M2 | Medium | History content | Several inferred claims not in research | Undermines the otherwise careful sourcing | Remove or source them |
| M3 | Medium | Sports | Prominent "Green Bisons" identity is UNCONFIRMED | Risk of presenting a directory nickname as official branding | Demote visually or mark unconfirmed in hero |
| M4 | Medium | Secondary pages | Repeated `PageIntro` pattern across 11 pages | Site feels template-like below the strong homepage | Create 2–3 alternative page-opening compositions |
| M5 | Medium | SEO | Missing article URLs in sitemap, no JSON-LD, JS-only canonical, 404 canonical/noindex | Reduces crawl clarity and rich-result eligibility | Add static per-route metadata/structured data and fix sitemap/404 |
| M6 | Medium | Performance | No srcset/WebP, 7 font files, 1.65 MB unused images | Avoidable bandwidth and duplicate font requests | Generate responsive WebP/AVIF, consolidate variable fonts, delete unused images |
| M7 | Medium | Form | Errors not programmatically associated or focused | Screen-reader users may not know what failed | Add `aria-describedby`, error live region, focus first invalid field |
| M8 | Medium | Hero at ~820px | Numeric rail overlaps photo | Readability issue at tablet width | Adjust breakpoint/position |
| M9 | Medium | Home | ~17,000px linear homepage | Users must scroll a long distance to reach later sections | Add section jump navigation or sticky mini-index |
| M10 | Medium | Headings | h1 → h3 jumps on Gallery/404/article next story | Heading hierarchy violation | Use h2 or non-heading elements appropriately |
| M11 | Medium | Academics | Hover image previews unavailable on touch | Mobile gets a weaker experience | Provide a mobile image alternative |

### LOW

| ID | Severity | Area | Problem | Recommended solution |
|---|---|---|---|---|
| L1 | Low | Console | React Router v7 future-flag warnings | Add future flags to BrowserRouter when upgrading is planned |
| L2 | Low | CSS | Unused `.marquee` CSS | Remove dead code |
| L3 | Low | `index.html` | Unused `fonts.gstatic.com` preconnect | Remove |
| L4 | Low | Gallery | Alt text duplicates visible captions | Use `alt=""` in button-wrapped images |
| L5 | Low | Typography extraction | `<br>`-separated headings concatenate in text extraction | Add spaces/newlines where text is extracted |
| L6 | Low | Motion | Infinite scroll-arrow nudge | Stop after first interaction or remove |
| L7 | Low | Maintainability | ~75 inline style usages | Move to CSS classes/tokens |
| L8 | Low | Hero/news | Repeated slogans across home and inner pages | Vary where appropriate |

---

## 19. Recommended Improvement Roadmap

### Phase 1 — Critical fixes

There are no critical functional failures. Start with the high-severity issues:

1. Fix the mobile footer word break (H1).
2. Resolve the confirmed contrast failures without changing the locked palette intent (H2).
3. Add dialog focus traps, focus restoration, and focusable `<main>` for skip link (H4).
4. Add inline illustrative-image labels at the point of photo use (H3).
5. Fix the brand link accessible name (H6).
6. Add an internal link to `/events` (H5).

### Phase 2 — Major improvements

1. Correct editorial inaccuracies and unsourced history claims (M1, M2).
2. Reposition or label the Green Bisons motif (M3).
3. Improve secondary-page composition variety (M4).
4. Fix SEO: sitemap article URLs, static/per-route metadata, JSON-LD, 404 noindex, remove unused preconnect (M5, L3).
5. Improve form error accessibility (M7).
6. Tune tablet hero overlap (M8).

### Phase 3 — Refinement

1. Add responsive image sizes and modern formats; consolidate fonts; remove unused assets (M6).
2. Introduce a homepage section index or jump navigation (M9).
3. Fix heading order and redundant alt text (M10, L4).
4. Provide mobile alternatives to hover previews (M11).
5. Clean unused CSS, handle React Router warnings, remove infinite nudge (L1, L2, L6).
6. Reduce inline styles and document the design tokens more explicitly (L7).

### Phase 4 — Optional enhancements

1. Route-level code splitting.
2. Page transition animations with reduced-motion support.
3. A real news CMS or structured local content pipeline once the school supplies verified articles.
4. Authentic school photography, replacing all illustrative stock where possible.
5. Deployment-level security headers and a privacy statement if a real form backend is added later.

---

## 20. Overall Assessment

| Category | Score /10 | Justification |
|---|---:|---|
| Overall website | **7.4** | Complete and visually ambitious, with several high-severity polish/accessibility/authenticity issues |
| Visual design | **8.2** | Hompage is genuinely distinctive and uses the reference well; secondary pages are more uniform; footer break hurts |
| UX | **7.5** | Clear flows and honest content; long homepage, orphan Events page, and dialog focus issues reduce score |
| Functionality | **8.5** | Nearly every tested interaction works; form is honestly frontend-only; no dead controls found |
| Responsive | **7.6** | Strong recomposition and no horizontal scroll, but footer word break and tablet overlap |
| Technical quality | **7.8** | Clean build, strict TS, good component/data structure; inline styles, unused assets, no tests/lint |
| Content quality | **7.7** | Carefully sourced and transparent, but a few factual/inference errors and unverified prominent claims |
| Accessibility | **6.8** | Good semantics and reduced-motion support; confirmed contrast failures and focus-management gaps |
| Performance | **7.5** | Excellent local FCP/CLS and small gzip bundles; media/font optimization incomplete |

### Final judgment

The project is a strong, substantial implementation rather than a mockup. It achieves the brief's visual ambition on the homepage and maintains a coherent identity across the site. It should not yet be considered production-complete: the mobile footer defect, contrast failures, dialog focus behavior, stock-photo labeling, and hidden Events page need attention first.

**Do not treat this audit as permission to deploy as-is.** Address the Phase 1 items, then re-run the same checks.

---

## Appendix — Evidence locations

Audit artifacts were written outside the project to avoid modifying it:

- `/tmp/opencode/audit-report.json` — route metadata, viewport scan, interactions, axe results, image states
- `/tmp/opencode/audit-shots/` — route and viewport screenshots
- `/tmp/opencode/audit-sections/` — homepage section contact sheets, page tops, menu, mobile footer
- `/tmp/opencode/perf-prod.json` — production-preview network/timing measurements
- `/tmp/opencode/khs-dev.log`, `/tmp/opencode/khs-preview.log` — server logs

All audit commands were read-only with respect to project source. `npm run typecheck` and `npm run build` were permitted checks; `dist/` and `tsconfig.tsbuildinfo` were generated by the build as part of normal project verification, not by editing source.

---

## 21. Post-audit remediation status — 2 December 2026

The scores and findings in sections 1–20 describe the **originally audited state**. After the audit, deployment changes were made, followed by two rounds of issue fixes. This section records the current status of the working tree. Nothing in this section was committed, pushed, or deployed.

### 21.1 Issues fixed

| Issue ID | Issue | Current status | Fix summary |
|---|---|---|---|
| H1 | Footer word wrapping at mobile widths | FIXED | Explicit word span, no mid-word wrapping, mobile line break; verified at 320/360/390px and up to 1440px |
| H2 | Orange text contrast failures | FIXED | Small orange text on green/cream changed to cream/green/black; decorative orange fields retained; axe contrast violations now 0 on all 17 routes |
| H3 | Stock-photo authenticity | FIXED | Visible `IllustrativeNote` component added in hero and image-heavy sections/pages; 7 visible notes on homepage |
| H4 | Lightbox and mobile-menu focus | FIXED for dialogs; partial overall | Shared `useDialogFocus` hook traps Tab, closes on Escape and restores focus; skip-link focus remains unresolved (see 21.2) |
| H5 | Orphaned `/events` | FIXED | Visible footer link and News noticeboard link added; click navigates to `#/events` |
| H6 | Brand link accessible name | FIXED | Visible name now "Kericho High School"; `aria-label` includes the full visible text; axe label-name mismatch resolved |
| M6 | Image/font performance | FIXED | 6 unused images removed; WebP + 640px JPEG variants added with `srcset`/`sizes`; 11 duplicate font files consolidated to 4 variable-font files |
| NEW | Mobile `/sports` horizontal overflow | FIXED | `.two-col` becomes one column at ≤700px; no panning at 320/360/390px |
| NEW | Hero text readability on photographic background | FIXED | Added semi-transparent gradient scrim behind `hero__note` and `hero__scroll`; `em` colors in section titles changed from var(--green/orange/cream) to var(--black) for sufficient contrast on gradient backgrounds; `.circle-cta` now has polished soft-shadow treatment on hover |
| NEW | Restrained background depth across homepage | FIXED | Added linear/radial gradients to sections (intro/academics/greatness/news use tonal depth; life/alumni/final-cta/home-gallery use section-specific backgrounds) |

### 21.2 Remaining known issues

These were identified in the original audit and were not part of the two fix rounds:

| Original ID | Remaining issue | Severity |
|---|---|---|
| H4 (partial) | Skip link changes the hash but does not move keyboard focus into `<main>` | High |
| M7 | Form errors are not linked with `aria-describedby`, no live announcement, first invalid field not focused | Medium |
| M1/M2 | A few editorial inaccuracies/unsourced inferences remain (e.g. “four words”, “regional force”, “law”) | Medium |
| M3 | “Green Bisons” remains a prominent but UNCONFIRMED nickname | Medium |
| M4 | Secondary pages still share the same `PageIntro` composition | Medium |
| M5 | No structured data; 404 still gets a canonical and no `noindex`; canonical is JS-managed | Medium |
| M10 | Heading-order jump (h1 → h3) on Gallery/404/article “Next story” and footer headings | Medium |
| L4 | Gallery image alt text still duplicates visible captions (full axe: 12 minor nodes) | Low |
| L1/L2/L6/L7 | React Router future-flag warnings, unused `.marquee` CSS, infinite scroll-arrow nudge, ~75 inline style usages | Low |

A full axe-core scan (all rules, not only WCAG tags) on `/gallery` still reports `heading-order` (1 node) and `image-redundant-alt` (12 nodes). The WCAG-tagged scans report zero violations.

### 21.3 Verification performed after the fixes

**Commands run**

- `git status --short` and `git log --oneline -3` — confirmed pre-existing changes preserved; no new commits
- `npm run typecheck` — **PASS**
- `npm run build` — **PASS** (CSS 57.07 kB / 10.74 kB gzip; JS 367.30 kB / 112.88 kB gzip)
- `node /tmp/opencode/axe-after.cjs` — WCAG-tagged axe scan on 17 routes: **0 violations on every route**
- `node /tmp/opencode/verify-final.cjs` — combined Playwright regression script
- Lighthouse via in-app browser on the homepage

**Actual results**

| Check | Result |
|---|---|
| `/sports` at 320px | `panned: 0`, `scrollWidth: 320`, `innerWidth: 320` |
| `/sports` at 360px | `panned: 0`, `scrollWidth: 360`, `innerWidth: 360` |
| `/sports` at 390px | `panned: 0`, `scrollWidth: 390`, `innerWidth: 390` |
| Brand link, desktop | `aria-label: "Kericho High School Education for Life — home"`; visible text "KERICHO HIGH SCHOOL EDUCATION FOR LIFE"; no overlap with nav/CTA |
| Brand link, 320/390px | Visible text "KERICHO HIGH SCHOOL"; name contains it; no menu overlap; no panning |
| axe at 1440 / 820 / 390px on homepage | `[]` violations at each width |
| Lighthouse homepage | Accessibility **1.0**, Best Practices **1.0**, SEO **1.0**, no failures |
| Footer 320/360/390px | Giant word height equals one line height; no mid-word break |
| Mobile menu | Tab stays inside; Escape closes; focus returns to `.menu-button` |
| Lightbox | Tab stays inside; Escape closes; focus returns to the opening gallery button; arrow navigation still works |
| Disclosure notes | 7 visible notes on homepage; notes present on all image-heavy pages |
| Image loading | 24 optimized `<picture>` elements on homepage; 0 broken images across 14 routes |
| Events link | Footer click navigates to `#/events`; heading "The rhythm." |
| Console/network | 0 console errors, 0 failed requests |
| Hero note/scroll readability | `hero__note` and `hero__scroll` now have scrim background; readable on photographic background at all widths |
| Section title `em` contrast | All section title `em` elements (greatness, achievements, news, life, alumni, admissions, home-gallery, final-cta) now use `color: var(--black)`; contrast ratio ≥ 8:1 against all background gradients |
| Background depth | Restrained gradients added to all homepage sections: intro uses cream→cream-dim, greatness uses orange accent, life uses green gradient, alumni uses green-deep, final-cta uses green gradient, home-gallery uses green-ink, admissions uses orange |

**Limitations:** measurements were taken against the local Vite dev server and a local production build, with no network throttling or real-device testing. The live GitHub Pages site still serves the last committed version; these fixes are local working-tree changes only.
