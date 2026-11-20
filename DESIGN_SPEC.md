# VANDER & FINCH — UI/UX Architecture & E-Commerce Design Specification

> **Reference Benchmark:** `https://atticusfinchclothing.com.au/` (Atticus Finch Clothing Collingwood)  
> **New Brand Identity:** **VANDER & FINCH** (*Vander & Finch Clothiers — Melbourne / Copenhagen*)  
> **Project Root:** `/Users/annorisfernandez/Documents/Geminis/vander-finch-store`

---

## 1. Brand Strategy & Identity

### 1.1 Brand Overview
- **Brand Name:** **VANDER & FINCH**
- **Sub-Branding / Descriptor:** *Contemporary Menswear, Heritage Footwear & Rare Publications*
- **Flagship Boutique Address:** `248 Gertrude Street, Fitzroy VIC 3065, Melbourne, Australia`
- **Brand Story:**
  > *"Vander & Finch was founded in Melbourne as a curated meeting point between Scandinavian architectural minimalism, Italian artisanal shoemaking, and rare international print culture. Inspired by timeless cinema icons of integrity and understatement, our flagship space brings the world's finest menswear—from Copenhagen tailoring and Puglian hand-welted boots to heritage British sportswear and Tokyo design monographs—to the heart of Victoria."*
- **Logo Mark:** Minimalist geometric architectural finch/crest icon paired with clean Swiss-grotesque uppercase wordmark `VANDER & FINCH` (with a compact monogram variant `V&F` for mobile/sticky states).

---

## 2. Custom Color System & Design Tokens

While the original site uses stark `#FFFFFF` white, `#111111` black, and `#112B46` navy blue, **VANDER & FINCH** introduces an elevated **"Alpine Cypress & Warm Alabaster"** luxury boutique color system. This preserves the sharp editorial gallery feel while delivering a bespoke, warmer, and noticeably distinct visual identity.

### 2.1 Color Variables (`:root` in `assets/css/styles.css`)

| Token Name | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--color-bg-primary` | `#FAF8F5` | Warm Alabaster / Gallery Chalk — Primary page background |
| `--color-bg-surface` | `#F2EFE9` | Soft Travertine Stone — Product media cards, secondary section backgrounds, filter bars |
| `--color-bg-elevated` | `#FFFFFF` | Pure White — Quickshop modal, slide-out Basket drawer, Wishlist badge circles |
| `--color-fg-primary` | `#161816` | Obsidian Charcoal — Primary body text, prices, product titles |
| `--color-fg-heading` | `#121412` | Deep Carbon Ink — Section headings, navigation links |
| `--color-fg-muted` | `#5E625C` | Warm Slate Grey — Variant counts (`+8 SIZES AVAILABLE`), subtitles, metadata |
| `--color-brand-primary` | `#1B3024` | **Alpine Cypress Green** (Replaces original `#112B46` navy) — Primary CTA buttons, active states, Storefront & Footer dark theme (`color-scheme-dark`) |
| `--color-brand-primary-hover` | `#264232` | Deep Forest — Hover state for primary buttons |
| `--color-brand-accent` | `#A65D37` | **Burnished Saddlery Terracotta** — Sale badges, release countdown highlights, interactive link underlines |
| `--color-brand-gold` | `#C8A97E` | Warm Brass — Subtle dark-section accents and active star/badge highlights |
| `--color-border` | `rgba(22, 24, 22, 0.09)` | Hairline structural grid borders and dividers |
| `--color-border-strong` | `rgba(22, 24, 22, 0.22)` | Input borders, variant pill borders |
| `--color-dark-bg` | `#1B3024` | Footer group & Flagship Storefront section background |
| `--color-dark-surface` | `#13231A` | Deepest Cypress — Footer utilities bar & input backgrounds on dark sections |
| `--color-dark-fg` | `#F4F1EA` | Crisp Chalk Text on dark Cypress sections |
| `--color-dark-muted` | `rgba(244, 241, 234, 0.72)` | Secondary text in dark footer sections |
| `--shadow-drawer` | `0px 8px 32px rgba(22, 24, 22, 0.16)` | Slide-over drawers & dropdowns |
| `--shadow-popover` | `0px 4px 20px rgba(22, 24, 22, 0.12)` | Mega-menu & Quickshop modal |

