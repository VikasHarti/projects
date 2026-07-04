/**
 * Thiranex SPA - Global Shopping Cart & Checkout Wizard Component
 * Handles: Cart state, localStorage sync, accessible drawer modal,
 * checkout multi-step wizard, promo codes, and payment validation.
 */

class CartManager {
  constructor() {
    this.items = [];
    this.discount = 0;
    this.promoCode = '';
    this.router = null;
    
    this.loadCartFromStorage();
  }

  loadCartFromStorage() {
    try {
      const data = localStorage.getItem('thiranex_cart');
      if (data) {
        this.items = JSON.parse(data);
      }
    } catch (e) {
      console.warn('LocalStorage read blocked:', e);
    }
  }

  saveCartToStorage() {
    try {
      localStorage.setItem('thiranex_cart', JSON.stringify(this.items));
    } catch (e) {
      console.warn('LocalStorage write blocked:', e);
    }
  }

  init(router) {
    this.router = router;
    this.setupEventListeners();
    this.updateCartBadge();
    this.renderCart();
  }

  setupEventListeners() {
    const cartToggle = document.getElementById('cart-toggle');
    const cartClose = document.getElementById('cart-close');
    const backdrop = document.getElementById('cart-drawer-backdrop');
    const cartDrawer = document.getElementById('cart-drawer');

    if (cartToggle) {
      cartToggle.addEventListener('click', () => this.openDrawer());
    }

    if (cartClose) {
      cartClose.addEventListener('click', () => this.closeDrawer());
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => this.closeDrawer());
    }

