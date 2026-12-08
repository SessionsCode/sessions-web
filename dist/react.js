// @ts-self-types="./react.d.ts"
import { createElement } from "react";
function Context({
  auth,
  business,
  persist,
  children,
  ...rest
}) {
  return createElement(
    "sessions-context",
    { auth, business, ...persist ? { persist: true } : {}, ...rest },
    children
  );
}
function Schedule({
  business,
  auth,
  ...rest
}) {
  return createElement("sessions-schedule", { business, auth, ...rest });
}
function Account({ auth, ...rest }) {
  return createElement("sessions-account", { auth, ...rest });
}
function User({ auth, ...rest }) {
  return createElement("sessions-user", { auth, ...rest });
}
function AccountMenu(props) {
  return createElement("sessions-account-menu", props);
}
function AccountCard(props) {
  return createElement("sessions-account-card", props);
}
function Reservations({
  auth,
  type,
  "page-size": pageSize,
  ...rest
}) {
  return createElement("sessions-reservations", {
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
  return createElement("sessions-active-products", { auth, ...rest });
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
