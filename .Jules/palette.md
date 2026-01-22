## 2024-05-23 - Accessibility of Custom Toggles
**Learning:** Custom toggle switches (div/button combinations) are completely invisible to screen readers without ARIA attributes. They are perceived as generic buttons with no state.
**Action:** Always add `role="switch"`, `aria-checked`, and `aria-label` to custom toggle components.
