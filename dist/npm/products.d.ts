/**
 * `<sessions-products>`: Renders the catalogue of products a business sells — passes, memberships, gift cards, and physical goods — and checks out the one a visitor picks.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/products
 */
export declare class SessionsProducts extends HTMLElement {
  /**
   * Handle of the business whose products should be listed. Optional when a wrapping `<sessions-context business="…">` already provides it.
   *
   * Reflects the `business` attribute.
   */
  business: string | null;
  /**
   * Optional embed-scoped JWT. When omitted, the embed behaves like an anonymous shopper.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  /**
   * When set, restricts the catalogue to a single product kind. Values match the GraphQL `__typename` exactly.
   *
   * Reflects the `type` attribute.
   */
  type: 'pass' | 'membership' | 'giftCard' | 'physicalProduct' | null;
  /**
   * Set to `none` for a text-only board: no photos behind the section headings and no product thumbnails. Use it when your page already has imagery around the catalogue.
   *
   * Reflects the `media` attribute.
   */
  media: 'none' | null;
  /**
   * Set to `display` to head each section in heavy, condensed uppercase over a thick rule in your accent colour, for a page whose own headings look that way. Omitted, each section has a plain sub-heading in your heading font.
   *
   * Reflects the `heading-style` attribute.
   */
  headingStyle: 'display' | null;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-products': SessionsProducts;
  }
}
