import type { JSX, ComponentChildren } from 'preact';
interface SessionsContextProps extends JSX.HTMLAttributes<HTMLElement> {
    auth?: string;
    business?: string;
    persist?: boolean;
    children?: ComponentChildren;
}
interface SessionsScheduleProps extends JSX.HTMLAttributes<HTMLElement> {
    business?: string;
    auth?: string;
    view?: 'auto' | 'day' | 'week' | 'month';
    structure?: 'schedule' | 'booking';
    persist?: 'storage' | 'url';
    /**
     * Pin the week view's time axis, as `HH:MM` (or a bare hour). Setting either
     * one also renders `structure="schedule"`'s week as a real time grid.
     */
    'week-start-time'?: string;
    'week-end-time'?: string;
    children?: ComponentChildren;
}
interface SessionsAccountProps extends JSX.HTMLAttributes<HTMLElement> {
    auth?: string;
    children?: ComponentChildren;
}
interface SessionsUserProps extends JSX.HTMLAttributes<HTMLElement> {
    auth?: string;
    children?: ComponentChildren;
}
/** `<sessions-account-menu>` and `<sessions-account-card>`. */
interface SessionsAccountSurfaceProps extends JSX.HTMLAttributes<HTMLElement> {
    business?: string;
    auth?: string;
    /** The host's own schedule page, for "Book" (Sessions' otherwise). */
    'schedule-url'?: string;
    /** The host's own passes page, for "Get a pass" (Sessions' otherwise). */
    'products-url'?: string;
    children?: ComponentChildren;
}
interface SessionsReservationsProps extends JSX.HTMLAttributes<HTMLElement> {
    auth?: string;
    type?: 'upcoming' | 'previous';
    'page-size'?: number;
    children?: ComponentChildren;
}
interface SessionsActiveProductsProps extends JSX.HTMLAttributes<HTMLElement> {
    auth?: string;
    children?: ComponentChildren;
}
export declare function Context({ auth, business, persist, children, ...rest }: SessionsContextProps): JSX.Element;
export declare function Schedule({ business, auth, ...rest }: SessionsScheduleProps): JSX.Element;
export declare function Account({ auth, ...rest }: SessionsAccountProps): JSX.Element;
export declare function User({ auth, ...rest }: SessionsUserProps): JSX.Element;
export declare function AccountMenu(props: SessionsAccountSurfaceProps): JSX.Element;
export declare function AccountCard(props: SessionsAccountSurfaceProps): JSX.Element;
export declare function Reservations({ auth, type, 'page-size': pageSize, ...rest }: SessionsReservationsProps): JSX.Element;
export declare function ActiveProducts({ auth, ...rest }: SessionsActiveProductsProps): JSX.Element;
export {};
