---
'@guardian/cartoforme': minor
---

Rework the design tools.

- Tool names are singular: `marker`, `fill`, `line`, `road`, `tunnel`
- `'none'` removes things: `label.halo('none')`, `marker.none()`, `outline.none()`
- `tools.emphasis('subject')` replaces `tools.emphasis.subject()`
- Add `marker.circle()`, `marker.square()`, `marker.side()`, `label.weight()` and `label.style()`
