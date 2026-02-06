## 2024-05-23 - Standardizing Toggle Switches
**Learning:** The application used `div`-based toggles without ARIA roles, making them inaccessible to screen readers and keyboard users. This is a critical accessibility gap for interactive settings.
**Action:** Always implement toggles with `role="switch"`, `aria-checked`, and explicit labels. Ensure `focus-visible` states are present for keyboard navigation.
