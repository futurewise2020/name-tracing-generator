## 2024-05-22 - Custom Toggle Accessibility
**Learning:** This app frequently uses custom `div` + `button` combinations to create visual toggle switches. While visually effective, these lack semantic meaning for screen readers (`role="switch"`) and keyboard users (no focus rings).
**Action:** When creating custom toggles, always wrap in a `<button>` with `role="switch"`, `aria-checked`, and `aria-label`. Ensure `focus-visible` styles are added to the button element to maintain keyboard accessibility.
