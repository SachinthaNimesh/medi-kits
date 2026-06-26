/* =============================================
   MediKits — UI Rendering & Event Handling
   ============================================= */

import {
  KITS,
  CONFIG,
  formatPrice,
  findItemById,
  findKitById,
  getKitIndividualTotal,
  getKitSavings,
  getKitSavingsPercent,
} from './data';
import { cart } from './cart';

// ============ WHATSAPP SVG ============
const WA_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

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
                    aria-label="Add ${item.name} to cart">+</button>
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
        <div class="empty-icon">🛒</div>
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
                    aria-label="Decrease quantity">−</button>
            <span class="qty-value">${entry.qty}</span>
            <button class="qty-btn"
                    data-action="qty-inc"
                    data-entry-id="${entry.id}"
                    data-entry-type="${entry.type}"
                    aria-label="Increase quantity">+</button>
          </div>
          <button class="cart-item-remove"
                  data-action="remove-entry"
                  data-entry-id="${entry.id}"
                  data-entry-type="${entry.type}"
                  title="Remove item"
                  aria-label="Remove ${name}">✕</button>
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
        actionEl.textContent = '✓';
        setTimeout(() => {
          actionEl.classList.remove('added');
          actionEl.textContent = '+';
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
