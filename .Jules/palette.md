## 2026-01-25 - Accessibility in Custom Controls
**Learning:** Custom UI controls (like icon-only buttons and toggle switches built with divs) often miss default accessibility attributes that native elements provide. Specifically, toggles need `role="switch"` and `aria-checked`, and icon buttons need `aria-label`.
**Action:** When creating or spotting custom interactive components, immediately check for and add ARIA attributes to ensure screen reader users understand the element's purpose and state.
