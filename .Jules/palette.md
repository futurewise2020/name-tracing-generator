## 2024-05-22 - Accessibility Gaps in Inputs
**Learning:** Most form inputs in the sidebar lack `id` and `htmlFor` associations, relying on visual proximity or non-semantic wrapping. This breaks accessibility for screen readers and touch users (who can't click labels).
**Action:** Systematically add `id` to inputs and `htmlFor` to corresponding labels. Ensure hidden inputs (like file uploads) are also accessible or their triggers are clearly labeled.
