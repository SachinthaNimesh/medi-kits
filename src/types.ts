/* =============================================
   MediKits — TypeScript Type Definitions
   ============================================= */

export interface KitItem {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly description: string;
  readonly optional?: boolean;
  readonly complimentary?: boolean;
  readonly imageHtml?: string;
}

export interface Kit {
  readonly id: string;
  readonly name: string;
  readonly icon: string;
  readonly cssClass: string;
  readonly description: string;
  readonly kitPrice: number;
  readonly items: readonly KitItem[];
}

export interface CartEntry {
  id: string;
  type: 'kit' | 'item';
  qty: number;
}

export interface CartTotals {
  subtotal: number;
  itemCount: number;
}

export interface AppConfig {
  readonly whatsappNumber: string;
  readonly currency: string;
  readonly storeName: string;
}
