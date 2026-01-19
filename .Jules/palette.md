## 2024-10-27 - Custom Toggle Button Pattern
**Learning:** This app uses `<button>` elements with nested `<span>`s for visual toggle switches. They lack semantic state, making them inaccessible to screen readers.
**Action:** When encountering these "visual switches", always add `role="switch"` and `aria-checked` to the button element.
