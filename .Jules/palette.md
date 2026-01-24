## 2024-05-22 - Accessible Toggles & Focus Rings
**Learning:** Custom toggle switches implemented as buttons often lack screen reader context (`role="switch"`, `aria-checked`) and keyboard focus indicators, making them invisible to many users.
**Action:** Always wrap custom toggles with `role="switch"` and add explicit `focus-visible` ring classes (e.g., `focus-visible:ring-2 focus-visible:ring-emerald`) to match the design system while ensuring accessibility.
