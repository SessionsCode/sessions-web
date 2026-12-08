import type {AppointmentsActivity, AppointmentsLength, AppointmentsSelection, AppointmentsBooking, AppointmentsActivitiesLoadEvent, AppointmentsActivityChangeEvent, AppointmentsSelectionChangeEvent, AppointmentsBookingCompleteEvent, SessionsSheetCloseEvent} from './types.js';

export type {AppointmentsActivity, AppointmentsLength, AppointmentsSelection, AppointmentsBooking, AppointmentsActivitiesLoadEvent, AppointmentsActivityChangeEvent, AppointmentsSelectionChangeEvent, AppointmentsBookingCompleteEvent, SessionsSheetCloseEvent} from './types.js';

/**
 * `<sessions-appointments>`: Embeds a business’s appointment time picker — the calendar a visitor picks an open time in — and the booking sheet behind it, for pages that draw their own service chooser, summary and Book button.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/appointments
 */
export declare class SessionsAppointments extends HTMLElement {
  /**
   * Handle of the business taking the appointments, without the leading `@`. Optional when a wrapping `<sessions-context business="…">` already provides it.
   *
   * Reflects the `business` attribute.
   */
  business: string | null;
  /**
   * Id of the activity to book, from the element’s `activities`. Unset (or an id the business doesn’t take appointments for), the business’s first is booked. Changing it lets go of a picked time.
   *
   * Reflects the `activity` attribute.
   */
  activity: string | null;
  /**
   * How long to book, in minutes, on an activity booked by length — one of the `minutes` in the element’s `lengths`. Unset, the shortest. A length the activity doesn’t offer is ignored. A picked time keeps its start when the new length still fits there.
   *
   * Reflects the `length` attribute.
   */
  length: string | null;
  /**
   * Comma-separated service ids to book, on an activity with a service menu (`pricing: "services"`): one primary service and any add-ons, from the activity’s `services`. The picker then offers only starts with room for all of them.
   *
   * Reflects the `services` attribute.
   */
  services: string | null;
  /**
   * The view it shows. `day` (default) is the time picker — a day’s open times under the week strip. `week` is a drag-to-select grid, for picking a range on a service booked by length. `month` shows how many times are open each day. Visitors can switch views from the View menu.
   *
   * Reflects the `view` attribute.
   */
  view: 'day' | 'week' | 'month' | null;
  /**
   * Optional embed-scoped JWT issued via the business-pinned sign-in flow. When set, the appointment is booked on behalf of the token holder; when omitted, the visitor signs in (or checks out as a guest) in the booking sheet.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  /**
   * What the business takes appointments for, to build your chooser from. Empty until they load; `sessions:activities-load` fires when they do.
   */
  readonly activities: readonly AppointmentsActivity[];
  /**
   * The activity being booked: the one `activity` names, or the business’s first. (`activity` itself reflects the attribute, an id.)
   */
  readonly selectedActivity: AppointmentsActivity | null;
  /**
   * The lengths the selected activity can be booked for, each with its price, to build your length chips from. Empty when it books at one length or by its services.
   */
  readonly lengths: readonly AppointmentsLength[];
  /**
   * The time the visitor picked, with what it costs and the label the business’s own button uses (“Book” or “Request this time”), or `null`.
   */
  readonly selection: AppointmentsSelection | null;
  /**
   * Book the picked time: opens the sign-in sheet when the business wants an account, then the booking sheet (details, intake and consent, payment). Returns `false` and opens nothing while there is no time to book — `selection` is `null`, or its `bookable` is `false` (say, no primary service picked yet).
   */
  book(): boolean;
  /**
   * Let go of the picked time.
   */
  clearSelection(): void;
  addEventListener<K extends keyof SessionsAppointmentsEventMap>(type: K, listener: (this: SessionsAppointments, event: SessionsAppointmentsEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof SessionsAppointmentsEventMap>(type: K, listener: (this: SessionsAppointments, event: SessionsAppointmentsEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
}

/** The events `<sessions-appointments>` dispatches (bubbling and composed). */
export interface SessionsAppointmentsEventMap extends HTMLElementEventMap {
  'sessions:activities-load': AppointmentsActivitiesLoadEvent;
  'sessions:activity-change': AppointmentsActivityChangeEvent;
  'sessions:selection-change': AppointmentsSelectionChangeEvent;
  'sessions:booking-complete': AppointmentsBookingCompleteEvent;
  'sessions:sheet-close': SessionsSheetCloseEvent;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-appointments': SessionsAppointments;
  }
}
