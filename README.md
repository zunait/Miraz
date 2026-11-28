# Portfolio - M. Mahfuz Mursalin Miraz

Separate portfolio project built for **M. Mahfuz Mursalin Miraz** (SWE Student, ID 294, Assistant General Secretary at Faridpur Debate Forum), reverse-engineered from the Moxa Webflow editorial layout.

## Tech Stack
- **HTML5**: `index.html` and `about.html`
- **CSS3**: `styles.css` (Moxa palette `#F2F1EF`, `#161513`, `#E94D35`, `Bai Jamjuree` typography, tilted marquee banner, hover-invert cards, responsive grid)
- **JavaScript (ES6+)**: `script.js` (progressive scroll reveal, mobile menu drawer, modal readers, form submission)
- **Node.js**: `server.js` (zero-dependency HTTP server serving static assets plus `/api/contact`, `/api/newsletter`, and `/api/health`)

## Run Locally

With Node.js (full stack with form persistence in `data/`):
```bash
node server.js
```
Open `http://localhost:3000`.

Or as a pure static site:
```bash
python3 -m http.server 8080
```

## Optional Details to Customize
- Replace `assets/hero-portrait.svg` with a real photo if desired.
- Update placeholder email (`miraz.swe294@example.com`) and social links (`GH`, `IN`, `FDF`) in `index.html` and `about.html`.
- Replace starter C, C++, Java, and debate project descriptions in `index.html` and `script.js` with exact GitHub repos or tournament wins.
