## 2024-05-22 - [Custom Toggle Switch Accessibility]
**Learning:** The repository uses custom `div` or `button` based toggle switches that lack `role="switch"` and `aria-checked` attributes, making them inaccessible to screen readers.
**Action:** When encountering custom toggles, always add `role="switch"`, `aria-checked`, and a proper label (`aria-label` or `aria-labelledby`).
