# @sessions.code/web

## 0.1.1

### Patch Changes

- Published to JSR as `@sessions/web`. From JSR, the elements and the Preact and React components are typed, but a tag isn't added to TypeScript's global element types: write `document.querySelector<SessionsSchedule>('sessions-schedule')` (with `import type {SessionsSchedule} from '@sessions/web/schedule'`), or install from npm for typed tags in `querySelector` and JSX. The React components from JSR need React 19.

## 0.1.0

### Minor Changes

- First release of the Sessions web components on npm (`@sessions.code/web`) and JSR (`@sessions/web`): `<sessions-schedule>`, `<sessions-appointments>`, `<sessions-sheet>`, `<sessions-products>`, `<sessions-product-sheet>`, `<sessions-account-menu>`, `<sessions-account-card>`, `<sessions-account>`, `<sessions-reservations>`, `<sessions-active-products>` and `<sessions-context>`, each its own entry (`@sessions.code/web/schedule`) or all at once (`@sessions.code/web`). Every element has TypeScript types for its attributes, properties, methods and events. Preact and React components (`@sessions.code/web/preact`, `@sessions.code/web/react`) cover the context, schedule and account elements. Also on esm.sh, jsDelivr and unpkg.
