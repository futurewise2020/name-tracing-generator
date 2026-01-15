## 2024-05-23 - Accessibility of Custom Toggles
**Learning:** Custom toggle switches (built with divs/buttons) often lack semantic meaning, making them invisible or confusing to screen reader users.
**Action:** Always add `role="switch"` and `aria-checked` to custom toggle components. Ensure they have a descriptive `aria-label`.
