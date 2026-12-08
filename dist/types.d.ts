// The shapes the elements’ properties, methods and events use.



export interface ScheduleSession {
  id: string;
  activity: {id: string; name: string};
  /** the session's name, or its activity's */
  name: string;
  /** ISO 8601 */
  startAt: string | null;
  endAt: string | null;
  /** scheduled, cancelled, … */
  status: string;
  /** open, limited, full, …; null when it doesn't apply */
  availability: string | null;
  /** the session's page on Sessions */
  url: string;
  myBooking: ScheduleBooking | null;
}

export interface ScheduleBooking {
  id: string;
  /** confirmed, requested, waitlisted, offered, … */
  status: string;
  waitlistPosition: number | null;
}

export interface ScheduleViewState {
  view: 'day' | 'week' | 'month';
  /** YYYY-MM-DD in the business's time zone; null in Month with no day chosen */
  selectedDay: string | null;
  /** the week (Mon–Sun) in Day and Week, the whole month grid in Month */
  range: {start: string; end: string};
}

export interface ScheduleFilters {
  search: string;
  staffIds: readonly string[];
  activityIds: readonly string[];
  timesOfDay: readonly ('morning' | 'afternoon' | 'evening')[];
  booked: readonly ('registered' | 'notRegistered')[];
}

export interface AppointmentsActivity {
  id: string;
  name: string;
  description: string | null;
  /** "Mon–Fri · 9:00 am – 5:00 pm · $90 / 60 min" */
  summary: string;
  /** manual: a booking is a request the business confirms */
  approval: 'automatic' | 'manual';
  /** increment: sized and priced by length; services: by its menu */
  pricing: 'increment' | 'services';
  services: readonly {
    id: string;
    kind: 'primary' | 'addOn';
    name: string;
    description: string | null;
    priceCents: number;
    priceLabel: string;
    durationMinutes: number;
  }[];
}

export interface AppointmentsLength {
  minutes: number;
  /** "1 hr 30 min" */
  label: string;
  /** "$135", or null when free */
  priceLabel: string | null;
}

export interface AppointmentsSelection {
  activity: {id: string; name: string};
  /** ISO 8601 */
  startAt: string;
  endAt: string;
  lengthMinutes: number;
  /** "Tue, Oct 6 · 10:00 – 11:00 am", in the business's time zone */
  label: string;
  /** before tax, in the currency's minor unit; 0 when free or covered by a pass */
  priceCents: number;
  priceLabel: string | null;
  serviceIds: readonly string[];
  /** "Book" or "Request this time" */
  actionLabel: string;
  /** whether book() can go ahead */
  bookable: boolean;
}

export interface AppointmentsBooking {
  /** null when the order didn't report the booking */
  id: string | null;
  activity: {id: string; name: string};
  startAt: string | null;
  endAt: string | null;
  approval: 'automatic' | 'manual';
}

/**
 * `sessions:purchase`: An order placed through any embed on the page completed — paid, or free (`free` is `true`). Fires once per order, even if the visitor reloads the confirmation, and bubbles to `document`, so one listener covers every embed. Use it to fire your own analytics and ad pixels: `value` is the order total (tax, tip and donations included) as a decimal in `currency`, each item’s `price` is what one unit cost after discounts, and `purchaseId` is the ID to pass as the transaction or event ID so the platform de-duplicates it. Orders placed on your Sessions page or in the Sessions apps don’t fire it, so your pixel counts will be lower than the Sessions reports. It fires whether or not the visitor consented to your trackers — check your consent manager before you send it on. Campaign tags (`utm_*`) and ad click IDs (`gclid`, `fbclid`, `msclkid`, `ttclid`, …) on your page’s URL are recorded with the order automatically, and show in Reports → Where clients come from. To do that, the embeds keep them in the visitor’s browser on your site (`localStorage`) for up to 90 days — mention it in your privacy notice alongside your other analytics.
 */
export interface SessionsPurchaseEvent extends Event {
  readonly type: 'sessions:purchase';
  readonly purchaseId: string;
  readonly value: number;
  readonly currency: string;
  readonly free: boolean;
  readonly items: readonly {name: string; quantity: number; price: number}[];
}

/**
 * `sessions:session-open`: A session’s sheet opened: the visitor picked it, or a `?session=` link or `showSession()` opened it. Use it to name the session in your own UI or track what visitors look at.
 */
export interface ScheduleSessionOpenEvent extends Event {
  readonly type: 'sessions:session-open';
}

/**
 * `sessions:session-close`: The open session’s sheet closed. `event.target.openSession` is already `null`, so `event.session` is the session that was open, as it stood when it closed.
 */
export interface ScheduleSessionCloseEvent extends Event {
  readonly type: 'sessions:session-close';
  readonly session: ScheduleSession;
}

/**
 * `sessions:view-change`: The view, the chosen day or the days on screen changed. Fires once when the schedule renders, then on each change — keep your own date picker or heading in step with it.
 */
export interface ScheduleViewChangeEvent extends Event {
  readonly type: 'sessions:view-change';
}

/**
 * `sessions:filters-change`: The visitor changed the filters.
 */
export interface ScheduleFiltersChangeEvent extends Event {
  readonly type: 'sessions:filters-change';
}

/**
 * `sessions:booking-change`: The visitor’s place on a session changed in its sheet: they booked or requested it, joined its waitlist, cancelled (`booking` is `null`), or booked a guest (`guest` is set).
 */
export interface ScheduleBookingChangeEvent extends Event {
  readonly type: 'sessions:booking-change';
  readonly session: ScheduleSession;
  readonly booking: ScheduleBooking | null;
  readonly guest: {name: string} | null;
}

/**
 * `sessions:activities-load`: The business’s activities arrived. Fires again only if they change.
 */
export interface AppointmentsActivitiesLoadEvent extends Event {
  readonly type: 'sessions:activities-load';
}

/**
 * `sessions:activity-change`: The activity being booked is known or changed, and with it the lengths to offer. Fires once the activities load, and again after each change to the `activity` attribute.
 */
export interface AppointmentsActivityChangeEvent extends Event {
  readonly type: 'sessions:activity-change';
}

/**
 * `sessions:selection-change`: The visitor picked a time, changed it, or let it go (`selection` is `null`) — or its price settled. Draw your summary and enable your button from it.
 */
export interface AppointmentsSelectionChangeEvent extends Event {
  readonly type: 'sessions:selection-change';
}

/**
 * `sessions:booking-complete`: A booking went through in the sheet — or, when `approval` is `manual`, a request was sent to the business. The sheet stays open on its confirmation until the visitor closes it.
 */
export interface AppointmentsBookingCompleteEvent extends Event {
  readonly type: 'sessions:booking-complete';
  readonly booking: AppointmentsBooking;
}

/**
 * The `sessions:sheet-close` event.
 */
export interface SessionsSheetCloseEvent extends Event {
  readonly type: 'sessions:sheet-close';
}