---

## 3. Typography & Layout Grid System

### 3.1 Font Stack
- **Primary Sans-Serif (`--font-sans`):** `'Plus Jakarta Sans', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, Arial, sans-serif`
  - Loaded via Google Fonts (`Plus Jakarta Sans:wght@400;500;600;700` & `Instrument Serif:ital@0;1`) with fallback to native `'Helvetica Neue'`.
- **Editorial Accent (`--font-serif`):** `'Instrument Serif', Georgia, serif` (used selectively for editorial quotes or about story pull-quotes while keeping headings and product titles in sharp Swiss grotesque).

### 3.2 Typographic Scale (Matching Reference Proportions)
- `--font-size-h1`: `clamp(2.75rem, 5.2vw, 3.5rem)` | `font-weight: 700` | `line-height: 1.08` | `letter-spacing: -0.02em`
- `--font-size-h2`: `clamp(1.625rem, 4.2vw, 2.75rem)` | `font-weight: 700` | `line-height: 1.12`
- `--font-size-h3`: `1.25rem` (`20px`) | `font-weight: 700` | `text-transform: uppercase` | `letter-spacing: 0.04em` (Used for section headers like `FOOTWEAR`, `ABOUT US`, `TOP PICKS`, `FOLLOW US`)
- `--font-size-h4`: `1.0625rem` (`17px`) | `font-weight: 600`
- `--font-size-body`: `0.8125rem` (`13px`) | `font-weight: 400` | `line-height: 1.55` (Signature boutique micro-editorial body scale from Atticus Finch)
- `--font-size-xs`: `0.75rem` (`12px`) | `letter-spacing: 0.05em` (Used for `+8 SIZES AVAILABLE`, `Quickshop`, nav items)

### 3.3 Container & Grid Architecture
- **Max Page Width:** `1440px` (`max-w-7xl` / `90rem`) with fluid horizontal padding `clamp(1rem, 3.5vw, 3rem)`.
- **Border Radius:** `0px` on product cards, collection cards, and buttons (sharp architectural gallery corners, except `.wishlist-btn` which is a `28px × 28px` `border-radius: 50%` circle in top-right of cards).
- **Product Card Aspect Ratio:** `4 / 5` portrait (`--gallery-aspect-ratio: 4 / 5`) with `object-fit: cover`.
- **Collection Card Aspect Ratio:** `1 / 1` square (`--ratio: 1 / 1`) with `object-fit: cover`.

---

## 4. Extracted Reference Architecture & Section-by-Section Blueprint

Every section of `https://atticusfinchclothing.com.au/` has been audited and mapped below. All sections must be built in English with complete interactivity.

```mermaid
flowchart TD
    A["1. Sticky Header & Mega-Navigation (#header-section)"] --> B["2. Full-Viewport Editorial Hero (#hero-section)"]
    B --> C["3. Featured Product Grid: FOOTWEAR & APPAREL (#product-list-section)"]
    C --> D["4. Centered Editorial Story: ABOUT US (#about-section)"]
    D --> E["5. Curated Brand Spotlights: TOP PICKS (#collection-list-section)"]
    E --> F["6. Social Proof & Lookbook: FOLLOW US (#instafeed-section)"]
    F --> G["7. Flagship Storefront Split Banner (#storefront-media-content)"]
    G --> H["8. Value Proposition Banner: Free Shipping (#shipping-callout-section)"]
    H --> I["9. Newsletter Subscription (#footer-newsletter)"]
    I --> J["10. Main Multi-Column Footer & Region Selector (#footer-main)"]
    J --> K["11. Footer Utilities & Payment Badges (#footer-utilities)"]
```

