import type {ScheduleSession, ScheduleBooking, ScheduleViewState, ScheduleFilters, ScheduleSessionOpenEvent, ScheduleSessionCloseEvent, ScheduleViewChangeEvent, ScheduleFiltersChangeEvent, ScheduleBookingChangeEvent} from './types.js';

export type {ScheduleSession, ScheduleBooking, ScheduleViewState, ScheduleFilters, ScheduleSessionOpenEvent, ScheduleSessionCloseEvent, ScheduleViewChangeEvent, ScheduleFiltersChangeEvent, ScheduleBookingChangeEvent} from './types.js';

/**
 * `<sessions-schedule>`: Embeds a business’s public calendar of sessions with day, week, and month views.
 *
 * Importing this module defines the element.
 *
 * @see https://go.sessions.website/build/embeds/schedule
 */
export declare class SessionsSchedule extends HTMLElement {
  /**
   * Handle of the business whose schedule should be shown, without the leading `@`. Optional when a wrapping `<sessions-context business="…">` already provides it.
   *
   * Reflects the `business` attribute.
   */
  business: string | null;
  /**
   * Which surface to present. `schedule` (default) shows the session calendar. `booking` shows booking mode — a “what to book” chooser over the appointment time picker (Day), a drag-to-select grid (Week) and an availability month (Month) — for businesses that take appointments. `<sessions-appointments>` is its time picker on its own, for a page that draws the rest.
   *
   * Reflects the `structure` attribute.
   */
  structure: 'schedule' | 'booking' | null;
  /**
   * Optional embed-scoped JWT issued via the business-pinned sign-in flow. When set, bookings are made on behalf of the token holder.
   *
   * Reflects the `auth` attribute.
   */
  auth: string | null;
  /**
   * Calendar view the schedule opens on. `auto` (default) picks the view from the business’s upcoming session density — Day for a packed daily grid, Week for a few classes a week, Month for sparse schedules — matching the server’s `recommendedScheduleView`. Set `day`, `week`, or `month` to force one. A view the visitor selects (remembered per `persist`) always wins over this default.
   *
   * Reflects the `view` attribute.
   */
  view: 'auto' | 'day' | 'week' | 'month' | null;
  /**
   * How active filters are remembered across navigation. `storage` (default) uses sessionStorage; `url` writes filter state to the host page’s query string.
   *
   * Reflects the `persist` attribute.
   */
  persist: 'storage' | 'url' | null;
  /**
   * Pins the first hour of the week view’s time axis. Write it 24-hour (`08:00`, `8`) or 12-hour (`8am`, `8:30 AM`, `8 a.m.`) — a bare number is always 24-hour, so `20` is 8pm. Minutes round down to the hour that contains them. The week view always shows a time grid with the hours down the left — by default that axis sizes itself to the week’s sessions (or, in booking mode, to the activity’s booking hours), and this fixes it instead, so the same hours are shown every week. A session outside the pinned window is clamped to the nearest edge rather than hidden. Unparseable values are ignored.
   *
   * Reflects the `week-start-time` attribute.
   */
  weekStartTime: string | null;
  /**
   * Pins the last hour of the week view’s time axis, in the same formats as `week-start-time` (`21:00`, `21`, `9pm`); minutes round up to the enclosing hour, and `24:00` (or `12am`) means midnight at the end of the day. Can be set on its own — the start of the axis then still fits the sessions.
   *
   * Reflects the `week-end-time` attribute.
   */
  weekEndTime: string | null;
  /**
   * Prints what one place costs at the end of each day-view row, on a schedule wide enough to hold it. Off by default: the session’s sheet states the price, as the business’s Sessions page and apps do. Any value but `false` turns it on.
   *
   * Reflects the `show-price` attribute.
   */
  showPrice: string | null;
  /**
   * The session whose sheet is open — its id, activity, time, availability and the visitor’s own booking — or `null`.
   */
  readonly openSession: ScheduleSession | null;
  /**
   * What the calendar shows: its view (`day`, `week` or `month`), the chosen day, and the days the view covers. `null` until the schedule renders.
   */
  readonly viewState: ScheduleViewState | null;
  /**
   * The filters the visitor has applied: search, instructors, activities, times of day and booked / not booked. `null` until the schedule renders.
   */
  readonly filters: ScheduleFilters | null;
  /**
   * Open a session’s sheet by id, bringing its day on screen and fetching it first when it isn’t loaded — what a `?session=` link does, without touching your page’s URL.
   */
  showSession(sessionId: string): void;
  /**
   * Close the open session’s sheet.
   */
  closeSession(): void;
  /**
   * Bring a day (`YYYY-MM-DD`, in the business’s time zone) on screen in the current view.
   */
  goToDate(day: string): void;
  addEventListener<K extends keyof SessionsScheduleEventMap>(type: K, listener: (this: SessionsSchedule, event: SessionsScheduleEventMap[K]) => unknown, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
  removeEventListener<K extends keyof SessionsScheduleEventMap>(type: K, listener: (this: SessionsSchedule, event: SessionsScheduleEventMap[K]) => unknown, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
}

/** The events `<sessions-schedule>` dispatches (bubbling and composed). */
export interface SessionsScheduleEventMap extends HTMLElementEventMap {
  'sessions:session-open': ScheduleSessionOpenEvent;
  'sessions:session-close': ScheduleSessionCloseEvent;
  'sessions:view-change': ScheduleViewChangeEvent;
  'sessions:filters-change': ScheduleFiltersChangeEvent;
  'sessions:booking-change': ScheduleBookingChangeEvent;
}

declare global {
  interface HTMLElementTagNameMap {
    'sessions-schedule': SessionsSchedule;
  }
}
