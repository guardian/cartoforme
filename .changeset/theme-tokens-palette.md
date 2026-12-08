---
'@guardian/cartoforme': minor
---

Rework themes and colour changes.

- `Spec` becomes `Tokens`, `Register` takes `tokens`, and themes no longer have `spec`
- `theme.extend()` becomes `theme.with()`, and it can't change the palette
- Add `theme.palette()` for palette colours, with an optional change
- Colour changes combine `lightness`, `chroma` and `hue` (OKLCH), `mix` and `opacity`; `mix: ['background', 0.5]` replaces `fainter: 0.5`
- Colour roles no longer accept keys like `'gray.0-2'`
