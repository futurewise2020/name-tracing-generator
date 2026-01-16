## 2025-05-23 - Accessibility of Custom Toggles
**Learning:** Custom toggle buttons implemented with `div` and `button` need explicit `role="switch"` and `aria-checked` attributes to be announced correctly by screen readers. Purely visual state changes (like translation) are invisible to AT.
**Action:** Always add `role="switch"` and `aria-checked` to custom toggle components.

## 2025-05-23 - Icon-Only Buttons
**Learning:** Small icon-only buttons (like plus/minus for spacing) are easily missed. Adding `aria-label` is critical for understanding their purpose without visual context.
**Action:** Audit all icon-only buttons for `aria-label` presence.
