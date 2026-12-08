import type {SessionsSheetCloseEvent} from './types.js';

export type {SessionsSheetCloseEvent} from './types.js';

/**
 * `<sessions-sheet>`: Drops the booking checkout sheet onto your own page — for one session or service you’ve already chosen. Bring your own schedule and “what to book” flow; this kicks in at the end to run the confirmation, spot picking, and payment.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/sheet
 */
export declare class SessionsSheet extends HTMLElement {
  /**
   * Handle of the business that owns the session or activity, without the leading `@`. Optional when a wrapping `<sessions-context business="…">` already provides it.
   *
   * Reflects the `business` attribute.
   */
  business: string | null;
  /**
   * Id of the session (a scheduled class / activity session) to book. Opens the booking + checkout sheet. Takes precedence over `activity` when both are set.
   *
   * Reflects the `session` attribute.
   */
  session: string | null;
  /**
   * Id of a bookable activity to take an appointment against. On its own, opens the appointment time picker scoped to that one activity; pair with `start` to skip the picker and open the booking sheet on a specific slot.
   *
   * Reflects the `activity` attribute.
   */
  activity: string | null;
  /**
   * ISO 8601 instant for the start of a pre-chosen appointment slot (used with `activity`). Opens the booking sheet directly on that slot — the appointment equivalent of a session-detail sheet — instead of the availability grid.
   *
   * Reflects the `start` attribute.
   */
  start: string | null;
  /**
   * ISO 8601 instant for the end of the pre-chosen slot. Optional — defaults to the activity’s minimum bookable length (`minIncrements × slot length`) measured from `start`.
   *
   * Reflects the `end` attribute.
   */
  end: string | null;
  /**
   * Optional embed-scoped JWT issued via the business-pinned sign-in flow. When set, the booking is made on behalf of the token holder; when omitted, the visitor signs in (or checks out as a guest) inside the sheet.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  /**
   * Open the sheet again after the visitor closed it, from what it already loaded — keep the element on the page and call this from your “Buy tickets” button rather than adding a second `<sessions-sheet>`. Does nothing while the sheet is open.
   */
  show(): void;
  addEventListener<K extends keyof SessionsSheetEventMap>(type: K, listener: (this: SessionsSheet, event: SessionsSheetEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof SessionsSheetEventMap>(type: K, listener: (this: SessionsSheet, event: SessionsSheetEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
}

/** The events `<sessions-sheet>` dispatches (bubbling and composed). */
export interface SessionsSheetEventMap extends HTMLElementEventMap {
  'sessions:sheet-close': SessionsSheetCloseEvent;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-sheet': SessionsSheet;
  }
}
