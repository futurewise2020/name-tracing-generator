## 2024-05-23 - Icon-Only Buttons
**Learning:** Icon-only buttons (like standard +/- counters) are completely invisible to screen readers without explicit labels. Visual affordance is not enough.
**Action:** Always check `aria-label` or `title` on buttons that contain only icons. For buttons with changing states, ensuring the label reflects the action is crucial.