    // Keyboard navigation: Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cartDrawer?.classList.contains('open')) {
        this.closeDrawer();
        cartToggle?.focus();
      }
    });
  }

  addItem(product) {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    
    this.saveCartToStorage();
    this.updateCartBadge();
    this.renderCart();
    
    // Toast Notification for feedback
    this.showToast(`Added ${product.title} to cart.`);
    this.announceToScreenReader(`${product.title} added to cart. Subtotal is $${this.getTotals().total.toFixed(2)}.`);
    
    // Highlight / shake the cart button badge briefly
    const badge = document.getElementById('cart-badge');
    if (badge) {
      badge.classList.remove('pulse-badge');
      void badge.offsetWidth; // Repaint
      badge.classList.add('pulse-badge');
    }
  }

  removeItem(id) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;

    this.items = this.items.filter(i => i.id !== id);
    this.saveCartToStorage();
    this.updateCartBadge();
    this.renderCart();
    
    this.showToast(`Removed ${item.title} from cart.`);
    this.announceToScreenReader(`${item.title} removed from cart.`);
  }

  updateQuantity(id, qty) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;

    item.quantity = Math.max(1, qty);
    this.saveCartToStorage();
    this.updateCartBadge();
    this.renderCart();
    
    this.announceToScreenReader(`Updated quantity of ${item.title} to ${item.quantity}.`);
  }

  getTotals() {
    const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.00;
    const discountAmount = subtotal * this.discount;
    const total = subtotal + shipping - discountAmount;
    
    return { subtotal, shipping, discountAmount, total };
  }

  updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    const toggle = document.getElementById('cart-toggle');
    const totalQty = this.items.reduce((sum, item) => sum + item.quantity, 0);

    if (badge) {
      if (totalQty > 0) {
        badge.textContent = totalQty;
        badge.style.display = 'flex';
      } else {
        badge.style.display = 'none';
      }
    }

    if (toggle) {
      toggle.setAttribute('aria-label', `Shopping Cart, ${totalQty} item${totalQty === 1 ? '' : 's'}`);
    }
  }

  openDrawer() {
    const cartDrawer = document.getElementById('cart-drawer');
    if (!cartDrawer) return;

    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.getElementById('cart-toggle')?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Shift focus inside drawer after animation
    setTimeout(() => {
      const closeBtn = document.getElementById('cart-close');
      closeBtn?.focus();
    }, 150);

    document.addEventListener('keydown', this.trapDrawerFocus);
  }

  closeDrawer() {
    const cartDrawer = document.getElementById('cart-drawer');
    if (!cartDrawer) return;

    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.getElementById('cart-toggle')?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    document.removeEventListener('keydown', this.trapDrawerFocus);
  }

  trapDrawerFocus = (e) => {
    if (e.key !== 'Tab') return;
    const cartDrawer = document.getElementById('cart-drawer');
    const focusable = cartDrawer.querySelectorAll('button, input, a');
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
  }

  applyPromoCode(code) {
    if (code.toUpperCase() === 'WELCOME10') {
      this.discount = 0.10;
      this.promoCode = 'WELCOME10';
      this.renderCart();
      this.announceToScreenReader('Coupon WELCOME10 applied. 10% discount applied.');
      return true;
    }
    return false;
  }

  renderCart() {
    const container = document.getElementById('cart-items-container');
    const summary = document.getElementById('cart-summary');
    if (!container || !summary) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <svg aria-hidden="true" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>
          </svg>
          <p>Your cart is empty</p>
          <a href="/store" class="btn btn-secondary btn-sm" style="margin-top: 10px;" data-link>Browse Products</a>
        </div>
      `;
      summary.innerHTML = '';
      
      // Bind link clicks on elements newly added to the DOM
      container.querySelector('a')?.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeDrawer();
        this.router.navigate('/store');
      });
      return;
    }

    container.innerHTML = this.items.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-image">
          ${item.svg}
        </div>
        <div class="cart-item-details">
          <div>
            <h3 class="cart-item-title">${item.title}</h3>
            <span class="cart-item-price">$${item.price.toFixed(2)}</span>
          </div>
          <div class="cart-item-controls">
            <button class="cart-qty-btn qty-minus" aria-label="Decrease quantity for ${item.title}" type="button">-</button>
            <span class="cart-qty-value" aria-label="Quantity ${item.quantity}">${item.quantity}</span>
            <button class="cart-qty-btn qty-plus" aria-label="Increase quantity for ${item.title}" type="button">+</button>
            
            <button class="cart-item-remove" aria-label="Remove ${item.title} from cart" type="button">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    const totals = this.getTotals();
    summary.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span>
        <span>$${totals.subtotal.toFixed(2)}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span>
        <span>${totals.shipping === 0 ? 'FREE' : `$${totals.shipping.toFixed(2)}`}</span>
      </div>
      ${this.discount > 0 ? `
        <div class="summary-row" style="color: var(--success);">
          <span>Promo Discount (${this.promoCode})</span>
          <span>-$${totals.discountAmount.toFixed(2)}</span>
        </div>
      ` : ''}
      <div class="summary-row total">
        <span>Total</span>
        <span>$${totals.total.toFixed(2)}</span>
      </div>
      
      <div class="promo-wrapper">
        <input type="text" id="cart-promo-input" class="promo-input" placeholder="Promo Code (WELCOME10)" value="${this.promoCode}" aria-label="Discount Promo Code">
        <button id="cart-promo-apply" class="promo-btn" type="button">Apply</button>
      </div>

      <button id="cart-checkout" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: 10px;" type="button">
        Checkout
        <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
        </svg>
      </button>
    `;

    // Bind event listeners inside items list (delegated or direct)
    container.querySelectorAll('.cart-item').forEach(el => {
      const id = parseInt(el.dataset.id);
      
      el.querySelector('.qty-minus').addEventListener('click', () => {
        const item = this.items.find(i => i.id === id);
        if (item) this.updateQuantity(id, item.quantity - 1);
      });

      el.querySelector('.qty-plus').addEventListener('click', () => {
        const item = this.items.find(i => i.id === id);
        if (item) this.updateQuantity(id, item.quantity + 1);
      });

      el.querySelector('.cart-item-remove').addEventListener('click', () => {
        this.removeItem(id);
      });
    });

    // Promo Code Bind
    const promoInput = summary.querySelector('#cart-promo-input');
    const promoBtn = summary.querySelector('#cart-promo-apply');
    if (promoBtn && promoInput) {
      promoBtn.addEventListener('click', () => {
        const ok = this.applyPromoCode(promoInput.value.trim());
        if (!ok && promoInput.value !== '') {
          this.showToast('Invalid Coupon Code');
        }
      });
    }

    // Checkout Button Bind
    summary.querySelector('#cart-checkout').addEventListener('click', () => {
      this.closeDrawer();
      this.openCheckoutWizard();
    });
  }

  openCheckoutWizard() {
    const modal = document.getElementById('global-modal');
    if (!modal) return;

    let step = 1;
    const checkoutData = {
      name: '',
      email: '',
      address: '',
      city: '',
      zip: '',
      cardNum: '',
      cardExpiry: '',
      cardCvv: ''
    };

    const renderWizard = () => {
      const totals = this.getTotals();
      
      let paneContent = '';
      if (step === 1) {
        paneContent = `
          <div class="checkout-pane active">
            <h2 id="checkout-modal-title">1. Review Order</h2>
            <div style="max-height: 200px; overflow-y: auto; margin: var(--space-md) 0; border: 1px solid var(--border-glass); border-radius: var(--radius-md); padding: var(--space-sm);">
              ${this.items.map(item => `
                <div style="display: flex; justify-content: space-between; font-size: 0.9rem; padding: 4px 0;">
                  <span>${item.title} (x${item.quantity})</span>
                  <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              `).join('')}
            </div>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>$${totals.subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span>$${totals.shipping.toFixed(2)}</span>
            </div>
            ${totals.discountAmount > 0 ? `
              <div class="summary-row" style="color: var(--success);">
                <span>Discount</span>
                <span>-$${totals.discountAmount.toFixed(2)}</span>
              </div>
            ` : ''}
            <div class="summary-row total">
              <span>Total Bill</span>
              <span>$${totals.total.toFixed(2)}</span>
            </div>
          </div>
        `;
      } else if (step === 2) {
        paneContent = `
          <div class="checkout-pane active">
            <h2 id="checkout-modal-title">2. Shipping Details</h2>
            <form id="shipping-form" class="checkout-form-grid" novalidate style="margin-top: 15px;">
              <div class="form-group grid-col-span-2">
                <label for="ch-name" class="form-label">Full Name</label>
                <input type="text" id="ch-name" class="form-input" required value="${checkoutData.name}">
                <span class="error-text" id="ch-name-error" style="display:none; color:var(--error); font-size:0.75rem;">This field is required.</span>
              </div>
              <div class="form-group grid-col-span-2">
                <label for="ch-email" class="form-label">Email Address</label>
                <input type="email" id="ch-email" class="form-input" required value="${checkoutData.email}">
                <span class="error-text" id="ch-email-error" style="display:none; color:var(--error); font-size:0.75rem;">Please enter a valid email.</span>
              </div>
              <div class="form-group grid-col-span-2">
                <label for="ch-address" class="form-label">Address</label>
                <input type="text" id="ch-address" class="form-input" required value="${checkoutData.address}">
                <span class="error-text" id="ch-address-error" style="display:none; color:var(--error); font-size:0.75rem;">This field is required.</span>
              </div>
              <div class="form-group">
                <label for="ch-city" class="form-label">City</label>
                <input type="text" id="ch-city" class="form-input" required value="${checkoutData.city}">
                <span class="error-text" id="ch-city-error" style="display:none; color:var(--error); font-size:0.75rem;">This field is required.</span>
              </div>
              <div class="form-group">
                <label for="ch-zip" class="form-label">Zip Code</label>
                <input type="text" id="ch-zip" class="form-input" required pattern="[0-9]{5,6}" value="${checkoutData.zip}">
                <span class="error-text" id="ch-zip-error" style="display:none; color:var(--error); font-size:0.75rem;">Enter 5-6 digit zip code.</span>
              </div>
            </form>
          </div>
        `;
      } else if (step === 3) {
        paneContent = `
          <div class="checkout-pane active">
            <h2 id="checkout-modal-title">3. Secure Payment</h2>
            <form id="payment-form" class="checkout-form-grid" novalidate style="margin-top: 15px;">
              <div class="form-group grid-col-span-2">
                <label for="ch-card" class="form-label">Card Number</label>
                <input type="text" id="ch-card" class="form-input" placeholder="XXXX XXXX XXXX XXXX" required value="${checkoutData.cardNum}">
                <span class="error-text" id="ch-card-error" style="display:none; color:var(--error); font-size:0.75rem;">Enter a valid 16-digit card number.</span>
              </div>
              <div class="form-group">
                <label for="ch-expiry" class="form-label">Expiration Date</label>
                <input type="text" id="ch-expiry" class="form-input" placeholder="MM/YY" required maxlength="5" value="${checkoutData.cardExpiry}">
                <span class="error-text" id="ch-expiry-error" style="display:none; color:var(--error); font-size:0.75rem;">Enter MM/YY (valid date).</span>
              </div>
              <div class="form-group">
                <label for="ch-cvv" class="form-label">CVV</label>
                <input type="password" id="ch-cvv" class="form-input" placeholder="123" required maxlength="3" value="${checkoutData.cardCvv}">
                <span class="error-text" id="ch-cvv-error" style="display:none; color:var(--error); font-size:0.75rem;">Enter 3-digit CVV.</span>
              </div>
            </form>
          </div>
        `;
      } else if (step === 4) {
        paneContent = `
          <div class="checkout-success-view">
            <div class="success-checkmark-wrapper">
              <svg fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>
              </svg>
            </div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your purchase. We are processing your mock order. Transaction ID: #TXN-${Math.floor(100000 + Math.random() * 900000)}</p>
            <button id="checkout-success-done" class="btn btn-primary" style="margin-top: 15px;">Continue Shopping</button>
          </div>
        `;
      }

      modal.querySelector('.modal-content').innerHTML = `
        <div class="modal-body-details">
          ${step < 4 ? `
            <button class="modal-close-btn" id="checkout-close" aria-label="Close checkout modal" type="button">&times;</button>
            <div class="checkout-header">
              <h3>Checkout Wizard</h3>
            </div>
            
            <div class="checkout-steps">
              <div class="checkout-step-indicator ${step === 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}">
                <div class="checkout-step-circle">1</div>
                <span>Review</span>
              </div>
              <div class="checkout-step-indicator ${step === 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}">
                <div class="checkout-step-circle">2</div>
                <span>Shipping</span>
              </div>
              <div class="checkout-step-indicator ${step === 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}">
                <div class="checkout-step-circle">3</div>
                <span>Payment</span>
              </div>
            </div>
          ` : ''}

          <div id="checkout-pane-container">
            ${paneContent}
          </div>

          ${step < 4 ? `
            <div class="checkout-buttons">
              <button id="checkout-prev" class="btn btn-secondary" ${step === 1 ? 'disabled style="opacity: 0.5;"' : ''}>Back</button>
              <button id="checkout-next" class="btn btn-primary">
                ${step === 3 ? 'Pay Now' : 'Next'}
              </button>
            </div>
          ` : ''}
        </div>
      `;

      // Set accessibility title binding
      if (step < 4) {
        modal.setAttribute('aria-labelledby', 'checkout-modal-title');
      }

      // Bind events inside the wizard
      if (step < 4) {
        modal.querySelector('#checkout-close').addEventListener('click', () => {
          modal.classList.remove('open');
          modal.setAttribute('aria-hidden', 'true');
        });
      }

      if (step === 4) {
        modal.querySelector('#checkout-success-done').addEventListener('click', () => {
          modal.classList.remove('open');
          modal.setAttribute('aria-hidden', 'true');
          this.clearCart();
          this.router.navigate('/store');
        });
      }

      // Prev step button
      const prevBtn = modal.querySelector('#checkout-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (step > 1) {
            step--;
            renderWizard();
          }
        });
      }

      // Next step button (with validation checking)
      const nextBtn = modal.querySelector('#checkout-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          if (step === 1) {
            step++;
            renderWizard();
          } else if (step === 2) {
            // Validate Shipping Form
            const nameIn = document.getElementById('ch-name');
            const emailIn = document.getElementById('ch-email');
            const addrIn = document.getElementById('ch-address');
            const cityIn = document.getElementById('ch-city');
            const zipIn = document.getElementById('ch-zip');

            let isValid = true;
            
            if (!nameIn.value.trim()) {
              document.getElementById('ch-name-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-name-error').style.display = 'none';
            }

            if (!emailIn.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailIn.value.trim())) {
              document.getElementById('ch-email-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-email-error').style.display = 'none';
            }

            if (!addrIn.value.trim()) {
              document.getElementById('ch-address-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-address-error').style.display = 'none';
            }

            if (!cityIn.value.trim()) {
              document.getElementById('ch-city-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-city-error').style.display = 'none';
            }

            if (!zipIn.value.trim() || !/^[0-9]{5,6}$/.test(zipIn.value.trim())) {
              document.getElementById('ch-zip-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-zip-error').style.display = 'none';
            }

            if (isValid) {
              checkoutData.name = nameIn.value;
              checkoutData.email = emailIn.value;
              checkoutData.address = addrIn.value;
              checkoutData.city = cityIn.value;
              checkoutData.zip = zipIn.value;
              
              step++;
              renderWizard();
            } else {
              this.announceToScreenReader('Validation error in shipping details form. Please check required fields.');
            }
          } else if (step === 3) {
            // Validate Card Details
            const cardIn = document.getElementById('ch-card');
            const expiryIn = document.getElementById('ch-expiry');
            const cvvIn = document.getElementById('ch-cvv');

            let isValid = true;

            // Remove spaces from card formatting checks
            const cardClean = cardIn.value.replace(/\s+/g, '');
            if (!/^[0-9]{16}$/.test(cardClean)) {
              document.getElementById('ch-card-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-card-error').style.display = 'none';
            }

            if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(expiryIn.value.trim())) {
              document.getElementById('ch-expiry-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-expiry-error').style.display = 'none';
            }

            if (!/^[0-9]{3}$/.test(cvvIn.value.trim())) {
              document.getElementById('ch-cvv-error').style.display = 'block';
              isValid = false;
            } else {
              document.getElementById('ch-cvv-error').style.display = 'none';
            }

            if (isValid) {
              step++;
              renderWizard();
              this.announceToScreenReader('Payment approved. Checkout completed successfully.');
            } else {
              this.announceToScreenReader('Validation error in payment details. Please check your inputs.');
            }
          }
        });
      }

      // Add auto-mask listeners if on Shipping or Payment
      if (step === 3) {
        const cardInput = document.getElementById('ch-card');
        const expiryInput = document.getElementById('ch-expiry');

        cardInput?.addEventListener('input', (e) => {
          let value = e.target.value.replace(/\D/g, '');
          value = value.substring(0, 16);
          const matches = value.match(/\d{4,16}/g);
          const match = matches && matches[0] || '';
          const parts = [];

          for (let i=0, len=match.length; i<len; i+=4) {
            parts.push(match.substring(i, i+4));
          }

          if (parts.length > 0) {
            e.target.value = parts.join(' ');
          } else {
            e.target.value = value;
          }
        });

        expiryInput?.addEventListener('input', (e) => {
          let value = e.target.value.replace(/\D/g, '');
          value = value.substring(0, 4);
          if (value.length > 2) {
            e.target.value = value.substring(0, 2) + '/' + value.substring(2);
          } else {
            e.target.value = value;
          }
        });
      }
    };

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    renderWizard();

    // Trap focus inside modal
    const trapModalFocus = (e) => {
      if (e.key !== 'Tab') return;
      const focusable = modal.querySelectorAll('button, input');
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
  }

  clearCart() {
    this.items = [];
    this.discount = 0;
    this.promoCode = '';
    this.saveCartToStorage();
    this.updateCartBadge();
    this.renderCart();
  }

  showToast(message) {
    let container = document.getElementById('todo-toast-container');
    if (!container) {
      // Find or create in body
      container = document.createElement('div');
      container.id = 'todo-toast-container';
      container.className = 'todo-toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'todo-toast';
    toast.style.animation = 'slideIn 0.3s forwards';
    toast.innerHTML = `
      <span>${message}</span>
      <button class="toast-close" aria-label="Close notification">&times;</button>
    `;

    container.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.remove();
    });

    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.4s forwards';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  announceToScreenReader(message) {
    const announcer = document.getElementById('sr-announcer');
    if (!announcer) return;
    
    announcer.textContent = '';
    setTimeout(() => {
      announcer.textContent = message;
    }, 100);
  }
}

export const Cart = new CartManager();
