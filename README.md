<div align="center">
  <img src="./assets/images/logo-emblem.svg" alt="Vander & Finch Clothiers Logo" width="68" />

  <h1>Vander &amp; Finch Clothiers — Minimal Luxury Menswear Storefront</h1>

  <p>
    <strong>An editorial-grade luxury e-commerce storefront for contemporary menswear, hand-welted Italian footwear, and rare print publications—built with zero-build HTML5, modular CSS3 design tokens, and Vanilla ES6 JavaScript.</strong>
  </p>

  <p>
    <a href="https://annorisfdez.github.io/vander-finch-store/">
      <img src="https://img.shields.io/badge/Live%20Demo-annorisfdez.github.io%2Fvander--finch--store-1B3024?style=for-the-badge&labelColor=161816" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/annorisfdez/vander-finch-store">
      <img src="https://img.shields.io/badge/GitHub-annorisfdez%2Fvander--finch--store-C8A97E?style=for-the-badge&labelColor=161816" alt="GitHub Repository" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-Semantic-161816?style=for-the-badge&logo=html5&logoColor=FAF8F5" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-Design%20Tokens-1B3024?style=for-the-badge&logo=css3&logoColor=FAF8F5" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-Vanilla%20ES6-C8A97E?style=for-the-badge&logo=javascript&logoColor=161816" alt="Vanilla ES6" />
    <img src="https://img.shields.io/badge/Dependencies-Zero-5E625C?style=for-the-badge&labelColor=161816" alt="Zero Dependencies" />
  </p>
</div>

---

<div align="center">
  <a href="https://annorisfdez.github.io/vander-finch-store/">
    <img src="./assets/vander-finch-demo.gif" alt="Vander & Finch Clothiers storefront walkthrough preview" width="100%" />
  </a>
  <br />
  <sub><em>Live storefront preview — <a href="https://annorisfdez.github.io/vander-finch-store/">open the interactive demo</a>.</em></sub>
</div>

---

## What It Does

**Vander & Finch Clothiers** is a minimal luxury menswear e-commerce storefront styled around the *"Alpine Cypress & Warm Alabaster"* aesthetic. Built with **pure HTML5, modular CSS3, and Vanilla ES6 JavaScript**, it combines 11 editorial storefront sections with a complete client-side shopping engine—including a persistent `localStorage` basket with dynamic free-shipping tracking, a wishlist drawer, live search, quickshop modal, multi-angle product card sliders, and real-time **7-currency conversion** (`AUD`, `USD`, `GBP`, `EUR`, `NZD`, `DKK`, `JPY`).

---

## What Problem It Solves

Small boutique retailers and menswear brands frequently choose between rigid, heavy SaaS store themes or fragile single-page app bundles that lose editorial refinement. **Vander & Finch Clothiers** solves this by pairing **flagship-level visual restraint** with **fast, zero-dependency shopping interactions** that run cleanly in any browser without `node_modules` or a build pipeline.

---

## Who It's For

- **Boutique menswear, footwear, and independent retail brands** seeking an editorial storefront that highlights craftsmanship and provenance.
- **UI/UX designers and e-commerce consultants** exploring calm luxury typography, surface hierarchy, and token-driven color systems (`#FAF8F5`, `#1B3024`, `#A65D37`, `#C8A97E`).
- **Frontend developers** studying clean **Vanilla ES6 state management**, `localStorage` persistence, and accessible drawer/modal choreography without frameworks.

---

## Key Features

