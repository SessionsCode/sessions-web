/**
 * `<sessions-active-products>`: Lists the signed-in viewer’s currently active passes and memberships.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/active-products
 */
export declare class SessionsActiveProducts extends HTMLElement {
  /**
   * Required embed-scoped JWT identifying the viewer.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-active-products': SessionsActiveProducts;
  }
}
