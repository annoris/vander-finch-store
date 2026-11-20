# Vander & Finch Clothiers — E-Commerce Storefront

A responsive, editorial-grade e-commerce storefront for **Vander & Finch Clothiers** (Melbourne / Copenhagen), showcasing contemporary menswear, hand-welted Italian footwear, and rare international publications.

## Features

- **Editorial Design System**: `Syne` display typography paired with `Plus Jakarta Sans`, animated announcement marquee, full-bleed hero with video/image fallback, trust strip, and scroll-reveal animations (`IntersectionObserver`).
- **Interactive Product Catalog**:
  - Category tabs, mega-navigation dropdowns, brand spotlights, and active filter status bar with one-click reset.
  - Multi-image product card sliders with prev/next controls and dot indicators.
  - `+ Add` quick-add with animated checkmark feedback and a full `Quickshop` modal with thumbnail switching and size selector pills.
- **Persistent Shopping Experience (`localStorage`)**:
  - Slide-over **Basket Drawer** with quantity steppers, item removal, live subtotal, and dynamic free-shipping progress bar ($150 AUD threshold).
  - Slide-over **Wishlist Drawer** with heart toggles and one-click "Move to Basket".
  - **Live Search Drawer** with real-time filtering and popular query pills.
- **Multi-Currency Support**: Instant region/currency switching (`AUD`, `USD`, `GBP`, `EUR`, `NZD`, `DKK`, `JPY`) across all product cards, quickshop, basket, and shipping thresholds.
- **Accessibility & Responsive UX**: Semantic HTML5, ARIA attributes, keyboard `Escape` overlay dismissal, mobile accordion navigation drawer, info modals (About, Size Guide, Shipping & Returns, Privacy, Account Lookup, Gift Card), and automatic `onerror` image fallbacks.

## Project Structure

```text
vander-finch-store/
├── index.html              # Semantic storefront markup & modal templates
├── assets/
│   ├── css/
│   │   └── styles.css      # Modular design tokens, layout & animations
│   ├── js/
│   │   └── app.js          # Vanilla ES6 storefront application logic
│   └── images/
│       └── logo-emblem.svg # Brand SVG emblem / favicon
├── data/
│   └── products.js         # Curated catalog, spotlights, lookbook & currencies
├── .gitignore
├── LICENSE
└── README.md
```

## Getting Started

No build step or external runtime dependencies required. Serve the directory with any static HTTP server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## License

This project is licensed under the [MIT License](LICENSE).
