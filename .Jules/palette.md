## 2024-05-24 - Accessibility in Custom Toggles
**Learning:** The application uses custom-styled `<button>` elements as toggle switches (visualized with a sliding circle) but completely lacks ARIA attributes. This makes them appear as unlabeled buttons to screen readers, providing no info about their function or state.
**Action:** When creating custom toggle switches, always use `role="switch"`, `aria-checked`, and `aria-label` (or `aria-labelledby`) to ensure they are accessible.
