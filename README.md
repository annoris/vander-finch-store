<div align="center">

<img src="./assets/images/logo-emblem.svg" alt="Vander & Finch Clothiers Emblem" width="56" />

# VANDER & FINCH CLOTHIERS

**Editorial-Grade Luxury E-Commerce Storefront — Contemporary Menswear, Hand-Welted Italian Footwear & Rare Publications**

<p>
  <a href="https://annoris.github.io/vander-finch-store/">
    <img src="https://img.shields.io/badge/LIVE_DEMO-Explore_Storefront-1B3024?style=for-the-badge&logo=githubpages&logoColor=FAF8F5" alt="Live Demo" />
  </a>
  <a href="https://github.com/annoris/vander-finch-store/stargazers">
    <img src="https://img.shields.io/badge/STAR_THIS_REPO-Support_Project-A65D37?style=for-the-badge&logo=github&logoColor=FAF8F5" alt="Star on GitHub" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/HTML5-Semantic-161816?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Design_Tokens-1B3024?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-Vanilla_ES6-C8A97E?style=flat-square&logo=javascript&logoColor=161816" alt="Vanilla JS" />
  <img src="https://img.shields.io/badge/Dependencies-Zero-5E625C?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/License-MIT-1B3024?style=flat-square" alt="MIT License" />
</p>

<br />

<a href="https://annoris.github.io/vander-finch-store/">
  <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=85" alt="Vander & Finch Clothiers Luxury Storefront Preview" width="100%" />
</a>