- **11-Section Editorial Storefront Layout:** Sticky mega-nav header, full-bleed archive hero, filterable product catalog, brand provenance story, curated collections, lookbook feed, flagship Fitzroy boutique spotlight, express shipping strip, newsletter sign-up, multi-column footer, and utility bar.
- **Slide-Over Basket Drawer (`localStorage`):** Live quantity steppers, item removal, running subtotal, and a dynamic free-shipping progress bar (`$150` base threshold auto-converted across currencies).
- **Quickshop Modal & Multi-Angle Card Sliders:** Interactive thumbnail gallery switching, size selector pills, fit details, and prev/next card image controls directly on the catalog grid.
- **Persistent Wishlist & Live Search Drawers:** Heart toggles synced to `localStorage` with one-click **"Move to Basket"**, plus real-time search filtering across product names, brands, and categories.
- **7-Currency Live Switcher:** Instant price conversion across `AUD`, `USD`, `GBP`, `EUR`, `NZD`, `DKK`, and `JPY` throughout cards, quickshop, and basket totals.
- **Accessible & Resilient Markup:** Semantic HTML5, ARIA labels, keyboard `Escape` dismissal on every overlay, `IntersectionObserver` scroll reveals, and graceful image fallbacks.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Markup** | Semantic HTML5 (11 structured storefront sections, ARIA support) |
| **Styling** | Modular CSS3 with *"Alpine Cypress & Warm Alabaster"* design tokens |
| **Typography** | `Plus Jakarta Sans` with fluid `clamp()` editorial scaling |
| **Scripting** | Vanilla ES6 JavaScript (zero runtime dependencies) |
| **State & Persistence** | Browser `localStorage` (Basket, Wishlist & Currency selection) |
| **Hosting** | GitHub Pages (static deployment directly from `main`) |

---

## Live Demo

Explore the live interactive storefront here: **[https://annorisfdez.github.io/vander-finch-store/](https://annorisfdez.github.io/vander-finch-store/)**

**What to try:**
1. Filter the **product catalog** by category or brand, cycle through **multi-angle product sliders**, and open the **Quickshop modal** to pick a size and add an item to your basket.
2. Open the **slide-over Basket drawer** to test live quantity steppers and the dynamic **free-shipping progress bar**.
3. Switch between the **7 supported currencies** in the footer utility bar and watch every price and threshold recalculate instantly.

---

## How to Install & Run Locally

Zero dependencies or build steps are required—everything runs directly from the `main` branch:

```bash
git clone https://github.com/annorisfdez/vander-finch-store.git
cd vander-finch-store
python3 -m http.server 8080
```

Alternatively, using Node:

```bash
npx serve .
```

Open `http://localhost:8080` in your browser to browse and test the storefront locally.

---

## Key Screenshots

### Live Storefront Walkthrough

| Desktop Hero (`1440×900`) | Footwear Catalog & About Us |
| :---: | :---: |
| <img src="./screenshots/01-hero.png" alt="Vander & Finch Clothiers Desktop Hero" width="420" /> | <img src="./screenshots/02-mid-top.png" alt="Vander & Finch Footwear Catalog and About Section" width="420" /> |

| Brand Spotlight & Lookbook Feed | Flagship Boutique & Newsletter Footer |
| :---: | :---: |
| <img src="./screenshots/03-mid-bottom.png" alt="Vander & Finch Brand Spotlight and Lookbook" width="420" /> | <img src="./screenshots/04-footer.png" alt="Vander & Finch Flagship Boutique and Footer" width="420" /> |

<div align="center">
  <p><strong>Mobile View (<code>390×844</code>)</strong></p>
  <img src="./screenshots/05-mobile.png" alt="Vander & Finch Clothiers Mobile Storefront" width="280" />
</div>

---

## What I Learned Building It

- **Framework-free e-commerce state:** Structuring a predictable Vanilla ES6 state layer synced to `localStorage` so basket counts, wishlists, and currency conversions stay consistent across every drawer and card.
- **Editorial typography & spacing tokens:** Tuning fluid `clamp()` scales and neutral travertine/alabaster surfaces so dense product grids still feel calm and spacious.
- **Scroll-aware header transitions:** Switching the sticky header cleanly from transparent hero overlay to crisp opaque navigation without visual flicker.
- **Overlay ergonomics:** Coordinating keyboard `Escape` handlers, backdrop focus, and smooth CSS transitions across search, wishlist, basket, quickshop, and info modals.

---

## Project Status & Future Improvements

**Current status:** Live, responsive, and deployed on GitHub Pages directly from `main` with full client-side shopping interactions and zero external dependencies. See [LICENSE](LICENSE) for usage terms.

**Planned improvements:**
- Optional **mock checkout flow** with order summary confirmation and promo code preview.
- Enhanced **multi-attribute catalog filtering** (size, color, material, and price range sliders).
- Dedicated **editorial journal / lookbook article view** linking featured pieces directly to Quickshop.
- Expanded **keyboard focus trapping** inside drawers and modals for full WCAG AA navigation.
