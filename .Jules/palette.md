## 2024-05-22 - Custom Toggle Switch Accessibility
**Learning:** The app uses custom div-based toggle switches inside buttons which were inaccessible to screen readers (viewed as generic buttons).
**Action:** Use `role="switch"`, `aria-checked={state}`, and `aria-labelledby` linked to the label ID for all similar toggle components.