**[Launch Live Storefront](https://annoris.github.io/vander-finch-store/)** · **[Explore Design System](#-luxury-minimal-design-system)** · **[Quick Start](#-quick-start-local-setup)** · **[Support via Solana](#-support--contribute-full-source-access)**

</div>

---

## About Vander & Finch Clothiers

**Vander & Finch Clothiers** (Melbourne / Copenhagen) is a bespoke, editorial-grade e-commerce storefront crafted for luxury menswear, hand-welted Italian footwear, and rare international print publications.

Built from the ground up with **pure HTML5, modular CSS3, and Vanilla ES6 JavaScript**, it delivers the calm, gallery-like refinement of high-fashion flagship boutiques—paired with complete, production-ready shopping interactions and **zero external runtime dependencies or build steps**.

### Why Star or Fork This Repo?

- **Zero-Build, Instant Deploy**: No `node_modules`, no bundler config, no framework lock-in. Clone and deploy to GitHub Pages, Netlify, or Vercel in seconds.
- **Real E-Commerce Architecture**: Includes a persistent `localStorage` Basket with dynamic free-shipping progress bar, Wishlist drawer, Live Search, Quickshop modal with size selector, multi-angle card sliders, and 7-currency live conversion.
- **Flagship Editorial Design System**: Engineered around the *"Alpine Cypress & Warm Alabaster"* palette, fluid typography, smooth `IntersectionObserver` scroll reveals, and accessible keyboard/ARIA patterns.
- **100% Open Source (MIT)**: Complete, full-featured source code ready to customize for your own brand, client storefront, or portfolio.

---

## Luxury Minimal Design System

### Color Palette — *"Alpine Cypress & Warm Alabaster"*

| Swatch | Token | Hex | Role |
| :---: | :--- | :--- | :--- |
| ![#FAF8F5](https://img.shields.io/badge/-%20-FAF8F5?style=flat-square) | `--color-bg-primary` | `#FAF8F5` | Warm Alabaster — Primary canvas |
| ![#F2EFE9](https://img.shields.io/badge/-%20-F2EFE9?style=flat-square) | `--color-bg-surface` | `#F2EFE9` | Soft Travertine Stone — Surface & cards |
| ![#FFFFFF](https://img.shields.io/badge/-%20-FFFFFF?style=flat-square) | `--color-bg-elevated` | `#FFFFFF` | Pure White — Drawers & modals |
| ![#161816](https://img.shields.io/badge/-%20-161816?style=flat-square) | `--color-fg-primary` | `#161816` | Obsidian Charcoal — Primary body ink |
| ![#5E625C](https://img.shields.io/badge/-%20-5E625C?style=flat-square) | `--color-fg-muted` | `#5E625C` | Warm Slate Grey — Metadata & captions |
| ![#1B3024](https://img.shields.io/badge/-%20-1B3024?style=flat-square) | `--color-brand-primary` | `#1B3024` | Alpine Cypress Green — Brand & dark bands |
| ![#A65D37](https://img.shields.io/badge/-%20-A65D37?style=flat-square) | `--color-brand-accent` | `#A65D37` | Burnished Saddlery Terracotta — Accent |
| ![#C8A97E](https://img.shields.io/badge/-%20-C8A97E?style=flat-square) | `--color-brand-gold` | `#C8A97E` | Warm Brass — Subtle luxury highlights |

### Typography

- **Primary Font**: `Plus Jakarta Sans` (with `Helvetica Neue`, `-apple-system`, `BlinkMacSystemFont`, `Arial` fallbacks)
- **Fluid Scale**: `H1` `clamp(2rem, 3.6vw, 2.75rem)` · `H2` `clamp(1.375rem, 2.4vw, 1.75rem)` · `H3` `19px` · `H4` `17px` · `Body` `13px` boutique editorial · `UI` `12px / 11px`

---

## All 11 Storefront Sections

| # | Section | ID | Highlights |
| :-: | :--- | :--- | :--- |
| **01** | **Sticky Editorial Header & Mega-Nav** | `#header-section` | Transparent over hero, transitions on scroll, multi-column dropdowns, live badges, mobile accordion drawer |
| **02** | **Full-Bleed Archive Hero** | `#hero-section` | Atmospheric full-bleed showcase with video/image fallback and collection filter CTA |
| **03** | **Interactive Product Catalog** | `#product-list-section` | Category tabs, brand filters, active filter reset bar, multi-image card sliders, `+ Add` & Quickshop |
| **04** | **Brand Story & Craftsmanship** | `#about-section` | Editorial narrative highlighting heritage tailoring, Italian shoemaking, and provenance |
| **05** | **Curated Collections / Top Picks** | `#collection-list-section` | 1:1 editorial collection grid wired directly into live catalog filtering |
| **06** | **Editorial Lookbook Feed** | `#instafeed-section` | Visual lookbook & community gallery |
| **07** | **Flagship Boutique Showcase** | `#storefront-media-content` | Architectural spotlight of Melbourne & Copenhagen flagship spaces |
| **08** | **Worldwide Express Shipping** | `#shipping-callout-section` | Service assurance strip highlighting complimentary express delivery thresholds |
| **09** | **Private Archive Newsletter** | `#footer-newsletter` | Email sign-up with validation and instant confirmation state |
| **10** | **Multi-Column Footer** | `#footer-main` | Client Care, Boutiques, Legal & interactive info modals (About, Size Guide, Shipping, Privacy, Account, Gift Card) |
| **11** | **Utilities & Multi-Currency Bar** | `#footer-utilities` | Live currency switcher, payment method badges, and copyright |

---

## Interactive E-Commerce Features

- **Slide-Over Basket Drawer (`localStorage`)**: Quantity steppers, item removal, live subtotal, and a dynamic free-shipping progress bar (`$150 AUD` base threshold, auto-converted per currency).
- **Quickshop Modal**: Interactive thumbnail gallery switching, size selector pills, fit metadata, and direct add-to-basket action.
- **Persistent Wishlist Drawer (`localStorage`)**: Heart toggle on every card and modal, plus one-click **"Move to Basket"**.
- **Live Search Drawer**: Real-time filtering by product name, brand, or category with popular query pills.
- **Multi-Angle Product Sliders**: Prev/next controls and dot indicators directly on catalog cards.
- **7-Currency Live Switcher**: Instant conversion across `AUD`, `USD`, `GBP`, `EUR`, `NZD`, `DKK`, and `JPY` everywhere in the UI.
- **Accessible & Resilient**: Semantic HTML5, ARIA labels, keyboard `Escape` dismissal for all overlays, `IntersectionObserver` scroll animations, and `onerror` image fallbacks.

---

## Project Structure

```text
vander-finch-store/
├── index.html                  # Semantic storefront markup, SVG sprite & modal templates
├── DESIGN_SPEC.md              # Full architectural & visual design specification
├── assets/
│   ├── css/
│   │   └── styles.css          # Design tokens, responsive layouts, drawers & animations
│   ├── js/
│   │   └── app.js              # Vanilla ES6 storefront state, catalog & UI controller
│   └── images/
│       ├── logo-emblem.svg     # Brand SVG emblem & favicon
│       └── solana-qr.png       # Solana (SOL) support wallet QR code
├── data/
│   └── products.js             # Curated catalog, spotlights, lookbook & currency rates
├── .gitignore
├── LICENSE
└── README.md
```

---

## Quick-Start Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/annoris/vander-finch-store.git
cd vander-finch-store

# 2. Serve locally (no build step required)
npx serve .
# or
python3 -m http.server 8080
```

Open **`http://localhost:8080`** in your browser—or preview it live now at **[https://annoris.github.io/vander-finch-store/](https://annoris.github.io/vander-finch-store/)**.

---

## Support / Contribute & Full Source Access

The **complete, full-featured source code** for Vander & Finch Clothiers—all 11 sections, the luxury design system, product data, and interactive Vanilla ES6 e-commerce engine—is included right here in this repository under the [MIT License](LICENSE).

If this project saves you hours of design and engineering work, consider **starring the repository** or supporting future open-source releases via **Solana (SOL)**:

<div align="center">

| Network | Wallet Address |
| :--- | :--- |
| **Solana (`SOL`)** | `3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm` |

<br />

<img src="./assets/images/solana-qr.png" width="220" alt="Receive SOL QR Code" />

</div>

> **Warning:** Only send **SOL** on the **Solana network** to this wallet address. Sending tokens on any other network may result in permanent loss of funds.

---

<div align="center">
  <sub>If you found this storefront useful, please consider giving it a ⭐ on <a href="https://github.com/annoris/vander-finch-store">GitHub</a> and sharing the <a href="https://annoris.github.io/vander-finch-store/">Live Demo</a>.</sub>
</div>
