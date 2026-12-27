(() => {
  'use strict';

  const PRODUCTS = [
    {
      id: 'p1',
      name: 'Aether Pro ANC Wireless Headphones',
      category: 'Electronics',
      priceINR: 12999,
      originalINR: 16999,
      rating: 4.9,
      reviews: 342,
      badge: 'Bestseller',
      badgeType: 'badge-hot',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      variants: ['Obsidian Black', 'Champagne Silver', 'Midnight Navy'],
      description: 'Studio-grade hybrid active noise cancellation with 45-hour battery life, spatial audio, and plush memory-foam ear cushions.'
    },
    {
      id: 'p2',
      name: 'Chronos Titanium Smartwatch S4',
      category: 'Electronics',
      priceINR: 18499,
      originalINR: 22999,
      rating: 4.8,
      reviews: 218,
      badge: '20% Off',
      badgeType: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      variants: ['42mm Titanium', '46mm Carbon'],
      description: 'Sapphire crystal AMOLED display, dual-band GPS, ECG heart health tracking, and 7-day endurance battery.'
    },
    {
      id: 'p3',
      name: 'Stride Knit Aero Running Sneakers',
      category: 'Footwear',
      priceINR: 5499,
      originalINR: 6999,
      rating: 4.8,
      reviews: 415,
      badge: 'Trending',
      badgeType: 'badge-new',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
      description: 'Featherlight breathable engineered mesh upper paired with responsive dual-density nitrogen foam cushioning.'
    },
    {
      id: 'p4',
      name: 'Urban Minimalist Full-Grain Backpack',
      category: 'Accessories',
      priceINR: 6299,
      originalINR: 7999,
      rating: 4.9,
      reviews: 189,
      badge: 'New',
      badgeType: 'badge-new',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      variants: ['Espresso Brown', 'Matte Onyx'],
      description: 'Padded 16-inch laptop compartment, water-resistant full-grain leather exterior, and ergonomic airflow back panel.'
    },
    {
      id: 'p5',
      name: 'Nordic Tailored Merino Overshirt',
      category: 'Fashion',
      priceINR: 4299,
      originalINR: 5499,
      rating: 4.7,
      reviews: 156,
      badge: 'Sale',
      badgeType: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
      variants: ['Small', 'Medium', 'Large', 'XL'],
      description: 'Versatile all-season overshirt woven from breathable merino-cotton twill with horn buttons and clean structured lines.'
    },
    {
      id: 'p6',
      name: 'Lumina Warm Brass Architect Lamp',
      category: 'Home & Living',
      priceINR: 3899,
      originalINR: 4899,
      rating: 4.9,
      reviews: 127,
      badge: 'Editor Pick',
      badgeType: 'badge-hot',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
      variants: ['Brushed Brass', 'Matte Charcoal'],
      description: 'Stepless touch-dimmable warm LED desk lamp with weighted solid metal base and glare-free diffused illumination.'
    },
    {
      id: 'p7',
      name: 'Solstice Polarized Acetate Sunglasses',
      category: 'Accessories',
      priceINR: 3299,
      originalINR: 4299,
      rating: 4.7,
      reviews: 204,
      badge: '23% Off',
      badgeType: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
      variants: ['Tortoise Amber', 'Jet Black'],
      description: 'Hand-polished Italian acetate frames fitted with UV400 polarized anti-reflective lenses and protective hard case.'
    },
    {
      id: 'p8',
      name: 'KeyCraft Wireless Mechanical Keyboard',
      category: 'Electronics',
      priceINR: 8999,
      originalINR: 10999,
      rating: 4.9,
      reviews: 276,
      badge: 'Hot',
      badgeType: 'badge-hot',
      image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
      variants: ['Tactile Brown', 'Linear Red'],
      description: 'CNC aluminum frame, hot-swappable lubricated switches, PBT keycaps, and multi-device Bluetooth 5.3 / USB-C connectivity.'
    },
    {
      id: 'p9',
      name: 'Vanguard Water-Repellent Bomber Jacket',
      category: 'Fashion',
      priceINR: 5999,
      originalINR: 7499,
      rating: 4.8,
      reviews: 163,
      badge: 'New',
      badgeType: 'badge-new',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
      variants: ['Small', 'Medium', 'Large', 'XL'],
      description: 'Lightweight DWR-coated technical shell with quilted breathable lining, ribbed cuffs, and concealed zip pockets.'
    },
    {
      id: 'p10',
      name: 'Terra Artisan Ceramic Pour-Over Set',
      category: 'Home & Living',
      priceINR: 2699,
      originalINR: 3499,
      rating: 4.8,
      reviews: 98,
      badge: 'Craft',
      badgeType: 'badge-new',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
      variants: ['Sandstone Cream', 'Slate Grey'],
      description: 'Hand-glazed stoneware dripper and thermal carafe engineered for balanced extraction and heat retention.'
    },
    {
      id: 'p11',
      name: 'Verona Handcrafted Chelsea Boots',
      category: 'Footwear',
      priceINR: 7499,
      originalINR: 9499,
      rating: 4.9,
      reviews: 141,
      badge: '21% Off',
      badgeType: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80',
      variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
      description: 'Supple suede upper with Goodyear-inspired storm welt construction and cushioned all-day crepe rubber outsole.'
    },
    {
      id: 'p12',
      name: 'Pulse Mini Hi-Fi Portable Speaker',
      category: 'Electronics',
      priceINR: 4799,
      originalINR: 5999,
      rating: 4.7,
      reviews: 231,
      badge: 'Popular',
      badgeType: 'badge-hot',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
      variants: ['Graphite', 'Sandstone'],
      description: '360-degree room-filling acoustics with passive bass radiators, IP67 waterproof rating, and 18-hour playtime.'
    }
  ];

  const PROMO_CODES = {
    LUXORA20: { rate: 0.20, label: '20% Off' },
    WELCOME10: { rate: 0.10, label: '10% Off' },
    SAVE15: { rate: 0.15, label: '15% Off' }
  };

  const USD_RATE = 84; // 1 USD ~ 84 INR
  const FREE_SHIPPING_INR = 2499;
  const SHIPPING_FEE_INR = 149;

  // Persistent State
  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch {
        // Ignore storage quota errors in private browsing
      }
    }
  };

  const state = {
    category: 'All',
    search: '',
    sort: 'featured',
    currency: storage.get('luxora_currency', 'INR'),
    theme: storage.get('luxora_theme', 'light'),
    cart: storage.get('luxora_cart', []),
    wishlist: storage.get('luxora_wishlist', []),
    orders: storage.get('luxora_orders', []),
    promoCode: storage.get('luxora_promo', ''),
    paymentMethod: 'UPI'
  };

  // Fallback SVG generator so no broken image ever shows
  function fallbackImageSVG(title) {
    const label = encodeURIComponent(title.slice(0, 22));
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="480" viewBox="0 0 600 480"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%231e293b"/><stop offset="100%" stop-color="%230f172a"/></linearGradient></defs><rect width="600" height="480" fill="url(%23g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23fbbf24" font-family="sans-serif" font-size="24" font-weight="bold">${label}</text></svg>`;
  }

  function formatMoney(amountINR) {
    if (state.currency === 'USD') {
      const usd = amountINR / USD_RATE;
      return '$' + usd.toFixed(2);
    }
    return '₹' + Math.round(amountINR).toLocaleString('en-IN');
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✓</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = '0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2700);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Theme & Currency Updates
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      if (state.theme === 'dark') {
        icon.innerHTML = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
      } else {
        icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
      }
    }
  }

  function updateStaticPrices() {
    const freeShipText = document.getElementById('freeShipText');
    if (freeShipText) freeShipText.textContent = formatMoney(FREE_SHIPPING_INR);
    const heroPrice = document.getElementById('heroShowcasePrice');
    if (heroPrice) heroPrice.textContent = formatMoney(PRODUCTS[0].priceINR);
  }

  // Product Filtering & Rendering
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = state.category === 'All' || p.category === state.category;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.priceINR - b.priceINR);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.priceINR - a.priceINR);
    } else if (state.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('resultsCount');
    if (!grid) return;

    const items = getFilteredProducts();
    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? 'product' : 'products'}`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-catalog">
          <h3 style="margin-bottom:0.5rem;">No matching products found</h3>
          <p style="color:var(--text-muted);margin-bottom:1.25rem;">Try clearing your search query or switching back to All categories.</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetFiltersBtn">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'All';
          state.search = '';
          document.getElementById('searchInput').value = '';
          document.getElementById('searchClear').classList.remove('visible');
          syncCategoryPills();
          renderCatalog();
        });
      }
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        const wished = state.wishlist.includes(p.id);
        return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media">
            <div class="product-badges">
              <span class="badge ${p.badgeType}">${escapeHTML(p.badge)}</span>
            </div>
            <div class="product-quick-actions">
              <button type="button" class="card-action-btn ${wished ? 'wishlisted' : ''}" data-action="wishlist" data-id="${p.id}" aria-label="Toggle wishlist" title="Save to Wishlist">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
              <button type="button" class="card-action-btn" data-action="quickview" data-id="${p.id}" aria-label="Quick view" title="Quick View">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </button>
            </div>
            <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" data-fallback-title="${escapeHTML(p.name)}" />
          </div>
          <div class="product-body">
            <div class="product-category">${escapeHTML(p.category)}</div>
            <h3 class="product-title" data-action="quickview" data-id="${p.id}">${escapeHTML(p.name)}</h3>
            <div class="product-rating">
              <span class="stars">★ ${p.rating.toFixed(1)}</span>
              <span class="reviews-text">(${p.reviews} reviews)</span>
            </div>
            <div class="product-footer">
              <div class="price-group">
                <span class="price-current">${formatMoney(p.priceINR)}</span>
                <span class="price-original">${formatMoney(p.originalINR)}</span>
              </div>
              <button type="button" class="add-cart-btn" data-action="add-cart" data-id="${p.id}">
                <span>+ Add</span>
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    attachImageFallbacks(grid);
  }

  function attachImageFallbacks(root) {
    root.querySelectorAll('img[data-fallback-title]').forEach((img) => {
      img.addEventListener(
        'error',
        () => {
          img.src = fallbackImageSVG(img.getAttribute('data-fallback-title') || 'LUXORA');
        },
        { once: true }
      );
    });
  }

  function syncCategoryPills() {
    document.querySelectorAll('#categoryPills .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.category);
    });
  }

  // Cart Logic
  function addToCart(productId, variant, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const chosenVariant = variant || product.variants[0];
    const existing = state.cart.find((item) => item.id === productId && item.variant === chosenVariant);

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: productId,
        variant: chosenVariant,
        qty
      });
    }
    storage.set('luxora_cart', state.cart);
    renderCart();
    showToast(`Added "${product.name}" to cart`);
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }
    storage.set('luxora_cart', state.cart);
    renderCart();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    storage.set('luxora_cart', state.cart);
    renderCart();
  }

  function calculateTotals() {
    let subtotalINR = 0;
    let totalItems = 0;

    state.cart.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (product) {
        subtotalINR += product.priceINR * item.qty;
        totalItems += item.qty;
      }
    });

    const promo = PROMO_CODES[state.promoCode];
    const discountINR = promo ? Math.round(subtotalINR * promo.rate) : 0;
    const discountedSubtotal = Math.max(0, subtotalINR - discountINR);
    const shippingINR = subtotalINR === 0 || discountedSubtotal >= FREE_SHIPPING_INR ? 0 : SHIPPING_FEE_INR;
    const totalINR = discountedSubtotal + shippingINR;

    return {
      totalItems,
      subtotalINR,
      discountINR,
      shippingINR,
      totalINR,
      promo
    };
  }

  function renderCart() {
    const totals = calculateTotals();
    document.getElementById('cartCount').textContent = totals.totalItems;
    document.getElementById('cartDrawerCount').textContent = totals.totalItems;

    const shipMsg = document.getElementById('shippingMsg');
    const shipBar = document.getElementById('shippingBar');
    if (totals.subtotalINR === 0) {
      shipMsg.textContent = `Free Express Shipping on orders over ${formatMoney(FREE_SHIPPING_INR)}`;
      shipBar.style.width = '0%';
    } else if (totals.subtotalINR - totals.discountINR >= FREE_SHIPPING_INR) {
      shipMsg.innerHTML = `<strong style="color:var(--success);">Unlocked!</strong> You qualify for FREE Express Shipping.`;
      shipBar.style.width = '100%';
    } else {
      const remaining = FREE_SHIPPING_INR - (totals.subtotalINR - totals.discountINR);
      const pct = Math.min(96, Math.round(((totals.subtotalINR - totals.discountINR) / FREE_SHIPPING_INR) * 100));
      shipMsg.innerHTML = `Add <strong>${formatMoney(remaining)}</strong> more for FREE Express Shipping`;
      shipBar.style.width = `${pct}%`;
    }

    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:var(--text-muted);">
          <p style="font-weight:700;font-size:1.05rem;color:var(--text);margin-bottom:0.4rem;">Your shopping cart is empty</p>
          <p style="font-size:0.88rem;margin-bottom:1.25rem;">Explore our trending electronics, apparel, and lifestyle picks.</p>
          <button type="button" class="btn btn-primary btn-sm" data-close-overlay>Continue Shopping</button>
        </div>
      `;
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'block';
    container.innerHTML = state.cart
      .map((item, idx) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return '';
        return `
        <div class="cart-item">
          <img src="${product.image}" alt="${escapeHTML(product.name)}" data-fallback-title="${escapeHTML(product.name)}" />
          <div>
            <div class="cart-item-title">${escapeHTML(product.name)}</div>
            <div class="cart-item-variant">${escapeHTML(item.variant)} • ${formatMoney(product.priceINR)}</div>
            <div class="cart-item-controls">
              <div class="qty-control">
                <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-btn" data-cart-rem="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `;
      })
      .join('');

    attachImageFallbacks(container);

    const promoInput = document.getElementById('promoInput');
    if (promoInput && state.promoCode) {
      promoInput.value = state.promoCode;
    }

    const summaryLines = document.getElementById('cartSummaryLines');
    summaryLines.innerHTML = `
      <div class="summary-line">
        <span>Subtotal</span>
        <span>${formatMoney(totals.subtotalINR)}</span>
      </div>
      ${
        totals.promo
          ? `<div class="summary-line discount">
              <span>Promo (${escapeHTML(state.promoCode)} — ${totals.promo.label}) <button type="button" id="clearPromoBtn" style="color:var(--danger);font-size:0.75rem;margin-left:4px;">[Remove]</button></span>
              <span>&minus;${formatMoney(totals.discountINR)}</span>
            </div>`
          : ''
      }
      <div class="summary-line">
        <span>Express Shipping</span>
        <span>${totals.shippingINR === 0 ? 'FREE' : formatMoney(totals.shippingINR)}</span>
      </div>
      <div class="summary-line total">
        <span>Total</span>
        <span>${formatMoney(totals.totalINR)}</span>
      </div>
    `;

    const clearPromoBtn = document.getElementById('clearPromoBtn');
    if (clearPromoBtn) {
      clearPromoBtn.addEventListener('click', () => {
        state.promoCode = '';
        promoInput.value = '';
        storage.set('luxora_promo', '');
        renderCart();
      });
    }
  }

  // Wishlist Logic
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const product = PRODUCTS.find((p) => p.id === productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      if (product) showToast(`Removed "${product.name}" from wishlist`);
    } else {
      state.wishlist.push(productId);
      if (product) showToast(`Saved "${product.name}" to wishlist`);
    }
    storage.set('luxora_wishlist', state.wishlist);
    renderWishlist();
    renderCatalog();
  }

  function renderWishlist() {
    document.getElementById('wishlistCount').textContent = state.wishlist.length;
    const container = document.getElementById('wishlistItemsContainer');
    if (!container) return;

    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:var(--text-muted);">
          <p style="font-weight:700;color:var(--text);margin-bottom:0.4rem;">No saved items yet</p>
          <p style="font-size:0.88rem;">Tap the heart icon on any product to save it here for later.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => {
        const p = PRODUCTS.find((prod) => prod.id === id);
        if (!p) return '';
        return `
        <div class="cart-item">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" data-fallback-title="${escapeHTML(p.name)}" />
          <div>
            <div class="cart-item-title">${escapeHTML(p.name)}</div>
            <div class="cart-item-variant">${formatMoney(p.priceINR)}</div>
            <div class="cart-item-controls" style="margin-top:0.4rem;">
              <button type="button" class="btn btn-primary btn-sm" data-wish-move="${p.id}" style="padding:0.35rem 0.8rem;font-size:0.78rem;">Move to Cart</button>
              <button type="button" class="remove-btn" data-wish-rem="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
      })
      .join('');

    attachImageFallbacks(container);
  }

  // Overlays & Modals Management
  function closeAllOverlays() {
    document.getElementById('backdrop').classList.remove('active');
    document.querySelectorAll('.drawer.active, .modal.active').forEach((el) => el.classList.remove('active'));
  }

  function openOverlay(id) {
    closeAllOverlays();
    document.getElementById('backdrop').classList.add('active');
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  }

  // Quick View Modal
  function openQuickView(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    let selectedVariant = p.variants[0];

    const content = document.getElementById('quickViewContent');
    content.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-img">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" data-fallback-title="${escapeHTML(p.name)}" />
        </div>
        <div>
          <span class="badge ${p.badgeType}">${escapeHTML(p.badge)}</span>
          <div class="product-category" style="margin-top:0.6rem;">${escapeHTML(p.category)}</div>
          <h2 style="font-size:1.5rem;line-height:1.25;margin:0.3rem 0 0.5rem;">${escapeHTML(p.name)}</h2>
          <div class="product-rating">
            <span class="stars">★ ${p.rating.toFixed(1)}</span>
            <span class="reviews-text">(${p.reviews} verified reviews) • <strong style="color:var(--success);">In Stock</strong></span>
          </div>
          <div class="price-group" style="margin:0.85rem 0;">
            <span class="price-current" style="font-size:1.5rem;">${formatMoney(p.priceINR)}</span>
            <span class="price-original">${formatMoney(p.originalINR)}</span>
          </div>
          <p style="color:var(--text-muted);font-size:0.92rem;">${escapeHTML(p.description)}</p>

          <div class="variant-group">
            <span class="variant-label">Select Option</span>
            <div class="variant-options" id="qvVariants">
              ${p.variants
                .map(
                  (v, i) =>
                    `<button type="button" class="variant-chip ${i === 0 ? 'selected' : ''}" data-variant="${escapeHTML(v)}">${escapeHTML(v)}</button>`
                )
                .join('')}
            </div>
          </div>

          <div style="display:flex;gap:0.75rem;margin-top:1.4rem;">
            <button type="button" class="btn btn-primary" id="qvAddCart" style="flex:1;">Add to Cart</button>
            <button type="button" class="btn btn-outline" id="qvWishlist">
              ${state.wishlist.includes(p.id) ? '♥ Saved' : '♡ Wishlist'}
            </button>
          </div>
        </div>
      </div>
    `;

    attachImageFallbacks(content);

    content.querySelectorAll('#qvVariants .variant-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedVariant = chip.dataset.variant;
        content.querySelectorAll('#qvVariants .variant-chip').forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
      });
    });

    document.getElementById('qvAddCart').addEventListener('click', () => {
      addToCart(p.id, selectedVariant, 1);
      openOverlay('cartDrawer');
    });

    document.getElementById('qvWishlist').addEventListener('click', (e) => {
      toggleWishlist(p.id);
      e.currentTarget.textContent = state.wishlist.includes(p.id) ? '♥ Saved' : '♡ Wishlist';
    });

    openOverlay('quickViewModal');
  }

  // Checkout Modal & Order Confirmation
  function openCheckout() {
    if (state.cart.length === 0) return;
    const totals = calculateTotals();
    const body = document.getElementById('checkoutBody');

    body.innerHTML = `
      <form id="checkoutForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="chkName">Full Name *</label>
            <input type="text" id="chkName" required placeholder="Kunal Bhange" />
          </div>
          <div class="form-field">
            <label for="chkEmail">Email Address *</label>
            <input type="email" id="chkEmail" required placeholder="you@example.com" />
          </div>
          <div class="form-field">
            <label for="chkPhone">Phone Number *</label>
            <input type="tel" id="chkPhone" required placeholder="+91 98765 43210" />
          </div>
          <div class="form-field">
            <label for="chkCity">City &amp; Pincode *</label>
            <input type="text" id="chkCity" required placeholder="Mumbai — 400001" />
          </div>
          <div class="form-field full">
            <label for="chkAddress">Delivery Street Address *</label>
            <input type="text" id="chkAddress" required placeholder="Flat / House No., Building, Street" />
          </div>
        </div>

        <label style="font-size:0.82rem;font-weight:700;color:var(--text-muted);display:block;">Payment Method</label>
        <div class="payment-methods" id="paymentMethods">
          <div class="payment-option ${state.paymentMethod === 'UPI' ? 'selected' : ''}" data-pay="UPI">UPI / QR</div>
          <div class="payment-option ${state.paymentMethod === 'Card' ? 'selected' : ''}" data-pay="Card">Credit / Debit Card</div>
          <div class="payment-option ${state.paymentMethod === 'COD' ? 'selected' : ''}" data-pay="COD">Cash on Delivery</div>
        </div>

        <div style="background:var(--surface-alt);padding:1rem 1.15rem;border-radius:var(--radius-sm);margin-bottom:1.25rem;">
          <div class="summary-line"><span>Items (${totals.totalItems})</span><span>${formatMoney(totals.subtotalINR)}</span></div>
          ${totals.discountINR > 0 ? `<div class="summary-line discount"><span>Discount (${escapeHTML(state.promoCode)})</span><span>&minus;${formatMoney(totals.discountINR)}</span></div>` : ''}
          <div class="summary-line"><span>Shipping</span><span>${totals.shippingINR === 0 ? 'FREE' : formatMoney(totals.shippingINR)}</span></div>
          <div class="summary-line total"><span>Amount Payable</span><span>${formatMoney(totals.totalINR)}</span></div>
        </div>

        <button type="submit" class="btn btn-primary btn-block">Place Order • ${formatMoney(totals.totalINR)}</button>
      </form>
    `;

    body.querySelectorAll('#paymentMethods .payment-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.paymentMethod = opt.dataset.pay;
        body.querySelectorAll('#paymentMethods .payment-option').forEach((o) => o.classList.remove('selected'));
        opt.classList.add('selected');
      });
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const orderId = 'LUX-' + Math.floor(100000 + Math.random() * 900000);
      const customerName = document.getElementById('chkName').value.trim();
      const city = document.getElementById('chkCity').value.trim();

      const newOrder = {
        orderId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        customerName,
        city,
        paymentMethod: state.paymentMethod,
        totalFormatted: formatMoney(totals.totalINR),
        itemsCount: totals.totalItems
      };

      state.orders.unshift(newOrder);
      storage.set('luxora_orders', state.orders);
      updateOrdersBadge();

      state.cart = [];
      state.promoCode = '';
      storage.set('luxora_cart', []);
      storage.set('luxora_promo', '');
      renderCart();

      body.innerHTML = `
        <div style="text-align:center;padding:1.5rem 0.5rem;">
          <div style="width:62px;height:62px;border-radius:50%;background:rgba(5,150,105,0.15);color:var(--success);display:grid;place-items:center;font-size:1.8rem;margin:0 auto 1rem;font-weight:800;">✓</div>
          <h2 style="margin-bottom:0.4rem;">Order Confirmed!</h2>
          <p style="color:var(--text-muted);margin-bottom:1.25rem;">Thank you, <strong>${escapeHTML(customerName)}</strong>. Your order <strong>#${orderId}</strong> is being prepared for express dispatch to ${escapeHTML(city)}.</p>
          <div style="background:var(--surface-alt);padding:1rem;border-radius:var(--radius-sm);max-width:400px;margin:0 auto 1.5rem;font-size:0.88rem;text-align:left;">
            <div class="summary-line"><span>Order ID</span><strong>#${orderId}</strong></div>
            <div class="summary-line"><span>Payment</span><strong>${escapeHTML(newOrder.paymentMethod)}</strong></div>
            <div class="summary-line"><span>Total Paid</span><strong>${escapeHTML(newOrder.totalFormatted)}</strong></div>
            <div class="summary-line"><span>Status</span><strong style="color:var(--success);">Confirmed &amp; Packing</strong></div>
          </div>
          <button type="button" class="btn btn-primary" data-close-overlay>Continue Shopping</button>
        </div>
      `;
      showToast(`Order #${orderId} placed successfully!`);
    });

    openOverlay('checkoutModal');
  }

  function updateOrdersBadge() {
    const badge = document.getElementById('ordersCount');
    if (!badge) return;
    if (state.orders.length > 0) {
      badge.style.display = 'inline-flex';
      badge.textContent = state.orders.length;
    } else {
      badge.style.display = 'none';
    }
  }

  function openOrdersHistory() {
    const body = document.getElementById('ordersBody');
    if (state.orders.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:2rem 1rem;color:var(--text-muted);">
          <p style="font-weight:700;color:var(--text);margin-bottom:0.4rem;">No orders placed yet</p>
          <p style="font-size:0.9rem;margin-bottom:1.25rem;">Once you complete checkout, your live order receipts and status will appear here.</p>
          <button type="button" class="btn btn-primary btn-sm" data-close-overlay>Start Shopping</button>
        </div>
      `;
    } else {
      body.innerHTML = state.orders
        .map(
          (o) => `
          <div style="border:1px solid var(--border);border-radius:var(--radius-sm);padding:1rem 1.15rem;margin-bottom:0.85rem;background:var(--surface-alt);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
              <strong>#${escapeHTML(o.orderId)}</strong>
              <span style="font-size:0.78rem;font-weight:700;color:var(--success);background:rgba(5,150,105,0.14);padding:0.18rem 0.55rem;border-radius:999px;">Express Dispatch</span>
            </div>
            <div style="font-size:0.85rem;color:var(--text-muted);">
              ${escapeHTML(o.date)} • ${o.itemsCount} ${o.itemsCount === 1 ? 'item' : 'items'} • ${escapeHTML(o.paymentMethod)} • <strong>${escapeHTML(o.totalFormatted)}</strong>
            </div>
            <div style="font-size:0.8rem;color:var(--text-light);margin-top:0.2rem;">Delivering to: ${escapeHTML(o.customerName)} (${escapeHTML(o.city)})</div>
          </div>
        `
        )
        .join('');
    }
    openOverlay('ordersModal');
  }

  // Countdown Timer
  function startCountdown() {
    let remainingSeconds = 14 * 3600 + 42 * 60 + 19;
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMinutes');
    const sEl = document.getElementById('cdSeconds');

    setInterval(() => {
      remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 14 * 3600;
      const hrs = Math.floor(remainingSeconds / 3600);
      const mins = Math.floor((remainingSeconds % 3600) / 60);
      const secs = remainingSeconds % 60;
      if (hEl) hEl.textContent = String(hrs).padStart(2, '0');
      if (mEl) mEl.textContent = String(mins).padStart(2, '0');
      if (sEl) sEl.textContent = String(secs).padStart(2, '0');
    }, 1000);
  }

  function applyPromoCode(code) {
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    if (PROMO_CODES[clean]) {
      state.promoCode = clean;
      storage.set('luxora_promo', clean);
      renderCart();
      showToast(`Promo code ${clean} (${PROMO_CODES[clean].label}) applied!`);
    } else {
      showToast('Invalid code. Try LUXORA20 or WELCOME10');
    }
  }

  // Event Bindings
  function bindEvents() {
    // Hero image fallback & CTA
    const heroImg = document.getElementById('heroShowcaseImg');
    if (heroImg) {
      heroImg.addEventListener('error', () => {
        heroImg.src = fallbackImageSVG('Aether Pro ANC');
      });
    }
    document.getElementById('heroAddBtn').addEventListener('click', () => {
      addToCart('p1', PRODUCTS[0].variants[0], 1);
      openOverlay('cartDrawer');
    });

    // Top bar promo copy
    document.getElementById('copyPromoTop').addEventListener('click', () => {
      applyPromoCode('LUXORA20');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('LUXORA20').catch(() => {});
      }
    });

    document.getElementById('claimDealBtn').addEventListener('click', () => {
      applyPromoCode('LUXORA20');
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });

    // Currency & Theme
    const currencySelect = document.getElementById('currencySelect');
    currencySelect.value = state.currency;
    currencySelect.addEventListener('change', (e) => {
      state.currency = e.target.value;
      storage.set('luxora_currency', state.currency);
      updateStaticPrices();
      renderCatalog();
      renderCart();
      renderWishlist();
    });

    document.getElementById('themeToggle').addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      storage.set('luxora_theme', state.theme);
      applyTheme();
    });

    // Search
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      searchClear.classList.toggle('visible', state.search.length > 0);
      renderCatalog();
    });
    searchClear.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      renderCatalog();
    });

    const mobileSearchInput = document.getElementById('mobileSearchInput');
    mobileSearchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      searchInput.value = state.search;
      renderCatalog();
    });

    // Category Pills & Sort
    document.getElementById('categoryPills').addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.category = btn.dataset.category;
      syncCategoryPills();
      renderCatalog();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    // Collections cards filter
    document.querySelectorAll('.collection-card').forEach((card) => {
      const img = card.querySelector('img');
      if (img) {
        img.addEventListener('error', () => {
          img.src = fallbackImageSVG(card.dataset.filterCategory || 'Collection');
        });
      }
      card.addEventListener('click', () => {
        state.category = card.dataset.filterCategory;
        syncCategoryPills();
        renderCatalog();
        document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Footer category links
    document.querySelectorAll('[data-footer-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = link.getAttribute('data-footer-cat');
        syncCategoryPills();
        renderCatalog();
      });
    });

    // Product Grid Delegation
    document.getElementById('productGrid').addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const id = target.dataset.id;
      if (action === 'add-cart') {
        addToCart(id);
      } else if (action === 'wishlist') {
        toggleWishlist(id);
      } else if (action === 'quickview') {
        openQuickView(id);
      }
    });

    // Header Drawers & Modals
    document.getElementById('cartBtn').addEventListener('click', () => openOverlay('cartDrawer'));
    document.getElementById('wishlistBtn').addEventListener('click', () => openOverlay('wishlistDrawer'));
    document.getElementById('ordersBtn').addEventListener('click', openOrdersHistory);
    document.getElementById('footerOrdersLink').addEventListener('click', (e) => {
      e.preventDefault();
      openOrdersHistory();
    });
    document.getElementById('mobileMenuBtn').addEventListener('click', () => openOverlay('mobileDrawer'));

    document.querySelectorAll('[data-mobile-link]').forEach((link) => {
      link.addEventListener('click', closeAllOverlays);
    });

    document.getElementById('backdrop').addEventListener('click', closeAllOverlays);
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-overlay]')) {
        closeAllOverlays();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    // Cart Drawer Delegation
    document.getElementById('cartItemsContainer').addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      const dec = e.target.closest('[data-cart-dec]');
      const rem = e.target.closest('[data-cart-rem]');
      if (inc) updateCartQty(Number(inc.dataset.cartInc), 1);
      if (dec) updateCartQty(Number(dec.dataset.cartDec), -1);
      if (rem) removeCartItem(Number(rem.dataset.cartRem));
    });

    document.getElementById('applyPromoBtn').addEventListener('click', () => {
      applyPromoCode(document.getElementById('promoInput').value);
    });

    document.getElementById('checkoutOpenBtn').addEventListener('click', openCheckout);

    // Wishlist Drawer Delegation
    document.getElementById('wishlistItemsContainer').addEventListener('click', (e) => {
      const move = e.target.closest('[data-wish-move]');
      const rem = e.target.closest('[data-wish-rem]');
      if (move) {
        const id = move.dataset.wishMove;
        addToCart(id);
        toggleWishlist(id);
        openOverlay('cartDrawer');
      }
      if (rem) {
        toggleWishlist(rem.dataset.wishRem);
      }
    });

    // FAQ Accordion
    document.getElementById('faqList').addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      btn.parentElement.classList.toggle('open');
    });

    // Newsletter
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput.value.trim()) {
        showToast('Subscribed! Welcome to the LUXORA Insider Club.');
        emailInput.value = '';
      }
    });
  }

  // Initialize Storefront
  function init() {
    applyTheme();
    updateStaticPrices();
    updateOrdersBadge();
    renderCatalog();
    renderCart();
    renderWishlist();
    bindEvents();
    startCountdown();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
