## 2024-05-23 - Custom Switches need ARIA roles
**Learning:** The application uses custom `button` elements to create toggle switches for Grid Lines, Watermark, and Header Info. These were previously announced only as "button" by screen readers, making them inaccessible.
**Action:** When creating custom switches, always include `role="switch"`, `aria-checked`, and `aria-label` (or `aria-labelledby`). Ensure visual labels are programmatically associated with the controls.
