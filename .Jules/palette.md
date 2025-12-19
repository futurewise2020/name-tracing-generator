## 2024-05-23 - Toggle Button Accessibility
**Learning:** Custom toggle switches implemented as `<button>` elements with nested `div`s for styling are invisible to screen readers as "toggles" without proper ARIA attributes. They are announced simply as "button".
**Action:** Always add `role="switch"` and `aria-checked={boolean}` to custom toggle buttons. Also ensure they have an accessible name via `aria-label` or `aria-labelledby`, even if visual text is present nearby, to ensure the control's purpose is clear when focused.
