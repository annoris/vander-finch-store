/**
 * ==========================================================================
 * Copyright (c) 2026 Annoris / Vander & Finch Clothiers. All Rights Reserved.
 * PROPRIETARY SOFTWARE — Unauthorized copying, cloning, or commercial use
 * without a verified Solana (SOL) license is strictly prohibited.
 * Official Demo: https://annoris.github.io/vander-finch-store/
 * ==========================================================================
 * VANDER & FINCH — Storefront Application Logic
 * Clean modular ES6 vanilla JavaScript — zero external runtime dependencies.
 */

(() => {
  'use strict';

  // Proprietary copyright notice in DevTools console
  if (typeof console !== 'undefined' && console.log) {
    console.log(
      '%c © 2026 Annoris / Vander & Finch Clothiers — All Rights Reserved ',
      'background:#1B3024;color:#FAF8F5;font-weight:700;padding:6px 10px;border:1px solid #C8A97E;border-radius:4px;'
    );
    console.log(
      '%cProprietary source code. Copying or commercial use without a verified Solana (SOL) license is prohibited. See README.md for full clean source access.',
      'color:#5E625C;font-size:12px;'
    );
  }

  // Lightweight right-click deterrent (preserves all interactive UI & Live Demo)
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  const DATA = window.VANDER_FINCH_DATA;
  if (!DATA) {
    console.error('Vander & Finch: VANDER_FINCH_DATA not found.');
    return;
  }

  const STORAGE_KEYS = {
    basket: 'vf_basket_v1',
    wishlist: 'vf_wishlist_v1',
    currency: 'vf_currency_v1'
  };

  const FREE_SHIPPING_THRESHOLD_AUD = 150;

  // =========================================================================
  // STATE
  // =========================================================================
  const state = {
    currency: loadStorage(STORAGE_KEYS.currency, 'AUD'),
    basket: loadStorage(STORAGE_KEYS.basket, []),
    wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
    activeTab: 'footwear',
    activeFilter: null, // { type, value, label }
    activeOverlay: null,
    quickshopProductId: null,
    quickshopSize: null
  };

  if (!DATA.currencies[state.currency]) {
    state.currency = 'AUD';
  }

  // =========================================================================
  // STORAGE & FORMATTING HELPERS
  // =========================================================================
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(amountAud) {
    const cur = DATA.currencies[state.currency] || DATA.currencies.AUD;
    const converted = Number(amountAud) * cur.rate;
    const formatted = cur.code === 'JPY'
      ? Math.round(converted).toLocaleString('en-US')
      : converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${cur.symbol}${formatted}`;
  }

  function getProductById(id) {
    return DATA.products.find((p) => p.id === id) || null;
  }

  function getFallbackUrl(kind = 'product') {
    return (DATA.fallbackImages && DATA.fallbackImages[kind]) ||
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=80';
  }

  function bindImageFallbacks(root = document) {
    root.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = getFallbackUrl(img.dataset.fallback || 'product');
      });
    });
  }

  // =========================================================================
  // TOAST NOTIFICATIONS
  // =========================================================================
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
      setTimeout(() => toast.remove(), 240);
    }, 2800);
  }

  // =========================================================================
  // SCROLL-REVEAL OBSERVER
  // =========================================================================
  let revealObserver = null;

  function initRevealObserver() {
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
    }
    observeReveals(document);
  }

  function observeReveals(root = document) {
    const elements = root.querySelectorAll('.reveal:not(.is-visible)');
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (!revealObserver || rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // =========================================================================
  // HERO & STOREFRONT MEDIA
  // =========================================================================
  function initHeroAndStorefrontMedia() {
    const heroFallback = document.getElementById('heroFallback');
    const heroVideo = document.getElementById('heroVideo');
    const storefrontImg = document.getElementById('storefrontImg');

    if (heroFallback && DATA.heroMedia?.posterUrl) {
      heroFallback.dataset.fallback = 'editorial';
      heroFallback.src = DATA.heroMedia.posterUrl;
    }

    if (heroVideo && DATA.heroMedia?.videoUrl) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced) {
        heroVideo.poster = DATA.heroMedia.posterUrl || '';
        heroVideo.src = DATA.heroMedia.videoUrl;
        heroVideo.style.opacity = '0';
        heroVideo.addEventListener('canplay', () => {
          heroVideo.play().then(() => {
            heroVideo.style.opacity = '1';
          }).catch(() => {
            heroVideo.style.opacity = '0';
          });
        }, { once: true });
        heroVideo.addEventListener('error', () => {
          heroVideo.style.display = 'none';
        }, { once: true });
      }
    }

    if (storefrontImg && DATA.heroMedia?.storefrontImageUrl) {
      storefrontImg.dataset.fallback = 'storefront';
      storefrontImg.src = DATA.heroMedia.storefrontImageUrl;
    }

    bindImageFallbacks(document);
  }

  // =========================================================================
  // STICKY HEADER SCROLL STATE
  // =========================================================================
  function initStickyHeader() {
    const header = document.getElementById('header-section');
    if (!header) return;

    const updateHeader = () => {
      if (window.scrollY > 40) {
        header.classList.remove('is-transparent');
        header.classList.add('is-scrolled');
      } else {
        header.classList.add('is-transparent');
        header.classList.remove('is-scrolled');
      }
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // =========================================================================
  // PRODUCT FILTERING & GRID RENDERING
  // =========================================================================
  function getFilteredProducts() {
    const list = DATA.products;

    if (state.activeFilter) {
      const { type, value } = state.activeFilter;
      switch (type) {
        case 'category':
          return list.filter((p) => p.category.toLowerCase() === value.toLowerCase());
        case 'subcategory':
          return list.filter((p) => p.subcategory.toLowerCase() === value.toLowerCase());
        case 'brand':
          return list.filter(
            (p) =>
              p.brand.toLowerCase() === value.toLowerCase() ||
              (p.secondaryBrand && p.secondaryBrand.toLowerCase() === value.toLowerCase())
          );
        case 'sale':
          return list.filter((p) => p.isSale);
        case 'restocked':
          return list.filter((p) => p.category.toLowerCase() === value.toLowerCase());
        default:
          return list;
      }
    }

    switch (state.activeTab) {
      case 'footwear':
        return list.filter((p) => p.featuredHome);
      case 'latest':
        return list.filter((p) => p.isNew);
      case 'clothing':
        return list.filter((p) => p.category === 'Clothing');
      case 'pubacc':
        return list.filter((p) => p.category === 'Publications' || p.category === 'Accessories');
      case 'all':
      default:
        return list;
    }
  }

  const TAB_TITLES = {
    footwear: 'Footwear',
    latest: 'Latest Arrivals',
    clothing: 'Clothing & Knitwear',
    pubacc: 'Publications & Accessories',
    all: 'All Products'
  };

  function renderProductGrid() {
    const grid = document.getElementById('productGrid');
    const heading = document.getElementById('catalogHeading');
    const countLabel = document.getElementById('catalogCount');
    const activeFilterBar = document.getElementById('activeFilterBar');
    const activeFilterPill = document.getElementById('activeFilterPill');
    if (!grid) return;

    const products = getFilteredProducts();

    // Update heading & count
    if (heading) {
      heading.textContent = state.activeFilter
        ? state.activeFilter.label
        : (TAB_TITLES[state.activeTab] || 'Products');
    }
    if (countLabel) {
      countLabel.textContent = `${products.length} ${products.length === 1 ? 'product' : 'products'}`;
    }

    // Update tab active states
    document.querySelectorAll('.category-tab[data-tab]').forEach((btn) => {
      const isActive = !state.activeFilter && btn.dataset.tab === state.activeTab;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    // Update active filter bar
    if (activeFilterBar && activeFilterPill) {
      if (state.activeFilter) {
        activeFilterPill.textContent = state.activeFilter.label;
        activeFilterBar.hidden = false;
      } else {
        activeFilterBar.hidden = true;
      }
    }

    if (products.length === 0) {
      grid.innerHTML = `
        <div class="grid-empty drawer-empty">
          <p class="drawer-empty-title">No products found</p>
          <p class="drawer-empty-sub">Try clearing your filter or exploring another collection.</p>
          <button type="button" class="btn-secondary" style="max-width:220px" data-action="reset-filter">Show All Products</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = products
      .map((product, index) => {
        const delayClass = `reveal-delay-${(index % 4) + 1}`;
        const isWishlisted = state.wishlist.includes(product.id);
        const hasMultiple = product.images.length > 1;
        const slidesHtml = product.images
          .map(
            (src, i) => `
            <img
              class="card-slide-img${i === 0 ? ' is-active' : ''}"
              src="${escapeHtml(src)}"
              alt="${escapeHtml(product.title)} — view ${i + 1}"
              loading="lazy"
              data-fallback="product"
              data-slide-index="${i}"
            >`
          )
          .join('');

        const dotsHtml = hasMultiple
          ? `<div class="card-slide-dots" aria-hidden="true">${product.images
              .map((_, i) => `<span class="card-slide-dot${i === 0 ? ' is-active' : ''}"></span>`)
              .join('')}</div>`
          : '';

        const controlsHtml = hasMultiple
          ? `
            <button type="button" class="slideshow-control slideshow-control--previous" data-slide-dir="-1" aria-label="Previous image">
              <svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-chevron-left"/></svg>
            </button>
            <button type="button" class="slideshow-control slideshow-control--next" data-slide-dir="1" aria-label="Next image">
              <svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-chevron-right"/></svg>
            </button>`
          : '';

        const priceHtml = product.compareAtPrice
          ? `<span class="price-compare">${formatPrice(product.compareAtPrice)}</span><span class="price-sale">${formatPrice(product.price)}</span>`
          : `<span>${formatPrice(product.price)}</span>`;

        return `
          <article class="product-card reveal ${delayClass}" data-product-id="${escapeHtml(product.id)}" data-slide-current="0">
            <button
              type="button"
              class="iWishAddColl${isWishlisted ? ' is-wishlisted' : ''}"
              data-wishlist-toggle="${escapeHtml(product.id)}"
              aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
              aria-pressed="${isWishlisted}"
            >
              <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-heart"/></svg>
            </button>

            <div class="card-gallery" data-open-quickshop="${escapeHtml(product.id)}">
              <div class="card-gallery-slides">${slidesHtml}</div>
              ${controlsHtml}
              ${dotsHtml}
              <div class="card-hover-actions">
                <button type="button" class="card-action-btn" data-quick-add="${escapeHtml(product.id)}">
                  <svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><use href="#i-plus"/></svg>
                  <span>Add</span>
                </button>
                <button type="button" class="card-action-btn" data-open-quickshop="${escapeHtml(product.id)}">
                  <span>Quickshop</span>
                </button>
              </div>
            </div>

            <div class="card-details">
              <h3 class="card-title" data-open-quickshop="${escapeHtml(product.id)}">${escapeHtml(product.title)}</h3>
              <div class="card-price-row">${priceHtml}</div>
              <p class="variants-count">${escapeHtml(product.variantsCountLabel)}</p>
            </div>
          </article>
        `;
      })
      .join('');

    bindImageFallbacks(grid);
    observeReveals(grid);
  }

  function applyFilterString(filterStr, scrollToCatalog = true) {
    if (!filterStr) return;
    const colonIdx = filterStr.indexOf(':');
    if (colonIdx === -1) return;
    const type = filterStr.slice(0, colonIdx);
    const value = filterStr.slice(colonIdx + 1);

    if (type === 'tab') {
      state.activeFilter = null;
      state.activeTab = value;
    } else {
      let label = value;
      if (type === 'sale') label = 'Archive Sale';
      if (type === 'restocked') label = `Restocked ${value}`;
      state.activeFilter = { type, value, label };
    }

    renderProductGrid();

    if (scrollToCatalog) {
      const section = document.getElementById('product-list-section');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  // =========================================================================
  // BRAND SPOTLIGHTS & LOOKBOOK FEED
  // =========================================================================
  function renderBrandSpotlights() {
    const grid = document.getElementById('collectionGrid');
    if (!grid || !Array.isArray(DATA.brandSpotlights)) return;

    grid.innerHTML = DATA.brandSpotlights
      .map(
        (item, index) => `
        <article class="collection-card reveal reveal-delay-${(index % 3) + 1}">
          <div class="collection-media" data-filter="brand:${escapeHtml(item.filterBrand)}" role="button" tabindex="0" aria-label="Shop ${escapeHtml(item.brand)}">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.brand)} editorial lookbook" loading="lazy" data-fallback="editorial">
          </div>
          <div class="collection-content">
            <h3 class="collection-title">${escapeHtml(item.brand)}</h3>
            <p class="collection-bio">${escapeHtml(item.description)}</p>
            <button type="button" class="collection-cta" data-filter="brand:${escapeHtml(item.filterBrand)}">${escapeHtml(item.ctaText)}</button>
          </div>
        </article>
      `
      )
      .join('');

    bindImageFallbacks(grid);
    observeReveals(grid);
  }

  function renderLookbookFeed() {
    const grid = document.getElementById('instafeedGrid');
    if (!grid || !Array.isArray(DATA.lookbookFeed)) return;

    grid.innerHTML = DATA.lookbookFeed
      .map(
        (item, index) => `
        <button
          type="button"
          class="instafeed-item reveal reveal-delay-${(index % 4) + 1}"
          data-open-quickshop="${escapeHtml(item.tagProductId)}"
          aria-label="Shop ${escapeHtml(item.tagLabel)}"
        >
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.caption)}" loading="lazy" data-fallback="product">
          <div class="instafeed-overlay">
            <div class="instafeed-tag-top">
              <span>${escapeHtml(item.tagLabel)}</span>
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><use href="#i-instagram"/></svg>
            </div>
            <p class="instafeed-caption">${escapeHtml(item.caption)}</p>
            <span class="instafeed-shop-pill">Shop piece</span>
          </div>
        </button>
      `
      )
      .join('');

    bindImageFallbacks(grid);
    observeReveals(grid);
  }

  // =========================================================================
  // BASKET & WISHLIST STATE MANAGEMENT
  // =========================================================================
  function addToBasket(productId, size = null) {
    const product = getProductById(productId);
    if (!product) return;
    const chosenSize = size || (product.sizes && product.sizes[0]) || 'One Size';
    const existing = state.basket.find((item) => item.id === productId && item.size === chosenSize);
    if (existing) {
      existing.qty += 1;
    } else {
      state.basket.push({ id: productId, size: chosenSize, qty: 1 });
    }
    saveStorage(STORAGE_KEYS.basket, state.basket);
    renderBasket();
    showToast(`Added ${product.title} (${chosenSize}) to basket`);
  }

  function updateBasketQty(productId, size, delta) {
    const idx = state.basket.findIndex((item) => item.id === productId && item.size === size);
    if (idx === -1) return;
    state.basket[idx].qty += delta;
    if (state.basket[idx].qty <= 0) {
      state.basket.splice(idx, 1);
    }
    saveStorage(STORAGE_KEYS.basket, state.basket);
    renderBasket();
  }

  function removeFromBasket(productId, size) {
    state.basket = state.basket.filter((item) => !(item.id === productId && item.size === size));
    saveStorage(STORAGE_KEYS.basket, state.basket);
    renderBasket();
  }

  function renderBasket() {
    const countBadge = document.getElementById('basketCount');
    const drawerCount = document.getElementById('basketDrawerCount');
    const body = document.getElementById('basketBody');
    const footer = document.getElementById('basketFooter');
    const subtotalEl = document.getElementById('basketSubtotal');
    const progressText = document.getElementById('shippingProgressText');
    const progressBar = document.getElementById('shippingProgressBar');
    const progressTrack = document.getElementById('shippingProgressTrack');

    const totalItems = state.basket.reduce((sum, item) => sum + item.qty, 0);
    const subtotalAud = state.basket.reduce((sum, item) => {
      const p = getProductById(item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);

    if (countBadge) countBadge.textContent = String(totalItems);
    if (drawerCount) drawerCount.textContent = `(${totalItems})`;
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalAud);

    // Free shipping progress bar
    const pct = Math.min(100, Math.round((subtotalAud / FREE_SHIPPING_THRESHOLD_AUD) * 100));
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(pct));
    if (progressText) {
      if (subtotalAud >= FREE_SHIPPING_THRESHOLD_AUD) {
        progressText.textContent = 'You have unlocked complimentary express shipping.';
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD_AUD - subtotalAud;
        progressText.textContent = `Spend ${formatPrice(remaining)} more for free shipping`;
      }
    }

    if (!body) return;

    if (state.basket.length === 0) {
      body.innerHTML = `
        <div class="drawer-empty">
          <p class="drawer-empty-title">Your basket is empty</p>
          <p class="drawer-empty-sub">Explore our latest Copenhagen tailoring and hand-welted Italian footwear.</p>
          <button type="button" class="btn-primary" style="max-width:220px" data-close>Continue Shopping</button>
        </div>
      `;
      if (footer) footer.hidden = true;
      return;
    }

    if (footer) footer.hidden = false;

    body.innerHTML = `
      <ul class="basket-item-list">
        ${state.basket
          .map((item) => {
            const p = getProductById(item.id);
            if (!p) return '';
            return `
              <li class="basket-item">
                <img class="basket-item-img" src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)}" data-fallback="product">
                <div class="basket-item-info">
                  <div class="basket-item-top">
                    <p class="basket-item-title">${escapeHtml(p.title)}</p>
                    <button type="button" class="basket-item-remove" data-basket-remove="${escapeHtml(p.id)}" data-size="${escapeHtml(item.size)}">Remove</button>
                  </div>
                  <p class="basket-item-meta">${escapeHtml(p.brand)} · Size ${escapeHtml(item.size)}</p>
                  <div class="basket-item-bottom">
                    <div class="qty-stepper" aria-label="Quantity">
                      <button type="button" class="qty-btn" data-basket-qty="-1" data-id="${escapeHtml(p.id)}" data-size="${escapeHtml(item.size)}" aria-label="Decrease quantity">−</button>
                      <span class="qty-val">${item.qty}</span>
                      <button type="button" class="qty-btn" data-basket-qty="1" data-id="${escapeHtml(p.id)}" data-size="${escapeHtml(item.size)}" aria-label="Increase quantity">+</button>
                    </div>
                    <strong>${formatPrice(p.price * item.qty)}</strong>
                  </div>
                </div>
              </li>
            `;
          })
          .join('')}
      </ul>
    `;

    bindImageFallbacks(body);
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`Saved ${product.title} to wishlist`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed ${product.title} from wishlist`);
    }
    saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    renderWishlist();
    syncWishlistButtons();
  }

  function syncWishlistButtons() {
    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.dataset.wishlistToggle;
      const active = state.wishlist.includes(id);
      btn.classList.toggle('is-wishlisted', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', active ? 'Remove from wishlist' : 'Add to wishlist');
    });
  }

  function renderWishlist() {
    const countBadge = document.getElementById('wishlistCount');
    const drawerCount = document.getElementById('wishlistDrawerCount');
    const body = document.getElementById('wishlistBody');

    if (countBadge) countBadge.textContent = String(state.wishlist.length);
    if (drawerCount) drawerCount.textContent = `(${state.wishlist.length})`;
    if (!body) return;

    if (state.wishlist.length === 0) {
      body.innerHTML = `
        <div class="drawer-empty">
          <p class="drawer-empty-title">No saved items yet</p>
          <p class="drawer-empty-sub">Tap the heart icon on any piece to save it for later.</p>
          <button type="button" class="btn-secondary" style="max-width:220px" data-close>Explore Catalog</button>
        </div>
      `;
      return;
    }

    body.innerHTML = `
      <ul class="basket-item-list">
        ${state.wishlist
          .map((id) => {
            const p = getProductById(id);
            if (!p) return '';
            return `
              <li class="basket-item">
                <img class="basket-item-img" src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)}" data-fallback="product">
                <div class="basket-item-info">
                  <div class="basket-item-top">
                    <p class="basket-item-title">${escapeHtml(p.title)}</p>
                    <button type="button" class="basket-item-remove" data-wishlist-toggle="${escapeHtml(p.id)}">Remove</button>
                  </div>
                  <p class="basket-item-meta">${escapeHtml(p.brand)} · ${formatPrice(p.price)}</p>
                  <div class="basket-item-bottom">
                    <button type="button" class="btn-primary" style="height:32px;font-size:11px" data-move-to-basket="${escapeHtml(p.id)}">Move to Basket</button>
                  </div>
                </div>
              </li>
            `;
          })
          .join('')}
      </ul>
    `;

    bindImageFallbacks(body);
  }

  // =========================================================================
  // QUICKSHOP MODAL
  // =========================================================================
  function openQuickshop(productId) {
    const product = getProductById(productId);
    const content = document.getElementById('quickshopContent');
    if (!product || !content) return;

    state.quickshopProductId = product.id;
    state.quickshopSize = (product.sizes && product.sizes[0]) || 'One Size';

    const thumbsHtml = product.images
      .map(
        (src, i) => `
        <img
          class="quickshop-thumb${i === 0 ? ' is-active' : ''}"
          src="${escapeHtml(src)}"
          alt="${escapeHtml(product.title)} thumbnail ${i + 1}"
          data-quickshop-thumb="${escapeHtml(src)}"
          data-fallback="product"
        >`
      )
      .join('');

    const sizesHtml = (product.sizes || ['One Size'])
      .map(
        (size, i) => `
        <button
          type="button"
          class="size-pill${i === 0 ? ' is-selected' : ''}"
          data-quickshop-size="${escapeHtml(size)}"
        >${escapeHtml(size)}</button>`
      )
      .join('');

    const detailsHtml = (product.details || [])
      .map((d) => `<li>${escapeHtml(d)}</li>`)
      .join('');

    const priceHtml = product.compareAtPrice
      ? `<span class="price-compare" style="margin-right:8px">${formatPrice(product.compareAtPrice)}</span><span class="price-sale">${formatPrice(product.price)}</span>`
      : formatPrice(product.price);

    content.innerHTML = `
      <div class="quickshop-grid">
        <div class="quickshop-gallery">
          <div class="quickshop-main-img-wrap">
            <img class="quickshop-main-img" id="quickshopMainImg" src="${escapeHtml(product.images[0])}" alt="${escapeHtml(product.title)}" data-fallback="product">
          </div>
          ${product.images.length > 1 ? `<div class="quickshop-thumbs">${thumbsHtml}</div>` : ''}
        </div>
        <div class="quickshop-details">
          <div>
            <p class="quickshop-brand">${escapeHtml(product.brand)}${product.secondaryBrand ? ` × ${escapeHtml(product.secondaryBrand)}` : ''}</p>
            <h2 class="quickshop-title" id="quickshopTitle">${escapeHtml(product.title)}</h2>
          </div>
          <p class="quickshop-price">${priceHtml}</p>
          <div>
            <div class="size-selector-header">
              <span>Select Size</span>
              <button type="button" class="editorial-link" style="font-size:11px" data-modal="sizeguide">Size Guide</button>
            </div>
            <div class="size-pills">${sizesHtml}</div>
          </div>
          <button type="button" class="btn-primary" id="quickshopAddBtn">Add to Basket — ${formatPrice(product.price)}</button>
          <p class="quickshop-desc">${escapeHtml(product.description)}</p>
          ${detailsHtml ? `<ul class="quickshop-specs">${detailsHtml}</ul>` : ''}
        </div>
      </div>
    `;

    bindImageFallbacks(content);
    openOverlay('quickshopModal');
  }

  // =========================================================================
  // LIVE SEARCH DRAWER
  // =========================================================================
  function renderSearchResults(query = '') {
    const status = document.getElementById('searchStatus');
    const resultsList = document.getElementById('searchResults');
    if (!status || !resultsList) return;

    const q = query.trim().toLowerCase();
    const matches = q
      ? DATA.products.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            (p.secondaryBrand && p.secondaryBrand.toLowerCase().includes(q)) ||
            p.category.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q)
        )
      : DATA.products.slice(0, 6);

    status.textContent = q
      ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for "${query.trim()}"`
      : 'Featured archive pieces';

    if (matches.length === 0) {
      resultsList.innerHTML = `
        <li class="drawer-empty" style="min-height:160px">
          <p class="drawer-empty-title">No matching pieces</p>
          <p class="drawer-empty-sub">Try searching for NN.07, Fracap, Fred Perry, or Publications.</p>
        </li>
      `;
      return;
    }

    resultsList.innerHTML = matches
      .map(
        (p) => `
        <li class="basket-item search-result" data-open-quickshop="${escapeHtml(p.id)}" tabindex="0" role="button">
          <img class="basket-item-img" src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)}" data-fallback="product">
          <div class="basket-item-info">
            <p class="basket-item-title">${escapeHtml(p.title)}</p>
            <p class="basket-item-meta">${escapeHtml(p.brand)} · ${escapeHtml(p.subcategory)}</p>
            <strong>${formatPrice(p.price)}</strong>
          </div>
        </li>
      `
      )
      .join('');

    bindImageFallbacks(resultsList);
  }

  // =========================================================================
  // CURRENCY / REGION SELECTOR
  // =========================================================================
  function initCurrencySelector() {
    const select = document.getElementById('regionSelect');
    if (!select) return;

    select.innerHTML = Object.values(DATA.currencies)
      .map((c) => `<option value="${escapeHtml(c.code)}"${c.code === state.currency ? ' selected' : ''}>${escapeHtml(c.label)}</option>`)
      .join('');

    select.addEventListener('change', () => {
      state.currency = select.value;
      saveStorage(STORAGE_KEYS.currency, state.currency);
      updateAllPrices();
      showToast(`Currency updated to ${state.currency}`);
    });

    updateAllPrices();
  }

  function updateAllPrices() {
    document.querySelectorAll('[data-price-aud]').forEach((el) => {
      const aud = parseFloat(el.dataset.priceAud);
      if (!Number.isNaN(aud)) {
        el.textContent = formatPrice(aud);
      }
    });
    renderProductGrid();
    renderBasket();
    renderWishlist();
    if (state.activeOverlay === 'quickshopModal' && state.quickshopProductId) {
      openQuickshop(state.quickshopProductId);
    }
  }

  // =========================================================================
  // MOBILE NAVIGATION ACCORDION (BUILT FROM PRIMARY NAV)
  // =========================================================================
  function buildMobileNav() {
    const primaryList = document.getElementById('primaryNavList');
    const mobileList = document.getElementById('mobileNavList');
    if (!primaryList || !mobileList) return;

    const items = Array.from(primaryList.children);
    mobileList.innerHTML = items
      .map((li) => {
        const topLink = li.querySelector(':scope > a');
        const dropdown = li.querySelector(':scope > .nav-dropdown');
        if (!topLink) return '';

        const label = topLink.textContent.trim();
        const filter = topLink.dataset.filter ? `data-filter="${escapeHtml(topLink.dataset.filter)}"` : '';
        const action = topLink.dataset.action ? `data-action="${escapeHtml(topLink.dataset.action)}"` : '';

        if (!dropdown) {
          return `
            <li class="mobile-nav-item">
              <a href="${escapeHtml(topLink.getAttribute('href') || '#')}" class="mobile-nav-row" ${filter} ${action} data-close-mobile>
                <span>${escapeHtml(label)}</span>
              </a>
            </li>
          `;
        }

        const subLinks = Array.from(dropdown.querySelectorAll('a'))
          .map(
            (a) => `
            <a href="${escapeHtml(a.getAttribute('href') || '#')}" class="mobile-submenu-link" data-filter="${escapeHtml(a.dataset.filter || '')}" data-close-mobile>
              ${escapeHtml(a.textContent.trim())}
            </a>`
          )
          .join('');

        return `
          <li class="mobile-nav-item">
            <button type="button" class="mobile-nav-row" data-mobile-accordion aria-expanded="false">
              <span>${escapeHtml(label)}</span>
              <svg class="mobile-nav-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><use href="#i-chevron-down"/></svg>
            </button>
            <div class="mobile-submenu">${subLinks}</div>
          </li>
        `;
      })
      .join('');
  }

  // =========================================================================
  // OVERLAYS (DRAWERS & MODALS)
  // =========================================================================
  function openOverlay(id) {
    closeAllOverlays();
    const el = document.getElementById(id);
    const backdrop = document.getElementById('backdrop');
    if (!el) return;

    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    if (backdrop) {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
    state.activeOverlay = id;

    if (id === 'mobileNavDrawer') {
      const btn = document.getElementById('mobileMenuBtn');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    }
    if (id === 'searchDrawer') {
      const input = document.getElementById('searchInput');
      renderSearchResults(input ? input.value : '');
      setTimeout(() => input && input.focus(), 120);
    }
  }

  function closeAllOverlays() {
    document.querySelectorAll('.drawer.is-open, .modal-container.is-open').forEach((el) => {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });
    const backdrop = document.getElementById('backdrop');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    state.activeOverlay = null;
  }

  function openInfoModal(templateName) {
    const content = document.getElementById('infoModalContent');
    if (!content) return;

    if (templateName === 'giftcard') {
      content.innerHTML = `
        <h2 class="info-modal-title" id="infoModalTitle">Digital Gift Card</h2>
        <div class="info-modal-body">
          <p>Give the freedom of choice across our Gertrude Street boutique and online archive. Vander &amp; Finch digital gift cards are delivered instantly by email and never expire.</p>
          <p>Available in <strong>${formatPrice(100)}</strong>, <strong>${formatPrice(250)}</strong>, and <strong>${formatPrice(500)}</strong> denominations.</p>
          <button type="button" class="btn-primary" data-action="giftcard-notify">Request Gift Card via Concierge</button>
        </div>
      `;
      openOverlay('infoModal');
      return;
    }

    const tpl = document.getElementById(`tpl-${templateName}`);
    if (!tpl) return;
    content.innerHTML = '';
    content.appendChild(tpl.content.cloneNode(true));
    openOverlay('infoModal');
  }

  // =========================================================================
  // EVENT DELEGATION & INTERACTIONS
  // =========================================================================
  function bindEvents() {
    // Backdrop & close buttons
    document.getElementById('backdrop')?.addEventListener('click', closeAllOverlays);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeOverlay) {
        closeAllOverlays();
      }
    });

    // Header buttons
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => openOverlay('mobileNavDrawer'));
    document.getElementById('searchBtn')?.addEventListener('click', () => openOverlay('searchDrawer'));
    document.getElementById('wishlistBtn')?.addEventListener('click', () => openOverlay('wishlistDrawer'));
    document.getElementById('basketBtn')?.addEventListener('click', () => openOverlay('basketDrawer'));

    // Category tabs
    document.querySelectorAll('.category-tab[data-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activeFilter = null;
        state.activeTab = tab.dataset.tab;
        renderProductGrid();
      });
    });

    // Reset filter button
    document.getElementById('resetFilterBtn')?.addEventListener('click', () => {
      state.activeFilter = null;
      state.activeTab = 'footwear';
      renderProductGrid();
    });

    // Checkout & View Basket buttons
    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
      closeAllOverlays();
      showToast('Proceeding to secure checkout — Fitzroy dispatch ready.');
    });

    document.getElementById('viewBasketBtn')?.addEventListener('click', () => {
      showToast('Basket synced locally. Ready for checkout.');
    });

    // Live Search
    const searchInput = document.getElementById('searchInput');
    const searchForm = document.getElementById('searchForm');
    if (searchInput) {
      searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
    }
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        renderSearchResults(searchInput ? searchInput.value : '');
      });
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    if (newsletterForm && newsletterEmail) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = newsletterEmail.value.trim();
        if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          newsletterEmail.setAttribute('aria-invalid', 'true');
          newsletterEmail.focus();
          showToast('Please enter a valid email address.');
          return;
        }
        newsletterEmail.removeAttribute('aria-invalid');
        newsletterEmail.value = '';
        showToast('Welcome to Vander & Finch. You are subscribed.');
      });
    }

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const target = e.target;

      // Close buttons
      if (target.closest('[data-close]')) {
        closeAllOverlays();
        return;
      }

      // Mobile accordion toggle
      const accordionBtn = target.closest('[data-mobile-accordion]');
      if (accordionBtn) {
        const li = accordionBtn.closest('.mobile-nav-item');
        if (li) {
          const expanded = li.classList.toggle('is-expanded');
          accordionBtn.setAttribute('aria-expanded', String(expanded));
        }
        return;
      }

      // Close mobile nav on link click
      if (target.closest('[data-close-mobile]')) {
        closeAllOverlays();
      }

      // Product card multi-image slider arrows
      const slideBtn = target.closest('[data-slide-dir]');
      if (slideBtn) {
        e.stopPropagation();
        const card = slideBtn.closest('.product-card');
        if (!card) return;
        const imgs = card.querySelectorAll('.card-slide-img');
        const dots = card.querySelectorAll('.card-slide-dot');
        if (imgs.length <= 1) return;
        const dir = Number(slideBtn.dataset.slideDir);
        const current = Number(card.dataset.slideCurrent || 0);
        const next = (current + dir + imgs.length) % imgs.length;
        imgs.forEach((img, i) => img.classList.toggle('is-active', i === next));
        dots.forEach((dot, i) => dot.classList.toggle('is-active', i === next));
        card.dataset.slideCurrent = String(next);
        return;
      }

      // Quick Add (+ Add) with checkmark feedback
      const quickAddBtn = target.closest('[data-quick-add]');
      if (quickAddBtn) {
        e.stopPropagation();
        const id = quickAddBtn.dataset.quickAdd;
        addToBasket(id);
        quickAddBtn.classList.add('is-added', 'is-bursting');
        quickAddBtn.innerHTML = '<svg fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-check"/></svg><span>Added</span>';
        setTimeout(() => {
          quickAddBtn.classList.remove('is-added', 'is-bursting');
          quickAddBtn.innerHTML = '<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><use href="#i-plus"/></svg><span>Add</span>';
        }, 1200);
        return;
      }

      // Wishlist toggle
      const wishBtn = target.closest('[data-wishlist-toggle]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.wishlistToggle);
        return;
      }

      // Move from wishlist to basket
      const moveBtn = target.closest('[data-move-to-basket]');
      if (moveBtn) {
        const id = moveBtn.dataset.moveToBasket;
        addToBasket(id);
        state.wishlist = state.wishlist.filter((w) => w !== id);
        saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
        renderWishlist();
        syncWishlistButtons();
        openOverlay('basketDrawer');
        return;
      }

      // Basket quantity stepper
      const qtyBtn = target.closest('[data-basket-qty]');
      if (qtyBtn) {
        updateBasketQty(qtyBtn.dataset.id, qtyBtn.dataset.size, Number(qtyBtn.dataset.basketQty));
        return;
      }

      // Basket remove item
      const removeBtn = target.closest('[data-basket-remove]');
      if (removeBtn) {
        removeFromBasket(removeBtn.dataset.basketRemove, removeBtn.dataset.size);
        return;
      }

      // Open Quickshop
      const quickshopTrigger = target.closest('[data-open-quickshop]');
      if (quickshopTrigger) {
        openQuickshop(quickshopTrigger.dataset.openQuickshop);
        return;
      }

      // Quickshop thumbnail switch
      const thumb = target.closest('[data-quickshop-thumb]');
      if (thumb) {
        const mainImg = document.getElementById('quickshopMainImg');
        if (mainImg) mainImg.src = thumb.dataset.quickshopThumb;
        thumb.parentElement.querySelectorAll('.quickshop-thumb').forEach((t) => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
        return;
      }

      // Quickshop size pill
      const sizePill = target.closest('[data-quickshop-size]');
      if (sizePill) {
        state.quickshopSize = sizePill.dataset.quickshopSize;
        sizePill.parentElement.querySelectorAll('.size-pill').forEach((p) => p.classList.remove('is-selected'));
        sizePill.classList.add('is-selected');
        return;
      }

      // Quickshop Add to Basket
      if (target.closest('#quickshopAddBtn')) {
        if (state.quickshopProductId) {
          addToBasket(state.quickshopProductId, state.quickshopSize);
          openOverlay('basketDrawer');
        }
        return;
      }

      // Search popular query pills
      const queryPill = target.closest('.query-pill[data-query]');
      if (queryPill) {
        const input = document.getElementById('searchInput');
        if (input) {
          input.value = queryPill.dataset.query;
          renderSearchResults(input.value);
          input.focus();
        }
        return;
      }

      // Info modals
      const modalTrigger = target.closest('[data-modal]');
      if (modalTrigger) {
        openInfoModal(modalTrigger.dataset.modal);
        return;
      }

      // Special actions
      const actionEl = target.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.dataset.action;
        if (action === 'home') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (action === 'giftcard') {
          e.preventDefault();
          openInfoModal('giftcard');
        } else if (action === 'giftcard-notify') {
          closeAllOverlays();
          showToast('Concierge notified — email store@vanderfinch.com.au for instant issue.');
        } else if (action === 'about') {
          e.preventDefault();
          document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'contact') {
          e.preventDefault();
          document.getElementById('storefront-media-content')?.scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'reset-filter') {
          state.activeFilter = null;
          state.activeTab = 'all';
          renderProductGrid();
        }
        return;
      }

      // Category / Brand / Subcategory / Sale filters
      const filterEl = target.closest('[data-filter]');
      if (filterEl) {
        e.preventDefault();
        applyFilterString(filterEl.dataset.filter, true);
      }
    });

    // Order lookup form inside info modal (delegated submit)
    document.addEventListener('submit', (e) => {
      if (e.target && e.target.id === 'orderLookupForm') {
        e.preventDefault();
        const email = document.getElementById('lookupEmail')?.value.trim();
        const order = document.getElementById('lookupOrder')?.value.trim();
        if (!email || !order) {
          showToast('Please enter both your email and order number.');
          return;
        }
        closeAllOverlays();
        showToast(`Order ${order.toUpperCase()} lookup sent to ${email}.`);
      }
    });
  }

  // =========================================================================
  // INITIALIZATION
  // =========================================================================
  function init() {
    initStickyHeader();
    initHeroAndStorefrontMedia();
    buildMobileNav();
    initCurrencySelector();
    renderBrandSpotlights();
    renderLookbookFeed();
    initRevealObserver();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
