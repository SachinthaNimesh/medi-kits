/* =============================================
   MediKits — UI Rendering & Event Handling
   ============================================= */

import {
  KITS,
  formatPrice,
  findItemById,
  findKitById,
  getKitIndividualTotal,
  getKitSavings,
  getKitSavingsPercent,
} from './data';
import { cart } from './cart';
import { getItemIcon } from './itemIcons';

// ============ TOAST ============
let toastTimer: ReturnType<typeof setTimeout>;

export function showToast(message: string): void {
  const toast = document.getElementById('toast')!;
  const msgEl = document.getElementById('toast-message')!;
  msgEl.textContent = message;

  clearTimeout(toastTimer);
  toast.classList.add('show');

  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============ RENDER KIT CARDS ============
export function renderKitCards(): void {
  const grid = document.getElementById('kits-grid')!;

  grid.innerHTML = KITS.map((kit) => {
    const indTotal = getKitIndividualTotal(kit);
    const savings = getKitSavings(kit);
    const savePct = getKitSavingsPercent(kit);
    const isComplimentary = kit.id === 'complimentary';

    return `
      <div class="kit-card ${kit.cssClass} reveal"
           data-action="scroll-to-kit" data-kit-id="${kit.id}"
           tabindex="0" role="button"
           aria-label="View ${kit.name}">
        <div class="kit-card-icon">${kit.icon}</div>
        <h3>${kit.name}</h3>
        <p class="item-count">${kit.items.length} item${kit.items.length !== 1 ? 's' : ''}</p>
        <p class="kit-desc">${kit.description}</p>
        <div class="kit-pricing">
          ${
            isComplimentary
              ? `<span class="kit-price free-price">FREE with any kit</span>`
              : `
                <span class="kit-price-original">${formatPrice(indTotal)}</span>
                <span class="kit-price">${formatPrice(kit.kitPrice)}</span>
                <span class="kit-savings">Save ${formatPrice(savings)} (${savePct}%)</span>
              `
          }
        </div>
        <span class="view-btn">View Items →</span>
      </div>
    `;
  }).join('');
}

// ============ RENDER KIT DETAILS ============
export function renderKitDetails(): void {
  const container = document.getElementById('kit-details')!;

  container.innerHTML = KITS.map((kit) => {
    const indTotal = getKitIndividualTotal(kit);
    const savings = getKitSavings(kit);
    const isComplimentary = kit.id === 'complimentary';

    const itemCards = kit.items
      .map((item) => {
        const tags: string[] = [];
        if (item.optional) tags.push('<span class="optional-tag">Optional</span>');
        if (item.complimentary)
          tags.push('<span class="free-tag">Complimentary</span>');

        const priceClass =
          item.price === 0 ? 'item-price free' : 'item-price';

        return `
        <div class="item-card reveal">
          <div class="item-image-wrapper">
            ${getItemIcon(item.id)}
          </div>
          <div class="item-content-wrapper">
            <div class="item-name">
              ${item.name}
              ${tags.join('')}
            </div>
            <p class="item-description">${item.description}</p>
            <div class="item-footer">
              <span class="${priceClass}">${formatPrice(item.price)}</span>
              <button class="add-item-btn"
                      data-action="add-item"
                      data-item-id="${item.id}"
                      title="Add to cart"
                      id="btn-${item.id}"
                      aria-label="Add ${item.name} to cart">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join('');

    return `
      <div class="kit-detail ${kit.cssClass}" id="kit-${kit.id}">
        <div class="kit-detail-header">
          <div class="kit-detail-title">
            <span class="icon">${kit.icon}</span>
            <div>
              <h3>${kit.name}</h3>
              ${
                !isComplimentary
                  ? `<p class="kit-detail-pricing">
                      <span class="detail-original">${formatPrice(indTotal)} individually</span>
                      <span class="detail-kit-price">${formatPrice(kit.kitPrice)} as kit</span>
                      <span class="detail-savings">— Save ${formatPrice(savings)}!</span>
                    </p>`
                  : `<p class="kit-detail-pricing"><span class="detail-kit-price free-label">FREE with any kit purchase</span></p>`
              }
            </div>
          </div>
          <button class="add-kit-btn"
                  data-action="add-kit"
                  data-kit-id="${kit.id}">
            ${isComplimentary ? '🎁 Add Free Pack' : '📦 Add Complete Kit'}
          </button>
        </div>
        <div class="items-grid">
          ${itemCards}
        </div>
      </div>
    `;
  }).join('');
}

// ============ RENDER CART ============
export function renderCart(): void {
  const cartItemsEl = document.getElementById('cart-items')!;
  const cartTotalEl = document.getElementById('cart-total')!;
  const checkoutBtn = document.getElementById(
    'whatsapp-checkout'
  ) as HTMLButtonElement;
  const noteEl = document.getElementById('cart-note')!;

  const entries = cart.getEntries();

  if (entries.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
        </div>
        <p>Your cart is empty</p>
        <p style="font-size:0.8rem;margin-top:0.5rem;color:var(--text-muted)">
          Browse our kits and add items to get started
        </p>
      </div>
    `;
    checkoutBtn.disabled = true;
  } else {
    cartItemsEl.innerHTML = entries
      .map((entry) => {
        let name: string;
        let priceText: string;
        let priceClass = 'cart-item-price';

        if (entry.type === 'kit') {
          const kit = findKitById(entry.id);
          if (!kit) return '';
          name = `📦 ${kit.name}`;
          priceText =
            kit.kitPrice === 0
              ? 'FREE'
              : formatPrice(kit.kitPrice * entry.qty);
          if (kit.kitPrice === 0) priceClass += ' free-price';
        } else {
          const item = findItemById(entry.id);
          if (!item) return '';
          name = item.name;
          priceText =
            item.price === 0
              ? 'FREE'
              : formatPrice(item.price * entry.qty);
          if (item.price === 0) priceClass += ' free-price';
        }

        return `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${name}</div>
            <div class="${priceClass}">${priceText}</div>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn"
                    data-action="qty-dec"
                    data-entry-id="${entry.id}"
                    data-entry-type="${entry.type}"
                    aria-label="Decrease quantity">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>
            </button>
            <span class="qty-value">${entry.qty}</span>
            <button class="qty-btn"
                    data-action="qty-inc"
                    data-entry-id="${entry.id}"
                    data-entry-type="${entry.type}"
                    aria-label="Increase quantity">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
            </button>
          </div>
          <button class="cart-item-remove"
                  data-action="remove-entry"
                  data-entry-id="${entry.id}"
                  data-entry-type="${entry.type}"
                  title="Remove item"
                  aria-label="Remove ${name}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      `;
      })
      .join('');
    checkoutBtn.disabled = false;
  }

  const { subtotal } = cart.getTotals();
  cartTotalEl.textContent = formatPrice(subtotal);
  noteEl.textContent = 'Your order will be sent to our WhatsApp Business';

  updateCartBadge();
}

// ============ CART BADGE ============
export function updateCartBadge(): void {
  const badge = document.getElementById('cart-badge')!;
  const count = cart.getCount();
  badge.textContent = String(count);

  if (count > 0) {
    badge.classList.add('show');
    badge.classList.add('pulse');
    setTimeout(() => badge.classList.remove('pulse'), 400);
  } else {
    badge.classList.remove('show');
  }
}

// ============ CART SIDEBAR ============
export function openCart(): void {
  document.getElementById('cart-overlay')!.classList.add('open');
  document.getElementById('cart-sidebar')!.classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function closeCart(): void {
  document.getElementById('cart-overlay')!.classList.remove('open');
  document.getElementById('cart-sidebar')!.classList.remove('open');
  document.body.style.overflow = '';
}

// ============ SCROLL TO KIT ============
function scrollToKit(kitId: string): void {
  const el = document.getElementById(`kit-${kitId}`);
  if (!el) return;
  const headerH = document.getElementById('header')!.offsetHeight;
  const top = el.getBoundingClientRect().top + window.scrollY - headerH - 24;
  window.scrollTo({ top, behavior: 'smooth' });
}

// ============ SCROLL ANIMATIONS ============
export function initScrollAnimations(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add('visible');
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// ============ HEADER SCROLL EFFECT ============
export function initHeaderScroll(): void {
  const header = document.getElementById('header')!;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 60);
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ============ MOBILE MENU ============
export function initMobileMenu(): void {
  const toggle = document.getElementById('menu-toggle')!;
  const nav = document.getElementById('nav-links')!;

  toggle.addEventListener('click', () => nav.classList.toggle('open'));

  nav.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => nav.classList.remove('open'))
  );

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target as Node) && !toggle.contains(e.target as Node)) {
      nav.classList.remove('open');
    }
  });
}

