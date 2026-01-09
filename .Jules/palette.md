## 2024-05-23 - Custom Toggle Accessibility
**Learning:** Custom toggle switches built with `button` and `div` elements are common but often lack semantic meaning.
**Action:** Always add `role="switch"`, `aria-checked`, and `aria-label` (or `aria-labelledby`) to custom toggle buttons. Ensure they have visible focus states (`focus-visible:ring`) for keyboard navigation.
