# Issues

Below are issue descriptions for the Dashboard UI project. Each issue is listed with a title and description only.

---

## Issue 1

**Title:** Add missing `aria-label` to icon-only buttons in Modal and Layout header

**Description:** Several buttons use only an icon or symbol (e.g. "×" for close) with no visible text. Screen reader users need an accessible name. Audit the Modal close button and any icon-only controls in the Layout header, then add appropriate `aria-label` (or `aria-labelledby`) so that each control has an accessible name. Prefer existing patterns in the codebase for consistency.

---

## Issue 2

**Title:** Add a "Reporting bugs" subsection to CONTRIBUTING.md

**Description:** CONTRIBUTING.md explains how to submit pull requests but does not describe how to report bugs. Add a short "Reporting bugs" subsection that instructs contributors to open an issue with steps to reproduce, expected vs actual behavior, and environment (OS, Node version). Place it after "How to Contribute" and keep it to a few bullet points so the file stays concise.

---

## Issue 3

**Title:** Add unit tests for `formatNumber`, `formatPercent`, and `formatDate` in `src/utils/format.ts`

**Description:** The utility functions in `src/utils/format.ts` have no test coverage. Add a test file (e.g. `format.test.ts` or under a `__tests__` directory) and write unit tests for `formatNumber`, `formatPercent`, and `formatDate` with a few representative inputs including edge cases (zero, negative numbers for percent, and a valid timestamp for date). Use the project’s existing test runner if one is configured; otherwise add a minimal test setup (e.g. Vitest) and run tests via `npm test`.

---

## Issue 4

**Title:** Implement keyboard-accessible focus trap inside Modal when open

**Description:** When the Modal is open, focus should move into the modal and be trapped there until the user closes it (Escape or button). Tab and Shift+Tab should cycle only through focusable elements inside the modal, not the rest of the page. Implement focus trap behavior (and optional focus return to the trigger element on close) so the modal is fully keyboard-accessible. Ensure no regressions for mouse users.

---

## Issue 5

**Title:** Add optional loading state and disabled prop to Button component

**Description:** The Button component is used across the app but does not support a loading state or an explicit disabled state that reflects async actions. Extend the Button API to accept an optional `loading` prop (and optionally `disabled`) so that when `loading` is true the button shows a loading indicator (spinner or text) and is non-interactive. Ensure the component remains backward compatible and that existing Button usages do not need to change.

---

## Issue 6

**Title:** Refactor Dashboard chart into a reusable BarChart component with configurable options

**Description:** The Dashboard currently renders a simple bar chart inline. Extract this into a reusable `BarChart` component under `src/components/BarChart/` that accepts data (e.g. array of `{ label, value }`), optional configuration (colors, max height, orientation), and renders the same bar visualization. Replace the inline chart in Dashboard with this component. Export the component from the components index and add a brief JSDoc or TypeScript comment describing its props.

---

## Issue 7

**Title:** Replace hardcoded API base URL and add environment-based configuration for API origin

**Description:** The API client in `src/services/api.ts` uses a hardcoded base URL. Introduce environment-based configuration (e.g. Vite’s `import.meta.env`) so that the API base URL can be set via an env variable (e.g. `VITE_API_BASE_URL`) for development, staging, and production. Document the expected env variable in README and ensure the build and dev scripts work with the new configuration. Do not commit any real API keys or secrets.

---

## Issue 8

**Title:** Implement authentication flow and token storage for API requests

**Description:** All API requests should eventually send an auth token (e.g. Bearer token from login). Implement a minimal auth flow: a login form (or mock), secure storage of the token (e.g. in memory or a storage mechanism considered safe for the app), and injection of the token into all outgoing requests in the API service layer. Ensure tokens are not logged or exposed in URLs. Consider token refresh and logout behavior.

---

## Issue 9

**Title:** Add server-side validation and sanitization for user inputs before persisting

**Description:** User-generated content (e.g. from forms or future comment features) must be validated and sanitized on the server before being stored or reflected back. Implement server-side validation and sanitization for all relevant endpoints, including length limits, type checks, and protection against XSS and injection. Align with the existing API error response shape and return clear validation errors to the client.

---

## Issue 10

**Title:** Refactor global state: introduce a single store for theme and user preferences

**Description:** Theme (light/dark/system) and other user preferences may be needed in multiple components. Right now there is no shared store. Introduce a minimal global state solution (e.g. React Context, or a small store library if you prefer) that holds theme and user preferences, and refactor any existing preference usage (e.g. in Layout or future settings UI) to consume this store. Ensure the choice is consistent with the rest of the stack and does not add unnecessary complexity.

---

## Issue 11

**Title:** Improve Input component: support prefix/suffix slots and clear button

**Description:** The Input component should support an optional prefix (e.g. icon or text before the input) and suffix (e.g. icon or "Clear" button after the input). Design the API so that consumers can pass React nodes or render props for prefix/suffix, and optionally show a clear button when the input has value. Ensure focus and accessibility (e.g. clear button is focusable and has an accessible name). Do not break existing Input usages.

---