### Section 1: Header & Navigation (`#header-section`)
- **Behavior:** Transparent overlay (`color-scheme-6`, white text/logo) when at the top of the Hero section; transitions smoothly on scroll (or hover/open menu) to solid `--color-bg-primary` (`#FAF8F5`) with `--color-fg-primary` (`#161816`) text and subtle bottom border.
- **Left / Center-Left Brand Logo:** Custom SVG wordmark + geometric Finch emblem (`VANDER & FINCH`).
- **Primary Desktop Navigation Tree (with Dropdowns / Mega-Menus):**
  1. **Home** (Scrolls to top / resets catalog view)
  2. **Latest Products** (Filters/jumps to New Arrivals)
  3. **Clothing** (Dropdown menu):
     - *Shop All, Jackets, T-Shirts, Shirts, Denim, Chinos & Trousers, Shorts, Knitwear, Sweats, Restocked*
  4. **Footwear** (Dropdown menu):
     - *All Footwear, Loafers, Shoes, Boots*
  5. **Accessories** (Dropdown menu):
     - *All Accessories, Sunglasses, Belts, Headwear, Bags, Socks, Watches, Scarves*
  6. **Brands** (Dropdown menu):
     - *NN.07, Fred Perry, Levi's, Sebago, Anderson's, Larriet, Moscot, Casio, Sanders, Kamo International, Fracap, By Oli Oli*
  7. **Publications** (Dropdown menu):
     - *All Publications, Books, Magazines, Japanese Magazines*
  8. **Gift Card** (Opens Gift Card Quickshop modal / product view)
  9. **Sale** (Highlighted in `--color-brand-accent`, filters catalog to Sale items)
  10. **About** (Smooth-scrolls to About section / opens full About drawer/modal)
  11. **Contact** (Smooth-scrolls to Flagship Store & Contact footer)
- **Header Right Utility Icons:**
  - **Search Button:** Opens a sleek slide-down Search Drawer with instant live product search and popular query pills (`NN.07`, `Fracap`, `Fred Perry`, `Levi's`, `Publications`).
  - **Account Button:** Opens a clean Customer Account / Order Lookup modal.
  - **Wishlist Button (Heart Icon + Counter Badge `0`):** Opens a Wishlist Drawer showing saved items with 1-click "Move to Basket".
  - **Basket Button (Bag Icon + Counter Badge `0`):** Opens the slide-over **Basket Drawer** matching the original copy:
    - Empty state: *"Your basket is empty"*, *"Please add items to your basket"*, *"Continue shopping"* CTA.
    - Filled state: Item list with size variant, quantity stepper (`- / +`), remove button, *"Subtotal $X.XX"*, *"Taxes included. Discounts and shipping calculated at checkout."*, free-shipping progress bar ($150 threshold), **`CHECKOUT`** primary button (`--color-brand-primary`), and **`View Basket`** link.

### Section 2: Full-Bleed Editorial Hero (`#hero-section`)
- **Layout:** Full-width (`100vw`), `88vh`–`95vh` height media container (`color-scheme-6`).
- **Media:** Atmospheric high-fashion lifestyle video loop (with curated fallback high-res editorial photography of autumn/winter menswear & Italian leather boots on wet cobblestone/minimalist studio backdrop) + subtle dark gradient vignette.
- **Content Overlay:** Positioned bottom-left / bottom-center matching the minimalist editorial style of Atticus Finch:
  - Release badge / link with arrow: `AUTUMN / WINTER ARCHIVE — AVAILABLE NOW →` (plus optional secondary editorial caption: `NN.07 × FRACAP & HERITAGE FOOTWEAR CAPSULE`).
  - Clicking smooth-scrolls directly to the featured collection or opens the capsule showcase.

