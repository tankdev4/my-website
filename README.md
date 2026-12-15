# my-website (`devang.tank`)

Responsive portfolio website for **Devang Tank — Product & UI/UX Designer** (Vadodara, India), rebuilt as a zero-dependency static site (`HTML5`, `CSS3`, vanilla `ES6+`) from the public details fetched from `https://01a27925-3353-7353-8541-2366503162d0.arena.site/` and public `tankdev4` GitHub repositories.

## Structure

```text
.
├── index.html                    # Semantic shell, SEO/OG metadata, header & footer
├── assets/
│   ├── css/styles.css            # Design tokens, editorial layout grid, responsive & print styles
│   ├── js/main.js                # Hash router (#/, #/work, #/work/:slug, #/resume), Reel carousel, live IST clock
│   └── images/
│       ├── devang-portrait.webp  # Authentic portrait from tankdev4/Resume
│       ├── digifix-logo.svg      # Authentic DigiFix logo SVG from the source page
│       ├── digifix-hero.jpg      # Authentic DigiFix hero photo from tankdev4/digifix
│       ├── healthcare-saas.jpg   # Placeholder studio mockup — swap with original Figma screenshot
│       ├── carepulse.jpg         # Placeholder studio mockup — swap with original screenshot
│       └── robotics-industrial.jpg # Placeholder studio mockup — swap with original screenshot
├── .editorconfig
└── .gitignore
```

## Local Preview

No build step required. Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Notes on Assets & Data

- **Authentic assets pulled from your public GitHub repos/source page:** portrait (`tankdev4/Resume`), DigiFix logo SVG, and DigiFix electrician hero photograph (`tankdev4/digifix`).
- **Placeholder studio mockups:** `healthcare-saas.jpg`, `carepulse.jpg`, and `robotics-industrial.jpg` were generated to match the original image descriptions because embedded base64 images are not exposed through text fetching. Replace those three files with your original exported screenshots (keeping the same filenames) when ready.
- **Projects 05–08:** Populated from your real public Figma files and open-source GitHub repositories (`Camex — Machinery & Robotics`, `Zanuzzi`, `Pet Perk`, `Clude`), alongside `GSAP Animation Lab` and `Owl Carousel Patterns` in the Lab section.
- **Duplicate LinkedIn post fixed:** The single post (`Why user personas are important in website design`) appeared twice on the fetched source page and is rendered once here.
- **Privacy:** Phone number, birthday, and street address from the older `tankdev4/Resume` repo are intentionally omitted. Add your preferred contact email in `assets/js/main.js` before publishing if desired.

## Deploying to GitHub Pages

1. Commit and push to `main` (or merge a PR from your working branch).
2. In GitHub repo **Settings → Pages**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`.
