## 2024-05-22 - [Accessibility Improvements for Toggles and Buttons]
**Learning:** Custom toggle switches implemented with `div` and `button` require explicit `role="switch"`, `aria-checked`, and `aria-label` or `aria-labelledby` to be accessible to screen readers. Icon-only buttons also require `aria-label` to provide context.
**Action:** Always verify custom interactive components for proper ARIA attributes. When using icon libraries like `lucide-react` without accompanying text, ensure the container button has a descriptive `aria-label`.
