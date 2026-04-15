# Ghana National Symbols — BTEC Level 3 IT Web Project

A five-page educational website about Ghana's national symbols: the flag, coat of arms, national anthem, and national pledge. Built with semantic HTML5, modular CSS, and vanilla JavaScript.

---

## Project Structure

```
ghana-symbols/
├── index.html          Home page
├── symbols.html        National Flag & Coat of Arms
├── anthem.html         National Anthem (with audio embed placeholder)
├── pledge.html         National Pledge (with recite-along feature)
├── sources.html        Sources & References
├── README.md           This file
│
└── assets/
    ├── css/
    │   ├── global.css          Design tokens, reset, typography, media placeholders
    │   ├── layout.css          Header, nav, footer, back-to-top button
    │   ├── components.css      All shared UI: buttons, cards, hero, accordion, tables
    │   └── pages/
    │       ├── home.css        Home page specific styles
    │       ├── anthem.css      Anthem page specific styles
    │       ├── symbols.css     Symbols page specific styles
    │       └── pledge-sources.css  Pledge and Sources pages
    │
    ├── js/
    │   ├── nav.js      Mobile menu, active nav link, scroll shadow on header
    │   ├── scroll.js   Scroll-reveal animations (IntersectionObserver), back-to-top
    │   └── pledge.js   Pledge recite-along interactive feature
    │
    └── images/
        ├── logos/      ministry-logo.png, dti-logo.png
        ├── hero/       Large background images for each page hero section
        ├── symbols/    Flag photo, coat of arms, scene photos
        └── people/     Portraits of Theodosia Okoh, Philip Gbeho
```

---

## Colour System — Midnight Heritage Palette

| Token         | Hex       | Role |
|---------------|-----------|------|
| Navy          | `#0A1628` | Navbar, dark heroes, footer, dark sections |
| Heritage Gold | `#C8912A` | Primary buttons, active links, quote borders |
| Warm Gold     | `#E8B84B` | Hover states, gradient accents |
| Pale Gold     | `#FBF3E0` | Section alternates, card fills |
| Forest Green  | `#1E6B4A` | Section headings, source badges |
| Mint Mist     | `#EEF7F2` | Light green section backgrounds |
| Deep Crimson  | `#8B2020` | Accent only — hero gradient, never as bg |
| Ivory Cream   | `#F8F5F0` | Main page background |

