## 2024-05-22 - Custom Toggle Switch Accessibility
**Learning:** Custom toggle switches implemented with `div` and `button` elements lack inherent accessibility features, making them unusable for screen reader users who cannot determine their state or function.
**Action:** Always add `role="switch"`, `aria-checked`, and `aria-label` to custom toggle components to ensure they announce their purpose and state correctly.
