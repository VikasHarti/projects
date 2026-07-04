/**
 * Thiranex SPA - Store (Capstone E-Commerce Catalog) View Component
 */
import { Cart } from '../components/cart.js';

export const StoreView = {
  products: [
    {
      id: 1,
      title: 'Keychron Key-A11y Mechanical Keyboard',
      price: 149.99,
      description: 'A premium 75% mechanical keyboard designed for maximum typing comfort and accessibility. Features hot-swappable switches, keycap contrast modifications, and custom backlighting configurations.',
      category: 'Hardware',
      rating: 4.8,
      ratingCount: 124,
      inStock: true,
      badge: 'Bestseller',
      specs: {
        'Layout': '75% ANSI layout',
        'Switches': 'Gateron G-Pro Red (Pre-lubed)',
        'Keycaps': 'High-contrast Double-shot PBT',
        'Connectivity': 'Bluetooth 5.1 / Type-C Wired',
        'Backlight': 'Custom accessibility high-contrast LED'
      },
      svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="product-svg" aria-label="Keychron Mechanical Keyboard outline">
        <rect x="5" y="30" width="90" height="40" rx="6" fill="var(--bg-secondary)" stroke="var(--primary)" stroke-width="3" />
        <rect x="10" y="36" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="23" y="36" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="36" y="36" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="49" y="36" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="62" y="36" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="75" y="36" width="15" height="8" rx="2" fill="var(--secondary)"/>
        <rect x="10" y="48" width="15" height="8" rx="2" fill="var(--secondary)"/>
        <rect x="29" y="48" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="42" y="48" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="55" y="48" width="10" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="68" y="48" width="22" height="8" rx="2" fill="var(--border-glass)"/>
        <rect x="30" y="60" width="40" height="6" rx="2" fill="var(--primary)"/>
      </svg>`
    },
    {
      id: 2,
      title: 'A11y Glass UI Design System License',
      price: 49.00,
      description: 'A luxury, WCAG AA/AAA contrast compliant design system. Includes access to minified CSS frameworks, interactive keyboard-trap components, and dynamic React/Vanilla layout modules.',
      category: 'Software',
      rating: 4.9,
      ratingCount: 86,
      inStock: true,
      badge: 'Featured',
      specs: {
        'Framework': 'Vite / Tailwind / Vanilla HTML5',
        'Compliance': 'WCAG 2.1 AAA Contrast Approved',
        'Animations': 'Reduced-motion media query supportive',
        'License': 'Commercial Single-developer license',
        'Updates': 'Lifetime free version updates'
      },
      svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="product-svg" aria-label="UI design system icon">
        <rect x="10" y="10" width="80" height="80" rx="12" fill="var(--bg-secondary)" stroke="var(--secondary)" stroke-width="3" />
        <circle cx="50" cy="50" r="22" stroke="var(--primary)" stroke-width="3" stroke-dasharray="4 4" fill="none" />
        <polygon points="50,20 75,65 25,65" stroke="var(--accent)" stroke-width="3.5" fill="none"/>
        <circle cx="50" cy="50" r="10" fill="var(--secondary)"/>
      </svg>`
    },
    {
      id: 3,
      title: 'Premium Bracket Developer Hoodie',
      price: 59.99,
      description: 'A ultra-heavyweight, 100% organic cotton hoodie featuring embroidered semantic tags and code brackets. Designed with sensory comfort in mind (tagless neck, flat-locked seams).',
      category: 'Swag',
      rating: 4.7,
      ratingCount: 231,
      inStock: true,
      badge: 'Popular',
      specs: {
        'Material': '100% Organic combed cotton',
        'Fabric Weight': '450 GSM Heavy French Terry',
        'Fit': 'Unisex Oversized comforting fit',
        'Details': 'High-contrast tagless screen printed neck',
        'Eco-friendly': 'GOTS Certified organic cotton'
      },
      svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="product-svg" aria-label="Embroidered Code Hoodie diagram">
        <path d="M25 25 L35 15 L50 20 L65 15 L75 25 L80 50 L70 52 L68 85 H32 L30 52 L20 50 Z" fill="var(--bg-secondary)" stroke="var(--primary)" stroke-width="3"/>
        <path d="M40 45 L35 50 L40 55 M60 45 L65 50 L60 55" stroke="var(--secondary)" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 50 v10" stroke="var(--text-muted)" stroke-width="2"/>
        <path d="M35 15 C35 15 50 12 50 18 C50 12 65 15 65 15" stroke="var(--primary)" stroke-width="2"/>
      </svg>`
    },
    {
      id: 4,
      title: 'Ergonomic Task Lumbar Support Chair',
      price: 299.00,
      description: 'Fully adjustable office chair optimized for developers spending long hours coding. Includes self-weight sensing tilt mechanism, 4D armrests, and dynamic height adjustability.',
      category: 'Hardware',
      rating: 4.5,
      ratingCount: 42,
      inStock: false,
      badge: 'Out of Stock',
      specs: {
        'Material': 'Elastic breathable mesh',
        'Base': 'Heavy-duty nylon star base',
        'Adjustments': '4D Armrests, lumbar tension dial',
        'Weight Limit': '300 lbs capacity support',
        'Certification': 'BIFMA Compliant structural rating'
      },
      svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="product-svg" aria-label="Ergonomic Chair diagram">
        <path d="M30 15 H70 V45 H30 Z" rx="4" fill="var(--bg-secondary)" stroke="var(--accent)" stroke-width="3"/>
        <rect x="25" y="48" width="50" height="6" rx="3" fill="var(--bg-secondary)" stroke="var(--accent)" stroke-width="3"/>
        <path d="M35 54 V70 L40 85 M65 54 V70 L60 85 M50 54 V75" stroke="var(--accent)" stroke-width="3"/>
        <path d="M38 85 H62" stroke="var(--accent)" stroke-width="4"/>
        <circle cx="50" cy="80" r="5" fill="var(--bg-tertiary)"/>
      </svg>`
    },
    {
      id: 5,
      title: 'Glassmorphic SVG Vector Icon Library',
      price: 19.99,
      description: 'A collection of over 1,200 dynamic, pixel-perfect SVG icons. Optimized with semantic labeling inside XML metadata, making them highly recognizable by accessibility readers.',
      category: 'Software',
      rating: 4.6,
      ratingCount: 57,
      inStock: true,
      badge: 'New',
      specs: {
        'Formats': 'SVG / Figma Component / SVG Sprite',
        'Total Icons': '1200+ unique vector drawings',
        'Accessibility': 'Pre-configured aria-label XML properties',
        'Resolution': 'Infinite scaling (vector pathing)',
        'License': 'Commercial royalty-free redistribution'
      },
      svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="product-svg" aria-label="Glassmorphic SVG Icons bundle">
        <rect x="15" y="15" width="30" height="30" rx="8" fill="rgba(192, 132, 252, 0.1)" stroke="var(--secondary)" stroke-width="2.5" />
        <rect x="55" y="15" width="30" height="30" rx="8" fill="rgba(96, 165, 250, 0.1)" stroke="var(--primary)" stroke-width="2.5" />
        <rect x="15" y="55" width="30" height="30" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="var(--accent)" stroke-width="2.5" />
        <circle cx="70" cy="70" r="15" fill="var(--bg-tertiary)" stroke="var(--text-muted)" stroke-width="2.5" />
        <path d="M65 70 L68 73 L75 66" stroke="var(--accent)" stroke-width="2.5"/>
      </svg>`
    },
    {
      id: 6,
      title: 'Cordura Fiber Anti-Slip Desk Mat',
      price: 34.99,
      description: 'A huge 900x400mm desktop surface protector. Built with spill-resistant Cordura textile weaving, high-contrast border sewing, and organic natural rubber backing.',
      category: 'Swag',
      rating: 4.4,
      ratingCount: 94,
      inStock: true,
      badge: 'Comfort',
      specs: {
        'Size': '900 x 400 x 4 mm',
        'Top Material': 'Water-repellent Cordura micro-mesh',
        'Bottom Base': 'Eco-conscious non-slip natural rubber',
        'Stitching': 'Dual-layer anti-fraying contrast threads',
        'Cleaning': 'Washable under machine cycles'
      },
      svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="product-svg" aria-label="Cordura Desk Mat outline">
        <rect x="5" y="25" width="90" height="50" rx="6" fill="var(--bg-secondary)" stroke="var(--primary)" stroke-width="2.5" />
        <path d="M15 35 C15 35 25 32 35 38 C45 44 55 42 65 35 C75 28 85 35 85 35" stroke="var(--border-glass)" stroke-dasharray="3 3"/>
        <rect x="75" y="58" width="12" height="8" rx="2" fill="var(--secondary)"/>
      </svg>`
    }
  ],

  selectedCategory: 'all',
  searchQuery: '',
  selectedSort: 'rating-desc',
  router: null,
  activeTriggerButton: null,

  template: function() {
    return `
      <section class="section store-section" aria-labelledby="store-heading">
        <h1 id="store-heading" class="hero-gradient-text" style="font-size: 2.75rem; margin-bottom: 0.5rem;">Product Catalog</h1>
        <p class="section-lead">Optimize your workstation. Browse our curated collection of premium accessories and accessibility software tools built for professionals.</p>
        
        <div class="store-dashboard">
          
          <!-- Category Filter Sidebar -->
          <aside class="store-sidebar">
            <h2 class="store-sidebar-title">Categories</h2>
            <nav aria-label="Store category filtering">
              <ul class="store-cat-list" id="store-category-list">
                <!-- Populated dynamically -->
              </ul>
            </nav>
          </aside>

          <!-- Main Listing Zone -->
          <div class="store-workspace">
            
            <!-- Controls Bar -->
            <div class="store-controls">
              <div class="store-search-wrapper">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.637Z"/>
                </svg>
                <input type="text" id="store-search" placeholder="Search catalog..." aria-label="Search catalog items by name or keywords">
              </div>

              <div class="store-sort-wrapper">
                <label for="store-sort">Sort by</label>
                <select id="store-sort" class="store-sort-select">
                  <option value="rating-desc">Highest Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <!-- Products Grid -->
            <div class="store-grid" id="store-products-grid" aria-live="polite">
              <!-- Dynamically populated -->
            </div>

          </div>

        </div>
      </section>
    `;
  },

  init: async function(router) {
    this.router = router;
    this.setupEventListeners();
    this.renderSidebar();
    this.renderProducts();
  },

  setupEventListeners: function() {
    const searchIn = document.getElementById('store-search');
    const sortSel = document.getElementById('store-sort');
    const catList = document.getElementById('store-category-list');
    const grid = document.getElementById('store-products-grid');

    if (searchIn) {
      searchIn.value = this.searchQuery;
      searchIn.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        this.renderProducts();
      });
    }

    if (sortSel) {
      sortSel.value = this.selectedSort;
      sortSel.addEventListener('change', (e) => {
        this.selectedSort = e.target.value;
        this.renderProducts();
      });
    }

    if (catList) {
      catList.addEventListener('click', (e) => {
        const btn = e.target.closest('.store-cat-btn');
        if (!btn) return;

        this.selectedCategory = btn.dataset.category;
        this.renderSidebar();
        this.renderProducts();
        
        const catLabel = btn.querySelector('span:first-child').textContent;
        this.router.announceToScreenReader(`Filtering store by ${catLabel}.`);
      });
    }

    if (grid) {
      // Delegated clicks for opening details modal or adding to cart
      grid.addEventListener('click', (e) => {
        const titleBtn = e.target.closest('.product-title-btn');
        const imgBtn = e.target.closest('.product-image-wrapper');
        const addBtn = e.target.closest('.btn-add-cart');

        if (titleBtn || imgBtn) {
          const card = e.target.closest('.card');
          const id = parseInt(card.dataset.id);
          this.activeTriggerButton = titleBtn || card.querySelector('.product-title-btn');
          this.openDetailsModal(id);
        } else if (addBtn) {
          const card = e.target.closest('.card');
          const id = parseInt(card.dataset.id);
          const product = this.products.find(p => p.id === id);
          if (product && product.inStock) {
            Cart.addItem(product);
          }
        }
      });
    }
  },

  renderSidebar: function() {
    const list = document.getElementById('store-category-list');
    if (!list) return;

    // Tally up items per category
    const tallies = { all: this.products.length };
    this.products.forEach(p => {
      tallies[p.category] = (tallies[p.category] || 0) + 1;
    });

    const categories = [
      { key: 'all', label: 'All Products' },
      { key: 'Hardware', label: 'Hardware' },
      { key: 'Software', label: 'Design & Software' },
      { key: 'Swag', label: 'Comfort & Swag' }
    ];

    list.innerHTML = categories.map(cat => `
      <li>
        <button class="store-cat-btn ${this.selectedCategory === cat.key ? 'active' : ''}" data-category="${cat.key}" type="button" aria-pressed="${this.selectedCategory === cat.key}">
          <span>${cat.label}</span>
          <span class="store-cat-count" aria-label="${tallies[cat.key] || 0} items available">${tallies[cat.key] || 0}</span>
        </button>
      </li>
    `).join('');
  },

  renderProducts: function() {
    const grid = document.getElementById('store-products-grid');
    if (!grid) return;

    // Filter
    let filtered = this.products.filter(p => {
      if (this.selectedCategory !== 'all' && p.category !== this.selectedCategory) return false;
      if (this.searchQuery && !p.title.toLowerCase().includes(this.searchQuery) && !p.description.toLowerCase().includes(this.searchQuery)) return false;
      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      if (this.selectedSort === 'price-asc') return a.price - b.price;
      if (this.selectedSort === 'price-desc') return b.price - a.price;
      return b.rating - a.rating; // default: highest rating first
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4rem 1rem; color: var(--text-secondary); text-align: center; background: rgba(255,255,255,0.01); border: 1px dashed var(--border-glass); border-radius: var(--radius-lg);">
          <svg aria-hidden="true" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" style="color: var(--text-muted); margin-bottom: var(--space-xs);">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>
          </svg>
          <h3>No Catalog Items Found</h3>
          <p>We couldn't find any products matching your criteria. Try adjusting filters or searches.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const stars = Array(Math.floor(p.rating)).fill('★').join('') + (p.rating % 1 !== 0 ? '½' : '');
      
      return `
        <article class="card product-card" data-id="${p.id}" aria-labelledby="prod-title-${p.id}">
          <button class="product-image-wrapper" aria-label="Open detailed specifications modal for ${p.title}" type="button">
            ${p.svg}
            ${p.badge ? `<span class="product-badge ${p.inStock ? '' : 'out-of-stock'}">${p.badge}</span>` : ''}
          </button>
          
          <div class="product-details">
            <div>
              <span class="product-category">${p.category}</span>
              <button class="product-title-btn" id="prod-title-${p.id}" type="button" aria-label="View specifications for ${p.title}">
                ${p.title}
              </button>
              
              <div class="product-rating" aria-label="Rated ${p.rating} out of 5 stars from ${p.ratingCount} reviews">
                <span aria-hidden="true" style="letter-spacing:1px;">${stars}</span>
                <span>(${p.ratingCount})</span>
              </div>
              
              <p class="product-desc-preview">${p.description}</p>
            </div>
            
            <div class="product-footer">
              <span class="product-price">$${p.price.toFixed(2)}</span>
              <button class="btn ${p.inStock ? 'btn-primary' : 'btn-secondary'} btn-sm btn-add-cart" 
                ${p.inStock ? '' : 'disabled style="opacity: 0.5; cursor: not-allowed;"'} 
                type="button" 
                aria-label="${p.inStock ? `Add ${p.title} to cart` : `${p.title} is out of stock`}">
                ${p.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  },

  openDetailsModal: function(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) return;

    const modal = document.getElementById('global-modal');
    if (!modal) return;

    const stars = Array(Math.floor(product.rating)).fill('★').join('') + (product.rating % 1 !== 0 ? '½' : '');
    const specsHTML = Object.entries(product.specs).map(([key, val]) => `
      <li>
        <strong>${key}</strong>
        <span>${val}</span>
      </li>
    `).join('');

    modal.querySelector('.modal-content').innerHTML = `
      <button class="modal-close-btn" id="modal-details-close" aria-label="Close product details dialog" type="button">&times;</button>
      <div class="modal-body-details">
        <h2 id="modal-details-title" class="detail-title">${product.title}</h2>
        <span class="product-category" style="margin-top: 5px; display: inline-block;">${product.category}</span>
        
        <div class="product-detail-layout">
          <div class="detail-img-wrapper" aria-hidden="true">
            ${product.svg}
          </div>
          
          <div class="detail-info">
            <div class="product-rating" style="margin-bottom: var(--space-xs);" aria-label="Rated ${product.rating} stars out of 5">
              <span>${stars}</span>
              <span>(${product.ratingCount} reviews)</span>
            </div>
            
            <p class="detail-price">$${product.price.toFixed(2)}</p>
            
            <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: var(--space-md);">${product.description}</p>
            
            <h3 style="font-size: 1rem; font-family: var(--font-heading); margin-bottom: 5px;">Technical Specs</h3>
            <ul class="detail-specs">
              ${specsHTML}
            </ul>

            <button class="btn ${product.inStock ? 'btn-primary' : 'btn-secondary'} btn-add-cart-modal" 
              ${product.inStock ? '' : 'disabled style="opacity:0.5; cursor:not-allowed;"'} 
              style="width: 100%; justify-content: center; margin-top: 15px;"
              type="button">
              ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    `;

    modal.setAttribute('aria-labelledby', 'modal-details-title');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

    // Shift focus inside modal close button
    setTimeout(() => {
      document.getElementById('modal-details-close')?.focus();
    }, 100);

    const closeBtn = document.getElementById('modal-details-close');
    const addToCartModal = modal.querySelector('.btn-add-cart-modal');

    // Close Actions
    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      modal.removeEventListener('keydown', trapModalFocus);
      
      // Return focus to trigger button for WCAG compliance
      if (this.activeTriggerButton) {
        this.activeTriggerButton.focus();
      }
    };

    closeBtn.addEventListener('click', closeModal);
    
    // Close on overlay backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close on Escape key
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    });

    if (addToCartModal && product.inStock) {
      addToCartModal.addEventListener('click', () => {
        Cart.addItem(product);
        closeModal();
      });
    }

    // Modal trap focus logic
    const trapModalFocus = (e) => {
      if (e.key !== 'Tab') return;
      const focusable = modal.querySelectorAll('button');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          last.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    modal.addEventListener('keydown', trapModalFocus);
  },

  destroy: function() {
    this.activeTriggerButton = null;
  }
};
