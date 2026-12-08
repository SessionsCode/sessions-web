import type {SessionsSheetCloseEvent} from './types.js';

export type {SessionsSheetCloseEvent} from './types.js';

/**
 * `<sessions-product-sheet>`: Drops the product checkout sheet onto your own page — for one product you’ve already chosen. The product-side counterpart of the Sheet embed: bring your own storefront, and this runs the purchase.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/product-sheet
 */
export declare class SessionsProductSheet extends HTMLElement {
  /**
   * Handle of the business that sells the product, without the leading `@`. Optional when a wrapping `<sessions-context business="…">` already provides it.
   *
   * Reflects the `business` attribute.
   */
  business: string | null;
  /**
   * Id of the product to sell (a Pass, Membership, GiftCard, or PhysicalProduct). Opens the checkout sheet for it.
   *
   * Reflects the `product` attribute.
   */
  product: string | null;
  /**
   * Which step the sheet opens on. `checkout` (the default) opens the checkout itself; `product` opens the product’s own sheet (its card, price and terms) with Buy stacking the checkout over it, as the Products embed does. Read when the element mounts.
   *
   * Reflects the `step` attribute.
   */
  step: 'checkout' | 'product' | null;
  /**
   * Optional embed-scoped JWT. When set, the purchase is made on behalf of the token holder (and their card can be saved); when omitted, the visitor checks out as a guest where the product and business allow it, and is asked to sign in otherwise.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  addEventListener<K extends keyof SessionsProductSheetEventMap>(type: K, listener: (this: SessionsProductSheet, event: SessionsProductSheetEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof SessionsProductSheetEventMap>(type: K, listener: (this: SessionsProductSheet, event: SessionsProductSheetEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
}

/** The events `<sessions-product-sheet>` dispatches (bubbling and composed). */
export interface SessionsProductSheetEventMap extends HTMLElementEventMap {
  'sessions:sheet-close': SessionsSheetCloseEvent;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-product-sheet': SessionsProductSheet;
  }
}