### Section 3: Featured Product Grid & Interactive Category Filter (`#product-list-section`)
- **Section Header:** Left-aligned uppercase H3 heading (`FOOTWEAR` by default, paired with interactive category switcher tabs: `FOOTWEAR` (Default active — matching the 8 flagship shoes/boots on Atticus Finch homepage), `LATEST ARRIVALS`, `CLOTHING & KNITWEAR`, `PUBLICATIONS & ACCESSORIES`, `ALL PRODUCTS`).
- **Grid Layout:** 4 columns on desktop (`grid-template-columns: repeat(4, 1fr)`), 2 columns on tablet/mobile, `gap: 24px 16px`.
- **Product Card Anatomy (Exact match to Atticus Finch DOM):**
  1. **Wishlist Floating Button (`.iWishAddColl`):** Top-right `28px × 28px` white circle with heart SVG outline; toggles active filled state and updates header wishlist counter.
  2. **4:5 Portrait Media Gallery (`.card-gallery`):**
     - Supports multi-image slideshow! On hover, displays left/right arrow controls (`.slideshow-control--previous`, `.slideshow-control--next`) and crossfades between primary product shot and secondary angle.
     - Hover Action Bar at bottom of image:
       - **`+ Add`** button (Bag icon + "Add" text — immediately adds default size to Basket Drawer with checkmark burst animation).
       - **`Quickshop`** button (Opens the rich **Quickshop Modal** with full image gallery, size selector pills, stock indicator, brand description, and Add to Basket).
  3. **Product Details Block (below image, `gap: 6px`):**
     - **Product Title:** `0.8125rem` (`13px`), regular weight, clean truncation/wrapping (e.g., `NN.07 + Clarks Originals Wallabee - Brown`).
     - **Price:** `0.8125rem` (`13px`), `$335.00 AUD` (supports compare-at price for Sale items).
     - **Variants Count Label (`.variants-count`):** `0.75rem` (`12px`), uppercase muted text: `+8 SIZES AVAILABLE`.

### Section 4: Centered Editorial About Block (`#about-section`)
- **Layout:** Centered narrow editorial column (`max-width: 680px`, `margin: 0 auto`, generous vertical padding `80px 0`).
- **Heading:** Uppercase H3 `About Us` (`1.25rem`, bold, centered).
- **Body Copy:**
  > *"The ethos of Vander & Finch was born from classic mid-century literary and cinema icons who stood as models of quiet integrity, architectural poise, and unmatchable grace. Founded in Melbourne in 2015 through an Australian-Danish partnership, our boutique brings together timeless Scandinavian tailoring, hand-welted Italian footwear, and rare international print publications under one roof on Gertrude Street."*
- **CTA Link:** Centered underlined link `Read more` (Opens the full Heritage & Founders Story modal/drawer detailing the Melbourne & Copenhagen connection).

