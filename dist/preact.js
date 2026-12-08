// @ts-self-types="./preact.d.ts"
import { h } from "preact";
function Context({
  auth,
  business,
  persist,
  children,
  ...rest
}) {
  return h(
    "sessions-context",
    {
      auth,
      business,
      ...persist ? { persist: true } : {},
      ...rest
    },
    children
  );
}
function Schedule({
  business,
  auth,
  ...rest
}) {
  return h("sessions-schedule", { business, auth, ...rest });
}
function Account({ auth, ...rest }) {
  return h("sessions-account", { auth, ...rest });
}
function User({ auth, ...rest }) {
  return h("sessions-user", { auth, ...rest });
}
function AccountMenu(props) {
  return h("sessions-account-menu", props);
}
function AccountCard(props) {
  return h("sessions-account-card", props);
}
function Reservations({
  auth,
  type,
  "page-size": pageSize,
  ...rest
}) {
  return h("sessions-reservations", {
    auth,
    type,
    "page-size": pageSize,
    ...rest
  });
}
function ActiveProducts({
  auth,
  ...rest
}) {
  return h("sessions-active-products", { auth, ...rest });
}
export {
  Account,
  AccountCard,
  AccountMenu,
  ActiveProducts,
  Context,
  Reservations,
  Schedule,
  User
};
