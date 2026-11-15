# Lounito — website design spec

Agency: Lounito, tech solutions. Slogan: "Less noise."
Language: English. Plain HTML/CSS/JS reference build; port to any stack (Next.js, Astro, WordPress…) keeping the same look.

## Colors
| Role | Name | Hex |
|---|---|---|
| Brand (buttons, accents) | Coral | #FF6B4A |
| Dark text and backgrounds | Blue-black | #111827 |
| Main background | White | #FFFFFF |
| Soft background (alternate sections, cards) | Cream | #FFF8F0 |
| Secondary text | Gray | #6B7280 |
| Borders, dividers | Light gray | #E5E7EB |
| Dark-mode surfaces | Dark gray | #1F2937 |
| Small text and links on white | Dark coral | #C8401F |

Contrast rules: coral buttons use DARK text (#111827), never white. Coral text on light backgrounds uses #C8401F. On dark backgrounds, coral #FF6B4A text is fine.

## Typography
- Headings and numerals: Fraunces (500/600, italic 500), Georgia fallback. Echoes the serif logo wordmark.
- Body and UI: Inter (400/500/600).
- H1 up to 68px, H2 up to 44px, H3 24px, body 16-19px, line-height 1.6.
- Eyebrow labels: 13px, 600, uppercase, 0.12em tracking, #C8401F.

## Layout
- Max width 1440px, side padding 64px (fluid down to 20px on mobile).
- Section vertical padding 96px (fluid down to 56px).
- Cards: radius 20px, 1px #E5E7EB border, 32px padding. Pill buttons (radius 999px, min-height 44-52px).
- Mobile: all grids collapse with auto-fit, header wraps.

## Page structure
1. Loading intro (see below)
2. Header: light logo (64px tall), nav (Services, Method, Work), coral "Book a call"
3. Hero: H1 "Technology that works. Less noise.", intro paragraph, two buttons, dark dashboard mockup made of CSS shapes
4. Services (cream): 6 cards with line icons (custom software, web and mobile apps, cloud and DevOps, automation and AI, data and dashboards, support)
5. Method: 4 numbered steps (Listen, Design, Build, Run) — numbering is real because it is a sequence
6. Work (cream): 3 case-study cards. PLACEHOLDERS: replace [PROJECT IMAGE], [CLIENT · SECTOR], titles, results
7. Contact CTA (dark): "Have a project in mind? Let's cut the noise." + button. PLACEHOLDER: email in the mailto link
8. Footer (dark): dark logo + copyright

## Loading intro (plays once per page load, 6s)
Full-screen #111827 overlay with the dark logo centered.
- 0-2.1s: coral progress bar fills (280px track) with a "Loading" label; both fade out by 2.5s
- 2.5-4s: a coral cursor (the pointer from the logo) glides in from the bottom right along a gentle curve to the "lounito" wordmark
- ~4.3s: cursor presses (scale 0.8), logo dips, a coral ring ripples out from the click
- 4.7-5.4s: overlay fades out, revealing the homepage
- Reduced motion: skip the intro entirely.
Implementation: CSS keyframes in styles.css; script.js computes the click target from the logo's position so it works at any viewport size.

## Assets
- assets/primaryLight.svg — logo on white (header)
- assets/primaryDark.svg — logo on #111827 (intro, footer)
Both SVGs include their own background rectangle.

## Still to do
- Real project content, client names, images
- Real contact email / form
- Favicon (use the coral pointer from the logo)
- Optional: French / Arabic versions

## Refonte novembre 2026

Langue principale : français. Identité et logos conservés ; palette inchangée. Navigation multipage, titres Fraunces, interface Inter, fond blanc et sections crème. Hero avec dashboard illustratif sans statistiques inventées ; six expertises adaptées au brief. Captures fournies étiquetées exemples à compléter. Intro de 5,4 secondes une fois par session, ignorée avec prefers-reduced-motion. Les modules natifs nécessitent HTTP. Le formulaire reste en démonstration tant qu’aucun service d’envoi n’est configuré.