### Section 5: Curated Brand Spotlights — "Top picks" (`#collection-list-section`)
- **Section Header:** Left-aligned H3 `Top picks`.
- **Grid Layout:** 3-column architectural grid on desktop (`repeat(3, 1fr)`), `gap: 28px`.
- **Collection Card Anatomy (Exact match to Atticus Finch):**
  - **1:1 Square Editorial Image** (`aspect-ratio: 1 / 1`) with subtle zoom on hover.
  - **Content Block below image:**
    1. **Brand Title:** `1.125rem` (`18px`), bold (`NN.07`, `Fracap`, `Fred Perry`).
    2. **Rich Editorial Paragraph (`0.8125rem`, muted charcoal, 4–5 lines):**
       - **Card 1 — `NN.07`:** *"Founded in Copenhagen in 2007, NN.07 creates contemporary menswear that blends Scandinavian minimalism with refined everyday functionality. The brand is known for premium fabrics, relaxed tailoring, and understated design that moves effortlessly between casual and elevated dressing. Focused on longevity rather than trends, NN.07 delivers versatile wardrobe essentials designed with craftsmanship, comfort and modern sophistication at their core."*
       - **Card 2 — `Fracap`:** *"Fracap has been making Italian footwear since 1908, when the family-run factory in Monteroni, Puglia, started out producing boots for local farmers and the military. That same craftsmanship — waxed leathers, Vibram soles, hand-built construction — now goes into every pair, from the alpine-inspired M120 to the rugged M127 Commando Sole Scarponcino. Still made in the original factory, Fracap boots are built the old-school way: to last."*
       - **Card 3 — `Fred Perry`:** *"Fred Perry stands as one of Britain’s most iconic fashion labels, rooted in sport and adopted by generations of music and youth subcultures. Established by the legendary tennis player, the brand’s signature laurel wreath has become synonymous with sharp styling, individuality, and cultural relevance. Combining clean silhouettes with heritage sportswear influences, Fred Perry continues to bridge tradition and contemporary street culture worldwide."*
    3. **Action Link:** Underlined link `Shop now` (Clicking filters the catalog and scrolls smoothly to show that brand's collection, or opens the Brand Lookbook view).

### Section 6: Instagram / Lookbook Social Feed (`#instafeed-section`)
- **Section Header:** Centered or left-aligned header `Follow Us` with handle link `@VANDERFINCHCLOTHIERS`.
- **Visual Enhancement:** While the live reference site relies on an external JS widget for `#instafeed`, our implementation renders a crisp 6-column editorial lookbook strip (street style in Melbourne, selvedge denim details, stacked Japanese art books, Italian leather boots, Scandinavian knitwear) with hover overlay showing `@VANDERFINCHCLOTHIERS` and tagged product quick-links.

### Section 7: Flagship Storefront Split Banner (`#storefront-media-content`)
- **Color Scheme:** `color-scheme-dark` (`--color-dark-bg: #1B3024` Alpine Cypress Green background, `--color-dark-fg: #F4F1EA` text).
- **Layout:** 2-column split (`media-with-content--media-right`):
  - **Left Column (Content):** Vertically centered, `gap: 24px`:
    - Title: `Vander & Finch Clothiers`
    - Address: `Located at 248 Gertrude Street Fitzroy VIC 3065`
    - Opening Hours:
      - `Monday 10am - 5pm`
      - `Tuesday - Friday 10am - 6pm`
      - `Saturday 10am - 5pm`
      - `Sunday 11am - 4pm`
    - Phone: `Tel: 0455 667 714` (Clickable `tel:` link)
  - **Right Column (Media):** High-resolution architectural boutique storefront / interior photograph (`60svh` height, `object-fit: cover`).

### Section 8: Free Shipping Callout Strip (`#shipping-callout-section`)
- **Color Scheme:** `color-scheme-dark` (`#1B3024` with subtle top border `rgba(244, 241, 234, 0.12)`).
- **Content:** Left-aligned block:
  - Heading: `Free shipping over $150`
  - Subtext: `Enjoy free shipping on every order over $150.`

### Section 9: Footer Newsletter Block (`#footer-newsletter`)
- **Color Scheme:** `color-scheme-dark` (`#1B3024`).
- **Content:**
  - Label/Heading: `Get the latest on products and styling`
  - Integrated Form (`.email-signup__input-group--integrated`): Email input field (`placeholder="Email"`) with inline `Subscribe` submit button and instant confirmation toast feedback.

### Section 10: Main Multi-Column Footer (`#footer-main`)
- **Color Scheme:** `color-scheme-dark` (`#1B3024`).
- **4-Column Layout:**
  1. **Contact:**
     - `Tel: 0455 667 714`
     - `Email: store@vanderfinch.com.au`
  2. **Information:**
     - `Shipping & Returns` (Opens Shipping & Returns policy modal)
     - `Privacy Policy` (Opens Privacy Policy modal)
     - `Size Guide` (Opens Footwear & Apparel Size Chart modal)
  3. **Follow:**
     - `Instagram: @vanderfinchclothiers`
  4. **Region / Currency Selector:**
     - Interactive dropdown selector defaulting to `Australia | AUD $`, with options for `New Zealand | NZD $`, `United Kingdom | GBP £`, `United States | USD $`, `Denmark | DKK kr`, `Japan | JPY ¥` (dynamically converts displayed prices across the storefront!).

### Section 11: Footer Utilities & Payment Methods (`#footer-utilities`)
- **Color Scheme:** `color-scheme-dark` (`#13231A` deep cypress bottom bar).
- **Left:** `© 2026 Vander & Finch Clothiers, Melbourne.`
- **Right:** Crisp SVG Payment Method Badges matching the exact list on Atticus Finch:
  - `American Express`, `Apple Pay`, `Google Pay`, `Mastercard`, `Shop Pay`, `Union Pay`, `Visa`.

---

## 5. Product Catalog Data Plan (`data/products.js`)

The product catalog in `data/products.js` will include **20 authentic, richly detailed products** spanning all key categories from Atticus Finch Clothing so that category filtering, brand filtering, search, Quickshop, Wishlist, and Basket checkout feel 100% genuine:

### A. Flagship Footwear (The 8 Homepage Hero Products)
1. **NN.07 + Clarks Originals Wallabee - Brown** (`$335.00` | Brand: `NN.07` | Category: `Footwear` | Subcategory: `Shoes` | `+8 SIZES AVAILABLE` | Sizes: `EU 40`–`EU 46`)
2. **NN.07 x Fracap Italian Leather Boots M127 - Grey Pony** (`$620.00` | Brand: `Fracap` | Category: `Footwear` | Subcategory: `Boots` | `+4 SIZES AVAILABLE` | Sizes: `EU 41`–`EU 44`)
3. **NN.07 x Fracap Italian Leather Boots M127 - Black** (`$620.00` | Brand: `Fracap` | Category: `Footwear` | Subcategory: `Boots` | `+6 SIZES AVAILABLE` | Sizes: `EU 40`–`EU 45`)
4. **NN.07 x Fracap Italian Leather Boots M127 - Dark Brown** (`$620.00` | Brand: `Fracap` | Category: `Footwear` | Subcategory: `Boots` | `+6 SIZES AVAILABLE` | Sizes: `EU 40`–`EU 45`)
5. **Fred Perry x Sanders Chukka Boots - Black** (`$660.00` | Brand: `Fred Perry` | Category: `Footwear` | Subcategory: `Boots` | `+3 SIZES AVAILABLE` | Sizes: `UK 8`, `UK 9`, `UK 10`)
6. **Sebago Campsides Ranger Waxy - Brown** (`$380.00` | Brand: `Sebago` | Category: `Footwear` | Subcategory: `Loafers` | `+5 SIZES AVAILABLE` | Sizes: `US 8`–`US 12`)
7. **Fred Perry x Sanders Chukka Boots - Olive** (`$660.00` | Brand: `Fred Perry` | Category: `Footwear` | Subcategory: `Boots` | `+4 SIZES AVAILABLE` | Sizes: `UK 8`–`UK 11`)
8. **Sebago Aksook Suede Boat Shoe - Sand** (`$295.00` | Brand: `Sebago` | Category: `Footwear` | Subcategory: `Loafers` | `+6 SIZES AVAILABLE` | Sizes: `US 8`–`US 13`)

### B. Apparel, Knitwear & Denim (From Atticus Finch `products.json`)
9. **NN.07 Kevin Ribbed Sweater 6600 - Khaki Beige** (`$200.00` | Brand: `NN.07` | Category: `Clothing` | Subcategory: `Knitwear` | `+4 SIZES AVAILABLE` | Sizes: `S, M, L, XL`)
10. **NN.07 Lars Knitted Polo Cardigan 60019 - Ivory Multi** (`$300.00` | Brand: `NN.07` | Category: `Clothing` | Subcategory: `Knitwear` | `+4 SIZES AVAILABLE` | Sizes: `S, M, L, XL`)
11. **NN.07 Kay Relaxed Linen Trouser 1454 - Black** (`$280.00` | Brand: `NN.07` | Category: `Clothing` | Subcategory: `Chinos & Trousers` | `+4 SIZES AVAILABLE` | Sizes: `30, 32, 34, 36`)
12. **Larriet Archer Harrington Jacket - Clayburn** (`$385.00` | Brand: `Larriet` | Category: `Clothing` | Subcategory: `Jackets` | `+4 SIZES AVAILABLE` | Sizes: `S, M, L, XL`)
13. **Levi's 501 Original Jeans - Found In Cave Selvedge** (`$220.00` | Brand: `Levi's` | Category: `Clothing` | Subcategory: `Denim` | `+8 SIZES AVAILABLE` | Sizes: `29`–`36`)
14. **Fred Perry Twin Tipped Fred Perry Shirt - Forest Night / Ecru** (`$160.00` | Brand: `Fred Perry` | Category: `Clothing` | Subcategory: `Shirts` | `+5 SIZES AVAILABLE` | Sizes: `XS, S, M, L, XL`)
15. **Larriet Cliff Short Sleeve Shirt - Flinders Blue Check** (`$165.00` | Brand: `Larriet` | Category: `Clothing` | Subcategory: `Shirts` | `+4 SIZES AVAILABLE` | Sizes: `S, M, L, XL`)
16. **NN.07 Bari Textured Stitch T-Shirt 6686 - Ivory Multi** (`$180.00` | Sale Price: `$145.00` | Brand: `NN.07` | Category: `Clothing` | Subcategory: `T-Shirts` | `+4 SIZES AVAILABLE` | On Sale)

### C. Accessories & Rare Publications
17. **Moscot Lemtosh Eyeglasses - Tortoise / G-15 Glass** (`$490.00` | Brand: `Moscot` | Category: `Accessories` | Subcategory: `Sunglasses` | `+3 SIZES AVAILABLE` | Sizes: `44mm, 46mm, 49mm`)
18. **Anderson's Woven Stretch Leather Belt - Dark Tan** (`$235.00` | Brand: `Anderson's` | Category: `Accessories` | Subcategory: `Belts` | `+4 SIZES AVAILABLE` | Sizes: `85, 90, 95, 100`)
19. **Science Fiction Cinema Posters 1960s–1980s by Yoshikazu Inoue** (`$100.00` | Brand: `Two Virgins` | Category: `Publications` | Subcategory: `Japanese Magazines` | `HARDCOVER EDITION`)
20. **Vintage Archive T-Shirt Catalog by Chillweeb (Tokyo Edition)** (`$100.00` | Brand: `Two Virgins` | Category: `Publications` | Subcategory: `Books` | `FIRST EDITION`)

---

## 6. Clean Project Folder Architecture

```text
/Users/annorisfernandez/Documents/Geminis/vander-finch-store/
├── DESIGN_SPEC.md              # Complete UI/UX & Architectural Blueprint (this file)
├── index.html                  # Main E-Commerce Storefront (Semantic HTML5, all 11 sections, drawers & modals)
├── assets/
│   ├── css/
│   │   └── styles.css          # Custom CSS token system, responsive grid, animations, drawers, dark footer theme
│   ├── js/
│   │   └── app.js              # Interactive storefront logic: filtering, multi-angle card sliders, Quickshop, Basket, Wishlist, Search, Currency converter
│   └── images/
│       └── logo-emblem.svg     # Custom Vander & Finch SVG architectural crest & wordmark
└── data/
    └── products.js             # Rich 20-product catalog with multi-angle high-res imagery, sizes, brands, and editorial descriptions
```
