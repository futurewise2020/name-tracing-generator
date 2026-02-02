## 2024-05-23 - Accessibility of Custom Toggles
**Learning:** Custom toggle buttons implemented as `div` or `button` without `role="switch"` are inaccessible to screen readers and often lack keyboard focus indicators.
**Action:** Always add `role="switch"`, `aria-checked`, `aria-label`, and `focus-visible` styles (e.g., `focus-visible:ring-2 focus-visible:ring-emerald`) to custom toggle components.

## 2024-05-23 - Hidden Pro Features
**Learning:** Pro features wrapped in `<details>` elements are not programmatically accessible for verification when the license is missing (default state), making automated testing of these elements tricky without mocking state.
**Action:** When verifying hidden UI, consider mocking local storage or explicitly opening the parent container in the test script.
