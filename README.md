# Sessions web components

Put a business's [Sessions](https://go.sessions.website) schedule, booking, products and account on any website, as HTML elements: `<sessions-schedule>`, `<sessions-products>`, `<sessions-account-menu>` and more. Each element renders into its own shadow root, takes its colours and type from your page's CSS custom properties, and talks to Sessions directly, so there's no server for you to run.

The full guide, with a live preview and every attribute, property, method and event of each element, is at **[go.sessions.website/build/embeds](https://go.sessions.website/build/embeds)**.

## Install

From npm:

```sh
npm install @sessions.code/web
```

From [JSR](https://jsr.io/@sessions/web):

```sh
npx jsr add @sessions/web
```

Or load it straight from a CDN, with no build step at all:

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@sessions.code/web@0.1.1/dist/schedule.js"
></script>
```

`https://unpkg.com/@sessions.code/web@0.1.1/dist/schedule.js` and `https://esm.sh/@sessions.code/web@0.1.1/schedule` serve the same files.

## Quick start

Import the element you use, then put its tag on the page. `your-handle` is the business's handle on Sessions (the `@your-handle` in its Sessions page's address).

```js
import '@sessions.code/web/schedule';
```

```html
<sessions-schedule business="your-handle"></sessions-schedule>
```

Wrap several elements in `<sessions-context>` so they share one business, one sign-in and one data cache:

```js
import '@sessions.code/web/context';
import '@sessions.code/web/schedule';
import '@sessions.code/web/account-menu';
```

```html
<sessions-context business="your-handle">
  <sessions-account-menu></sessions-account-menu>
  <sessions-schedule></sessions-schedule>
</sessions-context>
```

Importing `@sessions.code/web` itself defines every element. Each element's own entry loads only what that element needs, so import the ones you use.

## Elements

| Import                               | Element                      | What it shows                                                         |
| ------------------------------------ | ---------------------------- | --------------------------------------------------------------------- |
| `@sessions.code/web/context`         | `<sessions-context>`         | Nothing itself: shares a business and sign-in with the elements in it |
| `@sessions.code/web/schedule`        | `<sessions-schedule>`        | The business's schedule, with booking                                 |
| `@sessions.code/web/appointments`    | `<sessions-appointments>`    | An appointment time picker your page can script                       |
| `@sessions.code/web/sheet`           | `<sessions-sheet>`           | One session's booking sheet, opened from your own button              |
| `@sessions.code/web/products`        | `<sessions-products>`        | The business's passes and products, with checkout                     |
| `@sessions.code/web/product-sheet`   | `<sessions-product-sheet>`   | One product's checkout, opened from your own button                   |
| `@sessions.code/web/account-menu`    | `<sessions-account-menu>`    | The visitor's account menu, for your site's header                    |
| `@sessions.code/web/account-card`    | `<sessions-account-card>`    | The visitor's next booking and pass at the business                   |
| `@sessions.code/web/account`         | `<sessions-account>`         | The visitor's bookings and passes                                     |
| `@sessions.code/web/reservations`    | `<sessions-reservations>`    | The visitor's upcoming or past bookings                               |
| `@sessions.code/web/active-products` | `<sessions-active-products>` | The visitor's active passes                                           |
| `@sessions.code/web/user`            | `<sessions-user>`            | The older name of `<sessions-account-menu>`                           |

Each element's page on [go.sessions.website/build/embeds](https://go.sessions.website/build/embeds) lists its attributes, and the Content-Security-Policy origins to allow if your site sets one.

## Scripting

Elements are typed: TypeScript knows each tag (`document.querySelector('sessions-schedule')` is a `SessionsSchedule`), its properties and methods, and the events it dispatches. From JSR, which doesn't let a package add to the global types, the tag isn't known: name the class instead, `document.querySelector<SessionsSchedule>('sessions-schedule')` with `import type {SessionsSchedule} from '@sessions/web/schedule'`.

```ts
import '@sessions.code/web/schedule';

const schedule = document.querySelector('sessions-schedule')!;

schedule.addEventListener('sessions:session-open', () => {
  console.log('Looking at', schedule.openSession?.name);
});

schedule.goToDate('2027-01-15');
```

Every event bubbles out of the element's shadow root, so one listener on `document` hears all of them. `sessions:purchase` fires when a visitor completes an order through any element, for your own analytics.

## Preact and React

Components for both, which render the elements' tags with typed props: `Context`, `Schedule`, `Account`, `User`, `AccountMenu`, `AccountCard`, `Reservations` and `ActiveProducts`. Use the other elements by their tags.

```tsx
import {Context, Schedule} from '@sessions.code/web/preact';

export function Book() {
  return (
    <Context business="your-handle">
      <Schedule />
    </Context>
  );
}
```

`@sessions.code/web/react` has the same components for React. Import the elements themselves too (`import '@sessions.code/web';`), on the client only: they need a browser's `customElements`. From npm, both bindings also teach your JSX the elements' tags, so `<sessions-schedule business="your-handle" />` type-checks as is. Preact and React are optional peer dependencies (from JSR, React 19).

## Branding

Set the `--sessions-*` custom properties on `<sessions-context>` (or on one element) to match your site:

```css
sessions-context {
  --sessions-action: #059669;
  --sessions-text: #111827;
}
```

Every property is listed at [go.sessions.website/build/embeds/branding](https://go.sessions.website/build/embeds/branding).

## Versions

This package follows [semantic versioning](https://semver.org). While it's `0.x`, a minor version may change an element's attributes or events; the [changelog](CHANGELOG.md) says what changed in each release. Whatever version you install talks to the live Sessions service.

## Issues

Found a bug, or want something an element doesn't do yet? [Open an issue](https://github.com/SessionsCode/sessions-web/issues). This repository is generated from Sessions' own source on every release, so pull requests can't be merged here; an issue describing the change is the way to propose one.

## License

[Apache License 2.0](LICENSE). Copyright 2026 Sessions Software Inc. See [NOTICE](NOTICE). The license grants no rights to the Sessions name or marks.
