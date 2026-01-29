## 2024-05-22 - Custom Toggle Switch Accessibility
**Learning:** Custom UI toggles implemented as buttons often lack 'role=switch' and 'aria-checked' attributes, making them confusing for screen readers. Using 'focus-visible' styles preserves visual design for mouse users while providing critical feedback for keyboard users.
**Action:** When identifying custom toggles, always check for and add 'role="switch"', 'aria-checked', and 'aria-label' attributes, along with explicit focus indicators.
