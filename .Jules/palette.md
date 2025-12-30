## 2025-05-23 - Accessibility of Custom Toggles
**Learning:** Custom toggle switches implemented as `div` or `button` combos need explicit `role="switch"`, `aria-checked` state, and accessible labels (`aria-label` or `aria-labelledby`) to be usable by screen readers.
**Action:** When creating custom toggles, always ensure they expose their state and role to accessibility APIs.