**Why not raw flag green (#006B3F)?** The raw flag green is too saturated for large areas of a reading website. It strains the eyes. Forest Green (#1E6B4A) is the same family but deeper and more suited to headings and UI. The flag colours still appear — on the flag SVG, the flag stripe decorations, the footer stripe, and the hero heading gradient — but they are balanced by the warmer, deeper tones that make long reading comfortable.

---

## Media Needed — What to Add

Every location where real media is needed is marked with a bordered comment block in the HTML:

```
╔══════════════════════════════════════════════════════════╗
║  MEDIA REQUIRED — [TYPE]                                  ║
║  Content: [description of what image/video goes here]    ║
║  Specs:   [dimensions and format]                        ║
║  Save to: [exact file path]                              ║
╚══════════════════════════════════════════════════════════╝
```

### Complete media checklist

**Hero backgrounds (replace placeholder comments with `<img class="hero-bg" ...>`):**
- [ ] `assets/images/hero/hero-home.jpg` — Ghana Independence Square or flag against sky (1920×1080px)
- [ ] `assets/images/hero/hero-symbols.jpg` — Ghana flag or government building (1920×800px)
- [ ] `assets/images/hero/hero-anthem.jpg` — School assembly or state ceremony (1920×800px)
- [ ] `assets/images/hero/hero-pledge.jpg` — Students reciting the pledge (1920×800px)

**Section images:**
- [ ] `assets/images/hero/national-symbols-scene.jpg` — Ghanaians at national event (800×600px)
- [ ] `assets/images/hero/independence-1957.jpg` — Archival 1957 independence photo (800×600px)
- [ ] `assets/images/hero/school-assembly.jpg` — Full-width school assembly (1600×700px)
- [ ] `assets/images/symbols/ghana-flag-photo.jpg` — Real flag photograph (700×520px)
- [ ] `assets/images/symbols/coat-of-arms.png` — Official Coat of Arms (600×700px, PNG preferred)
- [ ] `assets/images/symbols/constitution-scene.jpg` — Constitution document or civic setting

**Portraits:**
- [ ] `assets/images/people/theodosia-okoh.jpg` — Flag designer portrait (400×500px)
- [ ] `assets/images/people/philip-gbeho.jpg` — Anthem composer portrait (400×500px)

**Symbol card images:**
- [ ] `assets/images/symbols/ghana-flag.jpg` — Flag for home page card
- [ ] `assets/images/symbols/anthem-scene.jpg` — Anthem scene for home page card
- [ ] `assets/images/symbols/pledge-scene.jpg` — Pledge scene for home page card

**YouTube embeds (anthem.html):**
- [ ] Main anthem embed: Search "God Bless Our Homeland Ghana official" on YouTube
- [ ] International sports moment: Search "Ghana national anthem Olympics" or "Ghana AFCON anthem"
- Replace the `.mp mp-video` placeholder divs with `<div class="video-wrapper"><iframe ...></iframe></div>`

**Logos:**
- [ ] `assets/images/logos/ministry-logo.png` — Ministry of Information logo
- [ ] `assets/images/logos/dti-logo.png` — DTI logo

---

## JavaScript Features

### nav.js
- **Mobile menu**: Toggle open/close with hamburger button
- **Close on link click**: Menu closes automatically when a nav link is tapped
- **Close on outside click**: Clicking anywhere outside closes the menu
- **Close on Escape key**: Keyboard accessible
- **Active nav link**: Reads the current page filename and adds `.active` class + `aria-current="page"` to the matching nav link automatically — works on all pages without any manual changes
- **Header scroll shadow**: Adds `.scrolled` class to header once user scrolls past 20px, triggering a deeper box shadow

### scroll.js
- **Scroll reveal animations**: Uses `IntersectionObserver` to watch all `.reveal` elements and add `.visible` when they enter the viewport — triggering the fade-in + slide-up CSS transition
- **Staggered delays**: `.d1` through `.d4` classes add 0.1s–0.4s delays for card groups to animate in sequence
- **Graceful fallback**: If `IntersectionObserver` is not supported, all elements are made visible immediately
- **Back-to-top button**: Appears after scrolling 320px, smooth-scrolls to top on click, moves focus to the first heading for screen-reader accessibility

### pledge.js
- **Recite-along feature**: The "Recite Along" button on the pledge page highlights each of the 5 pledge lines one at a time, 4 seconds per line
- **Progress dots**: Five dots below the button fill as each line is completed
- **Status text**: Accessible live region announces the current line number and text
- **Stop/restart**: Clicking the button while running stops it; once finished, button changes to "Recite Again"
- **Keyboard accessibility**: Enter and Space keys trigger the button

---

## Sources

- Ghana High Commission Canberra: canberra.mfa.gov.gh
- Ghana Embassy Washington DC: washington.mfa.gov.gh
- Ghana Embassy Doha: doha.mfa.gov.gh
- NCCE: nccegh.org
- 1992 Constitution: lawsghana.com
- AWARE Women Artists Archive: awarewomenartists.com
- Wikipedia: Theodosia Okoh, Philip Gbeho, God Bless Our Homeland Ghana, National Pledge of Ghana

---

## Deployment — GitHub Pages (Free)

1. Create a GitHub account at github.com
2. Create a new repository named `ghana-symbols`
3. Upload all files (maintain the folder structure)
4. Go to Settings → Pages → Source: Deploy from branch → main → Save
5. Your site will be live at `https://[your-username].github.io/ghana-symbols/`

---

© 2026 Ghana Symbols Project · BTEC Level 3 IT
# Ghana-symbols
