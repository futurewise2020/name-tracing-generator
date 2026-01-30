# PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2024-05-22 - [Initial Entry]
**Learning:** This is a fresh journal for NameTrack Pro.
**Action:** Document critical UX/a11y learnings here as they are discovered.

## 2024-05-22 - [Accessible Toggle Switches]
**Learning:** Custom toggle buttons (visual switches) were implemented without semantic roles, making them invisible to screen readers.
**Action:** Always add `role="switch"`, `aria-checked={condition}`, and `aria-label="Toggle {feature}"` to custom toggle components.
