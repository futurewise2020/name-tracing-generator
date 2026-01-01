## 2024-05-23 - Accessibility of Custom Toggles
**Learning:** Custom toggle switches implemented with `button` and `div` need explicit `role="switch"` and `aria-checked` to be accessible. Just using a button tag isn't enough for screen readers to understand the "on/off" state.
**Action:** Always add `role="switch"`, `aria-checked`, and a descriptive `aria-label` to custom toggle components.
