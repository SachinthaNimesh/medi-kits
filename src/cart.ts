/* =============================================
   MediKits — Cart State Management
   ============================================= */

import type { CartEntry, CartTotals } from './types';
import { findItemById, findKitById, CONFIG } from './data';

const STORAGE_KEY = 'medikits-cart';

type CartListener = () => void;

class CartStore {
  private entries: CartEntry[] = [];
  private listeners: CartListener[] = [];

  constructor() {
    this.load();
  }

  // ---- Queries ----

  getEntries(): readonly CartEntry[] {
    return this.entries;
  }

  getCount(): number {
    return this.entries.reduce((sum, e) => sum + e.qty, 0);
  }

  isEmpty(): boolean {
    return this.entries.length === 0;
  }

  getTotals(): CartTotals {
    let subtotal = 0;
    let itemCount = 0;

    for (const entry of this.entries) {
      itemCount += entry.qty;

      if (entry.type === 'kit') {
        const kit = findKitById(entry.id);
        if (kit) subtotal += kit.kitPrice * entry.qty;
      } else {
        const item = findItemById(entry.id);
        if (item) subtotal += item.price * entry.qty;
      }
    }

    return { subtotal, itemCount };
  }

  // ---- Mutations ----

  addItem(itemId: string): void {
    const existing = this.entries.find(
      (e) => e.id === itemId && e.type === 'item'
    );
    if (existing) {
      existing.qty++;
    } else {
      this.entries.push({ id: itemId, type: 'item', qty: 1 });
    }
    this.persist();
    this.notify();
  }

  addKit(kitId: string): void {
    const existing = this.entries.find(
      (e) => e.id === kitId && e.type === 'kit'
    );
    if (existing) {
      existing.qty++;
    } else {
      this.entries.push({ id: kitId, type: 'kit', qty: 1 });
    }
    this.persist();
    this.notify();
  }

  removeEntry(id: string, type: 'kit' | 'item'): void {
    this.entries = this.entries.filter(
      (e) => !(e.id === id && e.type === type)
    );
    this.persist();
    this.notify();
  }

  updateQty(id: string, type: 'kit' | 'item', delta: number): void {
    const entry = this.entries.find(
      (e) => e.id === id && e.type === type
    );
    if (!entry) return;

    entry.qty += delta;
    if (entry.qty <= 0) {
      this.removeEntry(id, type);
      return;
    }
    this.persist();
    this.notify();
  }

  clear(): void {
    this.entries = [];
    this.persist();
    this.notify();
  }

  // ---- Subscriptions ----

  onChange(listener: CartListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  // ---- Persistence ----

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries));
    } catch {
      // localStorage full or unavailable — silently ignore
    }
  }

  private load(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          this.entries = parsed;
        }
      }
    } catch {
      this.entries = [];
    }
  }

  private notify(): void {
    for (const fn of this.listeners) fn();
  }

  // ---- WhatsApp ----

  formatWhatsAppMessage(): string {
    let msg = `🏥 *${CONFIG.storeName} — New Order*\n\n`;
    msg += `📋 *Order Items:*\n`;

    let runningTotal = 0;
    let lineNum = 1;

    for (const entry of this.entries) {
      if (entry.type === 'kit') {
        const kit = findKitById(entry.id);
        if (!kit) continue;
        const lineTotal = kit.kitPrice * entry.qty;
        const priceStr =
          kit.kitPrice === 0
            ? 'FREE'
            : `${CONFIG.currency} ${lineTotal.toLocaleString()}`;
        msg += `${lineNum}. 📦 *${kit.name}* (Complete Kit) × ${entry.qty} — ${priceStr}\n`;
        runningTotal += lineTotal;
      } else {
        const item = findItemById(entry.id);
        if (!item) continue;
        const lineTotal = item.price * entry.qty;
        const priceStr =
          item.price === 0
            ? 'FREE'
            : `${CONFIG.currency} ${lineTotal.toLocaleString()}`;
        msg += `${lineNum}. ${item.name} × ${entry.qty} — ${priceStr}\n`;
        runningTotal += lineTotal;
      }
      lineNum++;
    }

    msg += `\n💰 *Total:* ${CONFIG.currency} ${runningTotal.toLocaleString()}\n`;
    msg += `\nPlease confirm availability and total price. Thank you! 🙏`;

    return msg;
  }

  checkout(): void {
    if (this.isEmpty()) return;
    const message = encodeURIComponent(this.formatWhatsAppMessage());
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
    window.open(url, '_blank');
  }
}

// Singleton export
export const cart = new CartStore();
