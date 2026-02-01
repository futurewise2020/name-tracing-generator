## 2025-05-18 - Semantic Toggles & Input Accessibility
**Learning:** Custom toggle buttons (using divs/spans) are invisible to screen readers without semantic roles. Using `role="switch"` with `aria-checked` provides immediate accessibility benefits while preserving custom styling.
**Action:** Always wrap custom toggle UIs in a `<button type="button" role="switch">` and ensure explicit label association for all inputs using `htmlFor`/`id` pairs. Use the standard focus ring pattern (`focus-visible:ring-emerald`) for consistency.
