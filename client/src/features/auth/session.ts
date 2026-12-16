import { testRole, homeByRole } from "./testRole";

const key = "isAuthenticated";
export const demoEnabled = import.meta.env.DEV;
export const role = testRole;
export const home = homeByRole[role];
export function signedIn() {
  return demoEnabled && sessionStorage.getItem(key) === "true";
}
export function startSession() {
  if (demoEnabled) sessionStorage.setItem(key, "true");
}
export function endSession() {
  sessionStorage.removeItem(key);
}
