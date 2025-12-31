## 2024-05-23 - Accessibility Improvements for Custom Toggles
**Learning:** Custom toggle switches built with `div` and `button` elements are visually intuitive but completely invisible to screen readers without semantic roles.
**Action:** Always add `role="switch"`, `aria-checked`, and a descriptive `aria-label` to custom toggle components to ensure they are accessible.

## 2024-05-23 - Build Configuration for Partial Code
**Learning:** The presence of incomplete code directories (like `V2/`) can break the build process even if they are not imported in the main app.
**Action:** Explicitly exclude incomplete or draft directories in `tsconfig.json` to prevent build failures.
