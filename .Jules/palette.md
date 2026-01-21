## 2026-01-21 - Custom Toggle Switch Accessibility
**Learning:** Custom toggle switches implemented as `button` inside `div` often lack semantic meaning. Using `role="switch"` and `aria-checked` makes them accessible to screen readers without changing the visual structure. Adding `focus-visible` styles is critical for keyboard navigation as custom buttons often reset default outline.
**Action:** When encountering custom toggles, always check for `role="switch"` and focus indicators. If missing, add them immediately as it's a high-impact, low-risk fix.
