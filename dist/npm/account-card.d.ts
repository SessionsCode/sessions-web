/**
 * `<sessions-account-card>`: “You at <business>”: the signed-in viewer’s own card — their next booking, the pass they’d use next, and their challenge or next milestone.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/account-card
 */
export declare class SessionsAccountCard extends HTMLElement {
  /**
   * Handle of the business whose site this is, without the leading `@`. Optional when a wrapping `<sessions-context business="…">` already provides it.
   *
   * Reflects the `business` attribute.
   */
  business: string | null;
  /**
   * Optional embed-scoped JWT. Usually inherited from `<sessions-context>`, which keeps it after the viewer signs in.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  /**
   * Your own page for booking, if you have one (for example a page with `<sessions-schedule>`). “Book more” and “Find a time” open it — in place when it’s on this site; without it they open your schedule on Sessions in a new tab.
   *
   * Reflects the `schedule-url` attribute.
   */
  scheduleUrl: string | null;
  /**
   * Your own page for buying passes and memberships, if you have one. The invitation to get one opens it — in place when it’s on this site; without it, your products on Sessions open in a new tab.
   *
   * Reflects the `products-url` attribute.
   */
  productsUrl: string | null;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-account-card': SessionsAccountCard;
  }
}
