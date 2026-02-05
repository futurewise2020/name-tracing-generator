## 2026-02-05 - Custom Toggle Accessibility
**Learning:** Custom toggle switches built with `div`s and `button`s are invisible to screen readers without semantic roles. They need `role="switch"` and `aria-checked` to be understood, not just `aria-label`.
**Action:** Always check interactive "switch" components for proper ARIA roles and state attributes during development and review.
