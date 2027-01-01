/**
 * Feature: settings
 * - Account settings (every signed-in user): built, uses only the session and browser preferences.
 * - School-wide settings (/super-admin/settings): still a placeholder.
 */
export { AccountSettings } from "./components/account-settings";

// TODO(backend): endpoints for school-wide settings, editing your own details and changing your
// password are not defined yet (docs/INTEGRATION.md → "Not defined yet").
// Do not invent endpoints; agree the contract with the backend first.
