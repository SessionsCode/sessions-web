/**
 * `<sessions-reservations>`: Shows the signed-in user’s reservations (upcoming or previous) with inline cancellation.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/reservations
 */
export declare class SessionsReservations extends HTMLElement {
  /**
   * Required embed-scoped JWT identifying the viewer. Issued by the business-pinned sign-in flow.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  /**
   * Which slice of bookings to render.
   *
   * Reflects the `type` attribute.
   */
  type: 'upcoming' | 'previous' | null;
  /**
   * Maximum number of bookings to fetch in one page.
   *
   * Reflects the `page-size` attribute.
   */
  pageSize: string | null;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-reservations': SessionsReservations;
  }
}
