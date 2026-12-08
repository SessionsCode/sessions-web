/**
 * `<sessions-account>`: Renders a compact view of the signed-in user’s account — profile, upcoming sessions, and active passes.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/account
 */
export declare class SessionsAccount extends HTMLElement {
  /**
   * Required embed-scoped JWT identifying the viewer. The embed renders nothing for unauthenticated requests.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-account': SessionsAccount;
  }
}