// ============ GLOBAL EVENT DELEGATION ============
export function initEventDelegation(): void {
  document.addEventListener('click', (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const actionEl = target.closest<HTMLElement>('[data-action]');
    if (!actionEl) return;

    const action = actionEl.dataset.action;

    switch (action) {
      case 'scroll-to-kit': {
        const kitId = actionEl.dataset.kitId;
        if (kitId) scrollToKit(kitId);
        break;
      }

      case 'add-item': {
        e.stopPropagation();
        const itemId = actionEl.dataset.itemId;
        if (!itemId) break;
        cart.addItem(itemId);
        // Button feedback
        actionEl.classList.add('added');
        actionEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
        setTimeout(() => {
          actionEl.classList.remove('added');
          actionEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
        }, 1200);
        const item = findItemById(itemId);
        showToast(`${item?.name || 'Item'} added to cart`);
        break;
      }

      case 'add-kit': {
        const kitId = actionEl.dataset.kitId;
        if (!kitId) break;
        const kit = findKitById(kitId);
        if (!kit) break;
        cart.addKit(kitId);
        showToast(`${kit.name} added to cart`);
        openCart();
        break;
      }

      case 'qty-inc': {
        const id = actionEl.dataset.entryId;
        const type = actionEl.dataset.entryType as 'kit' | 'item';
        if (id) cart.updateQty(id, type, 1);
        break;
      }

      case 'qty-dec': {
        const id = actionEl.dataset.entryId;
        const type = actionEl.dataset.entryType as 'kit' | 'item';
        if (id) cart.updateQty(id, type, -1);
        break;
      }

      case 'remove-entry': {
        const id = actionEl.dataset.entryId;
        const type = actionEl.dataset.entryType as 'kit' | 'item';
        if (id) cart.removeEntry(id, type);
        break;
      }

      case 'open-cart':
        openCart();
        break;

      case 'close-cart':
        closeCart();
        break;

      case 'close-overlay':
        closeCart();
        break;

      case 'checkout':
        cart.checkout();
        break;
    }
  });

  // Keyboard
  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeCart();
      document.getElementById('nav-links')?.classList.remove('open');
    }
    if (
      e.key === 'Enter' &&
      (e.target as HTMLElement).classList.contains('kit-card')
    ) {
      (e.target as HTMLElement).click();
    }
  });
}
