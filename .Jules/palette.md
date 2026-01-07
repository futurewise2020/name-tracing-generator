## 2024-05-23 - Toggle Switch Accessibility
**Learning:** Custom toggle switches implemented as `div` or `button` elements without proper ARIA roles (`role="switch"`) are invisible to screen readers, making core configuration options inaccessible.
**Action:** When creating custom interactive components, always ensure they mirror native semantic HTML behaviors or use appropriate ARIA roles and attributes (`aria-checked`, `aria-label`) along with visible focus states.
