import type { HTMLAttributes, ReactNode, ReactElement } from 'react';
interface SessionsContextProps extends HTMLAttributes<HTMLElement> {
    auth?: string;
    business?: string;
    persist?: boolean;
    children?: ReactNode;
}
interface SessionsScheduleProps extends HTMLAttributes<HTMLElement> {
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
    children?: ReactNode;
}
interface SessionsAccountProps extends HTMLAttributes<HTMLElement> {
    auth?: string;
    children?: ReactNode;
}
interface SessionsUserProps extends HTMLAttributes<HTMLElement> {
    auth?: string;
    children?: ReactNode;
}
/** `<sessions-account-menu>` and `<sessions-account-card>`. */
interface SessionsAccountSurfaceProps extends HTMLAttributes<HTMLElement> {
    business?: string;
    auth?: string;
    /** The host's own schedule page, for "Book" (Sessions' otherwise). */
    'schedule-url'?: string;
    /** The host's own passes page, for "Get a pass" (Sessions' otherwise). */
    'products-url'?: string;
    children?: ReactNode;
}
interface SessionsReservationsProps extends HTMLAttributes<HTMLElement> {
    auth?: string;
    type?: 'upcoming' | 'previous';
    'page-size'?: number;
    children?: ReactNode;
}
interface SessionsActiveProductsProps extends HTMLAttributes<HTMLElement> {
    auth?: string;
    children?: ReactNode;
}
export declare function Context({ auth, business, persist, children, ...rest }: SessionsContextProps): ReactElement;
export declare function Schedule({ business, auth, ...rest }: SessionsScheduleProps): ReactElement;
export declare function Account({ auth, ...rest }: SessionsAccountProps): ReactElement;
export declare function User({ auth, ...rest }: SessionsUserProps): ReactElement;
export declare function AccountMenu(props: SessionsAccountSurfaceProps): ReactElement;
export declare function AccountCard(props: SessionsAccountSurfaceProps): ReactElement;
export declare function Reservations({ auth, type, 'page-size': pageSize, ...rest }: SessionsReservationsProps): ReactElement;
export declare function ActiveProducts({ auth, ...rest }: SessionsActiveProductsProps): ReactElement;
export {};
