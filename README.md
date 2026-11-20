# Vander & Finch Clothiers — Luxury E-Commerce Storefront

A bespoke, editorial-grade e-commerce storefront for **Vander & Finch Clothiers** (Melbourne / Copenhagen), showcasing contemporary menswear, hand-welted Italian footwear, and rare international publications. Built with clean, dependency-free **HTML5, modern CSS3, and Vanilla ES6 JavaScript**, featuring a luxury minimal design system, persistent shopping state, and multi-currency support.

---

## Overview

**Vander & Finch Clothiers** is engineered as a zero-build, production-ready storefront template that pairs high-fashion editorial aesthetics with complete interactive e-commerce functionality. Every interaction—from multi-image product card sliders and quick-shop modals to persistent basket/wishlist drawers and live multi-currency conversion—works out of the box with no external bundler or framework required.

---

## Luxury Minimal Design System

### Color Palette — *"Alpine Cypress & Warm Alabaster"*

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-bg-primary` | `#FAF8F5` | Warm Alabaster — Primary canvas background |
| `--color-bg-surface` | `#F2EFE9` | Soft Travertine Stone — Surface & product cards |
| `--color-bg-elevated` | `#FFFFFF` | Pure White — Drawers, modals & elevated cards |
| `--color-fg-primary` | `#161816` | Obsidian Charcoal — Body typography |
| `--color-fg-heading` | `#121412` | Deep Carbon Ink — Editorial headings |
| `--color-fg-muted` | `#5E625C` | Warm Slate Grey — Secondary labels & metadata |
| `--color-brand-primary` | `#1B3024` | Alpine Cypress Green — Primary brand & dark sections |
| `--color-brand-primary-hover` | `#264232` | Deep Forest — Interactive hover states |
| `--color-brand-accent` | `#A65D37` | Burnished Saddlery Terracotta — Editorial accents |
| `--color-brand-gold` | `#C8A97E` | Warm Brass — Subtle luxury highlights |

### Typography

- **Primary Typeface**: `Plus Jakarta Sans` (with `Helvetica Neue`, `-apple-system`, `BlinkMacSystemFont`, `Arial` fallbacks)
- **Fluid Editorial Scale**:
  - `H1`: `clamp(2rem, 3.6vw, 2.75rem)`
  - `H2`: `clamp(1.375rem, 2.4vw, 1.75rem)`
  - `H3`: `1.1875rem` (`19px` crisp section headers)
  - `H4`: `1.0625rem` (`17px` collection titles)
  - `Body`: `0.8125rem` (`13px` boutique editorial body)
  - `XS / 2XS`: `0.75rem` (`12px` UI controls) & `0.6875rem` (`11px` micro-metadata)

---

## All 11 Storefront Sections

1. **Sticky Editorial Header & Mega-Navigation (`#header-section`)** — Transparent over the hero and transitions seamlessly on scroll; includes multi-column category dropdowns, utility icon actions (Search, Account, Wishlist, Basket with live badges), and a responsive mobile accordion drawer.
2. **Full-Bleed Autumn / Winter Archive Hero (`#hero-section`)** — Atmospheric full-bleed showcase with video/image fallback and direct collection filter CTA.
3. **Interactive Product Catalog (`#product-list-section`)** — Filterable catalog with category tabs, brand spotlights, active filter status bar with one-click reset, multi-image card sliders, `+ Add` quick-add buttons, and Quickshop modal triggers.
4. **Brand Story & Craftsmanship (`#about-section`)** — Editorial narrative highlighting heritage tailoring, Italian shoemaking, and curated provenance.
5. **Curated Collections / Top Picks (`#collection-list-section`)** — 1:1 editorial collection grid linking directly into filtered catalog views.
6. **Editorial Lookbook & Community Feed (`#instafeed-section`)** — Curated visual lookbook gallery styled for social and editorial storytelling.
7. **Flagship Boutique & Storefront Media (`#storefront-media-content`)** — Architectural showcase of the Melbourne and Copenhagen flagship spaces.
8. **Worldwide Express Shipping Callout (`#shipping-callout-section`)** — Service assurance banner highlighting complimentary express delivery thresholds and returns.
9. **Private Archive & Newsletter (`#footer-newsletter`)** — Email sign-up strip with client-side validation and confirmation feedback.
10. **Multi-Column Footer (`#footer-main`)** — Structured links for Client Care, Boutiques, Legal, and interactive info modals (About, Size Guide, Shipping & Returns, Privacy, Account Lookup, Gift Card).
11. **Footer Utilities & Multi-Currency Bar (`#footer-utilities`)** — Live region/currency selector, accepted payment method badges, and copyright notice.

