/* =============================================
   MediKits — Application Entry Point
   ============================================= */

import './style.css';
import { cart } from './cart';
import {
  renderKitCards,
  renderKitDetails,
  renderCart,
  initScrollAnimations,
  initHeaderScroll,
  initMobileMenu,
  initEventDelegation,
} from './ui';

function initApp(): void {
  // Render dynamic content
  renderKitCards();
  renderKitDetails();
  renderCart();

  // Subscribe to cart changes → re-render cart UI
  cart.onChange(() => renderCart());

  // Initialise interactive behaviours
  initHeaderScroll();
  initMobileMenu();
  initEventDelegation();

  // Scroll reveal (wait one frame so DOM is settled)
  requestAnimationFrame(() => initScrollAnimations());
}

// Boot
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
