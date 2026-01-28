## 2026-01-28 - Missing Form Input Associations
**Learning:** This application manually implements form inputs without wrapping them in `<label>` or using `htmlFor`/`id` associations. This creates accessibility barriers for screen reader users who cannot determine which label belongs to which input.
**Action:** When adding or modifying form inputs, explicitly add `htmlFor` to labels and `id` to inputs to ensure programmatic association.