---

## Interactive E-Commerce Features

- **Persistent Basket Drawer (`localStorage`)**: Slide-over shopping bag with quantity steppers, item removal, live subtotal calculation, and a dynamic free-shipping progress bar (`$150 AUD` base threshold, automatically converted per currency).
- **Persistent Wishlist Drawer (`localStorage`)**: Heart toggle on every product card and quickshop modal, plus one-click **"Move to Basket"**.
- **Live Search Drawer**: Instant real-time product filtering by title, brand, or category, complete with popular query pills.
- **Quickshop Modal**: Full product preview with interactive thumbnail gallery switching, size selector pills, stock/fit details, and direct add-to-basket action.
- **Multi-Image Product Card Sliders**: Prev/next controls and dot indicators directly inside catalog cards.
- **Multi-Currency Conversion**: Instant switching across **7 currencies** (`AUD`, `USD`, `GBP`, `EUR`, `NZD`, `DKK`, `JPY`) across all prices, modals, basket totals, and shipping thresholds.
- **Accessibility & Resilience**: Semantic HTML5 landmarks, ARIA attributes, keyboard `Escape` dismissal for all drawers/modals, smooth `IntersectionObserver` scroll-reveal animations, and automatic `onerror` image fallbacks.

---

## Folder Structure

```text
vander-finch-store/
├── index.html                  # Semantic storefront markup & modal/drawer templates
├── DESIGN_SPEC.md              # Detailed architectural & visual design specification
├── assets/
│   ├── css/
│   │   └── styles.css          # Design tokens, responsive grid, drawers & animations
│   ├── js/
│   │   └── app.js              # Vanilla ES6 storefront state, catalog & UI controller
│   └── images/
│       ├── logo-emblem.svg     # Brand SVG emblem & favicon
│       └── solana-qr.png       # Solana (SOL) support wallet QR code
├── data/
│   └── products.js             # Curated product catalog, collections, lookbook & currencies
├── .gitignore
├── LICENSE
└── README.md
```

---

## Quick-Start Local Setup

No build step, package installation, or external runtime dependencies are required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/vander-finch-store.git
   cd vander-finch-store
   ```
2. **Start any local static server:**
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```
3. **Open in your browser:**
   Visit `http://localhost:8080` (or the port printed by `npx serve`).

---

## Support / Contribute & Full Source Access

The **complete, full-featured source code** for the Vander & Finch Clothiers storefront—including all 11 sections, the design system, product data, and interactive Vanilla ES6 e-commerce logic—is included right here in this repository under the [MIT License](LICENSE). You can clone, customize, and deploy it immediately using the Quick-Start instructions above.

If this project saves you time or inspires your own storefront, you can support ongoing development and future open-source releases via **Solana (SOL)**:

- **Network:** `Solana (SOL)`
- **Wallet Address:** `3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm`

<p align="center">
  <img src="./assets/images/solana-qr.png" alt="Receive SOL QR Code" width="240" />
</p>

> **Warning:** Only send **SOL** on the **Solana network** to this wallet address. Sending assets on any other network may result in permanent loss of funds.

---

## License

This project is licensed under the [MIT License](LICENSE).
