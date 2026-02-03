## 2024-05-23 - Custom Toggle Switch Accessibility
**Learning:** The app uses custom toggle switches built with `div` and `button` that completely lack ARIA attributes (`role="switch"`, `aria-checked`, `aria-label`), making them invisible or confusing to screen readers.
**Action:** When implementing or modifying custom toggles, always ensure `role="switch"` and `aria-checked` are present.
