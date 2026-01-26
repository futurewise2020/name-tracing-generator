## 2024-12-07 - Accessibility Retrofits
**Learning:** Custom toggle components built with `div`s inside `button`s often lack semantic meaning.
**Action:** Always add `role="switch"`, `aria-checked`, and `aria-label` to custom toggle buttons to ensure screen reader support. Also, ensure `focus-visible` styles are added for keyboard users.
