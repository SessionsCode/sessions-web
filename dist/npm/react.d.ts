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

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'sessions-context': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'auth'?: string;
        'persist'?: boolean;
      };
      'sessions-schedule': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'structure'?: 'schedule' | 'booking';
        'auth'?: string;
        'view'?: 'auto' | 'day' | 'week' | 'month';
        'persist'?: 'storage' | 'url';
        'week-start-time'?: string;
        'week-end-time'?: string;
        'show-price'?: boolean;
      };
      'sessions-appointments': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'activity'?: string;
        'length'?: number | string;
        'services'?: string;
        'view'?: 'day' | 'week' | 'month';
        'auth'?: string;
      };
      'sessions-sheet': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'session'?: string;
        'activity'?: string;
        'start'?: string;
        'end'?: string;
        'auth'?: string;
      };
      'sessions-products': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'auth'?: string;
        'type'?: 'pass' | 'membership' | 'giftCard' | 'physicalProduct';
        'media'?: 'none';
        'heading-style'?: 'display';
      };
      'sessions-product-sheet': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'product'?: string;
        'step'?: 'checkout' | 'product';
        'auth'?: string;
      };
      'sessions-account-menu': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'auth'?: string;
        'schedule-url'?: string;
      };
      'sessions-account-card': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'auth'?: string;
        'schedule-url'?: string;
        'products-url'?: string;
      };
      'sessions-account': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'auth'?: string;
      };
      'sessions-reservations': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'auth'?: string;
        'type'?: 'upcoming' | 'previous';
        'page-size'?: number | string;
      };
      'sessions-active-products': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'auth'?: string;
      };
      'sessions-user': HTMLAttributes<HTMLElement> & {children?: ReactNode} & {
        'business'?: string;
        'auth'?: string;
        'schedule-url'?: string;
      };
    }
  }
}
