# Victory Lap Barber Shop 💈

> A premium, highly aesthetic static landing page for **Victory Lap Barber Shop** (Bra, Italy), optimized for Cloudflare Pages with a street-premium trap mimetics brand design.

---

## 🔗 Live Links & Repository

*   **Live Deployment URL:** [https://victorylap-landing-page.pages.dev](https://victorylap-landing-page.pages.dev)
*   **GitHub Repository:** [https://github.com/V1b3Harshal/victorylap-landing-page](https://github.com/V1b3Harshal/victorylap-landing-page)

---

## 🎯 Project Overview & Creative Brand Identity

This website serves as the premium digital storefront for Victory Lap Barber Shop. Designed to capture a street-premium atmosphere with camo patterns and trap music elements, it highlights visual services tables, interactive photos, and a custom open status checker.

### Key Visual & UX Design Decisions:
*   **Street-Premium Palette:** Combines rich olive-greens, deep charcoal blacks, and high-impact bordeaux accents to match the mimetics of the physical barbershop.
*   **Typography-First Services Menu:** Built with structural grids showcasing diverse cuts and shaves cleanly without using photographic placeholders.
*   **Live Operational Indicator:** Embedded Javascript logic checking if the shop is currently open based on operational hours.
*   **Optimized Responsiveness:** Seamless grids and typography scaling that guarantee an aesthetic mobile, tablet, and desktop viewing experience.

---

## 🛠️ Technology Stack & Optimization

*   **Markup:** Semantic **HTML5** structure featuring OpenGraph, SEO meta tags, and structured JSON-LD schemas.
*   **Styling:** Modern vanilla **CSS3** utilizing custom layout grids, transitions, typography variables, active hover effects, and modern styling resets.
*   **Logic:** Native **Vanilla JavaScript** (ES6+) governing opening hours check indicators, responsive header scrolling, and mobile drawers.
*   **Deploy Configuration:** Fully ready for Cloudflare Pages out-of-the-box with:
    *   `wrangler.toml`: Pointed to serve from the root directory `.`.
    *   `package.json`: Configured with an automated build bypass script.

---

## ⚙️ How to Run & Build

### Local Preview
Simply open `index.html` in your browser or run a lightweight static file server in the project directory.

---

## ☁️ Cloudflare Pages Deploy Configuration

*   **Framework preset:** `None`
*   **Build command:** `npm run build` *(runs our lightweight echo script)*
*   **Build output directory:** `/` *(or leave empty / default to root)*
