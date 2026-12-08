import type {SessionsPurchaseEvent} from './types.js';

export type {SessionsPurchaseEvent} from './types.js';

/**
 * `<sessions-context>`: The recommended starting point — wrap your embeds so they share one data client, sign-in session, and theme. Set business, auth, and branding here once instead of on every embed.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/context
 */
export declare class SessionsContext extends HTMLElement {
  /**
   * Default business handle shared with every child embed that doesn’t set its own.
   *
   * Reflects the `business` attribute.
   */
  business: string;
  /**
   * Embed-scoped JWT shared with every child embed. Updated in place when a visitor signs in through any child.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  /**
   * When present, persists the signed-in auth token to localStorage (scoped by business handle) so the session survives reloads.
   *
   * Reflects the `persist` attribute.
   */
  persist: boolean;
  addEventListener<K extends keyof SessionsContextEventMap>(type: K, listener: (this: SessionsContext, event: SessionsContextEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof SessionsContextEventMap>(type: K, listener: (this: SessionsContext, event: SessionsContextEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
}

/** The events `<sessions-context>` dispatches (bubbling and composed). */
export interface SessionsContextEventMap extends HTMLElementEventMap {
  'sessions:purchase': SessionsPurchaseEvent;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-context': SessionsContext;
  }
}
