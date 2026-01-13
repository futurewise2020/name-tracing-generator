## 2024-05-23 - Accessibility First Steps
**Learning:** The application relies heavily on custom toggle buttons (divs inside buttons) without semantic ARIA roles. This is a common pattern in rapid prototyping but creates a complete barrier for screen reader users who cannot determine the state or purpose of these controls.
**Action:** When creating custom interactive components like toggles, always include `role="switch"` and `aria-checked` to ensure state is communicated programmatically.
