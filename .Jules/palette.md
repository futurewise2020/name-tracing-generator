## 2024-05-22 - Accessibility of Custom Toggles
**Learning:** Custom toggle switches implemented as `div` or `button` without ARIA roles are invisible to screen readers, who just see "button". This pattern was repeated across the app.
**Action:** Always use `role="switch"`, `aria-checked`, and `aria-label` for custom toggles. Ensure `focus-visible` styles are present for keyboard users.
